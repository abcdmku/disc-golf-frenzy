import{f as ps,t as Mt,w as ms,r as gs,a as yh,l as Mh,d as mf,b as mu,P as Sh,s as Ba,D as gu,c as _u,e as Ha,g as bh,h as Va,A as So,i as xu,j as vu,k as wh,W as Th,m as Ga,n as yu,u as Mu,o as Eh,p as Ah,q as Rh,v as Ch,x as Wa,y as Ph}from"./index-x1Mdazow.js";const kl="180",Lh=0,Su=1,Ih=2,gf=1,_f=2,_i=3,Mi=0,nn=1,Ft=2,Yi=0,nr=1,bu=2,wu=3,Tu=4,Dh=5,us=100,Uh=101,Nh=102,Fh=103,Oh=104,zh=200,kh=201,Bh=202,Hh=203,Vc=204,Gc=205,Vh=206,Gh=207,Wh=208,Xh=209,$h=210,qh=211,Yh=212,jh=213,Kh=214,Wc=0,Xc=1,$c=2,ur=3,qc=4,Yc=5,jc=6,Kc=7,Bl=0,Zh=1,Jh=2,ji=0,Qh=1,ep=2,tp=3,np=4,ip=5,sp=6,rp=7,Eu="attached",op="detached",xf=300,dr=301,fr=302,Zc=303,Jc=304,Ca=306,Si=1e3,Wi=1001,_a=1002,ln=1003,vf=1004,Xr=1005,tn=1006,Yr=1007,$n=1008,oi=1009,yf=1010,Mf=1011,to=1012,Hl=1013,_s=1014,qn=1015,ho=1016,Vl=1017,Gl=1018,no=1020,Sf=35902,bf=35899,wf=1021,Tf=1022,Ln=1023,io=1026,so=1027,Pa=1028,Wl=1029,Ef=1030,Xl=1031,$l=1033,ca=33776,la=33777,ua=33778,da=33779,Qc=35840,el=35841,tl=35842,nl=35843,il=36196,sl=37492,rl=37496,ol=37808,al=37809,cl=37810,ll=37811,ul=37812,dl=37813,fl=37814,hl=37815,pl=37816,ml=37817,gl=37818,_l=37819,xl=37820,vl=37821,yl=36492,Ml=36494,Sl=36495,bl=36283,wl=36284,Tl=36285,El=36286,ro=2300,oo=2301,Xa=2302,Au=2400,Ru=2401,Cu=2402,ap=2500,cp=0,Af=1,Al=2,lp=3200,Rf=3201,ql=0,up=1,Hi="",Tt="srgb",un="srgb-linear",xa="linear",yt="srgb",Ps=7680,Pu=519,dp=512,fp=513,hp=514,Cf=515,pp=516,mp=517,gp=518,_p=519,Rl=35044,Yn=35048,Lu="300 es",ri=2e3,va=2001;class Mr{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const s=n[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}}const Zt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Iu=1234567;const jr=Math.PI/180,hr=180/Math.PI;function jn(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Zt[i&255]+Zt[i>>8&255]+Zt[i>>16&255]+Zt[i>>24&255]+"-"+Zt[e&255]+Zt[e>>8&255]+"-"+Zt[e>>16&15|64]+Zt[e>>24&255]+"-"+Zt[t&63|128]+Zt[t>>8&255]+"-"+Zt[t>>16&255]+Zt[t>>24&255]+Zt[n&255]+Zt[n>>8&255]+Zt[n>>16&255]+Zt[n>>24&255]).toLowerCase()}function st(i,e,t){return Math.max(e,Math.min(t,i))}function Yl(i,e){return(i%e+e)%e}function xp(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function vp(i,e,t){return i!==e?(t-i)/(e-i):0}function Kr(i,e,t){return(1-t)*i+t*e}function yp(i,e,t,n){return Kr(i,e,1-Math.exp(-t*n))}function Mp(i,e=1){return e-Math.abs(Yl(i,e*2)-e)}function Sp(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function bp(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function wp(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Tp(i,e){return i+Math.random()*(e-i)}function Ep(i){return i*(.5-Math.random())}function Ap(i){i!==void 0&&(Iu=i);let e=Iu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Rp(i){return i*jr}function Cp(i){return i*hr}function Pp(i){return(i&i-1)===0&&i!==0}function Lp(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Ip(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Dp(i,e,t,n,s){const r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),f=o((e+n)/2),u=r((e-n)/2),d=o((e-n)/2),h=r((n-e)/2),g=o((n-e)/2);switch(s){case"XYX":i.set(a*f,c*u,c*d,a*l);break;case"YZY":i.set(c*d,a*f,c*u,a*l);break;case"ZXZ":i.set(c*u,c*d,a*f,a*l);break;case"XZX":i.set(a*f,c*g,c*h,a*l);break;case"YXY":i.set(c*h,a*f,c*g,a*l);break;case"ZYZ":i.set(c*g,c*h,a*f,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Wn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function gt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const wi={DEG2RAD:jr,RAD2DEG:hr,generateUUID:jn,clamp:st,euclideanModulo:Yl,mapLinear:xp,inverseLerp:vp,lerp:Kr,damp:yp,pingpong:Mp,smoothstep:Sp,smootherstep:bp,randInt:wp,randFloat:Tp,randFloatSpread:Ep,seededRandom:Ap,degToRad:Rp,radToDeg:Cp,isPowerOfTwo:Pp,ceilPowerOfTwo:Lp,floorPowerOfTwo:Ip,setQuaternionFromProperEuler:Dp,normalize:gt,denormalize:Wn};class ke{constructor(e=0,t=0){ke.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(st(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(st(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class sn{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let c=n[s+0],l=n[s+1],f=n[s+2],u=n[s+3];const d=r[o+0],h=r[o+1],g=r[o+2],_=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=f,e[t+3]=u;return}if(a===1){e[t+0]=d,e[t+1]=h,e[t+2]=g,e[t+3]=_;return}if(u!==_||c!==d||l!==h||f!==g){let m=1-a;const p=c*d+l*h+f*g+u*_,y=p>=0?1:-1,v=1-p*p;if(v>Number.EPSILON){const S=Math.sqrt(v),M=Math.atan2(S,p*y);m=Math.sin(m*M)/S,a=Math.sin(a*M)/S}const x=a*y;if(c=c*m+d*x,l=l*m+h*x,f=f*m+g*x,u=u*m+_*x,m===1-a){const S=1/Math.sqrt(c*c+l*l+f*f+u*u);c*=S,l*=S,f*=S,u*=S}}e[t]=c,e[t+1]=l,e[t+2]=f,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){const a=n[s],c=n[s+1],l=n[s+2],f=n[s+3],u=r[o],d=r[o+1],h=r[o+2],g=r[o+3];return e[t]=a*g+f*u+c*h-l*d,e[t+1]=c*g+f*d+l*u-a*h,e[t+2]=l*g+f*h+a*d-c*u,e[t+3]=f*g-a*u-c*d-l*h,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),f=a(s/2),u=a(r/2),d=c(n/2),h=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=d*f*u+l*h*g,this._y=l*h*u-d*f*g,this._z=l*f*g+d*h*u,this._w=l*f*u-d*h*g;break;case"YXZ":this._x=d*f*u+l*h*g,this._y=l*h*u-d*f*g,this._z=l*f*g-d*h*u,this._w=l*f*u+d*h*g;break;case"ZXY":this._x=d*f*u-l*h*g,this._y=l*h*u+d*f*g,this._z=l*f*g+d*h*u,this._w=l*f*u-d*h*g;break;case"ZYX":this._x=d*f*u-l*h*g,this._y=l*h*u+d*f*g,this._z=l*f*g-d*h*u,this._w=l*f*u+d*h*g;break;case"YZX":this._x=d*f*u+l*h*g,this._y=l*h*u+d*f*g,this._z=l*f*g-d*h*u,this._w=l*f*u-d*h*g;break;case"XZY":this._x=d*f*u-l*h*g,this._y=l*h*u-d*f*g,this._z=l*f*g+d*h*u,this._w=l*f*u+d*h*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],f=t[6],u=t[10],d=n+a+u;if(d>0){const h=.5/Math.sqrt(d+1);this._w=.25/h,this._x=(f-c)*h,this._y=(r-l)*h,this._z=(o-s)*h}else if(n>a&&n>u){const h=2*Math.sqrt(1+n-a-u);this._w=(f-c)/h,this._x=.25*h,this._y=(s+o)/h,this._z=(r+l)/h}else if(a>u){const h=2*Math.sqrt(1+a-n-u);this._w=(r-l)/h,this._x=(s+o)/h,this._y=.25*h,this._z=(c+f)/h}else{const h=2*Math.sqrt(1+u-n-a);this._w=(o-s)/h,this._x=(r+l)/h,this._y=(c+f)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(st(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,f=t._w;return this._x=n*f+o*a+s*l-r*c,this._y=s*f+o*c+r*a-n*l,this._z=r*f+o*l+n*c-s*a,this._w=o*f-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,s=this._y,r=this._z,o=this._w;let a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;const c=1-a*a;if(c<=Number.EPSILON){const h=1-t;return this._w=h*o+t*this._w,this._x=h*n+t*this._x,this._y=h*s+t*this._y,this._z=h*r+t*this._z,this.normalize(),this}const l=Math.sqrt(c),f=Math.atan2(l,a),u=Math.sin((1-t)*f)/l,d=Math.sin(t*f)/l;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class z{constructor(e=0,t=0,n=0){z.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Du.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Du.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*n),f=2*(a*t-r*s),u=2*(r*n-o*t);return this.x=t+c*l+o*u-a*f,this.y=n+c*f+a*l-r*u,this.z=s+c*u+r*f-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this.z=st(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this.z=st(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(st(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return $a.copy(this).projectOnVector(e),this.sub($a)}reflect(e){return this.sub($a.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(st(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const $a=new z,Du=new sn;class tt{constructor(e,t,n,s,r,o,a,c,l){tt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l)}set(e,t,n,s,r,o,a,c,l){const f=this.elements;return f[0]=e,f[1]=s,f[2]=a,f[3]=t,f[4]=r,f[5]=c,f[6]=n,f[7]=o,f[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],f=n[4],u=n[7],d=n[2],h=n[5],g=n[8],_=s[0],m=s[3],p=s[6],y=s[1],v=s[4],x=s[7],S=s[2],M=s[5],T=s[8];return r[0]=o*_+a*y+c*S,r[3]=o*m+a*v+c*M,r[6]=o*p+a*x+c*T,r[1]=l*_+f*y+u*S,r[4]=l*m+f*v+u*M,r[7]=l*p+f*x+u*T,r[2]=d*_+h*y+g*S,r[5]=d*m+h*v+g*M,r[8]=d*p+h*x+g*T,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],f=e[8];return t*o*f-t*a*l-n*r*f+n*a*c+s*r*l-s*o*c}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],f=e[8],u=f*o-a*l,d=a*c-f*r,h=l*r-o*c,g=t*u+n*d+s*h;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return e[0]=u*_,e[1]=(s*l-f*n)*_,e[2]=(a*n-s*o)*_,e[3]=d*_,e[4]=(f*t-s*c)*_,e[5]=(s*r-a*t)*_,e[6]=h*_,e[7]=(n*c-l*t)*_,e[8]=(o*t-n*r)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(qa.makeScale(e,t)),this}rotate(e){return this.premultiply(qa.makeRotation(-e)),this}translate(e,t){return this.premultiply(qa.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const qa=new tt;function Pf(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function ao(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Up(){const i=ao("canvas");return i.style.display="block",i}const Uu={};function co(i){i in Uu||(Uu[i]=!0,console.warn(i))}function Np(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}const Nu=new tt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Fu=new tt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Fp(){const i={enabled:!0,workingColorSpace:un,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===yt&&(s.r=vi(s.r),s.g=vi(s.g),s.b=vi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===yt&&(s.r=ir(s.r),s.g=ir(s.g),s.b=ir(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Hi?xa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return co("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return co("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[un]:{primaries:e,whitePoint:n,transfer:xa,toXYZ:Nu,fromXYZ:Fu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Tt},outputColorSpaceConfig:{drawingBufferColorSpace:Tt}},[Tt]:{primaries:e,whitePoint:n,transfer:yt,toXYZ:Nu,fromXYZ:Fu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Tt}}}),i}const dt=Fp();function vi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ir(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Ls;class Op{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ls===void 0&&(Ls=ao("canvas")),Ls.width=e.width,Ls.height=e.height;const s=Ls.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Ls}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=ao("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=vi(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(vi(t[n]/255)*255):t[n]=vi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let zp=0;class jl{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:zp++}),this.uuid=jn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Ya(s[o].image)):r.push(Ya(s[o]))}else r=Ya(s);n.url=r}return t||(e.images[this.uuid]=n),n}}function Ya(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Op.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let kp=0;const ja=new z;class zt extends Mr{constructor(e=zt.DEFAULT_IMAGE,t=zt.DEFAULT_MAPPING,n=Wi,s=Wi,r=tn,o=$n,a=Ln,c=oi,l=zt.DEFAULT_ANISOTROPY,f=Hi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:kp++}),this.uuid=jn(),this.name="",this.source=new jl(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new ke(0,0),this.repeat=new ke(1,1),this.center=new ke(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new tt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(ja).x}get height(){return this.source.getSize(ja).y}get depth(){return this.source.getSize(ja).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==xf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Si:e.x=e.x-Math.floor(e.x);break;case Wi:e.x=e.x<0?0:1;break;case _a:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Si:e.y=e.y-Math.floor(e.y);break;case Wi:e.y=e.y<0?0:1;break;case _a:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}zt.DEFAULT_IMAGE=null;zt.DEFAULT_MAPPING=xf;zt.DEFAULT_ANISOTROPY=1;class at{constructor(e=0,t=0,n=0,s=1){at.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r;const c=e.elements,l=c[0],f=c[4],u=c[8],d=c[1],h=c[5],g=c[9],_=c[2],m=c[6],p=c[10];if(Math.abs(f-d)<.01&&Math.abs(u-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(f+d)<.1&&Math.abs(u+_)<.1&&Math.abs(g+m)<.1&&Math.abs(l+h+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const v=(l+1)/2,x=(h+1)/2,S=(p+1)/2,M=(f+d)/4,T=(u+_)/4,A=(g+m)/4;return v>x&&v>S?v<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(v),s=M/n,r=T/n):x>S?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=M/s,r=A/s):S<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),n=T/r,s=A/r),this.set(n,s,r,t),this}let y=Math.sqrt((m-g)*(m-g)+(u-_)*(u-_)+(d-f)*(d-f));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(u-_)/y,this.z=(d-f)/y,this.w=Math.acos((l+h+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this.z=st(this.z,e.z,t.z),this.w=st(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this.z=st(this.z,e,t),this.w=st(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(st(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Bp extends Mr{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:tn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new at(0,0,e,t),this.scissorTest=!1,this.viewport=new at(0,0,e,t);const s={width:e,height:t,depth:n.depth},r=new zt(s);this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){const t={minFilter:tn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new jl(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class xs extends Bp{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Lf extends zt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=ln,this.minFilter=ln,this.wrapR=Wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Hp extends zt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=ln,this.minFilter=ln,this.wrapR=Wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ti{constructor(e=new z(1/0,1/0,1/0),t=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(On.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(On.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=On.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,On):On.fromBufferAttribute(r,o),On.applyMatrix4(e.matrixWorld),this.expandByPoint(On);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),bo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),bo.copy(n.boundingBox)),bo.applyMatrix4(e.matrixWorld),this.union(bo)}const s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,On),On.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Er),wo.subVectors(this.max,Er),Is.subVectors(e.a,Er),Ds.subVectors(e.b,Er),Us.subVectors(e.c,Er),Pi.subVectors(Ds,Is),Li.subVectors(Us,Ds),Ji.subVectors(Is,Us);let t=[0,-Pi.z,Pi.y,0,-Li.z,Li.y,0,-Ji.z,Ji.y,Pi.z,0,-Pi.x,Li.z,0,-Li.x,Ji.z,0,-Ji.x,-Pi.y,Pi.x,0,-Li.y,Li.x,0,-Ji.y,Ji.x,0];return!Ka(t,Is,Ds,Us,wo)||(t=[1,0,0,0,1,0,0,0,1],!Ka(t,Is,Ds,Us,wo))?!1:(To.crossVectors(Pi,Li),t=[To.x,To.y,To.z],Ka(t,Is,Ds,Us,wo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,On).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(On).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ui[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ui[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ui[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ui[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ui[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ui[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ui[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ui[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ui),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const ui=[new z,new z,new z,new z,new z,new z,new z,new z],On=new z,bo=new Ti,Is=new z,Ds=new z,Us=new z,Pi=new z,Li=new z,Ji=new z,Er=new z,wo=new z,To=new z,Qi=new z;function Ka(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Qi.fromArray(i,r);const a=s.x*Math.abs(Qi.x)+s.y*Math.abs(Qi.y)+s.z*Math.abs(Qi.z),c=e.dot(Qi),l=t.dot(Qi),f=n.dot(Qi);if(Math.max(-Math.max(c,l,f),Math.min(c,l,f))>a)return!1}return!0}const Vp=new Ti,Ar=new z,Za=new z;class Nn{constructor(e=new z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):Vp.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ar.subVectors(e,this.center);const t=Ar.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Ar,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Za.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ar.copy(e.center).add(Za)),this.expandByPoint(Ar.copy(e.center).sub(Za))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const di=new z,Ja=new z,Eo=new z,Ii=new z,Qa=new z,Ao=new z,ec=new z;class La{constructor(e=new z,t=new z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,di)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=di.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(di.copy(this.origin).addScaledVector(this.direction,t),di.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Ja.copy(e).add(t).multiplyScalar(.5),Eo.copy(t).sub(e).normalize(),Ii.copy(this.origin).sub(Ja);const r=e.distanceTo(t)*.5,o=-this.direction.dot(Eo),a=Ii.dot(this.direction),c=-Ii.dot(Eo),l=Ii.lengthSq(),f=Math.abs(1-o*o);let u,d,h,g;if(f>0)if(u=o*c-a,d=o*a-c,g=r*f,u>=0)if(d>=-g)if(d<=g){const _=1/f;u*=_,d*=_,h=u*(u+o*d+2*a)+d*(o*u+d+2*c)+l}else d=r,u=Math.max(0,-(o*d+a)),h=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(o*d+a)),h=-u*u+d*(d+2*c)+l;else d<=-g?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-c),r),h=-u*u+d*(d+2*c)+l):d<=g?(u=0,d=Math.min(Math.max(-r,-c),r),h=d*(d+2*c)+l):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-c),r),h=-u*u+d*(d+2*c)+l);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),h=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Ja).addScaledVector(Eo,d),h}intersectSphere(e,t){di.subVectors(e.center,this.origin);const n=di.dot(this.direction),s=di.dot(di)-n*n,r=e.radius*e.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,c;const l=1/this.direction.x,f=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,s=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,s=(e.min.x-d.x)*l),f>=0?(r=(e.min.y-d.y)*f,o=(e.max.y-d.y)*f):(r=(e.max.y-d.y)*f,o=(e.min.y-d.y)*f),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-d.z)*u,c=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,c=(e.min.z-d.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,di)!==null}intersectTriangle(e,t,n,s,r){Qa.subVectors(t,e),Ao.subVectors(n,e),ec.crossVectors(Qa,Ao);let o=this.direction.dot(ec),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ii.subVectors(this.origin,e);const c=a*this.direction.dot(Ao.crossVectors(Ii,Ao));if(c<0)return null;const l=a*this.direction.dot(Qa.cross(Ii));if(l<0||c+l>o)return null;const f=-a*Ii.dot(ec);return f<0?null:this.at(f/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ze{constructor(e,t,n,s,r,o,a,c,l,f,u,d,h,g,_,m){Ze.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l,f,u,d,h,g,_,m)}set(e,t,n,s,r,o,a,c,l,f,u,d,h,g,_,m){const p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=f,p[10]=u,p[14]=d,p[3]=h,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ze().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,s=1/Ns.setFromMatrixColumn(e,0).length(),r=1/Ns.setFromMatrixColumn(e,1).length(),o=1/Ns.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),f=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){const d=o*f,h=o*u,g=a*f,_=a*u;t[0]=c*f,t[4]=-c*u,t[8]=l,t[1]=h+g*l,t[5]=d-_*l,t[9]=-a*c,t[2]=_-d*l,t[6]=g+h*l,t[10]=o*c}else if(e.order==="YXZ"){const d=c*f,h=c*u,g=l*f,_=l*u;t[0]=d+_*a,t[4]=g*a-h,t[8]=o*l,t[1]=o*u,t[5]=o*f,t[9]=-a,t[2]=h*a-g,t[6]=_+d*a,t[10]=o*c}else if(e.order==="ZXY"){const d=c*f,h=c*u,g=l*f,_=l*u;t[0]=d-_*a,t[4]=-o*u,t[8]=g+h*a,t[1]=h+g*a,t[5]=o*f,t[9]=_-d*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){const d=o*f,h=o*u,g=a*f,_=a*u;t[0]=c*f,t[4]=g*l-h,t[8]=d*l+_,t[1]=c*u,t[5]=_*l+d,t[9]=h*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){const d=o*c,h=o*l,g=a*c,_=a*l;t[0]=c*f,t[4]=_-d*u,t[8]=g*u+h,t[1]=u,t[5]=o*f,t[9]=-a*f,t[2]=-l*f,t[6]=h*u+g,t[10]=d-_*u}else if(e.order==="XZY"){const d=o*c,h=o*l,g=a*c,_=a*l;t[0]=c*f,t[4]=-u,t[8]=l*f,t[1]=d*u+_,t[5]=o*f,t[9]=h*u-g,t[2]=g*u-h,t[6]=a*f,t[10]=_*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Gp,e,Wp)}lookAt(e,t,n){const s=this.elements;return _n.subVectors(e,t),_n.lengthSq()===0&&(_n.z=1),_n.normalize(),Di.crossVectors(n,_n),Di.lengthSq()===0&&(Math.abs(n.z)===1?_n.x+=1e-4:_n.z+=1e-4,_n.normalize(),Di.crossVectors(n,_n)),Di.normalize(),Ro.crossVectors(_n,Di),s[0]=Di.x,s[4]=Ro.x,s[8]=_n.x,s[1]=Di.y,s[5]=Ro.y,s[9]=_n.y,s[2]=Di.z,s[6]=Ro.z,s[10]=_n.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],f=n[1],u=n[5],d=n[9],h=n[13],g=n[2],_=n[6],m=n[10],p=n[14],y=n[3],v=n[7],x=n[11],S=n[15],M=s[0],T=s[4],A=s[8],b=s[12],w=s[1],R=s[5],D=s[9],L=s[13],N=s[2],U=s[6],F=s[10],X=s[14],O=s[3],ne=s[7],j=s[11],G=s[15];return r[0]=o*M+a*w+c*N+l*O,r[4]=o*T+a*R+c*U+l*ne,r[8]=o*A+a*D+c*F+l*j,r[12]=o*b+a*L+c*X+l*G,r[1]=f*M+u*w+d*N+h*O,r[5]=f*T+u*R+d*U+h*ne,r[9]=f*A+u*D+d*F+h*j,r[13]=f*b+u*L+d*X+h*G,r[2]=g*M+_*w+m*N+p*O,r[6]=g*T+_*R+m*U+p*ne,r[10]=g*A+_*D+m*F+p*j,r[14]=g*b+_*L+m*X+p*G,r[3]=y*M+v*w+x*N+S*O,r[7]=y*T+v*R+x*U+S*ne,r[11]=y*A+v*D+x*F+S*j,r[15]=y*b+v*L+x*X+S*G,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],f=e[2],u=e[6],d=e[10],h=e[14],g=e[3],_=e[7],m=e[11],p=e[15];return g*(+r*c*u-s*l*u-r*a*d+n*l*d+s*a*h-n*c*h)+_*(+t*c*h-t*l*d+r*o*d-s*o*h+s*l*f-r*c*f)+m*(+t*l*u-t*a*h-r*o*u+n*o*h+r*a*f-n*l*f)+p*(-s*a*f-t*c*u+t*a*d+s*o*u-n*o*d+n*c*f)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],f=e[8],u=e[9],d=e[10],h=e[11],g=e[12],_=e[13],m=e[14],p=e[15],y=u*m*l-_*d*l+_*c*h-a*m*h-u*c*p+a*d*p,v=g*d*l-f*m*l-g*c*h+o*m*h+f*c*p-o*d*p,x=f*_*l-g*u*l+g*a*h-o*_*h-f*a*p+o*u*p,S=g*u*c-f*_*c-g*a*d+o*_*d+f*a*m-o*u*m,M=t*y+n*v+s*x+r*S;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const T=1/M;return e[0]=y*T,e[1]=(_*d*r-u*m*r-_*s*h+n*m*h+u*s*p-n*d*p)*T,e[2]=(a*m*r-_*c*r+_*s*l-n*m*l-a*s*p+n*c*p)*T,e[3]=(u*c*r-a*d*r-u*s*l+n*d*l+a*s*h-n*c*h)*T,e[4]=v*T,e[5]=(f*m*r-g*d*r+g*s*h-t*m*h-f*s*p+t*d*p)*T,e[6]=(g*c*r-o*m*r-g*s*l+t*m*l+o*s*p-t*c*p)*T,e[7]=(o*d*r-f*c*r+f*s*l-t*d*l-o*s*h+t*c*h)*T,e[8]=x*T,e[9]=(g*u*r-f*_*r-g*n*h+t*_*h+f*n*p-t*u*p)*T,e[10]=(o*_*r-g*a*r+g*n*l-t*_*l-o*n*p+t*a*p)*T,e[11]=(f*a*r-o*u*r-f*n*l+t*u*l+o*n*h-t*a*h)*T,e[12]=S*T,e[13]=(f*_*s-g*u*s+g*n*d-t*_*d-f*n*m+t*u*m)*T,e[14]=(g*a*s-o*_*s-g*n*c+t*_*c+o*n*m-t*a*m)*T,e[15]=(o*u*s-f*a*s+f*n*c-t*u*c-o*n*d+t*a*d)*T,this}scale(e){const t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,f=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,f*a+n,f*c-s*o,0,l*c-s*a,f*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,f=o+o,u=a+a,d=r*l,h=r*f,g=r*u,_=o*f,m=o*u,p=a*u,y=c*l,v=c*f,x=c*u,S=n.x,M=n.y,T=n.z;return s[0]=(1-(_+p))*S,s[1]=(h+x)*S,s[2]=(g-v)*S,s[3]=0,s[4]=(h-x)*M,s[5]=(1-(d+p))*M,s[6]=(m+y)*M,s[7]=0,s[8]=(g+v)*T,s[9]=(m-y)*T,s[10]=(1-(d+_))*T,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;let r=Ns.set(s[0],s[1],s[2]).length();const o=Ns.set(s[4],s[5],s[6]).length(),a=Ns.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],zn.copy(this);const l=1/r,f=1/o,u=1/a;return zn.elements[0]*=l,zn.elements[1]*=l,zn.elements[2]*=l,zn.elements[4]*=f,zn.elements[5]*=f,zn.elements[6]*=f,zn.elements[8]*=u,zn.elements[9]*=u,zn.elements[10]*=u,t.setFromRotationMatrix(zn),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=ri,c=!1){const l=this.elements,f=2*r/(t-e),u=2*r/(n-s),d=(t+e)/(t-e),h=(n+s)/(n-s);let g,_;if(c)g=r/(o-r),_=o*r/(o-r);else if(a===ri)g=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===va)g=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=f,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=h,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=ri,c=!1){const l=this.elements,f=2/(t-e),u=2/(n-s),d=-(t+e)/(t-e),h=-(n+s)/(n-s);let g,_;if(c)g=1/(o-r),_=o/(o-r);else if(a===ri)g=-2/(o-r),_=-(o+r)/(o-r);else if(a===va)g=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=f,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=h,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const Ns=new z,zn=new Ze,Gp=new z(0,0,0),Wp=new z(1,1,1),Di=new z,Ro=new z,_n=new z,Ou=new Ze,zu=new sn;class yn{constructor(e=0,t=0,n=0,s=yn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],f=s[9],u=s[2],d=s[6],h=s[10];switch(t){case"XYZ":this._y=Math.asin(st(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-f,h),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-st(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(a,h),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(st(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,h),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-st(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,h),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(st(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-f,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,h));break;case"XZY":this._z=Math.asin(-st(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-f,h),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Ou.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ou,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return zu.setFromEuler(this),this.setFromQuaternion(zu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}yn.DEFAULT_ORDER="XYZ";class If{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Xp=0;const ku=new z,Fs=new sn,fi=new Ze,Co=new z,Rr=new z,$p=new z,qp=new sn,Bu=new z(1,0,0),Hu=new z(0,1,0),Vu=new z(0,0,1),Gu={type:"added"},Yp={type:"removed"},Os={type:"childadded",child:null},tc={type:"childremoved",child:null};class xt extends Mr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Xp++}),this.uuid=jn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=xt.DEFAULT_UP.clone();const e=new z,t=new yn,n=new sn,s=new z(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ze},normalMatrix:{value:new tt}}),this.matrix=new Ze,this.matrixWorld=new Ze,this.matrixAutoUpdate=xt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=xt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new If,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Fs.setFromAxisAngle(e,t),this.quaternion.multiply(Fs),this}rotateOnWorldAxis(e,t){return Fs.setFromAxisAngle(e,t),this.quaternion.premultiply(Fs),this}rotateX(e){return this.rotateOnAxis(Bu,e)}rotateY(e){return this.rotateOnAxis(Hu,e)}rotateZ(e){return this.rotateOnAxis(Vu,e)}translateOnAxis(e,t){return ku.copy(e).applyQuaternion(this.quaternion),this.position.add(ku.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Bu,e)}translateY(e){return this.translateOnAxis(Hu,e)}translateZ(e){return this.translateOnAxis(Vu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(fi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Co.copy(e):Co.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Rr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?fi.lookAt(Rr,Co,this.up):fi.lookAt(Co,Rr,this.up),this.quaternion.setFromRotationMatrix(fi),s&&(fi.extractRotation(s.matrixWorld),Fs.setFromRotationMatrix(fi),this.quaternion.premultiply(Fs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Gu),Os.child=e,this.dispatchEvent(Os),Os.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Yp),tc.child=e,this.dispatchEvent(tc),tc.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),fi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),fi.multiply(e.parent.matrixWorld)),e.applyMatrix4(fi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Gu),Os.child=e,this.dispatchEvent(Os),Os.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Rr,e,$p),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Rr,qp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,f=c.length;l<f;l++){const u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){const a=o(e.geometries),c=o(e.materials),l=o(e.textures),f=o(e.images),u=o(e.shapes),d=o(e.skeletons),h=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),f.length>0&&(n.images=f),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),h.length>0&&(n.animations=h),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){const c=[];for(const l in a){const f=a[l];delete f.metadata,c.push(f)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}}xt.DEFAULT_UP=new z(0,1,0);xt.DEFAULT_MATRIX_AUTO_UPDATE=!0;xt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const kn=new z,hi=new z,nc=new z,pi=new z,zs=new z,ks=new z,Wu=new z,ic=new z,sc=new z,rc=new z,oc=new at,ac=new at,cc=new at;class Pn{constructor(e=new z,t=new z,n=new z){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),kn.subVectors(e,t),s.cross(kn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){kn.subVectors(s,t),hi.subVectors(n,t),nc.subVectors(e,t);const o=kn.dot(kn),a=kn.dot(hi),c=kn.dot(nc),l=hi.dot(hi),f=hi.dot(nc),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;const d=1/u,h=(l*c-a*f)*d,g=(o*f-a*c)*d;return r.set(1-h-g,g,h)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,pi)===null?!1:pi.x>=0&&pi.y>=0&&pi.x+pi.y<=1}static getInterpolation(e,t,n,s,r,o,a,c){return this.getBarycoord(e,t,n,s,pi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,pi.x),c.addScaledVector(o,pi.y),c.addScaledVector(a,pi.z),c)}static getInterpolatedAttribute(e,t,n,s,r,o){return oc.setScalar(0),ac.setScalar(0),cc.setScalar(0),oc.fromBufferAttribute(e,t),ac.fromBufferAttribute(e,n),cc.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(oc,r.x),o.addScaledVector(ac,r.y),o.addScaledVector(cc,r.z),o}static isFrontFacing(e,t,n,s){return kn.subVectors(n,t),hi.subVectors(e,t),kn.cross(hi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return kn.subVectors(this.c,this.b),hi.subVectors(this.a,this.b),kn.cross(hi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Pn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Pn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return Pn.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return Pn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Pn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,r=this.c;let o,a;zs.subVectors(s,n),ks.subVectors(r,n),ic.subVectors(e,n);const c=zs.dot(ic),l=ks.dot(ic);if(c<=0&&l<=0)return t.copy(n);sc.subVectors(e,s);const f=zs.dot(sc),u=ks.dot(sc);if(f>=0&&u<=f)return t.copy(s);const d=c*u-f*l;if(d<=0&&c>=0&&f<=0)return o=c/(c-f),t.copy(n).addScaledVector(zs,o);rc.subVectors(e,r);const h=zs.dot(rc),g=ks.dot(rc);if(g>=0&&h<=g)return t.copy(r);const _=h*l-c*g;if(_<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(n).addScaledVector(ks,a);const m=f*g-h*u;if(m<=0&&u-f>=0&&h-g>=0)return Wu.subVectors(r,s),a=(u-f)/(u-f+(h-g)),t.copy(s).addScaledVector(Wu,a);const p=1/(m+_+d);return o=_*p,a=d*p,t.copy(n).addScaledVector(zs,o).addScaledVector(ks,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Df={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ui={h:0,s:0,l:0},Po={h:0,s:0,l:0};function lc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class Te{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Tt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,dt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=dt.workingColorSpace){return this.r=e,this.g=t,this.b=n,dt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=dt.workingColorSpace){if(e=Yl(e,1),t=st(t,0,1),n=st(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=lc(o,r,e+1/3),this.g=lc(o,r,e),this.b=lc(o,r,e-1/3)}return dt.colorSpaceToWorking(this,s),this}setStyle(e,t=Tt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Tt){const n=Df[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=vi(e.r),this.g=vi(e.g),this.b=vi(e.b),this}copyLinearToSRGB(e){return this.r=ir(e.r),this.g=ir(e.g),this.b=ir(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Tt){return dt.workingToColorSpace(Jt.copy(this),e),Math.round(st(Jt.r*255,0,255))*65536+Math.round(st(Jt.g*255,0,255))*256+Math.round(st(Jt.b*255,0,255))}getHexString(e=Tt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=dt.workingColorSpace){dt.workingToColorSpace(Jt.copy(this),t);const n=Jt.r,s=Jt.g,r=Jt.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let c,l;const f=(a+o)/2;if(a===o)c=0,l=0;else{const u=o-a;switch(l=f<=.5?u/(o+a):u/(2-o-a),o){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=f,e}getRGB(e,t=dt.workingColorSpace){return dt.workingToColorSpace(Jt.copy(this),t),e.r=Jt.r,e.g=Jt.g,e.b=Jt.b,e}getStyle(e=Tt){dt.workingToColorSpace(Jt.copy(this),e);const t=Jt.r,n=Jt.g,s=Jt.b;return e!==Tt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Ui),this.setHSL(Ui.h+e,Ui.s+t,Ui.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ui),e.getHSL(Po);const n=Kr(Ui.h,Po.h,t),s=Kr(Ui.s,Po.s,t),r=Kr(Ui.l,Po.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Jt=new Te;Te.NAMES=Df;let jp=0;class In extends Mr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:jp++}),this.uuid=jn(),this.name="",this.type="Material",this.blending=nr,this.side=Mi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Vc,this.blendDst=Gc,this.blendEquation=us,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Te(0,0,0),this.blendAlpha=0,this.depthFunc=ur,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Pu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ps,this.stencilZFail=Ps,this.stencilZPass=Ps,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==nr&&(n.blending=this.blending),this.side!==Mi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Vc&&(n.blendSrc=this.blendSrc),this.blendDst!==Gc&&(n.blendDst=this.blendDst),this.blendEquation!==us&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ur&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Pu&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ps&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ps&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ps&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const c=r[a];delete c.metadata,o.push(c)}return o}if(t){const r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Yt extends In{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Te(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yn,this.combine=Bl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Nt=new z,Lo=new ke;let Kp=0;class Ct{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Kp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Rl,this.updateRanges=[],this.gpuType=qn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Lo.fromBufferAttribute(this,t),Lo.applyMatrix3(e),this.setXY(t,Lo.x,Lo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.applyMatrix3(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.applyMatrix4(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.applyNormalMatrix(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.transformDirection(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Wn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=gt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Wn(t,this.array)),t}setX(e,t){return this.normalized&&(t=gt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Wn(t,this.array)),t}setY(e,t){return this.normalized&&(t=gt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Wn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=gt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Wn(t,this.array)),t}setW(e,t){return this.normalized&&(t=gt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=gt(t,this.array),n=gt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=gt(t,this.array),n=gt(n,this.array),s=gt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=gt(t,this.array),n=gt(n,this.array),s=gt(s,this.array),r=gt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Rl&&(e.usage=this.usage),e}}class Uf extends Ct{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Nf extends Ct{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class Ke extends Ct{constructor(e,t,n){super(new Float32Array(e),t,n)}}let Zp=0;const wn=new Ze,uc=new xt,Bs=new z,xn=new Ti,Cr=new Ti,Vt=new z;class pt extends Mr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Zp++}),this.uuid=jn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Pf(e)?Nf:Uf)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new tt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return wn.makeRotationFromQuaternion(e),this.applyMatrix4(wn),this}rotateX(e){return wn.makeRotationX(e),this.applyMatrix4(wn),this}rotateY(e){return wn.makeRotationY(e),this.applyMatrix4(wn),this}rotateZ(e){return wn.makeRotationZ(e),this.applyMatrix4(wn),this}translate(e,t,n){return wn.makeTranslation(e,t,n),this.applyMatrix4(wn),this}scale(e,t,n){return wn.makeScale(e,t,n),this.applyMatrix4(wn),this}lookAt(e){return uc.lookAt(e),uc.updateMatrix(),this.applyMatrix4(uc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Bs).negate(),this.translate(Bs.x,Bs.y,Bs.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,r=e.length;s<r;s++){const o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ke(n,3))}else{const n=Math.min(e.length,t.count);for(let s=0;s<n;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ti);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const r=t[n];xn.setFromBufferAttribute(r),this.morphTargetsRelative?(Vt.addVectors(this.boundingBox.min,xn.min),this.boundingBox.expandByPoint(Vt),Vt.addVectors(this.boundingBox.max,xn.max),this.boundingBox.expandByPoint(Vt)):(this.boundingBox.expandByPoint(xn.min),this.boundingBox.expandByPoint(xn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Nn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(e){const n=this.boundingSphere.center;if(xn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const a=t[r];Cr.setFromBufferAttribute(a),this.morphTargetsRelative?(Vt.addVectors(xn.min,Cr.min),xn.expandByPoint(Vt),Vt.addVectors(xn.max,Cr.max),xn.expandByPoint(Vt)):(xn.expandByPoint(Cr.min),xn.expandByPoint(Cr.max))}xn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Vt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Vt));if(t)for(let r=0,o=t.length;r<o;r++){const a=t[r],c=this.morphTargetsRelative;for(let l=0,f=a.count;l<f;l++)Vt.fromBufferAttribute(a,l),c&&(Bs.fromBufferAttribute(e,l),Vt.add(Bs)),s=Math.max(s,n.distanceToSquared(Vt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ct(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let A=0;A<n.count;A++)a[A]=new z,c[A]=new z;const l=new z,f=new z,u=new z,d=new ke,h=new ke,g=new ke,_=new z,m=new z;function p(A,b,w){l.fromBufferAttribute(n,A),f.fromBufferAttribute(n,b),u.fromBufferAttribute(n,w),d.fromBufferAttribute(r,A),h.fromBufferAttribute(r,b),g.fromBufferAttribute(r,w),f.sub(l),u.sub(l),h.sub(d),g.sub(d);const R=1/(h.x*g.y-g.x*h.y);isFinite(R)&&(_.copy(f).multiplyScalar(g.y).addScaledVector(u,-h.y).multiplyScalar(R),m.copy(u).multiplyScalar(h.x).addScaledVector(f,-g.x).multiplyScalar(R),a[A].add(_),a[b].add(_),a[w].add(_),c[A].add(m),c[b].add(m),c[w].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let A=0,b=y.length;A<b;++A){const w=y[A],R=w.start,D=w.count;for(let L=R,N=R+D;L<N;L+=3)p(e.getX(L+0),e.getX(L+1),e.getX(L+2))}const v=new z,x=new z,S=new z,M=new z;function T(A){S.fromBufferAttribute(s,A),M.copy(S);const b=a[A];v.copy(b),v.sub(S.multiplyScalar(S.dot(b))).normalize(),x.crossVectors(M,b);const R=x.dot(c[A])<0?-1:1;o.setXYZW(A,v.x,v.y,v.z,R)}for(let A=0,b=y.length;A<b;++A){const w=y[A],R=w.start,D=w.count;for(let L=R,N=R+D;L<N;L+=3)T(e.getX(L+0)),T(e.getX(L+1)),T(e.getX(L+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ct(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,h=n.count;d<h;d++)n.setXYZ(d,0,0,0);const s=new z,r=new z,o=new z,a=new z,c=new z,l=new z,f=new z,u=new z;if(e)for(let d=0,h=e.count;d<h;d+=3){const g=e.getX(d+0),_=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,_),o.fromBufferAttribute(t,m),f.subVectors(o,r),u.subVectors(s,r),f.cross(u),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,m),a.add(f),c.add(f),l.add(f),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,h=t.count;d<h;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),f.subVectors(o,r),u.subVectors(s,r),f.cross(u),n.setXYZ(d+0,f.x,f.y,f.z),n.setXYZ(d+1,f.x,f.y,f.z),n.setXYZ(d+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Vt.fromBufferAttribute(e,t),Vt.normalize(),e.setXYZ(t,Vt.x,Vt.y,Vt.z)}toNonIndexed(){function e(a,c){const l=a.array,f=a.itemSize,u=a.normalized,d=new l.constructor(c.length*f);let h=0,g=0;for(let _=0,m=c.length;_<m;_++){a.isInterleavedBufferAttribute?h=c[_]*a.data.stride+a.offset:h=c[_]*f;for(let p=0;p<f;p++)d[g++]=l[h++]}return new Ct(d,f,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new pt,n=this.index.array,s=this.attributes;for(const a in s){const c=s[a],l=e(c,n);t.setAttribute(a,l)}const r=this.morphAttributes;for(const a in r){const c=[],l=r[a];for(let f=0,u=l.length;f<u;f++){const d=l[f],h=e(d,n);c.push(h)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const c in n){const l=n[c];e.data.attributes[c]=l.toJSON(e.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],f=[];for(let u=0,d=l.length;u<d;u++){const h=l[u];f.push(h.toJSON(e.data))}f.length>0&&(s[c]=f,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const s=e.attributes;for(const l in s){const f=s[l];this.setAttribute(l,f.clone(t))}const r=e.morphAttributes;for(const l in r){const f=[],u=r[l];for(let d=0,h=u.length;d<h;d++)f.push(u[d].clone(t));this.morphAttributes[l]=f}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let l=0,f=o.length;l<f;l++){const u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Xu=new Ze,es=new La,Io=new Nn,$u=new z,Do=new z,Uo=new z,No=new z,dc=new z,Fo=new z,qu=new z,Oo=new z;class ot extends xt{constructor(e=new pt,t=new Yt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);const a=this.morphTargetInfluences;if(r&&a){Fo.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const f=a[c],u=r[c];f!==0&&(dc.fromBufferAttribute(u,e),o?Fo.addScaledVector(dc,f):Fo.addScaledVector(dc.sub(t),f))}t.add(Fo)}return t}raycast(e,t){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Io.copy(n.boundingSphere),Io.applyMatrix4(r),es.copy(e.ray).recast(e.near),!(Io.containsPoint(es.origin)===!1&&(es.intersectSphere(Io,$u)===null||es.origin.distanceToSquared($u)>(e.far-e.near)**2))&&(Xu.copy(r).invert(),es.copy(e.ray).applyMatrix4(Xu),!(n.boundingBox!==null&&es.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,es)))}_computeIntersections(e,t,n){let s;const r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,f=r.attributes.uv1,u=r.attributes.normal,d=r.groups,h=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){const m=d[g],p=o[m.materialIndex],y=Math.max(m.start,h.start),v=Math.min(a.count,Math.min(m.start+m.count,h.start+h.count));for(let x=y,S=v;x<S;x+=3){const M=a.getX(x),T=a.getX(x+1),A=a.getX(x+2);s=zo(this,p,e,n,l,f,u,M,T,A),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const g=Math.max(0,h.start),_=Math.min(a.count,h.start+h.count);for(let m=g,p=_;m<p;m+=3){const y=a.getX(m),v=a.getX(m+1),x=a.getX(m+2);s=zo(this,o,e,n,l,f,u,y,v,x),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){const m=d[g],p=o[m.materialIndex],y=Math.max(m.start,h.start),v=Math.min(c.count,Math.min(m.start+m.count,h.start+h.count));for(let x=y,S=v;x<S;x+=3){const M=x,T=x+1,A=x+2;s=zo(this,p,e,n,l,f,u,M,T,A),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const g=Math.max(0,h.start),_=Math.min(c.count,h.start+h.count);for(let m=g,p=_;m<p;m+=3){const y=m,v=m+1,x=m+2;s=zo(this,o,e,n,l,f,u,y,v,x),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}}function Jp(i,e,t,n,s,r,o,a){let c;if(e.side===nn?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,e.side===Mi,a),c===null)return null;Oo.copy(a),Oo.applyMatrix4(i.matrixWorld);const l=t.ray.origin.distanceTo(Oo);return l<t.near||l>t.far?null:{distance:l,point:Oo.clone(),object:i}}function zo(i,e,t,n,s,r,o,a,c,l){i.getVertexPosition(a,Do),i.getVertexPosition(c,Uo),i.getVertexPosition(l,No);const f=Jp(i,e,t,n,Do,Uo,No,qu);if(f){const u=new z;Pn.getBarycoord(qu,Do,Uo,No,u),s&&(f.uv=Pn.getInterpolatedAttribute(s,a,c,l,u,new ke)),r&&(f.uv1=Pn.getInterpolatedAttribute(r,a,c,l,u,new ke)),o&&(f.normal=Pn.getInterpolatedAttribute(o,a,c,l,u,new z),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));const d={a,b:c,c:l,normal:new z,materialIndex:0};Pn.getNormal(Do,Uo,No,d.normal),f.face=d,f.barycoord=u}return f}class bi extends pt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const c=[],l=[],f=[],u=[];let d=0,h=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Ke(l,3)),this.setAttribute("normal",new Ke(f,3)),this.setAttribute("uv",new Ke(u,2));function g(_,m,p,y,v,x,S,M,T,A,b){const w=x/T,R=S/A,D=x/2,L=S/2,N=M/2,U=T+1,F=A+1;let X=0,O=0;const ne=new z;for(let j=0;j<F;j++){const G=j*R-L;for(let K=0;K<U;K++){const oe=K*w-D;ne[_]=oe*y,ne[m]=G*v,ne[p]=N,l.push(ne.x,ne.y,ne.z),ne[_]=0,ne[m]=0,ne[p]=M>0?1:-1,f.push(ne.x,ne.y,ne.z),u.push(K/T),u.push(1-j/A),X+=1}}for(let j=0;j<A;j++)for(let G=0;G<T;G++){const K=d+G+U*j,oe=d+G+U*(j+1),_e=d+(G+1)+U*(j+1),de=d+(G+1)+U*j;c.push(K,oe,de),c.push(oe,_e,de),O+=6}a.addGroup(h,O,b),h+=O,d+=X}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new bi(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function pr(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function an(i){const e={};for(let t=0;t<i.length;t++){const n=pr(i[t]);for(const s in n)e[s]=n[s]}return e}function Qp(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Ff(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:dt.workingColorSpace}const em={clone:pr,merge:an};var tm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,nm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Mn extends In{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=tm,this.fragmentShader=nm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=pr(e.uniforms),this.uniformsGroups=Qp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class Of extends xt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ze,this.projectionMatrix=new Ze,this.projectionMatrixInverse=new Ze,this.coordinateSystem=ri,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Ni=new z,Yu=new ke,ju=new ke;class cn extends Of{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=hr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(jr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return hr*2*Math.atan(Math.tan(jr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ni.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ni.x,Ni.y).multiplyScalar(-e/Ni.z),Ni.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ni.x,Ni.y).multiplyScalar(-e/Ni.z)}getViewSize(e,t){return this.getViewBounds(e,Yu,ju),t.subVectors(ju,Yu)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(jr*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}const a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Hs=-90,Vs=1;class im extends xt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new cn(Hs,Vs,e,t);s.layers=this.layers,this.add(s);const r=new cn(Hs,Vs,e,t);r.layers=this.layers,this.add(r);const o=new cn(Hs,Vs,e,t);o.layers=this.layers,this.add(o);const a=new cn(Hs,Vs,e,t);a.layers=this.layers,this.add(a);const c=new cn(Hs,Vs,e,t);c.layers=this.layers,this.add(c);const l=new cn(Hs,Vs,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,c]=t;for(const l of t)this.remove(l);if(e===ri)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===va)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,c,l,f]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),h=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,s),e.render(t,f),e.setRenderTarget(u,d,h),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class zf extends zt{constructor(e=[],t=dr,n,s,r,o,a,c,l,f){super(e,t,n,s,r,o,a,c,l,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class sm extends xs{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new zf(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new bi(5,5,5),r=new Mn({name:"CubemapFromEquirect",uniforms:pr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:nn,blending:Yi});r.uniforms.tEquirect.value=t;const o=new ot(s,r),a=t.minFilter;return t.minFilter===$n&&(t.minFilter=tn),new im(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){const r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}}class It extends xt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const rm={type:"move"};class fc{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new It,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new It,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new It,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(const _ of e.hand.values()){const m=t.getJointPose(_,n),p=this._getHandJoint(l,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const f=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=f.position.distanceTo(u.position),h=.02,g=.005;l.inputState.pinching&&d>h+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=h-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(rm)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new It;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}class Kl{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Te(e),this.near=t,this.far=n}clone(){return new Kl(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class om extends xt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new yn,this.environmentIntensity=1,this.environmentRotation=new yn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class kf{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Rl,this.updateRanges=[],this.version=0,this.uuid=jn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=jn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=jn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const on=new z;class lo{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)on.fromBufferAttribute(this,t),on.applyMatrix4(e),this.setXYZ(t,on.x,on.y,on.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)on.fromBufferAttribute(this,t),on.applyNormalMatrix(e),this.setXYZ(t,on.x,on.y,on.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)on.fromBufferAttribute(this,t),on.transformDirection(e),this.setXYZ(t,on.x,on.y,on.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Wn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=gt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=gt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=gt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=gt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=gt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Wn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Wn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Wn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Wn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=gt(t,this.array),n=gt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=gt(t,this.array),n=gt(n,this.array),s=gt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=gt(t,this.array),n=gt(n,this.array),s=gt(s,this.array),r=gt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Ct(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new lo(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Bf extends In{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Te(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let Gs;const Pr=new z,Ws=new z,Xs=new z,$s=new ke,Lr=new ke,Hf=new Ze,ko=new z,Ir=new z,Bo=new z,Ku=new ke,hc=new ke,Zu=new ke;class am extends xt{constructor(e=new Bf){if(super(),this.isSprite=!0,this.type="Sprite",Gs===void 0){Gs=new pt;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new kf(t,5);Gs.setIndex([0,1,2,0,2,3]),Gs.setAttribute("position",new lo(n,3,0,!1)),Gs.setAttribute("uv",new lo(n,2,3,!1))}this.geometry=Gs,this.material=e,this.center=new ke(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ws.setFromMatrixScale(this.matrixWorld),Hf.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Xs.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ws.multiplyScalar(-Xs.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const o=this.center;Ho(ko.set(-.5,-.5,0),Xs,o,Ws,s,r),Ho(Ir.set(.5,-.5,0),Xs,o,Ws,s,r),Ho(Bo.set(.5,.5,0),Xs,o,Ws,s,r),Ku.set(0,0),hc.set(1,0),Zu.set(1,1);let a=e.ray.intersectTriangle(ko,Ir,Bo,!1,Pr);if(a===null&&(Ho(Ir.set(-.5,.5,0),Xs,o,Ws,s,r),hc.set(0,1),a=e.ray.intersectTriangle(ko,Bo,Ir,!1,Pr),a===null))return;const c=e.ray.origin.distanceTo(Pr);c<e.near||c>e.far||t.push({distance:c,point:Pr.clone(),uv:Pn.getInterpolation(Pr,ko,Ir,Bo,Ku,hc,Zu,new ke),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function Ho(i,e,t,n,s,r){$s.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(Lr.x=r*$s.x-s*$s.y,Lr.y=s*$s.x+r*$s.y):Lr.copy($s),i.copy(e),i.x+=Lr.x,i.y+=Lr.y,i.applyMatrix4(Hf)}const Ju=new z,Qu=new at,ed=new at,cm=new z,td=new Ze,Vo=new z,pc=new Nn,nd=new Ze,mc=new La;class lm extends ot{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Eu,this.bindMatrix=new Ze,this.bindMatrixInverse=new Ze,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Ti),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Vo),this.boundingBox.expandByPoint(Vo)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Nn),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Vo),this.boundingSphere.expandByPoint(Vo)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){const n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),pc.copy(this.boundingSphere),pc.applyMatrix4(s),e.ray.intersectsSphere(pc)!==!1&&(nd.copy(s).invert(),mc.copy(e.ray).applyMatrix4(nd),!(this.boundingBox!==null&&mc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,mc)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new at,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);const r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Eu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===op?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,s=this.geometry;Qu.fromBufferAttribute(s.attributes.skinIndex,e),ed.fromBufferAttribute(s.attributes.skinWeight,e),Ju.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){const o=ed.getComponent(r);if(o!==0){const a=Qu.getComponent(r);td.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(cm.copy(Ju).applyMatrix4(td),o)}}return t.applyMatrix4(this.bindMatrixInverse)}}class Vf extends xt{constructor(){super(),this.isBone=!0,this.type="Bone"}}class po extends zt{constructor(e=null,t=1,n=1,s,r,o,a,c,l=ln,f=ln,u,d){super(null,o,a,c,l,f,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const id=new Ze,um=new Ze;class Zl{constructor(e=[],t=[]){this.uuid=jn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Ze)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new Ze;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){const a=e[r]?e[r].matrixWorld:um;id.multiplyMatrices(a,t[r]),id.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new Zl(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new po(t,e,e,Ln,qn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){const r=e.bones[n];let o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new Vf),this.bones.push(o),this.boneInverses.push(new Ze().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){const o=t[s];e.bones.push(o.uuid);const a=n[s];e.boneInverses.push(a.toArray())}return e}}class mr extends Ct{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const qs=new Ze,sd=new Ze,Go=[],rd=new Ti,dm=new Ze,Dr=new ot,Ur=new Nn;class Kn extends ot{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new mr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,dm)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ti),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,qs),rd.copy(e.boundingBox).applyMatrix4(qs),this.boundingBox.union(rd)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Nn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,qs),Ur.copy(e.boundingSphere).applyMatrix4(qs),this.boundingSphere.union(Ur)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){const n=this.matrixWorld,s=this.count;if(Dr.geometry=this.geometry,Dr.material=this.material,Dr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ur.copy(this.boundingSphere),Ur.applyMatrix4(n),e.ray.intersectsSphere(Ur)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,qs),sd.multiplyMatrices(n,qs),Dr.matrixWorld=sd,Dr.raycast(e,Go);for(let o=0,a=Go.length;o<a;o++){const c=Go[o];c.instanceId=r,c.object=this,t.push(c)}Go.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new mr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new po(new Float32Array(s*this.count),s,this.count,Pa,qn));const r=this.morphTexture.source.data.data;let o=0;for(let l=0;l<n.length;l++)o+=n[l];const a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const gc=new z,fm=new z,hm=new tt;class as{constructor(e=new z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=gc.subVectors(n,t).cross(fm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(gc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||hm.getNormalMatrix(e),s=this.coplanarPoint(gc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ts=new Nn,pm=new ke(.5,.5),Wo=new z;class Jl{constructor(e=new as,t=new as,n=new as,s=new as,r=new as,o=new as){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ri,n=!1){const s=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],f=r[4],u=r[5],d=r[6],h=r[7],g=r[8],_=r[9],m=r[10],p=r[11],y=r[12],v=r[13],x=r[14],S=r[15];if(s[0].setComponents(l-o,h-f,p-g,S-y).normalize(),s[1].setComponents(l+o,h+f,p+g,S+y).normalize(),s[2].setComponents(l+a,h+u,p+_,S+v).normalize(),s[3].setComponents(l-a,h-u,p-_,S-v).normalize(),n)s[4].setComponents(c,d,m,x).normalize(),s[5].setComponents(l-c,h-d,p-m,S-x).normalize();else if(s[4].setComponents(l-c,h-d,p-m,S-x).normalize(),t===ri)s[5].setComponents(l+c,h+d,p+m,S+x).normalize();else if(t===va)s[5].setComponents(c,d,m,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ts.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ts.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ts)}intersectsSprite(e){ts.center.set(0,0,0);const t=pm.distanceTo(e.center);return ts.radius=.7071067811865476+t,ts.applyMatrix4(e.matrixWorld),this.intersectsSphere(ts)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(Wo.x=s.normal.x>0?e.max.x:e.min.x,Wo.y=s.normal.y>0?e.max.y:e.min.y,Wo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Wo)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Gf extends In{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Te(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const ya=new z,Ma=new z,od=new Ze,Nr=new La,Xo=new Nn,_c=new z,ad=new z;class Ql extends xt{constructor(e=new pt,t=new Gf){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)ya.fromBufferAttribute(t,s-1),Ma.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=ya.distanceTo(Ma);e.setAttribute("lineDistance",new Ke(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Xo.copy(n.boundingSphere),Xo.applyMatrix4(s),Xo.radius+=r,e.ray.intersectsSphere(Xo)===!1)return;od.copy(s).invert(),Nr.copy(e.ray).applyMatrix4(od);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,f=n.index,d=n.attributes.position;if(f!==null){const h=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let _=h,m=g-1;_<m;_+=l){const p=f.getX(_),y=f.getX(_+1),v=$o(this,e,Nr,c,p,y,_);v&&t.push(v)}if(this.isLineLoop){const _=f.getX(g-1),m=f.getX(h),p=$o(this,e,Nr,c,_,m,g-1);p&&t.push(p)}}else{const h=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let _=h,m=g-1;_<m;_+=l){const p=$o(this,e,Nr,c,_,_+1,_);p&&t.push(p)}if(this.isLineLoop){const _=$o(this,e,Nr,c,g-1,h,g-1);_&&t.push(_)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function $o(i,e,t,n,s,r,o){const a=i.geometry.attributes.position;if(ya.fromBufferAttribute(a,s),Ma.fromBufferAttribute(a,r),t.distanceSqToSegment(ya,Ma,_c,ad)>n)return;_c.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(_c);if(!(l<e.near||l>e.far))return{distance:l,point:ad.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}const cd=new z,ld=new z;class mm extends Ql{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)cd.fromBufferAttribute(t,s),ld.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+cd.distanceTo(ld);e.setAttribute("lineDistance",new Ke(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class gm extends Ql{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class Wf extends In{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Te(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const ud=new Ze,Cl=new La,qo=new Nn,Yo=new z;class _m extends xt{constructor(e=new pt,t=new Wf){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),qo.copy(n.boundingSphere),qo.applyMatrix4(s),qo.radius+=r,e.ray.intersectsSphere(qo)===!1)return;ud.copy(s).invert(),Cl.copy(e.ray).applyMatrix4(ud);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){const d=Math.max(0,o.start),h=Math.min(l.count,o.start+o.count);for(let g=d,_=h;g<_;g++){const m=l.getX(g);Yo.fromBufferAttribute(u,m),dd(Yo,m,c,s,e,t,this)}}else{const d=Math.max(0,o.start),h=Math.min(u.count,o.start+o.count);for(let g=d,_=h;g<_;g++)Yo.fromBufferAttribute(u,g),dd(Yo,g,c,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function dd(i,e,t,n,s,r,o){const a=Cl.distanceSqToPoint(i);if(a<t){const c=new z;Cl.closestPointToPoint(i,c),c.applyMatrix4(n);const l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class Ss extends zt{constructor(e,t,n,s,r,o,a,c,l){super(e,t,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Xf extends zt{constructor(e,t,n=_s,s,r,o,a=ln,c=ln,l,f=io,u=1){if(f!==io&&f!==so)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:e,height:t,depth:u};super(d,s,r,o,a,c,f,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new jl(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class $f extends zt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class ai extends pt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};const l=this;s=Math.floor(s),r=Math.floor(r);const f=[],u=[],d=[],h=[];let g=0;const _=[],m=n/2;let p=0;y(),o===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(f),this.setAttribute("position",new Ke(u,3)),this.setAttribute("normal",new Ke(d,3)),this.setAttribute("uv",new Ke(h,2));function y(){const x=new z,S=new z;let M=0;const T=(t-e)/n;for(let A=0;A<=r;A++){const b=[],w=A/r,R=w*(t-e)+e;for(let D=0;D<=s;D++){const L=D/s,N=L*c+a,U=Math.sin(N),F=Math.cos(N);S.x=R*U,S.y=-w*n+m,S.z=R*F,u.push(S.x,S.y,S.z),x.set(U,T,F).normalize(),d.push(x.x,x.y,x.z),h.push(L,1-w),b.push(g++)}_.push(b)}for(let A=0;A<s;A++)for(let b=0;b<r;b++){const w=_[b][A],R=_[b+1][A],D=_[b+1][A+1],L=_[b][A+1];(e>0||b!==0)&&(f.push(w,R,L),M+=3),(t>0||b!==r-1)&&(f.push(R,D,L),M+=3)}l.addGroup(p,M,0),p+=M}function v(x){const S=g,M=new ke,T=new z;let A=0;const b=x===!0?e:t,w=x===!0?1:-1;for(let D=1;D<=s;D++)u.push(0,m*w,0),d.push(0,w,0),h.push(.5,.5),g++;const R=g;for(let D=0;D<=s;D++){const N=D/s*c+a,U=Math.cos(N),F=Math.sin(N);T.x=b*F,T.y=m*w,T.z=b*U,u.push(T.x,T.y,T.z),d.push(0,w,0),M.x=U*.5+.5,M.y=F*.5*w+.5,h.push(M.x,M.y),g++}for(let D=0;D<s;D++){const L=S+D,N=R+D;x===!0?f.push(N,N+1,L):f.push(N+1,N,L),A+=3}l.addGroup(p,A,x===!0?1:2),p+=A}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ai(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class eu extends ai{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new eu(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Ia extends pt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};const r=[],o=[];a(s),l(n),f(),this.setAttribute("position",new Ke(r,3)),this.setAttribute("normal",new Ke(r.slice(),3)),this.setAttribute("uv",new Ke(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(y){const v=new z,x=new z,S=new z;for(let M=0;M<t.length;M+=3)h(t[M+0],v),h(t[M+1],x),h(t[M+2],S),c(v,x,S,y)}function c(y,v,x,S){const M=S+1,T=[];for(let A=0;A<=M;A++){T[A]=[];const b=y.clone().lerp(x,A/M),w=v.clone().lerp(x,A/M),R=M-A;for(let D=0;D<=R;D++)D===0&&A===M?T[A][D]=b:T[A][D]=b.clone().lerp(w,D/R)}for(let A=0;A<M;A++)for(let b=0;b<2*(M-A)-1;b++){const w=Math.floor(b/2);b%2===0?(d(T[A][w+1]),d(T[A+1][w]),d(T[A][w])):(d(T[A][w+1]),d(T[A+1][w+1]),d(T[A+1][w]))}}function l(y){const v=new z;for(let x=0;x<r.length;x+=3)v.x=r[x+0],v.y=r[x+1],v.z=r[x+2],v.normalize().multiplyScalar(y),r[x+0]=v.x,r[x+1]=v.y,r[x+2]=v.z}function f(){const y=new z;for(let v=0;v<r.length;v+=3){y.x=r[v+0],y.y=r[v+1],y.z=r[v+2];const x=m(y)/2/Math.PI+.5,S=p(y)/Math.PI+.5;o.push(x,1-S)}g(),u()}function u(){for(let y=0;y<o.length;y+=6){const v=o[y+0],x=o[y+2],S=o[y+4],M=Math.max(v,x,S),T=Math.min(v,x,S);M>.9&&T<.1&&(v<.2&&(o[y+0]+=1),x<.2&&(o[y+2]+=1),S<.2&&(o[y+4]+=1))}}function d(y){r.push(y.x,y.y,y.z)}function h(y,v){const x=y*3;v.x=e[x+0],v.y=e[x+1],v.z=e[x+2]}function g(){const y=new z,v=new z,x=new z,S=new z,M=new ke,T=new ke,A=new ke;for(let b=0,w=0;b<r.length;b+=9,w+=6){y.set(r[b+0],r[b+1],r[b+2]),v.set(r[b+3],r[b+4],r[b+5]),x.set(r[b+6],r[b+7],r[b+8]),M.set(o[w+0],o[w+1]),T.set(o[w+2],o[w+3]),A.set(o[w+4],o[w+5]),S.copy(y).add(v).add(x).divideScalar(3);const R=m(S);_(M,w+0,y,R),_(T,w+2,v,R),_(A,w+4,x,R)}}function _(y,v,x,S){S<0&&y.x===1&&(o[v]=y.x-1),x.x===0&&x.z===0&&(o[v]=S/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function p(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ia(e.vertices,e.indices,e.radius,e.details)}}class tu extends Ia{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new tu(e.radius,e.detail)}}class nu extends pt{constructor(e=[new ke(0,-.5),new ke(.5,0),new ke(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=st(s,0,Math.PI*2);const r=[],o=[],a=[],c=[],l=[],f=1/t,u=new z,d=new ke,h=new z,g=new z,_=new z;let m=0,p=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:m=e[y+1].x-e[y].x,p=e[y+1].y-e[y].y,h.x=p*1,h.y=-m,h.z=p*0,_.copy(h),h.normalize(),c.push(h.x,h.y,h.z);break;case e.length-1:c.push(_.x,_.y,_.z);break;default:m=e[y+1].x-e[y].x,p=e[y+1].y-e[y].y,h.x=p*1,h.y=-m,h.z=p*0,g.copy(h),h.x+=_.x,h.y+=_.y,h.z+=_.z,h.normalize(),c.push(h.x,h.y,h.z),_.copy(g)}for(let y=0;y<=t;y++){const v=n+y*f*s,x=Math.sin(v),S=Math.cos(v);for(let M=0;M<=e.length-1;M++){u.x=e[M].x*x,u.y=e[M].y,u.z=e[M].x*S,o.push(u.x,u.y,u.z),d.x=y/t,d.y=M/(e.length-1),a.push(d.x,d.y);const T=c[3*M+0]*x,A=c[3*M+1],b=c[3*M+0]*S;l.push(T,A,b)}}for(let y=0;y<t;y++)for(let v=0;v<e.length-1;v++){const x=v+y*e.length,S=x,M=x+e.length,T=x+e.length+1,A=x+1;r.push(S,M,A),r.push(T,A,M)}this.setIndex(r),this.setAttribute("position",new Ke(o,3)),this.setAttribute("uv",new Ke(a,2)),this.setAttribute("normal",new Ke(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new nu(e.points,e.segments,e.phiStart,e.phiLength)}}class Da extends Ia{constructor(e=1,t=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Da(e.radius,e.detail)}}class Ei extends pt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(s),l=a+1,f=c+1,u=e/a,d=t/c,h=[],g=[],_=[],m=[];for(let p=0;p<f;p++){const y=p*d-o;for(let v=0;v<l;v++){const x=v*u-r;g.push(x,-y,0),_.push(0,0,1),m.push(v/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let y=0;y<a;y++){const v=y+l*p,x=y+l*(p+1),S=y+1+l*(p+1),M=y+1+l*p;h.push(v,x,M),h.push(x,S,M)}this.setIndex(h),this.setAttribute("position",new Ke(g,3)),this.setAttribute("normal",new Ke(_,3)),this.setAttribute("uv",new Ke(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ei(e.width,e.height,e.widthSegments,e.heightSegments)}}class iu extends pt{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);const a=[],c=[],l=[],f=[];let u=e;const d=(t-e)/s,h=new z,g=new ke;for(let _=0;_<=s;_++){for(let m=0;m<=n;m++){const p=r+m/n*o;h.x=u*Math.cos(p),h.y=u*Math.sin(p),c.push(h.x,h.y,h.z),l.push(0,0,1),g.x=(h.x/t+1)/2,g.y=(h.y/t+1)/2,f.push(g.x,g.y)}u+=d}for(let _=0;_<s;_++){const m=_*(n+1);for(let p=0;p<n;p++){const y=p+m,v=y,x=y+n+1,S=y+n+2,M=y+1;a.push(v,x,M),a.push(x,S,M)}}this.setIndex(a),this.setAttribute("position",new Ke(c,3)),this.setAttribute("normal",new Ke(l,3)),this.setAttribute("uv",new Ke(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new iu(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class uo extends pt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const c=Math.min(o+a,Math.PI);let l=0;const f=[],u=new z,d=new z,h=[],g=[],_=[],m=[];for(let p=0;p<=n;p++){const y=[],v=p/n;let x=0;p===0&&o===0?x=.5/t:p===n&&c===Math.PI&&(x=-.5/t);for(let S=0;S<=t;S++){const M=S/t;u.x=-e*Math.cos(s+M*r)*Math.sin(o+v*a),u.y=e*Math.cos(o+v*a),u.z=e*Math.sin(s+M*r)*Math.sin(o+v*a),g.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),m.push(M+x,1-v),y.push(l++)}f.push(y)}for(let p=0;p<n;p++)for(let y=0;y<t;y++){const v=f[p][y+1],x=f[p][y],S=f[p+1][y],M=f[p+1][y+1];(p!==0||o>0)&&h.push(v,x,M),(p!==n-1||c<Math.PI)&&h.push(x,S,M)}this.setIndex(h),this.setAttribute("position",new Ke(g,3)),this.setAttribute("normal",new Ke(_,3)),this.setAttribute("uv",new Ke(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new uo(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Ki extends pt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const o=[],a=[],c=[],l=[],f=new z,u=new z,d=new z;for(let h=0;h<=n;h++)for(let g=0;g<=s;g++){const _=g/s*r,m=h/n*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(_),u.y=(e+t*Math.cos(m))*Math.sin(_),u.z=t*Math.sin(m),a.push(u.x,u.y,u.z),f.x=e*Math.cos(_),f.y=e*Math.sin(_),d.subVectors(u,f).normalize(),c.push(d.x,d.y,d.z),l.push(g/s),l.push(h/n)}for(let h=1;h<=n;h++)for(let g=1;g<=s;g++){const _=(s+1)*h+g-1,m=(s+1)*(h-1)+g-1,p=(s+1)*(h-1)+g,y=(s+1)*h+g;o.push(_,m,y),o.push(m,p,y)}this.setIndex(o),this.setAttribute("position",new Ke(a,3)),this.setAttribute("normal",new Ke(c,3)),this.setAttribute("uv",new Ke(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ki(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class dn extends In{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Te(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Te(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ql,this.normalScale=new ke(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Zn extends dn{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ke(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return st(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Te(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Te(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Te(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class Ai extends In{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Te(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Te(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ql,this.normalScale=new ke(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yn,this.combine=Bl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class qf extends In{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=lp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class xm extends In{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function jo(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function vm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ym(i){function e(s,r){return i[s]-i[r]}const t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function fd(i,e,t){const n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){const a=t[r]*e;for(let c=0;c!==e;++c)s[o++]=i[a+c]}return s}function Yf(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=i[s++];while(r!==void 0)}class mo{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){const a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){const a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class Mm extends mo{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Au,endingEnd:Au}}intervalChanged_(e,t,n){const s=this.parameterPositions;let r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Ru:r=e,a=2*t-n;break;case Cu:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Ru:o=e,c=2*n-t;break;case Cu:o=1,c=n+s[1]-s[0];break;default:o=e-1,c=t}const l=(n-t)*.5,f=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*f,this._offsetNext=o*f}interpolate_(e,t,n,s){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,f=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,h=this._weightNext,g=(n-t)/(s-t),_=g*g,m=_*g,p=-d*m+2*d*_-d*g,y=(1+d)*m+(-1.5-2*d)*_+(-.5+d)*g+1,v=(-1-h)*m+(1.5+h)*_+.5*g,x=h*m-h*_;for(let S=0;S!==a;++S)r[S]=p*o[f+S]+y*o[l+S]+v*o[c+S]+x*o[u+S];return r}}class Sm extends mo{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,f=(n-t)/(s-t),u=1-f;for(let d=0;d!==a;++d)r[d]=o[l+d]*u+o[c+d]*f;return r}}class bm extends mo{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}}class Jn{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=jo(t,this.TimeBufferType),this.values=jo(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:jo(e.times,Array),values:jo(e.values,Array)};const s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new bm(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Sm(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Mm(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case ro:t=this.InterpolantFactoryMethodDiscrete;break;case oo:t=this.InterpolantFactoryMethodLinear;break;case Xa:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ro;case this.InterpolantFactoryMethodLinear:return oo;case this.InterpolantFactoryMethodSmooth:return Xa}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){const n=this.times,s=n.length;let r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);const a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){const c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&vm(s))for(let a=0,c=s.length;a!==c;++a){const l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Xa,r=e.length-1;let o=1;for(let a=1;a<r;++a){let c=!1;const l=e[a],f=e[a+1];if(l!==f&&(a!==1||l!==e[0]))if(s)c=!0;else{const u=a*n,d=u-n,h=u+n;for(let g=0;g!==n;++g){const _=t[u+g];if(_!==t[d+g]||_!==t[h+g]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];const u=a*n,d=o*n;for(let h=0;h!==n;++h)t[d+h]=t[u+h]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}}Jn.prototype.ValueTypeName="";Jn.prototype.TimeBufferType=Float32Array;Jn.prototype.ValueBufferType=Float32Array;Jn.prototype.DefaultInterpolation=oo;class Sr extends Jn{constructor(e,t,n){super(e,t,n)}}Sr.prototype.ValueTypeName="bool";Sr.prototype.ValueBufferType=Array;Sr.prototype.DefaultInterpolation=ro;Sr.prototype.InterpolantFactoryMethodLinear=void 0;Sr.prototype.InterpolantFactoryMethodSmooth=void 0;class jf extends Jn{constructor(e,t,n,s){super(e,t,n,s)}}jf.prototype.ValueTypeName="color";class gr extends Jn{constructor(e,t,n,s){super(e,t,n,s)}}gr.prototype.ValueTypeName="number";class wm extends mo{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(s-t);let l=e*a;for(let f=l+a;l!==f;l+=4)sn.slerpFlat(r,0,o,l-a,o,l,c);return r}}class _r extends Jn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new wm(this.times,this.values,this.getValueSize(),e)}}_r.prototype.ValueTypeName="quaternion";_r.prototype.InterpolantFactoryMethodSmooth=void 0;class br extends Jn{constructor(e,t,n){super(e,t,n)}}br.prototype.ValueTypeName="string";br.prototype.ValueBufferType=Array;br.prototype.DefaultInterpolation=ro;br.prototype.InterpolantFactoryMethodLinear=void 0;br.prototype.InterpolantFactoryMethodSmooth=void 0;class xr extends Jn{constructor(e,t,n,s){super(e,t,n,s)}}xr.prototype.ValueTypeName="vector";class Tm{constructor(e="",t=-1,n=[],s=ap){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=jn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,s=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(Am(n[o]).scale(s));const r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){const t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(Jn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){const r=t.length,o=[];for(let a=0;a<r;a++){let c=[],l=[];c.push((a+r-1)%r,a,(a+1)%r),l.push(0,1,0);const f=ym(c);c=fd(c,1,f),l=fd(l,1,f),!s&&c[0]===0&&(c.push(r),l.push(l[0])),o.push(new gr(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){const l=e[a],f=l.name.match(r);if(f&&f.length>1){const u=f[1];let d=s[u];d||(s[u]=d=[]),d.push(l)}}const o=[];for(const a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,n));return o}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(u,d,h,g,_){if(h.length!==0){const m=[],p=[];Yf(h,m,p,g),m.length!==0&&_.push(new u(d,m,p))}},s=[],r=e.name||"default",o=e.fps||30,a=e.blendMode;let c=e.length||-1;const l=e.hierarchy||[];for(let u=0;u<l.length;u++){const d=l[u].keys;if(!(!d||d.length===0))if(d[0].morphTargets){const h={};let g;for(g=0;g<d.length;g++)if(d[g].morphTargets)for(let _=0;_<d[g].morphTargets.length;_++)h[d[g].morphTargets[_]]=-1;for(const _ in h){const m=[],p=[];for(let y=0;y!==d[g].morphTargets.length;++y){const v=d[g];m.push(v.time),p.push(v.morphTarget===_?1:0)}s.push(new gr(".morphTargetInfluence["+_+"]",m,p))}c=h.length*o}else{const h=".bones["+t[u].name+"]";n(xr,h+".position",d,"pos",s),n(_r,h+".quaternion",d,"rot",s),n(xr,h+".scale",d,"scl",s)}}return s.length===0?null:new this(r,c,s,a)}resetDuration(){const e=this.tracks;let t=0;for(let n=0,s=e.length;n!==s;++n){const r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());const t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}}function Em(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return gr;case"vector":case"vector2":case"vector3":case"vector4":return xr;case"color":return jf;case"quaternion":return _r;case"bool":case"boolean":return Sr;case"string":return br}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function Am(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=Em(i.type);if(i.times===void 0){const t=[],n=[];Yf(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}const xi={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class Rm{constructor(e,t,n){const s=this;let r=!1,o=0,a=0,c;const l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(f){a++,r===!1&&s.onStart!==void 0&&s.onStart(f,o,a),r=!0},this.itemEnd=function(f){o++,s.onProgress!==void 0&&s.onProgress(f,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return c?c(f):f},this.setURLModifier=function(f){return c=f,this},this.addHandler=function(f,u){return l.push(f,u),this},this.removeHandler=function(f){const u=l.indexOf(f);return u!==-1&&l.splice(u,2),this},this.getHandler=function(f){for(let u=0,d=l.length;u<d;u+=2){const h=l[u],g=l[u+1];if(h.global&&(h.lastIndex=0),h.test(f))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}const Cm=new Rm;class wr{constructor(e){this.manager=e!==void 0?e:Cm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}}wr.DEFAULT_MATERIAL_NAME="__DEFAULT";const mi={};class Pm extends Error{constructor(e,t){super(e),this.response=t}}class Kf extends wr{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=xi.get(`file:${e}`);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(mi[e]!==void 0){mi[e].push({onLoad:t,onProgress:n,onError:s});return}mi[e]=[],mi[e].push({onLoad:t,onProgress:n,onError:s});const o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;const f=mi[e],u=l.body.getReader(),d=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),h=d?parseInt(d):0,g=h!==0;let _=0;const m=new ReadableStream({start(p){y();function y(){u.read().then(({done:v,value:x})=>{if(v)p.close();else{_+=x.byteLength;const S=new ProgressEvent("progress",{lengthComputable:g,loaded:_,total:h});for(let M=0,T=f.length;M<T;M++){const A=f[M];A.onProgress&&A.onProgress(S)}p.enqueue(x),y()}},v=>{p.error(v)})}}});return new Response(m)}else throw new Pm(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(f=>new DOMParser().parseFromString(f,a));case"json":return l.json();default:if(a==="")return l.text();{const u=/charset="?([^;"\s]*)"?/i.exec(a),d=u&&u[1]?u[1].toLowerCase():void 0,h=new TextDecoder(d);return l.arrayBuffer().then(g=>h.decode(g))}}}).then(l=>{xi.add(`file:${e}`,l);const f=mi[e];delete mi[e];for(let u=0,d=f.length;u<d;u++){const h=f[u];h.onLoad&&h.onLoad(l)}}).catch(l=>{const f=mi[e];if(f===void 0)throw this.manager.itemError(e),l;delete mi[e];for(let u=0,d=f.length;u<d;u++){const h=f[u];h.onError&&h.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const Ys=new WeakMap;class Lm extends wr{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,o=xi.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let u=Ys.get(o);u===void 0&&(u=[],Ys.set(o,u)),u.push({onLoad:t,onError:s})}return o}const a=ao("img");function c(){f(),t&&t(this);const u=Ys.get(this)||[];for(let d=0;d<u.length;d++){const h=u[d];h.onLoad&&h.onLoad(this)}Ys.delete(this),r.manager.itemEnd(e)}function l(u){f(),s&&s(u),xi.remove(`image:${e}`);const d=Ys.get(this)||[];for(let h=0;h<d.length;h++){const g=d[h];g.onError&&g.onError(u)}Ys.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function f(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),xi.add(`image:${e}`,a),r.manager.itemStart(e),a.src=e,a}}class Ua extends wr{constructor(e){super(e)}load(e,t,n,s){const r=new zt,o=new Lm(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}}class Na extends xt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Te(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class Im extends Na{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(xt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Te(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const xc=new Ze,hd=new z,pd=new z;class su{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ke(512,512),this.mapType=oi,this.map=null,this.mapPass=null,this.matrix=new Ze,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Jl,this._frameExtents=new ke(1,1),this._viewportCount=1,this._viewports=[new at(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;hd.setFromMatrixPosition(e.matrixWorld),t.position.copy(hd),pd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(pd),t.updateMatrixWorld(),xc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(xc,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(xc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class Dm extends su{constructor(){super(new cn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const t=this.camera,n=hr*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class Um extends Na{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(xt.DEFAULT_UP),this.updateMatrix(),this.target=new xt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Dm}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const md=new Ze,Fr=new z,vc=new z;class Nm extends su{constructor(){super(new cn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ke(4,2),this._viewportCount=6,this._viewports=[new at(2,1,1,1),new at(0,1,1,1),new at(3,1,1,1),new at(1,1,1,1),new at(3,0,1,1),new at(1,0,1,1)],this._cubeDirections=[new z(1,0,0),new z(-1,0,0),new z(0,0,1),new z(0,0,-1),new z(0,1,0),new z(0,-1,0)],this._cubeUps=[new z(0,1,0),new z(0,1,0),new z(0,1,0),new z(0,1,0),new z(0,0,1),new z(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Fr.setFromMatrixPosition(e.matrixWorld),n.position.copy(Fr),vc.copy(n.position),vc.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(vc),n.updateMatrixWorld(),s.makeTranslation(-Fr.x,-Fr.y,-Fr.z),md.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(md,n.coordinateSystem,n.reversedDepth)}}class Fm extends Na{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Nm}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class ru extends Of{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-e,o=n+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=f*this.view.offsetY,c=a-f*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Om extends su{constructor(){super(new ru(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Zf extends Na{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(xt.DEFAULT_UP),this.updateMatrix(),this.target=new xt,this.shadow=new Om}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class Zr{static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}class Jf extends pt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){const e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}}const yc=new WeakMap;class zm extends wr{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,o=xi.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(l=>{if(yc.has(o)===!0)s&&s(yc.get(o)),r.manager.itemError(e),r.manager.itemEnd(e);else return t&&t(l),r.manager.itemEnd(e),l});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}const a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;const c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return xi.add(`image-bitmap:${e}`,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){s&&s(l),yc.set(c,l),xi.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});xi.add(`image-bitmap:${e}`,c),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}class km extends cn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}const ou="\\[\\]\\.:\\/",Bm=new RegExp("["+ou+"]","g"),au="[^"+ou+"]",Hm="[^"+ou.replace("\\.","")+"]",Vm=/((?:WC+[\/:])*)/.source.replace("WC",au),Gm=/(WCOD+)?/.source.replace("WCOD",Hm),Wm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",au),Xm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",au),$m=new RegExp("^"+Vm+Gm+Wm+Xm+"$"),qm=["material","materials","bones","map"];class Ym{constructor(e,t,n){const s=n||_t.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class _t{constructor(e,t,n){this.path=t,this.parsedPath=n||_t.parseTrackName(t),this.node=_t.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new _t.Composite(e,t,n):new _t(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Bm,"")}static parseTrackName(e){const t=$m.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){const r=n.nodeName.substring(s+1);qm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(r){for(let o=0;o<r.length;o++){const a=r[o];if(a.name===t||a.uuid===t)return a;const c=n(a.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,s=t.propertyName;let r=t.propertyIndex;if(e||(e=_t.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let f=0;f<e.length;f++)if(e[f].name===l){l=f;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}const o=e[s];if(o===void 0){const l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}_t.Composite=Ym;_t.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};_t.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};_t.prototype.GetterByBindingType=[_t.prototype._getValue_direct,_t.prototype._getValue_array,_t.prototype._getValue_arrayElement,_t.prototype._getValue_toArray];_t.prototype.SetterByBindingTypeAndVersioning=[[_t.prototype._setValue_direct,_t.prototype._setValue_direct_setNeedsUpdate,_t.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[_t.prototype._setValue_array,_t.prototype._setValue_array_setNeedsUpdate,_t.prototype._setValue_array_setMatrixWorldNeedsUpdate],[_t.prototype._setValue_arrayElement,_t.prototype._setValue_arrayElement_setNeedsUpdate,_t.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[_t.prototype._setValue_fromArray,_t.prototype._setValue_fromArray_setNeedsUpdate,_t.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];function gd(i,e,t,n){const s=jm(n);switch(t){case wf:return i*e;case Pa:return i*e/s.components*s.byteLength;case Wl:return i*e/s.components*s.byteLength;case Ef:return i*e*2/s.components*s.byteLength;case Xl:return i*e*2/s.components*s.byteLength;case Tf:return i*e*3/s.components*s.byteLength;case Ln:return i*e*4/s.components*s.byteLength;case $l:return i*e*4/s.components*s.byteLength;case ca:case la:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ua:case da:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case el:case nl:return Math.max(i,16)*Math.max(e,8)/4;case Qc:case tl:return Math.max(i,8)*Math.max(e,8)/2;case il:case sl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case rl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ol:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case al:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case cl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case ll:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case ul:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case dl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case fl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case hl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case pl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case ml:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case gl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case _l:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case xl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case vl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case yl:case Ml:case Sl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case bl:case wl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Tl:case El:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function jm(i){switch(i){case oi:case yf:return{byteLength:1,components:1};case to:case Mf:case ho:return{byteLength:2,components:1};case Vl:case Gl:return{byteLength:2,components:4};case _s:case Hl:case qn:return{byteLength:4,components:1};case Sf:case bf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:kl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=kl);function Qf(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Km(i){const e=new WeakMap;function t(a,c){const l=a.array,f=a.usage,u=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,f),a.onUploadCallback();let h;if(l instanceof Float32Array)h=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)h=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?h=i.HALF_FLOAT:h=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)h=i.SHORT;else if(l instanceof Uint32Array)h=i.UNSIGNED_INT;else if(l instanceof Int32Array)h=i.INT;else if(l instanceof Int8Array)h=i.BYTE;else if(l instanceof Uint8Array)h=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)h=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:h,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){const f=c.array,u=c.updateRanges;if(i.bindBuffer(l,a),u.length===0)i.bufferSubData(l,0,f);else{u.sort((h,g)=>h.start-g.start);let d=0;for(let h=1;h<u.length;h++){const g=u[d],_=u[h];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++d,u[d]=_)}u.length=d+1;for(let h=0,g=u.length;h<g;h++){const _=u[h];i.bufferSubData(l,_.start*f.BYTES_PER_ELEMENT,f,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const f=e.get(a);(!f||f.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var Zm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Jm=`#ifdef USE_ALPHAHASH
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
#endif`,Qm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,e0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,t0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,n0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,i0=`#ifdef USE_AOMAP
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
#endif`,s0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,r0=`#ifdef USE_BATCHING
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
#endif`,o0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,a0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,c0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,l0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,u0=`#ifdef USE_IRIDESCENCE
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
#endif`,d0=`#ifdef USE_BUMPMAP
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
#endif`,f0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,h0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,p0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,m0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,g0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,_0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,x0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,v0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,y0=`#define PI 3.141592653589793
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
} // validated`,M0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,S0=`vec3 transformedNormal = objectNormal;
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
#endif`,b0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,w0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,T0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,E0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,A0="gl_FragColor = linearToOutputTexel( gl_FragColor );",R0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,C0=`#ifdef USE_ENVMAP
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
#endif`,P0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,L0=`#ifdef USE_ENVMAP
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
#endif`,I0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,D0=`#ifdef USE_ENVMAP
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
#endif`,U0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,N0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,F0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,O0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,z0=`#ifdef USE_GRADIENTMAP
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
}`,k0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,B0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,H0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,V0=`uniform bool receiveShadow;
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
#endif`,G0=`#ifdef USE_ENVMAP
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
#endif`,W0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,X0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,$0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,q0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Y0=`PhysicalMaterial material;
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
#endif`,j0=`struct PhysicalMaterial {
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
}`,K0=`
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
#endif`,Z0=`#if defined( RE_IndirectDiffuse )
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
#endif`,J0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Q0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,eg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,tg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ng=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ig=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,sg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,rg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,og=`#if defined( USE_POINTS_UV )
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
#endif`,ag=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,cg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,lg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ug=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,dg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,fg=`#ifdef USE_MORPHTARGETS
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
#endif`,hg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,pg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,mg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,gg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_g=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,xg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,vg=`#ifdef USE_NORMALMAP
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
#endif`,yg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Mg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Sg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,bg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,wg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Tg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Eg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ag=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Rg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Cg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Pg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Lg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ig=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Dg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ug=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ng=`float getShadowMask() {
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
}`,Fg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Og=`#ifdef USE_SKINNING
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
#endif`,zg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,kg=`#ifdef USE_SKINNING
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
#endif`,Bg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Hg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Vg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Gg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Wg=`#ifdef USE_TRANSMISSION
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
#endif`,Xg=`#ifdef USE_TRANSMISSION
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
#endif`,$g=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Yg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Kg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Zg=`uniform sampler2D t2D;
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
}`,Jg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Qg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,e_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,t_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,n_=`#include <common>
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
}`,i_=`#if DEPTH_PACKING == 3200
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
}`,s_=`#define DISTANCE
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
}`,r_=`#define DISTANCE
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
}`,o_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,a_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,c_=`uniform float scale;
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
}`,l_=`uniform vec3 diffuse;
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
}`,u_=`#include <common>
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
}`,d_=`uniform vec3 diffuse;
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
}`,f_=`#define LAMBERT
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
}`,h_=`#define LAMBERT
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
}`,p_=`#define MATCAP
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
}`,m_=`#define MATCAP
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
}`,g_=`#define NORMAL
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
}`,__=`#define NORMAL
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
}`,x_=`#define PHONG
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
}`,v_=`#define PHONG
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
}`,y_=`#define STANDARD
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
}`,M_=`#define STANDARD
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
}`,S_=`#define TOON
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
}`,b_=`#define TOON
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
}`,w_=`uniform float size;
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
}`,T_=`uniform vec3 diffuse;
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
}`,E_=`#include <common>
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
}`,A_=`uniform vec3 color;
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
}`,R_=`uniform float rotation;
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
}`,C_=`uniform vec3 diffuse;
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
}`,nt={alphahash_fragment:Zm,alphahash_pars_fragment:Jm,alphamap_fragment:Qm,alphamap_pars_fragment:e0,alphatest_fragment:t0,alphatest_pars_fragment:n0,aomap_fragment:i0,aomap_pars_fragment:s0,batching_pars_vertex:r0,batching_vertex:o0,begin_vertex:a0,beginnormal_vertex:c0,bsdfs:l0,iridescence_fragment:u0,bumpmap_pars_fragment:d0,clipping_planes_fragment:f0,clipping_planes_pars_fragment:h0,clipping_planes_pars_vertex:p0,clipping_planes_vertex:m0,color_fragment:g0,color_pars_fragment:_0,color_pars_vertex:x0,color_vertex:v0,common:y0,cube_uv_reflection_fragment:M0,defaultnormal_vertex:S0,displacementmap_pars_vertex:b0,displacementmap_vertex:w0,emissivemap_fragment:T0,emissivemap_pars_fragment:E0,colorspace_fragment:A0,colorspace_pars_fragment:R0,envmap_fragment:C0,envmap_common_pars_fragment:P0,envmap_pars_fragment:L0,envmap_pars_vertex:I0,envmap_physical_pars_fragment:G0,envmap_vertex:D0,fog_vertex:U0,fog_pars_vertex:N0,fog_fragment:F0,fog_pars_fragment:O0,gradientmap_pars_fragment:z0,lightmap_pars_fragment:k0,lights_lambert_fragment:B0,lights_lambert_pars_fragment:H0,lights_pars_begin:V0,lights_toon_fragment:W0,lights_toon_pars_fragment:X0,lights_phong_fragment:$0,lights_phong_pars_fragment:q0,lights_physical_fragment:Y0,lights_physical_pars_fragment:j0,lights_fragment_begin:K0,lights_fragment_maps:Z0,lights_fragment_end:J0,logdepthbuf_fragment:Q0,logdepthbuf_pars_fragment:eg,logdepthbuf_pars_vertex:tg,logdepthbuf_vertex:ng,map_fragment:ig,map_pars_fragment:sg,map_particle_fragment:rg,map_particle_pars_fragment:og,metalnessmap_fragment:ag,metalnessmap_pars_fragment:cg,morphinstance_vertex:lg,morphcolor_vertex:ug,morphnormal_vertex:dg,morphtarget_pars_vertex:fg,morphtarget_vertex:hg,normal_fragment_begin:pg,normal_fragment_maps:mg,normal_pars_fragment:gg,normal_pars_vertex:_g,normal_vertex:xg,normalmap_pars_fragment:vg,clearcoat_normal_fragment_begin:yg,clearcoat_normal_fragment_maps:Mg,clearcoat_pars_fragment:Sg,iridescence_pars_fragment:bg,opaque_fragment:wg,packing:Tg,premultiplied_alpha_fragment:Eg,project_vertex:Ag,dithering_fragment:Rg,dithering_pars_fragment:Cg,roughnessmap_fragment:Pg,roughnessmap_pars_fragment:Lg,shadowmap_pars_fragment:Ig,shadowmap_pars_vertex:Dg,shadowmap_vertex:Ug,shadowmask_pars_fragment:Ng,skinbase_vertex:Fg,skinning_pars_vertex:Og,skinning_vertex:zg,skinnormal_vertex:kg,specularmap_fragment:Bg,specularmap_pars_fragment:Hg,tonemapping_fragment:Vg,tonemapping_pars_fragment:Gg,transmission_fragment:Wg,transmission_pars_fragment:Xg,uv_pars_fragment:$g,uv_pars_vertex:qg,uv_vertex:Yg,worldpos_vertex:jg,background_vert:Kg,background_frag:Zg,backgroundCube_vert:Jg,backgroundCube_frag:Qg,cube_vert:e_,cube_frag:t_,depth_vert:n_,depth_frag:i_,distanceRGBA_vert:s_,distanceRGBA_frag:r_,equirect_vert:o_,equirect_frag:a_,linedashed_vert:c_,linedashed_frag:l_,meshbasic_vert:u_,meshbasic_frag:d_,meshlambert_vert:f_,meshlambert_frag:h_,meshmatcap_vert:p_,meshmatcap_frag:m_,meshnormal_vert:g_,meshnormal_frag:__,meshphong_vert:x_,meshphong_frag:v_,meshphysical_vert:y_,meshphysical_frag:M_,meshtoon_vert:S_,meshtoon_frag:b_,points_vert:w_,points_frag:T_,shadow_vert:E_,shadow_frag:A_,sprite_vert:R_,sprite_frag:C_},Pe={common:{diffuse:{value:new Te(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new tt}},envmap:{envMap:{value:null},envMapRotation:{value:new tt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new tt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new tt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new tt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new tt},normalScale:{value:new ke(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new tt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new tt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new tt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new tt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Te(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Te(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0},uvTransform:{value:new tt}},sprite:{diffuse:{value:new Te(16777215)},opacity:{value:1},center:{value:new ke(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}}},ni={basic:{uniforms:an([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.fog]),vertexShader:nt.meshbasic_vert,fragmentShader:nt.meshbasic_frag},lambert:{uniforms:an([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new Te(0)}}]),vertexShader:nt.meshlambert_vert,fragmentShader:nt.meshlambert_frag},phong:{uniforms:an([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new Te(0)},specular:{value:new Te(1118481)},shininess:{value:30}}]),vertexShader:nt.meshphong_vert,fragmentShader:nt.meshphong_frag},standard:{uniforms:an([Pe.common,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.roughnessmap,Pe.metalnessmap,Pe.fog,Pe.lights,{emissive:{value:new Te(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag},toon:{uniforms:an([Pe.common,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.gradientmap,Pe.fog,Pe.lights,{emissive:{value:new Te(0)}}]),vertexShader:nt.meshtoon_vert,fragmentShader:nt.meshtoon_frag},matcap:{uniforms:an([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,{matcap:{value:null}}]),vertexShader:nt.meshmatcap_vert,fragmentShader:nt.meshmatcap_frag},points:{uniforms:an([Pe.points,Pe.fog]),vertexShader:nt.points_vert,fragmentShader:nt.points_frag},dashed:{uniforms:an([Pe.common,Pe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:nt.linedashed_vert,fragmentShader:nt.linedashed_frag},depth:{uniforms:an([Pe.common,Pe.displacementmap]),vertexShader:nt.depth_vert,fragmentShader:nt.depth_frag},normal:{uniforms:an([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,{opacity:{value:1}}]),vertexShader:nt.meshnormal_vert,fragmentShader:nt.meshnormal_frag},sprite:{uniforms:an([Pe.sprite,Pe.fog]),vertexShader:nt.sprite_vert,fragmentShader:nt.sprite_frag},background:{uniforms:{uvTransform:{value:new tt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:nt.background_vert,fragmentShader:nt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new tt}},vertexShader:nt.backgroundCube_vert,fragmentShader:nt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:nt.cube_vert,fragmentShader:nt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:nt.equirect_vert,fragmentShader:nt.equirect_frag},distanceRGBA:{uniforms:an([Pe.common,Pe.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:nt.distanceRGBA_vert,fragmentShader:nt.distanceRGBA_frag},shadow:{uniforms:an([Pe.lights,Pe.fog,{color:{value:new Te(0)},opacity:{value:1}}]),vertexShader:nt.shadow_vert,fragmentShader:nt.shadow_frag}};ni.physical={uniforms:an([ni.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new tt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new tt},clearcoatNormalScale:{value:new ke(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new tt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new tt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new tt},sheen:{value:0},sheenColor:{value:new Te(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new tt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new tt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new tt},transmissionSamplerSize:{value:new ke},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new tt},attenuationDistance:{value:0},attenuationColor:{value:new Te(0)},specularColor:{value:new Te(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new tt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new tt},anisotropyVector:{value:new ke},anisotropyMap:{value:null},anisotropyMapTransform:{value:new tt}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag};const Ko={r:0,b:0,g:0},ns=new yn,P_=new Ze;function L_(i,e,t,n,s,r,o){const a=new Te(0);let c=r===!0?0:1,l,f,u=null,d=0,h=null;function g(v){let x=v.isScene===!0?v.background:null;return x&&x.isTexture&&(x=(v.backgroundBlurriness>0?t:e).get(x)),x}function _(v){let x=!1;const S=g(v);S===null?p(a,c):S&&S.isColor&&(p(S,1),x=!0);const M=i.xr.getEnvironmentBlendMode();M==="additive"?n.buffers.color.setClear(0,0,0,1,o):M==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(v,x){const S=g(x);S&&(S.isCubeTexture||S.mapping===Ca)?(f===void 0&&(f=new ot(new bi(1,1,1),new Mn({name:"BackgroundCubeMaterial",uniforms:pr(ni.backgroundCube.uniforms),vertexShader:ni.backgroundCube.vertexShader,fragmentShader:ni.backgroundCube.fragmentShader,side:nn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(M,T,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(f)),ns.copy(x.backgroundRotation),ns.x*=-1,ns.y*=-1,ns.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(ns.y*=-1,ns.z*=-1),f.material.uniforms.envMap.value=S,f.material.uniforms.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,f.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4(P_.makeRotationFromEuler(ns)),f.material.toneMapped=dt.getTransfer(S.colorSpace)!==yt,(u!==S||d!==S.version||h!==i.toneMapping)&&(f.material.needsUpdate=!0,u=S,d=S.version,h=i.toneMapping),f.layers.enableAll(),v.unshift(f,f.geometry,f.material,0,0,null)):S&&S.isTexture&&(l===void 0&&(l=new ot(new Ei(2,2),new Mn({name:"BackgroundMaterial",uniforms:pr(ni.background.uniforms),vertexShader:ni.background.vertexShader,fragmentShader:ni.background.fragmentShader,side:Mi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=S,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=dt.getTransfer(S.colorSpace)!==yt,S.matrixAutoUpdate===!0&&S.updateMatrix(),l.material.uniforms.uvTransform.value.copy(S.matrix),(u!==S||d!==S.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,u=S,d=S.version,h=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function p(v,x){v.getRGB(Ko,Ff(i)),n.buffers.color.setClear(Ko.r,Ko.g,Ko.b,x,o)}function y(){f!==void 0&&(f.geometry.dispose(),f.material.dispose(),f=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,x=1){a.set(v),c=x,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(v){c=v,p(a,c)},render:_,addToRenderList:m,dispose:y}}function I_(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null);let r=s,o=!1;function a(w,R,D,L,N){let U=!1;const F=u(L,D,R);r!==F&&(r=F,l(r.object)),U=h(w,L,D,N),U&&g(w,L,D,N),N!==null&&e.update(N,i.ELEMENT_ARRAY_BUFFER),(U||o)&&(o=!1,x(w,R,D,L),N!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(N).buffer))}function c(){return i.createVertexArray()}function l(w){return i.bindVertexArray(w)}function f(w){return i.deleteVertexArray(w)}function u(w,R,D){const L=D.wireframe===!0;let N=n[w.id];N===void 0&&(N={},n[w.id]=N);let U=N[R.id];U===void 0&&(U={},N[R.id]=U);let F=U[L];return F===void 0&&(F=d(c()),U[L]=F),F}function d(w){const R=[],D=[],L=[];for(let N=0;N<t;N++)R[N]=0,D[N]=0,L[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:D,attributeDivisors:L,object:w,attributes:{},index:null}}function h(w,R,D,L){const N=r.attributes,U=R.attributes;let F=0;const X=D.getAttributes();for(const O in X)if(X[O].location>=0){const j=N[O];let G=U[O];if(G===void 0&&(O==="instanceMatrix"&&w.instanceMatrix&&(G=w.instanceMatrix),O==="instanceColor"&&w.instanceColor&&(G=w.instanceColor)),j===void 0||j.attribute!==G||G&&j.data!==G.data)return!0;F++}return r.attributesNum!==F||r.index!==L}function g(w,R,D,L){const N={},U=R.attributes;let F=0;const X=D.getAttributes();for(const O in X)if(X[O].location>=0){let j=U[O];j===void 0&&(O==="instanceMatrix"&&w.instanceMatrix&&(j=w.instanceMatrix),O==="instanceColor"&&w.instanceColor&&(j=w.instanceColor));const G={};G.attribute=j,j&&j.data&&(G.data=j.data),N[O]=G,F++}r.attributes=N,r.attributesNum=F,r.index=L}function _(){const w=r.newAttributes;for(let R=0,D=w.length;R<D;R++)w[R]=0}function m(w){p(w,0)}function p(w,R){const D=r.newAttributes,L=r.enabledAttributes,N=r.attributeDivisors;D[w]=1,L[w]===0&&(i.enableVertexAttribArray(w),L[w]=1),N[w]!==R&&(i.vertexAttribDivisor(w,R),N[w]=R)}function y(){const w=r.newAttributes,R=r.enabledAttributes;for(let D=0,L=R.length;D<L;D++)R[D]!==w[D]&&(i.disableVertexAttribArray(D),R[D]=0)}function v(w,R,D,L,N,U,F){F===!0?i.vertexAttribIPointer(w,R,D,N,U):i.vertexAttribPointer(w,R,D,L,N,U)}function x(w,R,D,L){_();const N=L.attributes,U=D.getAttributes(),F=R.defaultAttributeValues;for(const X in U){const O=U[X];if(O.location>=0){let ne=N[X];if(ne===void 0&&(X==="instanceMatrix"&&w.instanceMatrix&&(ne=w.instanceMatrix),X==="instanceColor"&&w.instanceColor&&(ne=w.instanceColor)),ne!==void 0){const j=ne.normalized,G=ne.itemSize,K=e.get(ne);if(K===void 0)continue;const oe=K.buffer,_e=K.type,de=K.bytesPerElement,H=_e===i.INT||_e===i.UNSIGNED_INT||ne.gpuType===Hl;if(ne.isInterleavedBufferAttribute){const V=ne.data,ie=V.stride,fe=ne.offset;if(V.isInstancedInterleavedBuffer){for(let re=0;re<O.locationSize;re++)p(O.location+re,V.meshPerAttribute);w.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let re=0;re<O.locationSize;re++)m(O.location+re);i.bindBuffer(i.ARRAY_BUFFER,oe);for(let re=0;re<O.locationSize;re++)v(O.location+re,G/O.locationSize,_e,j,ie*de,(fe+G/O.locationSize*re)*de,H)}else{if(ne.isInstancedBufferAttribute){for(let V=0;V<O.locationSize;V++)p(O.location+V,ne.meshPerAttribute);w.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=ne.meshPerAttribute*ne.count)}else for(let V=0;V<O.locationSize;V++)m(O.location+V);i.bindBuffer(i.ARRAY_BUFFER,oe);for(let V=0;V<O.locationSize;V++)v(O.location+V,G/O.locationSize,_e,j,G*de,G/O.locationSize*V*de,H)}}else if(F!==void 0){const j=F[X];if(j!==void 0)switch(j.length){case 2:i.vertexAttrib2fv(O.location,j);break;case 3:i.vertexAttrib3fv(O.location,j);break;case 4:i.vertexAttrib4fv(O.location,j);break;default:i.vertexAttrib1fv(O.location,j)}}}}y()}function S(){A();for(const w in n){const R=n[w];for(const D in R){const L=R[D];for(const N in L)f(L[N].object),delete L[N];delete R[D]}delete n[w]}}function M(w){if(n[w.id]===void 0)return;const R=n[w.id];for(const D in R){const L=R[D];for(const N in L)f(L[N].object),delete L[N];delete R[D]}delete n[w.id]}function T(w){for(const R in n){const D=n[R];if(D[w.id]===void 0)continue;const L=D[w.id];for(const N in L)f(L[N].object),delete L[N];delete D[w.id]}}function A(){b(),o=!0,r!==s&&(r=s,l(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:A,resetDefaultState:b,dispose:S,releaseStatesOfGeometry:M,releaseStatesOfProgram:T,initAttributes:_,enableAttribute:m,disableUnusedAttributes:y}}function D_(i,e,t){let n;function s(l){n=l}function r(l,f){i.drawArrays(n,l,f),t.update(f,n,1)}function o(l,f,u){u!==0&&(i.drawArraysInstanced(n,l,f,u),t.update(f,n,u))}function a(l,f,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,f,0,u);let h=0;for(let g=0;g<u;g++)h+=f[g];t.update(h,n,1)}function c(l,f,u,d){if(u===0)return;const h=e.get("WEBGL_multi_draw");if(h===null)for(let g=0;g<l.length;g++)o(l[g],f[g],d[g]);else{h.multiDrawArraysInstancedWEBGL(n,l,0,f,0,d,0,u);let g=0;for(let _=0;_<u;_++)g+=f[_]*d[_];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function U_(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const T=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(T){return!(T!==Ln&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){const A=T===ho&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(T!==oi&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==qn&&!A)}function c(T){if(T==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const f=c(l);f!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",f,"instead."),l=f);const u=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),S=g>0,M=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:h,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:y,maxVaryings:v,maxFragmentUniforms:x,vertexTextures:S,maxSamples:M}}function N_(i){const e=this;let t=null,n=0,s=!1,r=!1;const o=new as,a=new tt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const h=u.length!==0||d||n!==0||s;return s=d,n=u.length,h},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=f(u,d,0)},this.setState=function(u,d,h){const g=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?f(null):l();else{const y=r?0:n,v=y*4;let x=p.clippingState||null;c.value=x,x=f(g,d,v,h);for(let S=0;S!==v;++S)x[S]=t[S];p.clippingState=x,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function f(u,d,h,g){const _=u!==null?u.length:0;let m=null;if(_!==0){if(m=c.value,g!==!0||m===null){const p=h+_*4,y=d.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<p)&&(m=new Float32Array(p));for(let v=0,x=h;v!==_;++v,x+=4)o.copy(u[v]).applyMatrix4(y,a),o.normal.toArray(m,x),m[x+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}function F_(i){let e=new WeakMap;function t(o,a){return a===Zc?o.mapping=dr:a===Jc&&(o.mapping=fr),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===Zc||a===Jc)if(e.has(o)){const c=e.get(o).texture;return t(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new sm(c.height);return l.fromEquirectangularTexture(i,o),e.set(o,l),o.addEventListener("dispose",s),t(l.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}const tr=4,_d=[.125,.215,.35,.446,.526,.582],ds=20,Mc=new ru,xd=new Te;let Sc=null,bc=0,wc=0,Tc=!1;const cs=(1+Math.sqrt(5))/2,js=1/cs,vd=[new z(-cs,js,0),new z(cs,js,0),new z(-js,0,cs),new z(js,0,cs),new z(0,cs,-js),new z(0,cs,js),new z(-1,1,-1),new z(1,1,-1),new z(-1,1,1),new z(1,1,1)],O_=new z;class yd{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){const{size:o=256,position:a=O_}=r;Sc=this._renderer.getRenderTarget(),bc=this._renderer.getActiveCubeFace(),wc=this._renderer.getActiveMipmapLevel(),Tc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,s,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=bd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Sd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Sc,bc,wc),this._renderer.xr.enabled=Tc,e.scissorTest=!1,Zo(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===dr||e.mapping===fr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Sc=this._renderer.getRenderTarget(),bc=this._renderer.getActiveCubeFace(),wc=this._renderer.getActiveMipmapLevel(),Tc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:tn,minFilter:tn,generateMipmaps:!1,type:ho,format:Ln,colorSpace:un,depthBuffer:!1},s=Md(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Md(e,t,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=z_(r)),this._blurMaterial=k_(r,e,t)}return s}_compileMaterial(e){const t=new ot(this._lodPlanes[0],e);this._renderer.compile(t,Mc)}_sceneToCubeUV(e,t,n,s,r){const c=new cn(90,1,t,n),l=[1,-1,1,1,1,1],f=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,h=u.toneMapping;u.getClearColor(xd),u.toneMapping=ji,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));const _=new Yt({name:"PMREM.Background",side:nn,depthWrite:!1,depthTest:!1}),m=new ot(new bi,_);let p=!1;const y=e.background;y?y.isColor&&(_.color.copy(y),e.background=null,p=!0):(_.color.copy(xd),p=!0);for(let v=0;v<6;v++){const x=v%3;x===0?(c.up.set(0,l[v],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+f[v],r.y,r.z)):x===1?(c.up.set(0,0,l[v]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+f[v],r.z)):(c.up.set(0,l[v],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+f[v]));const S=this._cubeSize;Zo(s,x*S,v>2?S:0,S,S),u.setRenderTarget(s),p&&u.render(m,c),u.render(e,c)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=h,u.autoClear=d,e.background=y}_textureToCubeUV(e,t){const n=this._renderer,s=e.mapping===dr||e.mapping===fr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=bd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Sd());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new ot(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;const c=this._cubeSize;Zo(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,Mc)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=vd[(s-r-1)%vd.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const f=3,u=new ot(this._lodPlanes[s],l),d=l.uniforms,h=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*h):2*Math.PI/(2*ds-1),_=r/g,m=isFinite(r)?1+Math.floor(f*_):ds;m>ds&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ds}`);const p=[];let y=0;for(let T=0;T<ds;++T){const A=T/_,b=Math.exp(-A*A/2);p.push(b),T===0?y+=b:T<m&&(y+=2*b)}for(let T=0;T<p.length;T++)p[T]=p[T]/y;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:v}=this;d.dTheta.value=g,d.mipInt.value=v-n;const x=this._sizeLods[s],S=3*x*(s>v-tr?s-v+tr:0),M=4*(this._cubeSize-x);Zo(t,S,M,3*x,2*x),c.setRenderTarget(t),c.render(u,Mc)}}function z_(i){const e=[],t=[],n=[];let s=i;const r=i-tr+1+_d.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);t.push(a);let c=1/a;o>i-tr?c=_d[o-i+tr-1]:o===0&&(c=0),n.push(c);const l=1/(a-2),f=-l,u=1+l,d=[f,f,u,f,u,u,f,f,u,u,f,u],h=6,g=6,_=3,m=2,p=1,y=new Float32Array(_*g*h),v=new Float32Array(m*g*h),x=new Float32Array(p*g*h);for(let M=0;M<h;M++){const T=M%3*2/3-1,A=M>2?0:-1,b=[T,A,0,T+2/3,A,0,T+2/3,A+1,0,T,A,0,T+2/3,A+1,0,T,A+1,0];y.set(b,_*g*M),v.set(d,m*g*M);const w=[M,M,M,M,M,M];x.set(w,p*g*M)}const S=new pt;S.setAttribute("position",new Ct(y,_)),S.setAttribute("uv",new Ct(v,m)),S.setAttribute("faceIndex",new Ct(x,p)),e.push(S),s>tr&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Md(i,e,t){const n=new xs(i,e,t);return n.texture.mapping=Ca,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Zo(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function k_(i,e,t){const n=new Float32Array(ds),s=new z(0,1,0);return new Mn({name:"SphericalGaussianBlur",defines:{n:ds,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:cu(),fragmentShader:`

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
		`,blending:Yi,depthTest:!1,depthWrite:!1})}function Sd(){return new Mn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:cu(),fragmentShader:`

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
		`,blending:Yi,depthTest:!1,depthWrite:!1})}function bd(){return new Mn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:cu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Yi,depthTest:!1,depthWrite:!1})}function cu(){return`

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
	`}function B_(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===Zc||c===Jc,f=c===dr||c===fr;if(l||f){let u=e.get(a);const d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new yd(i)),u=l?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{const h=a.image;return l&&h&&h.height>0||f&&h&&s(h)?(t===null&&(t=new yd(i)),u=l?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let c=0;const l=6;for(let f=0;f<l;f++)a[f]!==void 0&&c++;return c===l}function r(a){const c=a.target;c.removeEventListener("dispose",r);const l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function H_(i){const e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&co("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function V_(i,e,t,n){const s={},r=new WeakMap;function o(u){const d=u.target;d.index!==null&&e.remove(d.index);for(const g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete s[d.id];const h=r.get(d);h&&(e.remove(h),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,t.memory.geometries++),d}function c(u){const d=u.attributes;for(const h in d)e.update(d[h],i.ARRAY_BUFFER)}function l(u){const d=[],h=u.index,g=u.attributes.position;let _=0;if(h!==null){const y=h.array;_=h.version;for(let v=0,x=y.length;v<x;v+=3){const S=y[v+0],M=y[v+1],T=y[v+2];d.push(S,M,M,T,T,S)}}else if(g!==void 0){const y=g.array;_=g.version;for(let v=0,x=y.length/3-1;v<x;v+=3){const S=v+0,M=v+1,T=v+2;d.push(S,M,M,T,T,S)}}else return;const m=new(Pf(d)?Nf:Uf)(d,1);m.version=_;const p=r.get(u);p&&e.remove(p),r.set(u,m)}function f(u){const d=r.get(u);if(d){const h=u.index;h!==null&&d.version<h.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:f}}function G_(i,e,t){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,h){i.drawElements(n,h,r,d*o),t.update(h,n,1)}function l(d,h,g){g!==0&&(i.drawElementsInstanced(n,h,r,d*o,g),t.update(h,n,g))}function f(d,h,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,d,0,g);let m=0;for(let p=0;p<g;p++)m+=h[p];t.update(m,n,1)}function u(d,h,g,_){if(g===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)l(d[p]/o,h[p],_[p]);else{m.multiDrawElementsInstancedWEBGL(n,h,0,r,d,0,_,0,g);let p=0;for(let y=0;y<g;y++)p+=h[y]*_[y];t.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=f,this.renderMultiDrawInstances=u}function W_(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function X_(i,e,t){const n=new WeakMap,s=new at;function r(o,a,c){const l=o.morphTargetInfluences,f=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=f!==void 0?f.length:0;let d=n.get(a);if(d===void 0||d.count!==u){let b=function(){T.dispose(),n.delete(a),a.removeEventListener("dispose",b)};d!==void 0&&d.texture.dispose();const h=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],y=a.morphAttributes.color||[];let v=0;h===!0&&(v=1),g===!0&&(v=2),_===!0&&(v=3);let x=a.attributes.position.count*v,S=1;x>e.maxTextureSize&&(S=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);const M=new Float32Array(x*S*4*u),T=new Lf(M,x,S,u);T.type=qn,T.needsUpdate=!0;const A=v*4;for(let w=0;w<u;w++){const R=m[w],D=p[w],L=y[w],N=x*S*4*w;for(let U=0;U<R.count;U++){const F=U*A;h===!0&&(s.fromBufferAttribute(R,U),M[N+F+0]=s.x,M[N+F+1]=s.y,M[N+F+2]=s.z,M[N+F+3]=0),g===!0&&(s.fromBufferAttribute(D,U),M[N+F+4]=s.x,M[N+F+5]=s.y,M[N+F+6]=s.z,M[N+F+7]=0),_===!0&&(s.fromBufferAttribute(L,U),M[N+F+8]=s.x,M[N+F+9]=s.y,M[N+F+10]=s.z,M[N+F+11]=L.itemSize===4?s.w:1)}}d={count:u,texture:T,size:new ke(x,S)},n.set(a,d),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let h=0;for(let _=0;_<l.length;_++)h+=l[_];const g=a.morphTargetsRelative?1:1-h;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function $_(i,e,t,n){let s=new WeakMap;function r(c){const l=n.render.frame,f=c.geometry,u=e.get(c,f);if(s.get(u)!==l&&(e.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return u}function o(){s=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}const eh=new zt,wd=new Xf(1,1),th=new Lf,nh=new Hp,ih=new zf,Td=[],Ed=[],Ad=new Float32Array(16),Rd=new Float32Array(9),Cd=new Float32Array(4);function Tr(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let r=Td[s];if(r===void 0&&(r=new Float32Array(s),Td[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function kt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Bt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Fa(i,e){let t=Ed[e];t===void 0&&(t=new Int32Array(e),Ed[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function q_(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Y_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kt(t,e))return;i.uniform2fv(this.addr,e),Bt(t,e)}}function j_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(kt(t,e))return;i.uniform3fv(this.addr,e),Bt(t,e)}}function K_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kt(t,e))return;i.uniform4fv(this.addr,e),Bt(t,e)}}function Z_(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(kt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Bt(t,e)}else{if(kt(t,n))return;Cd.set(n),i.uniformMatrix2fv(this.addr,!1,Cd),Bt(t,n)}}function J_(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(kt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Bt(t,e)}else{if(kt(t,n))return;Rd.set(n),i.uniformMatrix3fv(this.addr,!1,Rd),Bt(t,n)}}function Q_(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(kt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Bt(t,e)}else{if(kt(t,n))return;Ad.set(n),i.uniformMatrix4fv(this.addr,!1,Ad),Bt(t,n)}}function ex(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function tx(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kt(t,e))return;i.uniform2iv(this.addr,e),Bt(t,e)}}function nx(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(kt(t,e))return;i.uniform3iv(this.addr,e),Bt(t,e)}}function ix(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kt(t,e))return;i.uniform4iv(this.addr,e),Bt(t,e)}}function sx(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function rx(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kt(t,e))return;i.uniform2uiv(this.addr,e),Bt(t,e)}}function ox(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(kt(t,e))return;i.uniform3uiv(this.addr,e),Bt(t,e)}}function ax(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kt(t,e))return;i.uniform4uiv(this.addr,e),Bt(t,e)}}function cx(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(wd.compareFunction=Cf,r=wd):r=eh,t.setTexture2D(e||r,s)}function lx(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||nh,s)}function ux(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||ih,s)}function dx(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||th,s)}function fx(i){switch(i){case 5126:return q_;case 35664:return Y_;case 35665:return j_;case 35666:return K_;case 35674:return Z_;case 35675:return J_;case 35676:return Q_;case 5124:case 35670:return ex;case 35667:case 35671:return tx;case 35668:case 35672:return nx;case 35669:case 35673:return ix;case 5125:return sx;case 36294:return rx;case 36295:return ox;case 36296:return ax;case 35678:case 36198:case 36298:case 36306:case 35682:return cx;case 35679:case 36299:case 36307:return lx;case 35680:case 36300:case 36308:case 36293:return ux;case 36289:case 36303:case 36311:case 36292:return dx}}function hx(i,e){i.uniform1fv(this.addr,e)}function px(i,e){const t=Tr(e,this.size,2);i.uniform2fv(this.addr,t)}function mx(i,e){const t=Tr(e,this.size,3);i.uniform3fv(this.addr,t)}function gx(i,e){const t=Tr(e,this.size,4);i.uniform4fv(this.addr,t)}function _x(i,e){const t=Tr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function xx(i,e){const t=Tr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function vx(i,e){const t=Tr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function yx(i,e){i.uniform1iv(this.addr,e)}function Mx(i,e){i.uniform2iv(this.addr,e)}function Sx(i,e){i.uniform3iv(this.addr,e)}function bx(i,e){i.uniform4iv(this.addr,e)}function wx(i,e){i.uniform1uiv(this.addr,e)}function Tx(i,e){i.uniform2uiv(this.addr,e)}function Ex(i,e){i.uniform3uiv(this.addr,e)}function Ax(i,e){i.uniform4uiv(this.addr,e)}function Rx(i,e,t){const n=this.cache,s=e.length,r=Fa(t,s);kt(n,r)||(i.uniform1iv(this.addr,r),Bt(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||eh,r[o])}function Cx(i,e,t){const n=this.cache,s=e.length,r=Fa(t,s);kt(n,r)||(i.uniform1iv(this.addr,r),Bt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||nh,r[o])}function Px(i,e,t){const n=this.cache,s=e.length,r=Fa(t,s);kt(n,r)||(i.uniform1iv(this.addr,r),Bt(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||ih,r[o])}function Lx(i,e,t){const n=this.cache,s=e.length,r=Fa(t,s);kt(n,r)||(i.uniform1iv(this.addr,r),Bt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||th,r[o])}function Ix(i){switch(i){case 5126:return hx;case 35664:return px;case 35665:return mx;case 35666:return gx;case 35674:return _x;case 35675:return xx;case 35676:return vx;case 5124:case 35670:return yx;case 35667:case 35671:return Mx;case 35668:case 35672:return Sx;case 35669:case 35673:return bx;case 5125:return wx;case 36294:return Tx;case 36295:return Ex;case 36296:return Ax;case 35678:case 36198:case 36298:case 36306:case 35682:return Rx;case 35679:case 36299:case 36307:return Cx;case 35680:case 36300:case 36308:case 36293:return Px;case 36289:case 36303:case 36311:case 36292:return Lx}}class Dx{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=fx(t.type)}}class Ux{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Ix(t.type)}}class Nx{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(e,t[a.id],n)}}}const Ec=/(\w+)(\])?(\[|\.)?/g;function Pd(i,e){i.seq.push(e),i.map[e.id]=e}function Fx(i,e,t){const n=i.name,s=n.length;for(Ec.lastIndex=0;;){const r=Ec.exec(n),o=Ec.lastIndex;let a=r[1];const c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Pd(t,l===void 0?new Dx(a,i,e):new Ux(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new Nx(a),Pd(t,u)),t=u}}}class fa{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);Fx(r,o,this)}}setValue(e,t,n,s){const r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){const a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,r=e.length;s!==r;++s){const o=e[s];o.id in t&&n.push(o)}return n}}function Ld(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const Ox=37297;let zx=0;function kx(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}const Id=new tt;function Bx(i){dt._getMatrix(Id,dt.workingColorSpace,i);const e=`mat3( ${Id.elements.map(t=>t.toFixed(4))} )`;switch(dt.getTransfer(i)){case xa:return[e,"LinearTransferOETF"];case yt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Dd(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+kx(i.getShaderSource(e),a)}else return r}function Hx(i,e){const t=Bx(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Vx(i,e){let t;switch(e){case Qh:t="Linear";break;case ep:t="Reinhard";break;case tp:t="Cineon";break;case np:t="ACESFilmic";break;case sp:t="AgX";break;case rp:t="Neutral";break;case ip:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Jo=new z;function Gx(){dt.getLuminanceCoefficients(Jo);const i=Jo.x.toFixed(4),e=Jo.y.toFixed(4),t=Jo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Wx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter($r).join(`
`)}function Xx(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function $x(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(e,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function $r(i){return i!==""}function Ud(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Nd(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const qx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Pl(i){return i.replace(qx,jx)}const Yx=new Map;function jx(i,e){let t=nt[e];if(t===void 0){const n=Yx.get(e);if(n!==void 0)t=nt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Pl(t)}const Kx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Fd(i){return i.replace(Kx,Zx)}function Zx(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Od(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function Jx(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===gf?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===_f?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===_i&&(e="SHADOWMAP_TYPE_VSM"),e}function Qx(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case dr:case fr:e="ENVMAP_TYPE_CUBE";break;case Ca:e="ENVMAP_TYPE_CUBE_UV";break}return e}function ev(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===fr&&(e="ENVMAP_MODE_REFRACTION"),e}function tv(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Bl:e="ENVMAP_BLENDING_MULTIPLY";break;case Zh:e="ENVMAP_BLENDING_MIX";break;case Jh:e="ENVMAP_BLENDING_ADD";break}return e}function nv(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function iv(i,e,t,n){const s=i.getContext(),r=t.defines;let o=t.vertexShader,a=t.fragmentShader;const c=Jx(t),l=Qx(t),f=ev(t),u=tv(t),d=nv(t),h=Wx(t),g=Xx(r),_=s.createProgram();let m,p,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter($r).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter($r).join(`
`),p.length>0&&(p+=`
`)):(m=[Od(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter($r).join(`
`),p=[Od(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+f:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ji?"#define TONE_MAPPING":"",t.toneMapping!==ji?nt.tonemapping_pars_fragment:"",t.toneMapping!==ji?Vx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",nt.colorspace_pars_fragment,Hx("linearToOutputTexel",t.outputColorSpace),Gx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter($r).join(`
`)),o=Pl(o),o=Ud(o,t),o=Nd(o,t),a=Pl(a),a=Ud(a,t),a=Nd(a,t),o=Fd(o),a=Fd(a),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===Lu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Lu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const v=y+m+o,x=y+p+a,S=Ld(s,s.VERTEX_SHADER,v),M=Ld(s,s.FRAGMENT_SHADER,x);s.attachShader(_,S),s.attachShader(_,M),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function T(R){if(i.debug.checkShaderErrors){const D=s.getProgramInfoLog(_)||"",L=s.getShaderInfoLog(S)||"",N=s.getShaderInfoLog(M)||"",U=D.trim(),F=L.trim(),X=N.trim();let O=!0,ne=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(O=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,S,M);else{const j=Dd(s,S,"vertex"),G=Dd(s,M,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+U+`
`+j+`
`+G)}else U!==""?console.warn("THREE.WebGLProgram: Program Info Log:",U):(F===""||X==="")&&(ne=!1);ne&&(R.diagnostics={runnable:O,programLog:U,vertexShader:{log:F,prefix:m},fragmentShader:{log:X,prefix:p}})}s.deleteShader(S),s.deleteShader(M),A=new fa(s,_),b=$x(s,_)}let A;this.getUniforms=function(){return A===void 0&&T(this),A};let b;this.getAttributes=function(){return b===void 0&&T(this),b};let w=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=s.getProgramParameter(_,Ox)),w},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=zx++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=S,this.fragmentShader=M,this}let sv=0;class rv{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new ov(e),t.set(e,n)),n}}class ov{constructor(e){this.id=sv++,this.code=e,this.usedTimes=0}}function av(i,e,t,n,s,r,o){const a=new If,c=new rv,l=new Set,f=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures;let h=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(b){return l.add(b),b===0?"uv":`uv${b}`}function m(b,w,R,D,L){const N=D.fog,U=L.geometry,F=b.isMeshStandardMaterial?D.environment:null,X=(b.isMeshStandardMaterial?t:e).get(b.envMap||F),O=X&&X.mapping===Ca?X.image.height:null,ne=g[b.type];b.precision!==null&&(h=s.getMaxPrecision(b.precision),h!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",h,"instead."));const j=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,G=j!==void 0?j.length:0;let K=0;U.morphAttributes.position!==void 0&&(K=1),U.morphAttributes.normal!==void 0&&(K=2),U.morphAttributes.color!==void 0&&(K=3);let oe,_e,de,H;if(ne){const Xe=ni[ne];oe=Xe.vertexShader,_e=Xe.fragmentShader}else oe=b.vertexShader,_e=b.fragmentShader,c.update(b),de=c.getVertexShaderID(b),H=c.getFragmentShaderID(b);const V=i.getRenderTarget(),ie=i.state.buffers.depth.getReversed(),fe=L.isInstancedMesh===!0,re=L.isBatchedMesh===!0,Ie=!!b.map,He=!!b.matcap,I=!!X,ce=!!b.aoMap,be=!!b.lightMap,he=!!b.bumpMap,Se=!!b.normalMap,Z=!!b.displacementMap,Y=!!b.emissiveMap,we=!!b.metalnessMap,Ve=!!b.roughnessMap,ze=b.anisotropy>0,P=b.clearcoat>0,E=b.dispersion>0,$=b.iridescence>0,ee=b.sheen>0,ue=b.transmission>0,J=ze&&!!b.anisotropyMap,Ae=P&&!!b.clearcoatMap,ye=P&&!!b.clearcoatNormalMap,Le=P&&!!b.clearcoatRoughnessMap,Fe=$&&!!b.iridescenceMap,pe=$&&!!b.iridescenceThicknessMap,Me=ee&&!!b.sheenColorMap,We=ee&&!!b.sheenRoughnessMap,Oe=!!b.specularMap,Ee=!!b.specularColorMap,Je=!!b.specularIntensityMap,B=ue&&!!b.transmissionMap,me=ue&&!!b.thicknessMap,xe=!!b.gradientMap,Re=!!b.alphaMap,ge=b.alphaTest>0,le=!!b.alphaHash,De=!!b.extensions;let Qe=ji;b.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&(Qe=i.toneMapping);const ft={shaderID:ne,shaderType:b.type,shaderName:b.name,vertexShader:oe,fragmentShader:_e,defines:b.defines,customVertexShaderID:de,customFragmentShaderID:H,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:h,batching:re,batchingColor:re&&L._colorsTexture!==null,instancing:fe,instancingColor:fe&&L.instanceColor!==null,instancingMorph:fe&&L.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:V===null?i.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:un,alphaToCoverage:!!b.alphaToCoverage,map:Ie,matcap:He,envMap:I,envMapMode:I&&X.mapping,envMapCubeUVHeight:O,aoMap:ce,lightMap:be,bumpMap:he,normalMap:Se,displacementMap:d&&Z,emissiveMap:Y,normalMapObjectSpace:Se&&b.normalMapType===up,normalMapTangentSpace:Se&&b.normalMapType===ql,metalnessMap:we,roughnessMap:Ve,anisotropy:ze,anisotropyMap:J,clearcoat:P,clearcoatMap:Ae,clearcoatNormalMap:ye,clearcoatRoughnessMap:Le,dispersion:E,iridescence:$,iridescenceMap:Fe,iridescenceThicknessMap:pe,sheen:ee,sheenColorMap:Me,sheenRoughnessMap:We,specularMap:Oe,specularColorMap:Ee,specularIntensityMap:Je,transmission:ue,transmissionMap:B,thicknessMap:me,gradientMap:xe,opaque:b.transparent===!1&&b.blending===nr&&b.alphaToCoverage===!1,alphaMap:Re,alphaTest:ge,alphaHash:le,combine:b.combine,mapUv:Ie&&_(b.map.channel),aoMapUv:ce&&_(b.aoMap.channel),lightMapUv:be&&_(b.lightMap.channel),bumpMapUv:he&&_(b.bumpMap.channel),normalMapUv:Se&&_(b.normalMap.channel),displacementMapUv:Z&&_(b.displacementMap.channel),emissiveMapUv:Y&&_(b.emissiveMap.channel),metalnessMapUv:we&&_(b.metalnessMap.channel),roughnessMapUv:Ve&&_(b.roughnessMap.channel),anisotropyMapUv:J&&_(b.anisotropyMap.channel),clearcoatMapUv:Ae&&_(b.clearcoatMap.channel),clearcoatNormalMapUv:ye&&_(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Le&&_(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Fe&&_(b.iridescenceMap.channel),iridescenceThicknessMapUv:pe&&_(b.iridescenceThicknessMap.channel),sheenColorMapUv:Me&&_(b.sheenColorMap.channel),sheenRoughnessMapUv:We&&_(b.sheenRoughnessMap.channel),specularMapUv:Oe&&_(b.specularMap.channel),specularColorMapUv:Ee&&_(b.specularColorMap.channel),specularIntensityMapUv:Je&&_(b.specularIntensityMap.channel),transmissionMapUv:B&&_(b.transmissionMap.channel),thicknessMapUv:me&&_(b.thicknessMap.channel),alphaMapUv:Re&&_(b.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(Se||ze),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!U.attributes.uv&&(Ie||Re),fog:!!N,useFog:b.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:b.flatShading===!0&&b.wireframe===!1,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ie,skinning:L.isSkinnedMesh===!0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:G,morphTextureStride:K,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:Qe,decodeVideoTexture:Ie&&b.map.isVideoTexture===!0&&dt.getTransfer(b.map.colorSpace)===yt,decodeVideoTextureEmissive:Y&&b.emissiveMap.isVideoTexture===!0&&dt.getTransfer(b.emissiveMap.colorSpace)===yt,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Ft,flipSided:b.side===nn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:De&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(De&&b.extensions.multiDraw===!0||re)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return ft.vertexUv1s=l.has(1),ft.vertexUv2s=l.has(2),ft.vertexUv3s=l.has(3),l.clear(),ft}function p(b){const w=[];if(b.shaderID?w.push(b.shaderID):(w.push(b.customVertexShaderID),w.push(b.customFragmentShaderID)),b.defines!==void 0)for(const R in b.defines)w.push(R),w.push(b.defines[R]);return b.isRawShaderMaterial===!1&&(y(w,b),v(w,b),w.push(i.outputColorSpace)),w.push(b.customProgramCacheKey),w.join()}function y(b,w){b.push(w.precision),b.push(w.outputColorSpace),b.push(w.envMapMode),b.push(w.envMapCubeUVHeight),b.push(w.mapUv),b.push(w.alphaMapUv),b.push(w.lightMapUv),b.push(w.aoMapUv),b.push(w.bumpMapUv),b.push(w.normalMapUv),b.push(w.displacementMapUv),b.push(w.emissiveMapUv),b.push(w.metalnessMapUv),b.push(w.roughnessMapUv),b.push(w.anisotropyMapUv),b.push(w.clearcoatMapUv),b.push(w.clearcoatNormalMapUv),b.push(w.clearcoatRoughnessMapUv),b.push(w.iridescenceMapUv),b.push(w.iridescenceThicknessMapUv),b.push(w.sheenColorMapUv),b.push(w.sheenRoughnessMapUv),b.push(w.specularMapUv),b.push(w.specularColorMapUv),b.push(w.specularIntensityMapUv),b.push(w.transmissionMapUv),b.push(w.thicknessMapUv),b.push(w.combine),b.push(w.fogExp2),b.push(w.sizeAttenuation),b.push(w.morphTargetsCount),b.push(w.morphAttributeCount),b.push(w.numDirLights),b.push(w.numPointLights),b.push(w.numSpotLights),b.push(w.numSpotLightMaps),b.push(w.numHemiLights),b.push(w.numRectAreaLights),b.push(w.numDirLightShadows),b.push(w.numPointLightShadows),b.push(w.numSpotLightShadows),b.push(w.numSpotLightShadowsWithMaps),b.push(w.numLightProbes),b.push(w.shadowMapType),b.push(w.toneMapping),b.push(w.numClippingPlanes),b.push(w.numClipIntersection),b.push(w.depthPacking)}function v(b,w){a.disableAll(),w.supportsVertexTextures&&a.enable(0),w.instancing&&a.enable(1),w.instancingColor&&a.enable(2),w.instancingMorph&&a.enable(3),w.matcap&&a.enable(4),w.envMap&&a.enable(5),w.normalMapObjectSpace&&a.enable(6),w.normalMapTangentSpace&&a.enable(7),w.clearcoat&&a.enable(8),w.iridescence&&a.enable(9),w.alphaTest&&a.enable(10),w.vertexColors&&a.enable(11),w.vertexAlphas&&a.enable(12),w.vertexUv1s&&a.enable(13),w.vertexUv2s&&a.enable(14),w.vertexUv3s&&a.enable(15),w.vertexTangents&&a.enable(16),w.anisotropy&&a.enable(17),w.alphaHash&&a.enable(18),w.batching&&a.enable(19),w.dispersion&&a.enable(20),w.batchingColor&&a.enable(21),w.gradientMap&&a.enable(22),b.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),b.push(a.mask)}function x(b){const w=g[b.type];let R;if(w){const D=ni[w];R=em.clone(D.uniforms)}else R=b.uniforms;return R}function S(b,w){let R;for(let D=0,L=f.length;D<L;D++){const N=f[D];if(N.cacheKey===w){R=N,++R.usedTimes;break}}return R===void 0&&(R=new iv(i,w,b,r),f.push(R)),R}function M(b){if(--b.usedTimes===0){const w=f.indexOf(b);f[w]=f[f.length-1],f.pop(),b.destroy()}}function T(b){c.remove(b)}function A(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:x,acquireProgram:S,releaseProgram:M,releaseShaderCache:T,programs:f,dispose:A}}function cv(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function lv(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function zd(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function kd(){const i=[];let e=0;const t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(u,d,h,g,_,m){let p=i[e];return p===void 0?(p={id:u.id,object:u,geometry:d,material:h,groupOrder:g,renderOrder:u.renderOrder,z:_,group:m},i[e]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=h,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=_,p.group=m),e++,p}function a(u,d,h,g,_,m){const p=o(u,d,h,g,_,m);h.transmission>0?n.push(p):h.transparent===!0?s.push(p):t.push(p)}function c(u,d,h,g,_,m){const p=o(u,d,h,g,_,m);h.transmission>0?n.unshift(p):h.transparent===!0?s.unshift(p):t.unshift(p)}function l(u,d){t.length>1&&t.sort(u||lv),n.length>1&&n.sort(d||zd),s.length>1&&s.sort(d||zd)}function f(){for(let u=e,d=i.length;u<d;u++){const h=i[u];if(h.id===null)break;h.id=null,h.object=null,h.geometry=null,h.material=null,h.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:f,sort:l}}function uv(){let i=new WeakMap;function e(n,s){const r=i.get(n);let o;return r===void 0?(o=new kd,i.set(n,[o])):s>=r.length?(o=new kd,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function dv(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new z,color:new Te};break;case"SpotLight":t={position:new z,direction:new z,color:new Te,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new z,color:new Te,distance:0,decay:0};break;case"HemisphereLight":t={direction:new z,skyColor:new Te,groundColor:new Te};break;case"RectAreaLight":t={color:new Te,position:new z,halfWidth:new z,halfHeight:new z};break}return i[e.id]=t,t}}}function fv(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ke};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ke};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ke,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let hv=0;function pv(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function mv(i){const e=new dv,t=fv(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new z);const s=new z,r=new Ze,o=new Ze;function a(l){let f=0,u=0,d=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let h=0,g=0,_=0,m=0,p=0,y=0,v=0,x=0,S=0,M=0,T=0;l.sort(pv);for(let b=0,w=l.length;b<w;b++){const R=l[b],D=R.color,L=R.intensity,N=R.distance,U=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)f+=D.r*L,u+=D.g*L,d+=D.b*L;else if(R.isLightProbe){for(let F=0;F<9;F++)n.probe[F].addScaledVector(R.sh.coefficients[F],L);T++}else if(R.isDirectionalLight){const F=e.get(R);if(F.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){const X=R.shadow,O=t.get(R);O.shadowIntensity=X.intensity,O.shadowBias=X.bias,O.shadowNormalBias=X.normalBias,O.shadowRadius=X.radius,O.shadowMapSize=X.mapSize,n.directionalShadow[h]=O,n.directionalShadowMap[h]=U,n.directionalShadowMatrix[h]=R.shadow.matrix,y++}n.directional[h]=F,h++}else if(R.isSpotLight){const F=e.get(R);F.position.setFromMatrixPosition(R.matrixWorld),F.color.copy(D).multiplyScalar(L),F.distance=N,F.coneCos=Math.cos(R.angle),F.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),F.decay=R.decay,n.spot[_]=F;const X=R.shadow;if(R.map&&(n.spotLightMap[S]=R.map,S++,X.updateMatrices(R),R.castShadow&&M++),n.spotLightMatrix[_]=X.matrix,R.castShadow){const O=t.get(R);O.shadowIntensity=X.intensity,O.shadowBias=X.bias,O.shadowNormalBias=X.normalBias,O.shadowRadius=X.radius,O.shadowMapSize=X.mapSize,n.spotShadow[_]=O,n.spotShadowMap[_]=U,x++}_++}else if(R.isRectAreaLight){const F=e.get(R);F.color.copy(D).multiplyScalar(L),F.halfWidth.set(R.width*.5,0,0),F.halfHeight.set(0,R.height*.5,0),n.rectArea[m]=F,m++}else if(R.isPointLight){const F=e.get(R);if(F.color.copy(R.color).multiplyScalar(R.intensity),F.distance=R.distance,F.decay=R.decay,R.castShadow){const X=R.shadow,O=t.get(R);O.shadowIntensity=X.intensity,O.shadowBias=X.bias,O.shadowNormalBias=X.normalBias,O.shadowRadius=X.radius,O.shadowMapSize=X.mapSize,O.shadowCameraNear=X.camera.near,O.shadowCameraFar=X.camera.far,n.pointShadow[g]=O,n.pointShadowMap[g]=U,n.pointShadowMatrix[g]=R.shadow.matrix,v++}n.point[g]=F,g++}else if(R.isHemisphereLight){const F=e.get(R);F.skyColor.copy(R.color).multiplyScalar(L),F.groundColor.copy(R.groundColor).multiplyScalar(L),n.hemi[p]=F,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Pe.LTC_FLOAT_1,n.rectAreaLTC2=Pe.LTC_FLOAT_2):(n.rectAreaLTC1=Pe.LTC_HALF_1,n.rectAreaLTC2=Pe.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=u,n.ambient[2]=d;const A=n.hash;(A.directionalLength!==h||A.pointLength!==g||A.spotLength!==_||A.rectAreaLength!==m||A.hemiLength!==p||A.numDirectionalShadows!==y||A.numPointShadows!==v||A.numSpotShadows!==x||A.numSpotMaps!==S||A.numLightProbes!==T)&&(n.directional.length=h,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=x+S-M,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=M,n.numLightProbes=T,A.directionalLength=h,A.pointLength=g,A.spotLength=_,A.rectAreaLength=m,A.hemiLength=p,A.numDirectionalShadows=y,A.numPointShadows=v,A.numSpotShadows=x,A.numSpotMaps=S,A.numLightProbes=T,n.version=hv++)}function c(l,f){let u=0,d=0,h=0,g=0,_=0;const m=f.matrixWorldInverse;for(let p=0,y=l.length;p<y;p++){const v=l[p];if(v.isDirectionalLight){const x=n.directional[u];x.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),u++}else if(v.isSpotLight){const x=n.spot[h];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),h++}else if(v.isRectAreaLight){const x=n.rectArea[g];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(m),o.identity(),r.copy(v.matrixWorld),r.premultiply(m),o.extractRotation(r),x.halfWidth.set(v.width*.5,0,0),x.halfHeight.set(0,v.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),g++}else if(v.isPointLight){const x=n.point[d];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(m),d++}else if(v.isHemisphereLight){const x=n.hemi[_];x.direction.setFromMatrixPosition(v.matrixWorld),x.direction.transformDirection(m),_++}}}return{setup:a,setupView:c,state:n}}function Bd(i){const e=new mv(i),t=[],n=[];function s(f){l.camera=f,t.length=0,n.length=0}function r(f){t.push(f)}function o(f){n.push(f)}function a(){e.setup(t)}function c(f){e.setupView(t,f)}const l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function gv(i){let e=new WeakMap;function t(s,r=0){const o=e.get(s);let a;return o===void 0?(a=new Bd(i),e.set(s,[a])):r>=o.length?(a=new Bd(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}const _v=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,xv=`uniform sampler2D shadow_pass;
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
}`;function vv(i,e,t){let n=new Jl;const s=new ke,r=new ke,o=new at,a=new qf({depthPacking:Rf}),c=new xm,l={},f=t.maxTextureSize,u={[Mi]:nn,[nn]:Mi,[Ft]:Ft},d=new Mn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ke},radius:{value:4}},vertexShader:_v,fragmentShader:xv}),h=d.clone();h.defines.HORIZONTAL_PASS=1;const g=new pt;g.setAttribute("position",new Ct(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new ot(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=gf;let p=this.type;this.render=function(M,T,A){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||M.length===0)return;const b=i.getRenderTarget(),w=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),D=i.state;D.setBlending(Yi),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);const L=p!==_i&&this.type===_i,N=p===_i&&this.type!==_i;for(let U=0,F=M.length;U<F;U++){const X=M[U],O=X.shadow;if(O===void 0){console.warn("THREE.WebGLShadowMap:",X,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;s.copy(O.mapSize);const ne=O.getFrameExtents();if(s.multiply(ne),r.copy(O.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/ne.x),s.x=r.x*ne.x,O.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/ne.y),s.y=r.y*ne.y,O.mapSize.y=r.y)),O.map===null||L===!0||N===!0){const G=this.type!==_i?{minFilter:ln,magFilter:ln}:{};O.map!==null&&O.map.dispose(),O.map=new xs(s.x,s.y,G),O.map.texture.name=X.name+".shadowMap",O.camera.updateProjectionMatrix()}i.setRenderTarget(O.map),i.clear();const j=O.getViewportCount();for(let G=0;G<j;G++){const K=O.getViewport(G);o.set(r.x*K.x,r.y*K.y,r.x*K.z,r.y*K.w),D.viewport(o),O.updateMatrices(X,G),n=O.getFrustum(),x(T,A,O.camera,X,this.type)}O.isPointLightShadow!==!0&&this.type===_i&&y(O,A),O.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(b,w,R)};function y(M,T){const A=e.update(_);d.defines.VSM_SAMPLES!==M.blurSamples&&(d.defines.VSM_SAMPLES=M.blurSamples,h.defines.VSM_SAMPLES=M.blurSamples,d.needsUpdate=!0,h.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new xs(s.x,s.y)),d.uniforms.shadow_pass.value=M.map.texture,d.uniforms.resolution.value=M.mapSize,d.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(T,null,A,d,_,null),h.uniforms.shadow_pass.value=M.mapPass.texture,h.uniforms.resolution.value=M.mapSize,h.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(T,null,A,h,_,null)}function v(M,T,A,b){let w=null;const R=A.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(R!==void 0)w=R;else if(w=A.isPointLight===!0?c:a,i.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0||T.alphaToCoverage===!0){const D=w.uuid,L=T.uuid;let N=l[D];N===void 0&&(N={},l[D]=N);let U=N[L];U===void 0&&(U=w.clone(),N[L]=U,T.addEventListener("dispose",S)),w=U}if(w.visible=T.visible,w.wireframe=T.wireframe,b===_i?w.side=T.shadowSide!==null?T.shadowSide:T.side:w.side=T.shadowSide!==null?T.shadowSide:u[T.side],w.alphaMap=T.alphaMap,w.alphaTest=T.alphaToCoverage===!0?.5:T.alphaTest,w.map=T.map,w.clipShadows=T.clipShadows,w.clippingPlanes=T.clippingPlanes,w.clipIntersection=T.clipIntersection,w.displacementMap=T.displacementMap,w.displacementScale=T.displacementScale,w.displacementBias=T.displacementBias,w.wireframeLinewidth=T.wireframeLinewidth,w.linewidth=T.linewidth,A.isPointLight===!0&&w.isMeshDistanceMaterial===!0){const D=i.properties.get(w);D.light=A}return w}function x(M,T,A,b,w){if(M.visible===!1)return;if(M.layers.test(T.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&w===_i)&&(!M.frustumCulled||n.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,M.matrixWorld);const L=e.update(M),N=M.material;if(Array.isArray(N)){const U=L.groups;for(let F=0,X=U.length;F<X;F++){const O=U[F],ne=N[O.materialIndex];if(ne&&ne.visible){const j=v(M,ne,b,w);M.onBeforeShadow(i,M,T,A,L,j,O),i.renderBufferDirect(A,null,L,j,M,O),M.onAfterShadow(i,M,T,A,L,j,O)}}}else if(N.visible){const U=v(M,N,b,w);M.onBeforeShadow(i,M,T,A,L,U,null),i.renderBufferDirect(A,null,L,U,M,null),M.onAfterShadow(i,M,T,A,L,U,null)}}const D=M.children;for(let L=0,N=D.length;L<N;L++)x(D[L],T,A,b,w)}function S(M){M.target.removeEventListener("dispose",S);for(const A in l){const b=l[A],w=M.target.uuid;w in b&&(b[w].dispose(),delete b[w])}}}const yv={[Wc]:Xc,[$c]:jc,[qc]:Kc,[ur]:Yc,[Xc]:Wc,[jc]:$c,[Kc]:qc,[Yc]:ur};function Mv(i,e){function t(){let B=!1;const me=new at;let xe=null;const Re=new at(0,0,0,0);return{setMask:function(ge){xe!==ge&&!B&&(i.colorMask(ge,ge,ge,ge),xe=ge)},setLocked:function(ge){B=ge},setClear:function(ge,le,De,Qe,ft){ft===!0&&(ge*=Qe,le*=Qe,De*=Qe),me.set(ge,le,De,Qe),Re.equals(me)===!1&&(i.clearColor(ge,le,De,Qe),Re.copy(me))},reset:function(){B=!1,xe=null,Re.set(-1,0,0,0)}}}function n(){let B=!1,me=!1,xe=null,Re=null,ge=null;return{setReversed:function(le){if(me!==le){const De=e.get("EXT_clip_control");le?De.clipControlEXT(De.LOWER_LEFT_EXT,De.ZERO_TO_ONE_EXT):De.clipControlEXT(De.LOWER_LEFT_EXT,De.NEGATIVE_ONE_TO_ONE_EXT),me=le;const Qe=ge;ge=null,this.setClear(Qe)}},getReversed:function(){return me},setTest:function(le){le?V(i.DEPTH_TEST):ie(i.DEPTH_TEST)},setMask:function(le){xe!==le&&!B&&(i.depthMask(le),xe=le)},setFunc:function(le){if(me&&(le=yv[le]),Re!==le){switch(le){case Wc:i.depthFunc(i.NEVER);break;case Xc:i.depthFunc(i.ALWAYS);break;case $c:i.depthFunc(i.LESS);break;case ur:i.depthFunc(i.LEQUAL);break;case qc:i.depthFunc(i.EQUAL);break;case Yc:i.depthFunc(i.GEQUAL);break;case jc:i.depthFunc(i.GREATER);break;case Kc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Re=le}},setLocked:function(le){B=le},setClear:function(le){ge!==le&&(me&&(le=1-le),i.clearDepth(le),ge=le)},reset:function(){B=!1,xe=null,Re=null,ge=null,me=!1}}}function s(){let B=!1,me=null,xe=null,Re=null,ge=null,le=null,De=null,Qe=null,ft=null;return{setTest:function(Xe){B||(Xe?V(i.STENCIL_TEST):ie(i.STENCIL_TEST))},setMask:function(Xe){me!==Xe&&!B&&(i.stencilMask(Xe),me=Xe)},setFunc:function(Xe,Dt,fn){(xe!==Xe||Re!==Dt||ge!==fn)&&(i.stencilFunc(Xe,Dt,fn),xe=Xe,Re=Dt,ge=fn)},setOp:function(Xe,Dt,fn){(le!==Xe||De!==Dt||Qe!==fn)&&(i.stencilOp(Xe,Dt,fn),le=Xe,De=Dt,Qe=fn)},setLocked:function(Xe){B=Xe},setClear:function(Xe){ft!==Xe&&(i.clearStencil(Xe),ft=Xe)},reset:function(){B=!1,me=null,xe=null,Re=null,ge=null,le=null,De=null,Qe=null,ft=null}}}const r=new t,o=new n,a=new s,c=new WeakMap,l=new WeakMap;let f={},u={},d=new WeakMap,h=[],g=null,_=!1,m=null,p=null,y=null,v=null,x=null,S=null,M=null,T=new Te(0,0,0),A=0,b=!1,w=null,R=null,D=null,L=null,N=null;const U=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let F=!1,X=0;const O=i.getParameter(i.VERSION);O.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(O)[1]),F=X>=1):O.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),F=X>=2);let ne=null,j={};const G=i.getParameter(i.SCISSOR_BOX),K=i.getParameter(i.VIEWPORT),oe=new at().fromArray(G),_e=new at().fromArray(K);function de(B,me,xe,Re){const ge=new Uint8Array(4),le=i.createTexture();i.bindTexture(B,le),i.texParameteri(B,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(B,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let De=0;De<xe;De++)B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY?i.texImage3D(me,0,i.RGBA,1,1,Re,0,i.RGBA,i.UNSIGNED_BYTE,ge):i.texImage2D(me+De,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ge);return le}const H={};H[i.TEXTURE_2D]=de(i.TEXTURE_2D,i.TEXTURE_2D,1),H[i.TEXTURE_CUBE_MAP]=de(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),H[i.TEXTURE_2D_ARRAY]=de(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),H[i.TEXTURE_3D]=de(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),V(i.DEPTH_TEST),o.setFunc(ur),he(!1),Se(Su),V(i.CULL_FACE),ce(Yi);function V(B){f[B]!==!0&&(i.enable(B),f[B]=!0)}function ie(B){f[B]!==!1&&(i.disable(B),f[B]=!1)}function fe(B,me){return u[B]!==me?(i.bindFramebuffer(B,me),u[B]=me,B===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=me),B===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=me),!0):!1}function re(B,me){let xe=h,Re=!1;if(B){xe=d.get(me),xe===void 0&&(xe=[],d.set(me,xe));const ge=B.textures;if(xe.length!==ge.length||xe[0]!==i.COLOR_ATTACHMENT0){for(let le=0,De=ge.length;le<De;le++)xe[le]=i.COLOR_ATTACHMENT0+le;xe.length=ge.length,Re=!0}}else xe[0]!==i.BACK&&(xe[0]=i.BACK,Re=!0);Re&&i.drawBuffers(xe)}function Ie(B){return g!==B?(i.useProgram(B),g=B,!0):!1}const He={[us]:i.FUNC_ADD,[Uh]:i.FUNC_SUBTRACT,[Nh]:i.FUNC_REVERSE_SUBTRACT};He[Fh]=i.MIN,He[Oh]=i.MAX;const I={[zh]:i.ZERO,[kh]:i.ONE,[Bh]:i.SRC_COLOR,[Vc]:i.SRC_ALPHA,[$h]:i.SRC_ALPHA_SATURATE,[Wh]:i.DST_COLOR,[Vh]:i.DST_ALPHA,[Hh]:i.ONE_MINUS_SRC_COLOR,[Gc]:i.ONE_MINUS_SRC_ALPHA,[Xh]:i.ONE_MINUS_DST_COLOR,[Gh]:i.ONE_MINUS_DST_ALPHA,[qh]:i.CONSTANT_COLOR,[Yh]:i.ONE_MINUS_CONSTANT_COLOR,[jh]:i.CONSTANT_ALPHA,[Kh]:i.ONE_MINUS_CONSTANT_ALPHA};function ce(B,me,xe,Re,ge,le,De,Qe,ft,Xe){if(B===Yi){_===!0&&(ie(i.BLEND),_=!1);return}if(_===!1&&(V(i.BLEND),_=!0),B!==Dh){if(B!==m||Xe!==b){if((p!==us||x!==us)&&(i.blendEquation(i.FUNC_ADD),p=us,x=us),Xe)switch(B){case nr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case bu:i.blendFunc(i.ONE,i.ONE);break;case wu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Tu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}else switch(B){case nr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case bu:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case wu:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Tu:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}y=null,v=null,S=null,M=null,T.set(0,0,0),A=0,m=B,b=Xe}return}ge=ge||me,le=le||xe,De=De||Re,(me!==p||ge!==x)&&(i.blendEquationSeparate(He[me],He[ge]),p=me,x=ge),(xe!==y||Re!==v||le!==S||De!==M)&&(i.blendFuncSeparate(I[xe],I[Re],I[le],I[De]),y=xe,v=Re,S=le,M=De),(Qe.equals(T)===!1||ft!==A)&&(i.blendColor(Qe.r,Qe.g,Qe.b,ft),T.copy(Qe),A=ft),m=B,b=!1}function be(B,me){B.side===Ft?ie(i.CULL_FACE):V(i.CULL_FACE);let xe=B.side===nn;me&&(xe=!xe),he(xe),B.blending===nr&&B.transparent===!1?ce(Yi):ce(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),o.setFunc(B.depthFunc),o.setTest(B.depthTest),o.setMask(B.depthWrite),r.setMask(B.colorWrite);const Re=B.stencilWrite;a.setTest(Re),Re&&(a.setMask(B.stencilWriteMask),a.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),a.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),Y(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?V(i.SAMPLE_ALPHA_TO_COVERAGE):ie(i.SAMPLE_ALPHA_TO_COVERAGE)}function he(B){w!==B&&(B?i.frontFace(i.CW):i.frontFace(i.CCW),w=B)}function Se(B){B!==Lh?(V(i.CULL_FACE),B!==R&&(B===Su?i.cullFace(i.BACK):B===Ih?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ie(i.CULL_FACE),R=B}function Z(B){B!==D&&(F&&i.lineWidth(B),D=B)}function Y(B,me,xe){B?(V(i.POLYGON_OFFSET_FILL),(L!==me||N!==xe)&&(i.polygonOffset(me,xe),L=me,N=xe)):ie(i.POLYGON_OFFSET_FILL)}function we(B){B?V(i.SCISSOR_TEST):ie(i.SCISSOR_TEST)}function Ve(B){B===void 0&&(B=i.TEXTURE0+U-1),ne!==B&&(i.activeTexture(B),ne=B)}function ze(B,me,xe){xe===void 0&&(ne===null?xe=i.TEXTURE0+U-1:xe=ne);let Re=j[xe];Re===void 0&&(Re={type:void 0,texture:void 0},j[xe]=Re),(Re.type!==B||Re.texture!==me)&&(ne!==xe&&(i.activeTexture(xe),ne=xe),i.bindTexture(B,me||H[B]),Re.type=B,Re.texture=me)}function P(){const B=j[ne];B!==void 0&&B.type!==void 0&&(i.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function E(){try{i.compressedTexImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function $(){try{i.compressedTexImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ee(){try{i.texSubImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ue(){try{i.texSubImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function J(){try{i.compressedTexSubImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Ae(){try{i.compressedTexSubImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ye(){try{i.texStorage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Le(){try{i.texStorage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Fe(){try{i.texImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function pe(){try{i.texImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Me(B){oe.equals(B)===!1&&(i.scissor(B.x,B.y,B.z,B.w),oe.copy(B))}function We(B){_e.equals(B)===!1&&(i.viewport(B.x,B.y,B.z,B.w),_e.copy(B))}function Oe(B,me){let xe=l.get(me);xe===void 0&&(xe=new WeakMap,l.set(me,xe));let Re=xe.get(B);Re===void 0&&(Re=i.getUniformBlockIndex(me,B.name),xe.set(B,Re))}function Ee(B,me){const Re=l.get(me).get(B);c.get(me)!==Re&&(i.uniformBlockBinding(me,Re,B.__bindingPointIndex),c.set(me,Re))}function Je(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),f={},ne=null,j={},u={},d=new WeakMap,h=[],g=null,_=!1,m=null,p=null,y=null,v=null,x=null,S=null,M=null,T=new Te(0,0,0),A=0,b=!1,w=null,R=null,D=null,L=null,N=null,oe.set(0,0,i.canvas.width,i.canvas.height),_e.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:V,disable:ie,bindFramebuffer:fe,drawBuffers:re,useProgram:Ie,setBlending:ce,setMaterial:be,setFlipSided:he,setCullFace:Se,setLineWidth:Z,setPolygonOffset:Y,setScissorTest:we,activeTexture:Ve,bindTexture:ze,unbindTexture:P,compressedTexImage2D:E,compressedTexImage3D:$,texImage2D:Fe,texImage3D:pe,updateUBOMapping:Oe,uniformBlockBinding:Ee,texStorage2D:ye,texStorage3D:Le,texSubImage2D:ee,texSubImage3D:ue,compressedTexSubImage2D:J,compressedTexSubImage3D:Ae,scissor:Me,viewport:We,reset:Je}}function Sv(i,e,t,n,s,r,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ke,f=new WeakMap;let u;const d=new WeakMap;let h=!1;try{h=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,E){return h?new OffscreenCanvas(P,E):ao("canvas")}function _(P,E,$){let ee=1;const ue=ze(P);if((ue.width>$||ue.height>$)&&(ee=$/Math.max(ue.width,ue.height)),ee<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const J=Math.floor(ee*ue.width),Ae=Math.floor(ee*ue.height);u===void 0&&(u=g(J,Ae));const ye=E?g(J,Ae):u;return ye.width=J,ye.height=Ae,ye.getContext("2d").drawImage(P,0,0,J,Ae),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ue.width+"x"+ue.height+") to ("+J+"x"+Ae+")."),ye}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ue.width+"x"+ue.height+")."),P;return P}function m(P){return P.generateMipmaps}function p(P){i.generateMipmap(P)}function y(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function v(P,E,$,ee,ue=!1){if(P!==null){if(i[P]!==void 0)return i[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let J=E;if(E===i.RED&&($===i.FLOAT&&(J=i.R32F),$===i.HALF_FLOAT&&(J=i.R16F),$===i.UNSIGNED_BYTE&&(J=i.R8)),E===i.RED_INTEGER&&($===i.UNSIGNED_BYTE&&(J=i.R8UI),$===i.UNSIGNED_SHORT&&(J=i.R16UI),$===i.UNSIGNED_INT&&(J=i.R32UI),$===i.BYTE&&(J=i.R8I),$===i.SHORT&&(J=i.R16I),$===i.INT&&(J=i.R32I)),E===i.RG&&($===i.FLOAT&&(J=i.RG32F),$===i.HALF_FLOAT&&(J=i.RG16F),$===i.UNSIGNED_BYTE&&(J=i.RG8)),E===i.RG_INTEGER&&($===i.UNSIGNED_BYTE&&(J=i.RG8UI),$===i.UNSIGNED_SHORT&&(J=i.RG16UI),$===i.UNSIGNED_INT&&(J=i.RG32UI),$===i.BYTE&&(J=i.RG8I),$===i.SHORT&&(J=i.RG16I),$===i.INT&&(J=i.RG32I)),E===i.RGB_INTEGER&&($===i.UNSIGNED_BYTE&&(J=i.RGB8UI),$===i.UNSIGNED_SHORT&&(J=i.RGB16UI),$===i.UNSIGNED_INT&&(J=i.RGB32UI),$===i.BYTE&&(J=i.RGB8I),$===i.SHORT&&(J=i.RGB16I),$===i.INT&&(J=i.RGB32I)),E===i.RGBA_INTEGER&&($===i.UNSIGNED_BYTE&&(J=i.RGBA8UI),$===i.UNSIGNED_SHORT&&(J=i.RGBA16UI),$===i.UNSIGNED_INT&&(J=i.RGBA32UI),$===i.BYTE&&(J=i.RGBA8I),$===i.SHORT&&(J=i.RGBA16I),$===i.INT&&(J=i.RGBA32I)),E===i.RGB&&($===i.UNSIGNED_INT_5_9_9_9_REV&&(J=i.RGB9_E5),$===i.UNSIGNED_INT_10F_11F_11F_REV&&(J=i.R11F_G11F_B10F)),E===i.RGBA){const Ae=ue?xa:dt.getTransfer(ee);$===i.FLOAT&&(J=i.RGBA32F),$===i.HALF_FLOAT&&(J=i.RGBA16F),$===i.UNSIGNED_BYTE&&(J=Ae===yt?i.SRGB8_ALPHA8:i.RGBA8),$===i.UNSIGNED_SHORT_4_4_4_4&&(J=i.RGBA4),$===i.UNSIGNED_SHORT_5_5_5_1&&(J=i.RGB5_A1)}return(J===i.R16F||J===i.R32F||J===i.RG16F||J===i.RG32F||J===i.RGBA16F||J===i.RGBA32F)&&e.get("EXT_color_buffer_float"),J}function x(P,E){let $;return P?E===null||E===_s||E===no?$=i.DEPTH24_STENCIL8:E===qn?$=i.DEPTH32F_STENCIL8:E===to&&($=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===_s||E===no?$=i.DEPTH_COMPONENT24:E===qn?$=i.DEPTH_COMPONENT32F:E===to&&($=i.DEPTH_COMPONENT16),$}function S(P,E){return m(P)===!0||P.isFramebufferTexture&&P.minFilter!==ln&&P.minFilter!==tn?Math.log2(Math.max(E.width,E.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?E.mipmaps.length:1}function M(P){const E=P.target;E.removeEventListener("dispose",M),A(E),E.isVideoTexture&&f.delete(E)}function T(P){const E=P.target;E.removeEventListener("dispose",T),w(E)}function A(P){const E=n.get(P);if(E.__webglInit===void 0)return;const $=P.source,ee=d.get($);if(ee){const ue=ee[E.__cacheKey];ue.usedTimes--,ue.usedTimes===0&&b(P),Object.keys(ee).length===0&&d.delete($)}n.remove(P)}function b(P){const E=n.get(P);i.deleteTexture(E.__webglTexture);const $=P.source,ee=d.get($);delete ee[E.__cacheKey],o.memory.textures--}function w(P){const E=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let ee=0;ee<6;ee++){if(Array.isArray(E.__webglFramebuffer[ee]))for(let ue=0;ue<E.__webglFramebuffer[ee].length;ue++)i.deleteFramebuffer(E.__webglFramebuffer[ee][ue]);else i.deleteFramebuffer(E.__webglFramebuffer[ee]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[ee])}else{if(Array.isArray(E.__webglFramebuffer))for(let ee=0;ee<E.__webglFramebuffer.length;ee++)i.deleteFramebuffer(E.__webglFramebuffer[ee]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let ee=0;ee<E.__webglColorRenderbuffer.length;ee++)E.__webglColorRenderbuffer[ee]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[ee]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}const $=P.textures;for(let ee=0,ue=$.length;ee<ue;ee++){const J=n.get($[ee]);J.__webglTexture&&(i.deleteTexture(J.__webglTexture),o.memory.textures--),n.remove($[ee])}n.remove(P)}let R=0;function D(){R=0}function L(){const P=R;return P>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+s.maxTextures),R+=1,P}function N(P){const E=[];return E.push(P.wrapS),E.push(P.wrapT),E.push(P.wrapR||0),E.push(P.magFilter),E.push(P.minFilter),E.push(P.anisotropy),E.push(P.internalFormat),E.push(P.format),E.push(P.type),E.push(P.generateMipmaps),E.push(P.premultiplyAlpha),E.push(P.flipY),E.push(P.unpackAlignment),E.push(P.colorSpace),E.join()}function U(P,E){const $=n.get(P);if(P.isVideoTexture&&we(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&$.__version!==P.version){const ee=P.image;if(ee===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ee.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{H($,P,E);return}}else P.isExternalTexture&&($.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,$.__webglTexture,i.TEXTURE0+E)}function F(P,E){const $=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&$.__version!==P.version){H($,P,E);return}t.bindTexture(i.TEXTURE_2D_ARRAY,$.__webglTexture,i.TEXTURE0+E)}function X(P,E){const $=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&$.__version!==P.version){H($,P,E);return}t.bindTexture(i.TEXTURE_3D,$.__webglTexture,i.TEXTURE0+E)}function O(P,E){const $=n.get(P);if(P.version>0&&$.__version!==P.version){V($,P,E);return}t.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture,i.TEXTURE0+E)}const ne={[Si]:i.REPEAT,[Wi]:i.CLAMP_TO_EDGE,[_a]:i.MIRRORED_REPEAT},j={[ln]:i.NEAREST,[vf]:i.NEAREST_MIPMAP_NEAREST,[Xr]:i.NEAREST_MIPMAP_LINEAR,[tn]:i.LINEAR,[Yr]:i.LINEAR_MIPMAP_NEAREST,[$n]:i.LINEAR_MIPMAP_LINEAR},G={[dp]:i.NEVER,[_p]:i.ALWAYS,[fp]:i.LESS,[Cf]:i.LEQUAL,[hp]:i.EQUAL,[gp]:i.GEQUAL,[pp]:i.GREATER,[mp]:i.NOTEQUAL};function K(P,E){if(E.type===qn&&e.has("OES_texture_float_linear")===!1&&(E.magFilter===tn||E.magFilter===Yr||E.magFilter===Xr||E.magFilter===$n||E.minFilter===tn||E.minFilter===Yr||E.minFilter===Xr||E.minFilter===$n)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,ne[E.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,ne[E.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,ne[E.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,j[E.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,j[E.minFilter]),E.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,G[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===ln||E.minFilter!==Xr&&E.minFilter!==$n||E.type===qn&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){const $=e.get("EXT_texture_filter_anisotropic");i.texParameterf(P,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function oe(P,E){let $=!1;P.__webglInit===void 0&&(P.__webglInit=!0,E.addEventListener("dispose",M));const ee=E.source;let ue=d.get(ee);ue===void 0&&(ue={},d.set(ee,ue));const J=N(E);if(J!==P.__cacheKey){ue[J]===void 0&&(ue[J]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,$=!0),ue[J].usedTimes++;const Ae=ue[P.__cacheKey];Ae!==void 0&&(ue[P.__cacheKey].usedTimes--,Ae.usedTimes===0&&b(E)),P.__cacheKey=J,P.__webglTexture=ue[J].texture}return $}function _e(P,E,$){return Math.floor(Math.floor(P/$)/E)}function de(P,E,$,ee){const J=P.updateRanges;if(J.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,E.width,E.height,$,ee,E.data);else{J.sort((pe,Me)=>pe.start-Me.start);let Ae=0;for(let pe=1;pe<J.length;pe++){const Me=J[Ae],We=J[pe],Oe=Me.start+Me.count,Ee=_e(We.start,E.width,4),Je=_e(Me.start,E.width,4);We.start<=Oe+1&&Ee===Je&&_e(We.start+We.count-1,E.width,4)===Ee?Me.count=Math.max(Me.count,We.start+We.count-Me.start):(++Ae,J[Ae]=We)}J.length=Ae+1;const ye=i.getParameter(i.UNPACK_ROW_LENGTH),Le=i.getParameter(i.UNPACK_SKIP_PIXELS),Fe=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,E.width);for(let pe=0,Me=J.length;pe<Me;pe++){const We=J[pe],Oe=Math.floor(We.start/4),Ee=Math.ceil(We.count/4),Je=Oe%E.width,B=Math.floor(Oe/E.width),me=Ee,xe=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Je),i.pixelStorei(i.UNPACK_SKIP_ROWS,B),t.texSubImage2D(i.TEXTURE_2D,0,Je,B,me,xe,$,ee,E.data)}P.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,ye),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Le),i.pixelStorei(i.UNPACK_SKIP_ROWS,Fe)}}function H(P,E,$){let ee=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(ee=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(ee=i.TEXTURE_3D);const ue=oe(P,E),J=E.source;t.bindTexture(ee,P.__webglTexture,i.TEXTURE0+$);const Ae=n.get(J);if(J.version!==Ae.__version||ue===!0){t.activeTexture(i.TEXTURE0+$);const ye=dt.getPrimaries(dt.workingColorSpace),Le=E.colorSpace===Hi?null:dt.getPrimaries(E.colorSpace),Fe=E.colorSpace===Hi||ye===Le?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Fe);let pe=_(E.image,!1,s.maxTextureSize);pe=Ve(E,pe);const Me=r.convert(E.format,E.colorSpace),We=r.convert(E.type);let Oe=v(E.internalFormat,Me,We,E.colorSpace,E.isVideoTexture);K(ee,E);let Ee;const Je=E.mipmaps,B=E.isVideoTexture!==!0,me=Ae.__version===void 0||ue===!0,xe=J.dataReady,Re=S(E,pe);if(E.isDepthTexture)Oe=x(E.format===so,E.type),me&&(B?t.texStorage2D(i.TEXTURE_2D,1,Oe,pe.width,pe.height):t.texImage2D(i.TEXTURE_2D,0,Oe,pe.width,pe.height,0,Me,We,null));else if(E.isDataTexture)if(Je.length>0){B&&me&&t.texStorage2D(i.TEXTURE_2D,Re,Oe,Je[0].width,Je[0].height);for(let ge=0,le=Je.length;ge<le;ge++)Ee=Je[ge],B?xe&&t.texSubImage2D(i.TEXTURE_2D,ge,0,0,Ee.width,Ee.height,Me,We,Ee.data):t.texImage2D(i.TEXTURE_2D,ge,Oe,Ee.width,Ee.height,0,Me,We,Ee.data);E.generateMipmaps=!1}else B?(me&&t.texStorage2D(i.TEXTURE_2D,Re,Oe,pe.width,pe.height),xe&&de(E,pe,Me,We)):t.texImage2D(i.TEXTURE_2D,0,Oe,pe.width,pe.height,0,Me,We,pe.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){B&&me&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Re,Oe,Je[0].width,Je[0].height,pe.depth);for(let ge=0,le=Je.length;ge<le;ge++)if(Ee=Je[ge],E.format!==Ln)if(Me!==null)if(B){if(xe)if(E.layerUpdates.size>0){const De=gd(Ee.width,Ee.height,E.format,E.type);for(const Qe of E.layerUpdates){const ft=Ee.data.subarray(Qe*De/Ee.data.BYTES_PER_ELEMENT,(Qe+1)*De/Ee.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ge,0,0,Qe,Ee.width,Ee.height,1,Me,ft)}E.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ge,0,0,0,Ee.width,Ee.height,pe.depth,Me,Ee.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ge,Oe,Ee.width,Ee.height,pe.depth,0,Ee.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else B?xe&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ge,0,0,0,Ee.width,Ee.height,pe.depth,Me,We,Ee.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ge,Oe,Ee.width,Ee.height,pe.depth,0,Me,We,Ee.data)}else{B&&me&&t.texStorage2D(i.TEXTURE_2D,Re,Oe,Je[0].width,Je[0].height);for(let ge=0,le=Je.length;ge<le;ge++)Ee=Je[ge],E.format!==Ln?Me!==null?B?xe&&t.compressedTexSubImage2D(i.TEXTURE_2D,ge,0,0,Ee.width,Ee.height,Me,Ee.data):t.compressedTexImage2D(i.TEXTURE_2D,ge,Oe,Ee.width,Ee.height,0,Ee.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):B?xe&&t.texSubImage2D(i.TEXTURE_2D,ge,0,0,Ee.width,Ee.height,Me,We,Ee.data):t.texImage2D(i.TEXTURE_2D,ge,Oe,Ee.width,Ee.height,0,Me,We,Ee.data)}else if(E.isDataArrayTexture)if(B){if(me&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Re,Oe,pe.width,pe.height,pe.depth),xe)if(E.layerUpdates.size>0){const ge=gd(pe.width,pe.height,E.format,E.type);for(const le of E.layerUpdates){const De=pe.data.subarray(le*ge/pe.data.BYTES_PER_ELEMENT,(le+1)*ge/pe.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,le,pe.width,pe.height,1,Me,We,De)}E.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,pe.width,pe.height,pe.depth,Me,We,pe.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Oe,pe.width,pe.height,pe.depth,0,Me,We,pe.data);else if(E.isData3DTexture)B?(me&&t.texStorage3D(i.TEXTURE_3D,Re,Oe,pe.width,pe.height,pe.depth),xe&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,pe.width,pe.height,pe.depth,Me,We,pe.data)):t.texImage3D(i.TEXTURE_3D,0,Oe,pe.width,pe.height,pe.depth,0,Me,We,pe.data);else if(E.isFramebufferTexture){if(me)if(B)t.texStorage2D(i.TEXTURE_2D,Re,Oe,pe.width,pe.height);else{let ge=pe.width,le=pe.height;for(let De=0;De<Re;De++)t.texImage2D(i.TEXTURE_2D,De,Oe,ge,le,0,Me,We,null),ge>>=1,le>>=1}}else if(Je.length>0){if(B&&me){const ge=ze(Je[0]);t.texStorage2D(i.TEXTURE_2D,Re,Oe,ge.width,ge.height)}for(let ge=0,le=Je.length;ge<le;ge++)Ee=Je[ge],B?xe&&t.texSubImage2D(i.TEXTURE_2D,ge,0,0,Me,We,Ee):t.texImage2D(i.TEXTURE_2D,ge,Oe,Me,We,Ee);E.generateMipmaps=!1}else if(B){if(me){const ge=ze(pe);t.texStorage2D(i.TEXTURE_2D,Re,Oe,ge.width,ge.height)}xe&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Me,We,pe)}else t.texImage2D(i.TEXTURE_2D,0,Oe,Me,We,pe);m(E)&&p(ee),Ae.__version=J.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function V(P,E,$){if(E.image.length!==6)return;const ee=oe(P,E),ue=E.source;t.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+$);const J=n.get(ue);if(ue.version!==J.__version||ee===!0){t.activeTexture(i.TEXTURE0+$);const Ae=dt.getPrimaries(dt.workingColorSpace),ye=E.colorSpace===Hi?null:dt.getPrimaries(E.colorSpace),Le=E.colorSpace===Hi||Ae===ye?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Le);const Fe=E.isCompressedTexture||E.image[0].isCompressedTexture,pe=E.image[0]&&E.image[0].isDataTexture,Me=[];for(let le=0;le<6;le++)!Fe&&!pe?Me[le]=_(E.image[le],!0,s.maxCubemapSize):Me[le]=pe?E.image[le].image:E.image[le],Me[le]=Ve(E,Me[le]);const We=Me[0],Oe=r.convert(E.format,E.colorSpace),Ee=r.convert(E.type),Je=v(E.internalFormat,Oe,Ee,E.colorSpace),B=E.isVideoTexture!==!0,me=J.__version===void 0||ee===!0,xe=ue.dataReady;let Re=S(E,We);K(i.TEXTURE_CUBE_MAP,E);let ge;if(Fe){B&&me&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Re,Je,We.width,We.height);for(let le=0;le<6;le++){ge=Me[le].mipmaps;for(let De=0;De<ge.length;De++){const Qe=ge[De];E.format!==Ln?Oe!==null?B?xe&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,De,0,0,Qe.width,Qe.height,Oe,Qe.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,De,Je,Qe.width,Qe.height,0,Qe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):B?xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,De,0,0,Qe.width,Qe.height,Oe,Ee,Qe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,De,Je,Qe.width,Qe.height,0,Oe,Ee,Qe.data)}}}else{if(ge=E.mipmaps,B&&me){ge.length>0&&Re++;const le=ze(Me[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Re,Je,le.width,le.height)}for(let le=0;le<6;le++)if(pe){B?xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,0,0,Me[le].width,Me[le].height,Oe,Ee,Me[le].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,Je,Me[le].width,Me[le].height,0,Oe,Ee,Me[le].data);for(let De=0;De<ge.length;De++){const ft=ge[De].image[le].image;B?xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,De+1,0,0,ft.width,ft.height,Oe,Ee,ft.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,De+1,Je,ft.width,ft.height,0,Oe,Ee,ft.data)}}else{B?xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,0,0,Oe,Ee,Me[le]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,Je,Oe,Ee,Me[le]);for(let De=0;De<ge.length;De++){const Qe=ge[De];B?xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,De+1,0,0,Oe,Ee,Qe.image[le]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,De+1,Je,Oe,Ee,Qe.image[le])}}}m(E)&&p(i.TEXTURE_CUBE_MAP),J.__version=ue.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function ie(P,E,$,ee,ue,J){const Ae=r.convert($.format,$.colorSpace),ye=r.convert($.type),Le=v($.internalFormat,Ae,ye,$.colorSpace),Fe=n.get(E),pe=n.get($);if(pe.__renderTarget=E,!Fe.__hasExternalTextures){const Me=Math.max(1,E.width>>J),We=Math.max(1,E.height>>J);ue===i.TEXTURE_3D||ue===i.TEXTURE_2D_ARRAY?t.texImage3D(ue,J,Le,Me,We,E.depth,0,Ae,ye,null):t.texImage2D(ue,J,Le,Me,We,0,Ae,ye,null)}t.bindFramebuffer(i.FRAMEBUFFER,P),Y(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ee,ue,pe.__webglTexture,0,Z(E)):(ue===i.TEXTURE_2D||ue>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ue<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ee,ue,pe.__webglTexture,J),t.bindFramebuffer(i.FRAMEBUFFER,null)}function fe(P,E,$){if(i.bindRenderbuffer(i.RENDERBUFFER,P),E.depthBuffer){const ee=E.depthTexture,ue=ee&&ee.isDepthTexture?ee.type:null,J=x(E.stencilBuffer,ue),Ae=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ye=Z(E);Y(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ye,J,E.width,E.height):$?i.renderbufferStorageMultisample(i.RENDERBUFFER,ye,J,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,J,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ae,i.RENDERBUFFER,P)}else{const ee=E.textures;for(let ue=0;ue<ee.length;ue++){const J=ee[ue],Ae=r.convert(J.format,J.colorSpace),ye=r.convert(J.type),Le=v(J.internalFormat,Ae,ye,J.colorSpace),Fe=Z(E);$&&Y(E)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Fe,Le,E.width,E.height):Y(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Fe,Le,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,Le,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function re(P,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,P),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const ee=n.get(E.depthTexture);ee.__renderTarget=E,(!ee.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),U(E.depthTexture,0);const ue=ee.__webglTexture,J=Z(E);if(E.depthTexture.format===io)Y(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ue,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ue,0);else if(E.depthTexture.format===so)Y(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ue,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ue,0);else throw new Error("Unknown depthTexture format")}function Ie(P){const E=n.get(P),$=P.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==P.depthTexture){const ee=P.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),ee){const ue=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,ee.removeEventListener("dispose",ue)};ee.addEventListener("dispose",ue),E.__depthDisposeCallback=ue}E.__boundDepthTexture=ee}if(P.depthTexture&&!E.__autoAllocateDepthBuffer){if($)throw new Error("target.depthTexture not supported in Cube render targets");const ee=P.texture.mipmaps;ee&&ee.length>0?re(E.__webglFramebuffer[0],P):re(E.__webglFramebuffer,P)}else if($){E.__webglDepthbuffer=[];for(let ee=0;ee<6;ee++)if(t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[ee]),E.__webglDepthbuffer[ee]===void 0)E.__webglDepthbuffer[ee]=i.createRenderbuffer(),fe(E.__webglDepthbuffer[ee],P,!1);else{const ue=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,J=E.__webglDepthbuffer[ee];i.bindRenderbuffer(i.RENDERBUFFER,J),i.framebufferRenderbuffer(i.FRAMEBUFFER,ue,i.RENDERBUFFER,J)}}else{const ee=P.texture.mipmaps;if(ee&&ee.length>0?t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),fe(E.__webglDepthbuffer,P,!1);else{const ue=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,J=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,J),i.framebufferRenderbuffer(i.FRAMEBUFFER,ue,i.RENDERBUFFER,J)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function He(P,E,$){const ee=n.get(P);E!==void 0&&ie(ee.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),$!==void 0&&Ie(P)}function I(P){const E=P.texture,$=n.get(P),ee=n.get(E);P.addEventListener("dispose",T);const ue=P.textures,J=P.isWebGLCubeRenderTarget===!0,Ae=ue.length>1;if(Ae||(ee.__webglTexture===void 0&&(ee.__webglTexture=i.createTexture()),ee.__version=E.version,o.memory.textures++),J){$.__webglFramebuffer=[];for(let ye=0;ye<6;ye++)if(E.mipmaps&&E.mipmaps.length>0){$.__webglFramebuffer[ye]=[];for(let Le=0;Le<E.mipmaps.length;Le++)$.__webglFramebuffer[ye][Le]=i.createFramebuffer()}else $.__webglFramebuffer[ye]=i.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){$.__webglFramebuffer=[];for(let ye=0;ye<E.mipmaps.length;ye++)$.__webglFramebuffer[ye]=i.createFramebuffer()}else $.__webglFramebuffer=i.createFramebuffer();if(Ae)for(let ye=0,Le=ue.length;ye<Le;ye++){const Fe=n.get(ue[ye]);Fe.__webglTexture===void 0&&(Fe.__webglTexture=i.createTexture(),o.memory.textures++)}if(P.samples>0&&Y(P)===!1){$.__webglMultisampledFramebuffer=i.createFramebuffer(),$.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let ye=0;ye<ue.length;ye++){const Le=ue[ye];$.__webglColorRenderbuffer[ye]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,$.__webglColorRenderbuffer[ye]);const Fe=r.convert(Le.format,Le.colorSpace),pe=r.convert(Le.type),Me=v(Le.internalFormat,Fe,pe,Le.colorSpace,P.isXRRenderTarget===!0),We=Z(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,We,Me,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.RENDERBUFFER,$.__webglColorRenderbuffer[ye])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&($.__webglDepthRenderbuffer=i.createRenderbuffer(),fe($.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(J){t.bindTexture(i.TEXTURE_CUBE_MAP,ee.__webglTexture),K(i.TEXTURE_CUBE_MAP,E);for(let ye=0;ye<6;ye++)if(E.mipmaps&&E.mipmaps.length>0)for(let Le=0;Le<E.mipmaps.length;Le++)ie($.__webglFramebuffer[ye][Le],P,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Le);else ie($.__webglFramebuffer[ye],P,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0);m(E)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ae){for(let ye=0,Le=ue.length;ye<Le;ye++){const Fe=ue[ye],pe=n.get(Fe);let Me=i.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(Me=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Me,pe.__webglTexture),K(Me,Fe),ie($.__webglFramebuffer,P,Fe,i.COLOR_ATTACHMENT0+ye,Me,0),m(Fe)&&p(Me)}t.unbindTexture()}else{let ye=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ye=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ye,ee.__webglTexture),K(ye,E),E.mipmaps&&E.mipmaps.length>0)for(let Le=0;Le<E.mipmaps.length;Le++)ie($.__webglFramebuffer[Le],P,E,i.COLOR_ATTACHMENT0,ye,Le);else ie($.__webglFramebuffer,P,E,i.COLOR_ATTACHMENT0,ye,0);m(E)&&p(ye),t.unbindTexture()}P.depthBuffer&&Ie(P)}function ce(P){const E=P.textures;for(let $=0,ee=E.length;$<ee;$++){const ue=E[$];if(m(ue)){const J=y(P),Ae=n.get(ue).__webglTexture;t.bindTexture(J,Ae),p(J),t.unbindTexture()}}}const be=[],he=[];function Se(P){if(P.samples>0){if(Y(P)===!1){const E=P.textures,$=P.width,ee=P.height;let ue=i.COLOR_BUFFER_BIT;const J=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ae=n.get(P),ye=E.length>1;if(ye)for(let Fe=0;Fe<E.length;Fe++)t.bindFramebuffer(i.FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Fe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ae.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Fe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ae.__webglMultisampledFramebuffer);const Le=P.texture.mipmaps;Le&&Le.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ae.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ae.__webglFramebuffer);for(let Fe=0;Fe<E.length;Fe++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(ue|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(ue|=i.STENCIL_BUFFER_BIT)),ye){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ae.__webglColorRenderbuffer[Fe]);const pe=n.get(E[Fe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,pe,0)}i.blitFramebuffer(0,0,$,ee,0,0,$,ee,ue,i.NEAREST),c===!0&&(be.length=0,he.length=0,be.push(i.COLOR_ATTACHMENT0+Fe),P.depthBuffer&&P.resolveDepthBuffer===!1&&(be.push(J),he.push(J),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,he)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,be))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ye)for(let Fe=0;Fe<E.length;Fe++){t.bindFramebuffer(i.FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Fe,i.RENDERBUFFER,Ae.__webglColorRenderbuffer[Fe]);const pe=n.get(E[Fe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ae.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Fe,i.TEXTURE_2D,pe,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ae.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&c){const E=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function Z(P){return Math.min(s.maxSamples,P.samples)}function Y(P){const E=n.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function we(P){const E=o.render.frame;f.get(P)!==E&&(f.set(P,E),P.update())}function Ve(P,E){const $=P.colorSpace,ee=P.format,ue=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||$!==un&&$!==Hi&&(dt.getTransfer($)===yt?(ee!==Ln||ue!==oi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",$)),E}function ze(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(l.width=P.naturalWidth||P.width,l.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(l.width=P.displayWidth,l.height=P.displayHeight):(l.width=P.width,l.height=P.height),l}this.allocateTextureUnit=L,this.resetTextureUnits=D,this.setTexture2D=U,this.setTexture2DArray=F,this.setTexture3D=X,this.setTextureCube=O,this.rebindTextures=He,this.setupRenderTarget=I,this.updateRenderTargetMipmap=ce,this.updateMultisampleRenderTarget=Se,this.setupDepthRenderbuffer=Ie,this.setupFrameBufferTexture=ie,this.useMultisampledRTT=Y}function bv(i,e){function t(n,s=Hi){let r;const o=dt.getTransfer(s);if(n===oi)return i.UNSIGNED_BYTE;if(n===Vl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Gl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Sf)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===bf)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===yf)return i.BYTE;if(n===Mf)return i.SHORT;if(n===to)return i.UNSIGNED_SHORT;if(n===Hl)return i.INT;if(n===_s)return i.UNSIGNED_INT;if(n===qn)return i.FLOAT;if(n===ho)return i.HALF_FLOAT;if(n===wf)return i.ALPHA;if(n===Tf)return i.RGB;if(n===Ln)return i.RGBA;if(n===io)return i.DEPTH_COMPONENT;if(n===so)return i.DEPTH_STENCIL;if(n===Pa)return i.RED;if(n===Wl)return i.RED_INTEGER;if(n===Ef)return i.RG;if(n===Xl)return i.RG_INTEGER;if(n===$l)return i.RGBA_INTEGER;if(n===ca||n===la||n===ua||n===da)if(o===yt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ca)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===la)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ua)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===da)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ca)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===la)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ua)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===da)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Qc||n===el||n===tl||n===nl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Qc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===el)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===tl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===nl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===il||n===sl||n===rl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===il||n===sl)return o===yt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===rl)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ol||n===al||n===cl||n===ll||n===ul||n===dl||n===fl||n===hl||n===pl||n===ml||n===gl||n===_l||n===xl||n===vl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ol)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===al)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===cl)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ll)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ul)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===dl)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===fl)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===hl)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===pl)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ml)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===gl)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===_l)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===xl)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===vl)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===yl||n===Ml||n===Sl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===yl)return o===yt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ml)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Sl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===bl||n===wl||n===Tl||n===El)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===bl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===wl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Tl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===El)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===no?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const wv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Tv=`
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

}`;class Ev{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new $f(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Mn({vertexShader:wv,fragmentShader:Tv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ot(new Ei(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Av extends Mr{constructor(e,t){super();const n=this;let s=null,r=1,o=null,a="local-floor",c=1,l=null,f=null,u=null,d=null,h=null,g=null;const _=typeof XRWebGLBinding<"u",m=new Ev,p={},y=t.getContextAttributes();let v=null,x=null;const S=[],M=[],T=new ke;let A=null;const b=new cn;b.viewport=new at;const w=new cn;w.viewport=new at;const R=[b,w],D=new km;let L=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(H){let V=S[H];return V===void 0&&(V=new fc,S[H]=V),V.getTargetRaySpace()},this.getControllerGrip=function(H){let V=S[H];return V===void 0&&(V=new fc,S[H]=V),V.getGripSpace()},this.getHand=function(H){let V=S[H];return V===void 0&&(V=new fc,S[H]=V),V.getHandSpace()};function U(H){const V=M.indexOf(H.inputSource);if(V===-1)return;const ie=S[V];ie!==void 0&&(ie.update(H.inputSource,H.frame,l||o),ie.dispatchEvent({type:H.type,data:H.inputSource}))}function F(){s.removeEventListener("select",U),s.removeEventListener("selectstart",U),s.removeEventListener("selectend",U),s.removeEventListener("squeeze",U),s.removeEventListener("squeezestart",U),s.removeEventListener("squeezeend",U),s.removeEventListener("end",F),s.removeEventListener("inputsourceschange",X);for(let H=0;H<S.length;H++){const V=M[H];V!==null&&(M[H]=null,S[H].disconnect(V))}L=null,N=null,m.reset();for(const H in p)delete p[H];e.setRenderTarget(v),h=null,d=null,u=null,s=null,x=null,de.stop(),n.isPresenting=!1,e.setPixelRatio(A),e.setSize(T.width,T.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(H){r=H,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(H){a=H,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(H){l=H},this.getBaseLayer=function(){return d!==null?d:h},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(H){if(s=H,s!==null){if(v=e.getRenderTarget(),s.addEventListener("select",U),s.addEventListener("selectstart",U),s.addEventListener("selectend",U),s.addEventListener("squeeze",U),s.addEventListener("squeezestart",U),s.addEventListener("squeezeend",U),s.addEventListener("end",F),s.addEventListener("inputsourceschange",X),y.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(T),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let ie=null,fe=null,re=null;y.depth&&(re=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ie=y.stencil?so:io,fe=y.stencil?no:_s);const Ie={colorFormat:t.RGBA8,depthFormat:re,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Ie),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),x=new xs(d.textureWidth,d.textureHeight,{format:Ln,type:oi,depthTexture:new Xf(d.textureWidth,d.textureHeight,fe,void 0,void 0,void 0,void 0,void 0,void 0,ie),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{const ie={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};h=new XRWebGLLayer(s,t,ie),s.updateRenderState({baseLayer:h}),e.setPixelRatio(1),e.setSize(h.framebufferWidth,h.framebufferHeight,!1),x=new xs(h.framebufferWidth,h.framebufferHeight,{format:Ln,type:oi,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),de.setContext(s),de.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function X(H){for(let V=0;V<H.removed.length;V++){const ie=H.removed[V],fe=M.indexOf(ie);fe>=0&&(M[fe]=null,S[fe].disconnect(ie))}for(let V=0;V<H.added.length;V++){const ie=H.added[V];let fe=M.indexOf(ie);if(fe===-1){for(let Ie=0;Ie<S.length;Ie++)if(Ie>=M.length){M.push(ie),fe=Ie;break}else if(M[Ie]===null){M[Ie]=ie,fe=Ie;break}if(fe===-1)break}const re=S[fe];re&&re.connect(ie)}}const O=new z,ne=new z;function j(H,V,ie){O.setFromMatrixPosition(V.matrixWorld),ne.setFromMatrixPosition(ie.matrixWorld);const fe=O.distanceTo(ne),re=V.projectionMatrix.elements,Ie=ie.projectionMatrix.elements,He=re[14]/(re[10]-1),I=re[14]/(re[10]+1),ce=(re[9]+1)/re[5],be=(re[9]-1)/re[5],he=(re[8]-1)/re[0],Se=(Ie[8]+1)/Ie[0],Z=He*he,Y=He*Se,we=fe/(-he+Se),Ve=we*-he;if(V.matrixWorld.decompose(H.position,H.quaternion,H.scale),H.translateX(Ve),H.translateZ(we),H.matrixWorld.compose(H.position,H.quaternion,H.scale),H.matrixWorldInverse.copy(H.matrixWorld).invert(),re[10]===-1)H.projectionMatrix.copy(V.projectionMatrix),H.projectionMatrixInverse.copy(V.projectionMatrixInverse);else{const ze=He+we,P=I+we,E=Z-Ve,$=Y+(fe-Ve),ee=ce*I/P*ze,ue=be*I/P*ze;H.projectionMatrix.makePerspective(E,$,ee,ue,ze,P),H.projectionMatrixInverse.copy(H.projectionMatrix).invert()}}function G(H,V){V===null?H.matrixWorld.copy(H.matrix):H.matrixWorld.multiplyMatrices(V.matrixWorld,H.matrix),H.matrixWorldInverse.copy(H.matrixWorld).invert()}this.updateCamera=function(H){if(s===null)return;let V=H.near,ie=H.far;m.texture!==null&&(m.depthNear>0&&(V=m.depthNear),m.depthFar>0&&(ie=m.depthFar)),D.near=w.near=b.near=V,D.far=w.far=b.far=ie,(L!==D.near||N!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),L=D.near,N=D.far),D.layers.mask=H.layers.mask|6,b.layers.mask=D.layers.mask&3,w.layers.mask=D.layers.mask&5;const fe=H.parent,re=D.cameras;G(D,fe);for(let Ie=0;Ie<re.length;Ie++)G(re[Ie],fe);re.length===2?j(D,b,w):D.projectionMatrix.copy(b.projectionMatrix),K(H,D,fe)};function K(H,V,ie){ie===null?H.matrix.copy(V.matrixWorld):(H.matrix.copy(ie.matrixWorld),H.matrix.invert(),H.matrix.multiply(V.matrixWorld)),H.matrix.decompose(H.position,H.quaternion,H.scale),H.updateMatrixWorld(!0),H.projectionMatrix.copy(V.projectionMatrix),H.projectionMatrixInverse.copy(V.projectionMatrixInverse),H.isPerspectiveCamera&&(H.fov=hr*2*Math.atan(1/H.projectionMatrix.elements[5]),H.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(d===null&&h===null))return c},this.setFoveation=function(H){c=H,d!==null&&(d.fixedFoveation=H),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=H)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(D)},this.getCameraTexture=function(H){return p[H]};let oe=null;function _e(H,V){if(f=V.getViewerPose(l||o),g=V,f!==null){const ie=f.views;h!==null&&(e.setRenderTargetFramebuffer(x,h.framebuffer),e.setRenderTarget(x));let fe=!1;ie.length!==D.cameras.length&&(D.cameras.length=0,fe=!0);for(let I=0;I<ie.length;I++){const ce=ie[I];let be=null;if(h!==null)be=h.getViewport(ce);else{const Se=u.getViewSubImage(d,ce);be=Se.viewport,I===0&&(e.setRenderTargetTextures(x,Se.colorTexture,Se.depthStencilTexture),e.setRenderTarget(x))}let he=R[I];he===void 0&&(he=new cn,he.layers.enable(I),he.viewport=new at,R[I]=he),he.matrix.fromArray(ce.transform.matrix),he.matrix.decompose(he.position,he.quaternion,he.scale),he.projectionMatrix.fromArray(ce.projectionMatrix),he.projectionMatrixInverse.copy(he.projectionMatrix).invert(),he.viewport.set(be.x,be.y,be.width,be.height),I===0&&(D.matrix.copy(he.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),fe===!0&&D.cameras.push(he)}const re=s.enabledFeatures;if(re&&re.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){u=n.getBinding();const I=u.getDepthInformation(ie[0]);I&&I.isValid&&I.texture&&m.init(I,s.renderState)}if(re&&re.includes("camera-access")&&_){e.state.unbindTexture(),u=n.getBinding();for(let I=0;I<ie.length;I++){const ce=ie[I].camera;if(ce){let be=p[ce];be||(be=new $f,p[ce]=be);const he=u.getCameraImage(ce);be.sourceTexture=he}}}}for(let ie=0;ie<S.length;ie++){const fe=M[ie],re=S[ie];fe!==null&&re!==void 0&&re.update(fe,V,l||o)}oe&&oe(H,V),V.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:V}),g=null}const de=new Qf;de.setAnimationLoop(_e),this.setAnimationLoop=function(H){oe=H},this.dispose=function(){}}}const is=new yn,Rv=new Ze;function Cv(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Ff(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,y,v,x){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),f(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&h(m,p,x)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),_(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,y,v):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===nn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===nn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const y=e.get(p),v=y.envMap,x=y.envMapRotation;v&&(m.envMap.value=v,is.copy(x),is.x*=-1,is.y*=-1,is.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(is.y*=-1,is.z*=-1),m.envMapRotation.value.setFromMatrix4(Rv.makeRotationFromEuler(is)),m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,y,v){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*y,m.scale.value=v*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function f(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function h(m,p,y){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===nn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){const y=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Pv(i,e,t,n){let s={},r={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(y,v){const x=v.program;n.uniformBlockBinding(y,x)}function l(y,v){let x=s[y.id];x===void 0&&(g(y),x=f(y),s[y.id]=x,y.addEventListener("dispose",m));const S=v.program;n.updateUBOMapping(y,S);const M=e.render.frame;r[y.id]!==M&&(d(y),r[y.id]=M)}function f(y){const v=u();y.__bindingPointIndex=v;const x=i.createBuffer(),S=y.__size,M=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,S,M),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,v,x),x}function u(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(y){const v=s[y.id],x=y.uniforms,S=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let M=0,T=x.length;M<T;M++){const A=Array.isArray(x[M])?x[M]:[x[M]];for(let b=0,w=A.length;b<w;b++){const R=A[b];if(h(R,M,b,S)===!0){const D=R.__offset,L=Array.isArray(R.value)?R.value:[R.value];let N=0;for(let U=0;U<L.length;U++){const F=L[U],X=_(F);typeof F=="number"||typeof F=="boolean"?(R.__data[0]=F,i.bufferSubData(i.UNIFORM_BUFFER,D+N,R.__data)):F.isMatrix3?(R.__data[0]=F.elements[0],R.__data[1]=F.elements[1],R.__data[2]=F.elements[2],R.__data[3]=0,R.__data[4]=F.elements[3],R.__data[5]=F.elements[4],R.__data[6]=F.elements[5],R.__data[7]=0,R.__data[8]=F.elements[6],R.__data[9]=F.elements[7],R.__data[10]=F.elements[8],R.__data[11]=0):(F.toArray(R.__data,N),N+=X.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,D,R.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(y,v,x,S){const M=y.value,T=v+"_"+x;if(S[T]===void 0)return typeof M=="number"||typeof M=="boolean"?S[T]=M:S[T]=M.clone(),!0;{const A=S[T];if(typeof M=="number"||typeof M=="boolean"){if(A!==M)return S[T]=M,!0}else if(A.equals(M)===!1)return A.copy(M),!0}return!1}function g(y){const v=y.uniforms;let x=0;const S=16;for(let T=0,A=v.length;T<A;T++){const b=Array.isArray(v[T])?v[T]:[v[T]];for(let w=0,R=b.length;w<R;w++){const D=b[w],L=Array.isArray(D.value)?D.value:[D.value];for(let N=0,U=L.length;N<U;N++){const F=L[N],X=_(F),O=x%S,ne=O%X.boundary,j=O+ne;x+=ne,j!==0&&S-j<X.storage&&(x+=S-j),D.__data=new Float32Array(X.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=x,x+=X.storage}}}const M=x%S;return M>0&&(x+=S-M),y.__size=x,y.__cache={},this}function _(y){const v={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(v.boundary=4,v.storage=4):y.isVector2?(v.boundary=8,v.storage=8):y.isVector3||y.isColor?(v.boundary=16,v.storage=12):y.isVector4?(v.boundary=16,v.storage=16):y.isMatrix3?(v.boundary=48,v.storage=48):y.isMatrix4?(v.boundary=64,v.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),v}function m(y){const v=y.target;v.removeEventListener("dispose",m);const x=o.indexOf(v.__bindingPointIndex);o.splice(x,1),i.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function p(){for(const y in s)i.deleteBuffer(s[y]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}class Lv{constructor(e={}){const{canvas:t=Up(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let h;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");h=n.getContextAttributes().alpha}else h=o;const g=new Uint32Array(4),_=new Int32Array(4);let m=null,p=null;const y=[],v=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ji,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const x=this;let S=!1;this._outputColorSpace=Tt;let M=0,T=0,A=null,b=-1,w=null;const R=new at,D=new at;let L=null;const N=new Te(0);let U=0,F=t.width,X=t.height,O=1,ne=null,j=null;const G=new at(0,0,F,X),K=new at(0,0,F,X);let oe=!1;const _e=new Jl;let de=!1,H=!1;const V=new Ze,ie=new z,fe=new at,re={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ie=!1;function He(){return A===null?O:1}let I=n;function ce(C,W){return t.getContext(C,W)}try{const C={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:f,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${kl}`),t.addEventListener("webglcontextlost",xe,!1),t.addEventListener("webglcontextrestored",Re,!1),t.addEventListener("webglcontextcreationerror",ge,!1),I===null){const W="webgl2";if(I=ce(W,C),I===null)throw ce(W)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let be,he,Se,Z,Y,we,Ve,ze,P,E,$,ee,ue,J,Ae,ye,Le,Fe,pe,Me,We,Oe,Ee,Je;function B(){be=new H_(I),be.init(),Oe=new bv(I,be),he=new U_(I,be,e,Oe),Se=new Mv(I,be),he.reversedDepthBuffer&&d&&Se.buffers.depth.setReversed(!0),Z=new W_(I),Y=new cv,we=new Sv(I,be,Se,Y,he,Oe,Z),Ve=new F_(x),ze=new B_(x),P=new Km(I),Ee=new I_(I,P),E=new V_(I,P,Z,Ee),$=new $_(I,E,P,Z),pe=new X_(I,he,we),ye=new N_(Y),ee=new av(x,Ve,ze,be,he,Ee,ye),ue=new Cv(x,Y),J=new uv,Ae=new gv(be),Fe=new L_(x,Ve,ze,Se,$,h,c),Le=new vv(x,$,he),Je=new Pv(I,Z,he,Se),Me=new D_(I,be,Z),We=new G_(I,be,Z),Z.programs=ee.programs,x.capabilities=he,x.extensions=be,x.properties=Y,x.renderLists=J,x.shadowMap=Le,x.state=Se,x.info=Z}B();const me=new Av(x,I);this.xr=me,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){const C=be.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){const C=be.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return O},this.setPixelRatio=function(C){C!==void 0&&(O=C,this.setSize(F,X,!1))},this.getSize=function(C){return C.set(F,X)},this.setSize=function(C,W,Q=!0){if(me.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}F=C,X=W,t.width=Math.floor(C*O),t.height=Math.floor(W*O),Q===!0&&(t.style.width=C+"px",t.style.height=W+"px"),this.setViewport(0,0,C,W)},this.getDrawingBufferSize=function(C){return C.set(F*O,X*O).floor()},this.setDrawingBufferSize=function(C,W,Q){F=C,X=W,O=Q,t.width=Math.floor(C*Q),t.height=Math.floor(W*Q),this.setViewport(0,0,C,W)},this.getCurrentViewport=function(C){return C.copy(R)},this.getViewport=function(C){return C.copy(G)},this.setViewport=function(C,W,Q,te){C.isVector4?G.set(C.x,C.y,C.z,C.w):G.set(C,W,Q,te),Se.viewport(R.copy(G).multiplyScalar(O).round())},this.getScissor=function(C){return C.copy(K)},this.setScissor=function(C,W,Q,te){C.isVector4?K.set(C.x,C.y,C.z,C.w):K.set(C,W,Q,te),Se.scissor(D.copy(K).multiplyScalar(O).round())},this.getScissorTest=function(){return oe},this.setScissorTest=function(C){Se.setScissorTest(oe=C)},this.setOpaqueSort=function(C){ne=C},this.setTransparentSort=function(C){j=C},this.getClearColor=function(C){return C.copy(Fe.getClearColor())},this.setClearColor=function(){Fe.setClearColor(...arguments)},this.getClearAlpha=function(){return Fe.getClearAlpha()},this.setClearAlpha=function(){Fe.setClearAlpha(...arguments)},this.clear=function(C=!0,W=!0,Q=!0){let te=0;if(C){let q=!1;if(A!==null){const ve=A.texture.format;q=ve===$l||ve===Xl||ve===Wl}if(q){const ve=A.texture.type,Ce=ve===oi||ve===_s||ve===to||ve===no||ve===Vl||ve===Gl,Ne=Fe.getClearColor(),Ue=Fe.getClearAlpha(),qe=Ne.r,je=Ne.g,$e=Ne.b;Ce?(g[0]=qe,g[1]=je,g[2]=$e,g[3]=Ue,I.clearBufferuiv(I.COLOR,0,g)):(_[0]=qe,_[1]=je,_[2]=$e,_[3]=Ue,I.clearBufferiv(I.COLOR,0,_))}else te|=I.COLOR_BUFFER_BIT}W&&(te|=I.DEPTH_BUFFER_BIT),Q&&(te|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(te)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",xe,!1),t.removeEventListener("webglcontextrestored",Re,!1),t.removeEventListener("webglcontextcreationerror",ge,!1),Fe.dispose(),J.dispose(),Ae.dispose(),Y.dispose(),Ve.dispose(),ze.dispose(),$.dispose(),Ee.dispose(),Je.dispose(),ee.dispose(),me.dispose(),me.removeEventListener("sessionstart",fn),me.removeEventListener("sessionend",ws),li.stop()};function xe(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),S=!0}function Re(){console.log("THREE.WebGLRenderer: Context Restored."),S=!1;const C=Z.autoReset,W=Le.enabled,Q=Le.autoUpdate,te=Le.needsUpdate,q=Le.type;B(),Z.autoReset=C,Le.enabled=W,Le.autoUpdate=Q,Le.needsUpdate=te,Le.type=q}function ge(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function le(C){const W=C.target;W.removeEventListener("dispose",le),De(W)}function De(C){Qe(C),Y.remove(C)}function Qe(C){const W=Y.get(C).programs;W!==void 0&&(W.forEach(function(Q){ee.releaseProgram(Q)}),C.isShaderMaterial&&ee.releaseShaderCache(C))}this.renderBufferDirect=function(C,W,Q,te,q,ve){W===null&&(W=re);const Ce=q.isMesh&&q.matrixWorld.determinant()<0,Ne=yo(C,W,Q,te,q);Se.setMaterial(te,Ce);let Ue=Q.index,qe=1;if(te.wireframe===!0){if(Ue=E.getWireframeAttribute(Q),Ue===void 0)return;qe=2}const je=Q.drawRange,$e=Q.attributes.position;let et=je.start*qe,lt=(je.start+je.count)*qe;ve!==null&&(et=Math.max(et,ve.start*qe),lt=Math.min(lt,(ve.start+ve.count)*qe)),Ue!==null?(et=Math.max(et,0),lt=Math.min(lt,Ue.count)):$e!=null&&(et=Math.max(et,0),lt=Math.min(lt,$e.count));const St=lt-et;if(St<0||St===1/0)return;Ee.setup(q,te,Ne,Q,Ue);let mt,ht=Me;if(Ue!==null&&(mt=P.get(Ue),ht=We,ht.setIndex(mt)),q.isMesh)te.wireframe===!0?(Se.setLineWidth(te.wireframeLinewidth*He()),ht.setMode(I.LINES)):ht.setMode(I.TRIANGLES);else if(q.isLine){let Ye=te.linewidth;Ye===void 0&&(Ye=1),Se.setLineWidth(Ye*He()),q.isLineSegments?ht.setMode(I.LINES):q.isLineLoop?ht.setMode(I.LINE_LOOP):ht.setMode(I.LINE_STRIP)}else q.isPoints?ht.setMode(I.POINTS):q.isSprite&&ht.setMode(I.TRIANGLES);if(q.isBatchedMesh)if(q._multiDrawInstances!==null)co("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ht.renderMultiDrawInstances(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount,q._multiDrawInstances);else if(be.get("WEBGL_multi_draw"))ht.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{const Ye=q._multiDrawStarts,vt=q._multiDrawCounts,ct=q._multiDrawCount,rn=Ue?P.get(Ue).bytesPerElement:1,Ri=Y.get(te).currentProgram.getUniforms();for(let Wt=0;Wt<ct;Wt++)Ri.setValue(I,"_gl_DrawID",Wt),ht.render(Ye[Wt]/rn,vt[Wt])}else if(q.isInstancedMesh)ht.renderInstances(et,St,q.count);else if(Q.isInstancedBufferGeometry){const Ye=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,vt=Math.min(Q.instanceCount,Ye);ht.renderInstances(et,St,vt)}else ht.render(et,St)};function ft(C,W,Q){C.transparent===!0&&C.side===Ft&&C.forceSinglePass===!1?(C.side=nn,C.needsUpdate=!0,Es(C,W,Q),C.side=Mi,C.needsUpdate=!0,Es(C,W,Q),C.side=Ft):Es(C,W,Q)}this.compile=function(C,W,Q=null){Q===null&&(Q=C),p=Ae.get(Q),p.init(W),v.push(p),Q.traverseVisible(function(q){q.isLight&&q.layers.test(W.layers)&&(p.pushLight(q),q.castShadow&&p.pushShadow(q))}),C!==Q&&C.traverseVisible(function(q){q.isLight&&q.layers.test(W.layers)&&(p.pushLight(q),q.castShadow&&p.pushShadow(q))}),p.setupLights();const te=new Set;return C.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;const ve=q.material;if(ve)if(Array.isArray(ve))for(let Ce=0;Ce<ve.length;Ce++){const Ne=ve[Ce];ft(Ne,Q,q),te.add(Ne)}else ft(ve,Q,q),te.add(ve)}),p=v.pop(),te},this.compileAsync=function(C,W,Q=null){const te=this.compile(C,W,Q);return new Promise(q=>{function ve(){if(te.forEach(function(Ce){Y.get(Ce).currentProgram.isReady()&&te.delete(Ce)}),te.size===0){q(C);return}setTimeout(ve,10)}be.get("KHR_parallel_shader_compile")!==null?ve():setTimeout(ve,10)})};let Xe=null;function Dt(C){Xe&&Xe(C)}function fn(){li.stop()}function ws(){li.start()}const li=new Qf;li.setAnimationLoop(Dt),typeof self<"u"&&li.setContext(self),this.setAnimationLoop=function(C){Xe=C,me.setAnimationLoop(C),C===null?li.stop():li.start()},me.addEventListener("sessionstart",fn),me.addEventListener("sessionend",ws),this.render=function(C,W){if(W!==void 0&&W.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),me.enabled===!0&&me.isPresenting===!0&&(me.cameraAutoUpdate===!0&&me.updateCamera(W),W=me.getCamera()),C.isScene===!0&&C.onBeforeRender(x,C,W,A),p=Ae.get(C,v.length),p.init(W),v.push(p),V.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),_e.setFromProjectionMatrix(V,ri,W.reversedDepth),H=this.localClippingEnabled,de=ye.init(this.clippingPlanes,H),m=J.get(C,y.length),m.init(),y.push(m),me.enabled===!0&&me.isPresenting===!0){const ve=x.xr.getDepthSensingMesh();ve!==null&&At(ve,W,-1/0,x.sortObjects)}At(C,W,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(ne,j),Ie=me.enabled===!1||me.isPresenting===!1||me.hasDepthSensing()===!1,Ie&&Fe.addToRenderList(m,C),this.info.render.frame++,de===!0&&ye.beginShadows();const Q=p.state.shadowsArray;Le.render(Q,C,W),de===!0&&ye.endShadows(),this.info.autoReset===!0&&this.info.reset();const te=m.opaque,q=m.transmissive;if(p.setupLights(),W.isArrayCamera){const ve=W.cameras;if(q.length>0)for(let Ce=0,Ne=ve.length;Ce<Ne;Ce++){const Ue=ve[Ce];_o(te,q,C,Ue)}Ie&&Fe.render(C);for(let Ce=0,Ne=ve.length;Ce<Ne;Ce++){const Ue=ve[Ce];hn(m,C,Ue,Ue.viewport)}}else q.length>0&&_o(te,q,C,W),Ie&&Fe.render(C),hn(m,C,W);A!==null&&T===0&&(we.updateMultisampleRenderTarget(A),we.updateRenderTargetMipmap(A)),C.isScene===!0&&C.onAfterRender(x,C,W),Ee.resetDefaultState(),b=-1,w=null,v.pop(),v.length>0?(p=v[v.length-1],de===!0&&ye.setGlobalState(x.clippingPlanes,p.state.camera)):p=null,y.pop(),y.length>0?m=y[y.length-1]:m=null};function At(C,W,Q,te){if(C.visible===!1)return;if(C.layers.test(W.layers)){if(C.isGroup)Q=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(W);else if(C.isLight)p.pushLight(C),C.castShadow&&p.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||_e.intersectsSprite(C)){te&&fe.setFromMatrixPosition(C.matrixWorld).applyMatrix4(V);const Ce=$.update(C),Ne=C.material;Ne.visible&&m.push(C,Ce,Ne,Q,fe.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||_e.intersectsObject(C))){const Ce=$.update(C),Ne=C.material;if(te&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),fe.copy(C.boundingSphere.center)):(Ce.boundingSphere===null&&Ce.computeBoundingSphere(),fe.copy(Ce.boundingSphere.center)),fe.applyMatrix4(C.matrixWorld).applyMatrix4(V)),Array.isArray(Ne)){const Ue=Ce.groups;for(let qe=0,je=Ue.length;qe<je;qe++){const $e=Ue[qe],et=Ne[$e.materialIndex];et&&et.visible&&m.push(C,Ce,et,Q,fe.z,$e)}}else Ne.visible&&m.push(C,Ce,Ne,Q,fe.z,null)}}const ve=C.children;for(let Ce=0,Ne=ve.length;Ce<Ne;Ce++)At(ve[Ce],W,Q,te)}function hn(C,W,Q,te){const q=C.opaque,ve=C.transmissive,Ce=C.transparent;p.setupLightsView(Q),de===!0&&ye.setGlobalState(x.clippingPlanes,Q),te&&Se.viewport(R.copy(te)),q.length>0&&Ts(q,W,Q),ve.length>0&&Ts(ve,W,Q),Ce.length>0&&Ts(Ce,W,Q),Se.buffers.depth.setTest(!0),Se.buffers.depth.setMask(!0),Se.buffers.color.setMask(!0),Se.setPolygonOffset(!1)}function _o(C,W,Q,te){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[te.id]===void 0&&(p.state.transmissionRenderTarget[te.id]=new xs(1,1,{generateMipmaps:!0,type:be.has("EXT_color_buffer_half_float")||be.has("EXT_color_buffer_float")?ho:oi,minFilter:$n,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:dt.workingColorSpace}));const ve=p.state.transmissionRenderTarget[te.id],Ce=te.viewport||R;ve.setSize(Ce.z*x.transmissionResolutionScale,Ce.w*x.transmissionResolutionScale);const Ne=x.getRenderTarget(),Ue=x.getActiveCubeFace(),qe=x.getActiveMipmapLevel();x.setRenderTarget(ve),x.getClearColor(N),U=x.getClearAlpha(),U<1&&x.setClearColor(16777215,.5),x.clear(),Ie&&Fe.render(Q);const je=x.toneMapping;x.toneMapping=ji;const $e=te.viewport;if(te.viewport!==void 0&&(te.viewport=void 0),p.setupLightsView(te),de===!0&&ye.setGlobalState(x.clippingPlanes,te),Ts(C,Q,te),we.updateMultisampleRenderTarget(ve),we.updateRenderTargetMipmap(ve),be.has("WEBGL_multisampled_render_to_texture")===!1){let et=!1;for(let lt=0,St=W.length;lt<St;lt++){const mt=W[lt],ht=mt.object,Ye=mt.geometry,vt=mt.material,ct=mt.group;if(vt.side===Ft&&ht.layers.test(te.layers)){const rn=vt.side;vt.side=nn,vt.needsUpdate=!0,xo(ht,Q,te,Ye,vt,ct),vt.side=rn,vt.needsUpdate=!0,et=!0}}et===!0&&(we.updateMultisampleRenderTarget(ve),we.updateRenderTargetMipmap(ve))}x.setRenderTarget(Ne,Ue,qe),x.setClearColor(N,U),$e!==void 0&&(te.viewport=$e),x.toneMapping=je}function Ts(C,W,Q){const te=W.isScene===!0?W.overrideMaterial:null;for(let q=0,ve=C.length;q<ve;q++){const Ce=C[q],Ne=Ce.object,Ue=Ce.geometry,qe=Ce.group;let je=Ce.material;je.allowOverride===!0&&te!==null&&(je=te),Ne.layers.test(Q.layers)&&xo(Ne,W,Q,Ue,je,qe)}}function xo(C,W,Q,te,q,ve){C.onBeforeRender(x,W,Q,te,q,ve),C.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),q.onBeforeRender(x,W,Q,te,C,ve),q.transparent===!0&&q.side===Ft&&q.forceSinglePass===!1?(q.side=nn,q.needsUpdate=!0,x.renderBufferDirect(Q,W,te,q,C,ve),q.side=Mi,q.needsUpdate=!0,x.renderBufferDirect(Q,W,te,q,C,ve),q.side=Ft):x.renderBufferDirect(Q,W,te,q,C,ve),C.onAfterRender(x,W,Q,te,q,ve)}function Es(C,W,Q){W.isScene!==!0&&(W=re);const te=Y.get(C),q=p.state.lights,ve=p.state.shadowsArray,Ce=q.state.version,Ne=ee.getParameters(C,q.state,ve,W,Q),Ue=ee.getProgramCacheKey(Ne);let qe=te.programs;te.environment=C.isMeshStandardMaterial?W.environment:null,te.fog=W.fog,te.envMap=(C.isMeshStandardMaterial?ze:Ve).get(C.envMap||te.environment),te.envMapRotation=te.environment!==null&&C.envMap===null?W.environmentRotation:C.envMapRotation,qe===void 0&&(C.addEventListener("dispose",le),qe=new Map,te.programs=qe);let je=qe.get(Ue);if(je!==void 0){if(te.currentProgram===je&&te.lightsStateVersion===Ce)return Sn(C,Ne),je}else Ne.uniforms=ee.getUniforms(C),C.onBeforeCompile(Ne,x),je=ee.acquireProgram(Ne,Ue),qe.set(Ue,je),te.uniforms=Ne.uniforms;const $e=te.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&($e.clippingPlanes=ye.uniform),Sn(C,Ne),te.needsLights=As(C),te.lightsStateVersion=Ce,te.needsLights&&($e.ambientLightColor.value=q.state.ambient,$e.lightProbe.value=q.state.probe,$e.directionalLights.value=q.state.directional,$e.directionalLightShadows.value=q.state.directionalShadow,$e.spotLights.value=q.state.spot,$e.spotLightShadows.value=q.state.spotShadow,$e.rectAreaLights.value=q.state.rectArea,$e.ltc_1.value=q.state.rectAreaLTC1,$e.ltc_2.value=q.state.rectAreaLTC2,$e.pointLights.value=q.state.point,$e.pointLightShadows.value=q.state.pointShadow,$e.hemisphereLights.value=q.state.hemi,$e.directionalShadowMap.value=q.state.directionalShadowMap,$e.directionalShadowMatrix.value=q.state.directionalShadowMatrix,$e.spotShadowMap.value=q.state.spotShadowMap,$e.spotLightMatrix.value=q.state.spotLightMatrix,$e.spotLightMap.value=q.state.spotLightMap,$e.pointShadowMap.value=q.state.pointShadowMap,$e.pointShadowMatrix.value=q.state.pointShadowMatrix),te.currentProgram=je,te.uniformsList=null,je}function vo(C){if(C.uniformsList===null){const W=C.currentProgram.getUniforms();C.uniformsList=fa.seqWithValue(W.seq,C.uniforms)}return C.uniformsList}function Sn(C,W){const Q=Y.get(C);Q.outputColorSpace=W.outputColorSpace,Q.batching=W.batching,Q.batchingColor=W.batchingColor,Q.instancing=W.instancing,Q.instancingColor=W.instancingColor,Q.instancingMorph=W.instancingMorph,Q.skinning=W.skinning,Q.morphTargets=W.morphTargets,Q.morphNormals=W.morphNormals,Q.morphColors=W.morphColors,Q.morphTargetsCount=W.morphTargetsCount,Q.numClippingPlanes=W.numClippingPlanes,Q.numIntersection=W.numClipIntersection,Q.vertexAlphas=W.vertexAlphas,Q.vertexTangents=W.vertexTangents,Q.toneMapping=W.toneMapping}function yo(C,W,Q,te,q){W.isScene!==!0&&(W=re),we.resetTextureUnits();const ve=W.fog,Ce=te.isMeshStandardMaterial?W.environment:null,Ne=A===null?x.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:un,Ue=(te.isMeshStandardMaterial?ze:Ve).get(te.envMap||Ce),qe=te.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,je=!!Q.attributes.tangent&&(!!te.normalMap||te.anisotropy>0),$e=!!Q.morphAttributes.position,et=!!Q.morphAttributes.normal,lt=!!Q.morphAttributes.color;let St=ji;te.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(St=x.toneMapping);const mt=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,ht=mt!==void 0?mt.length:0,Ye=Y.get(te),vt=p.state.lights;if(de===!0&&(H===!0||C!==w)){const Xt=C===w&&te.id===b;ye.setState(te,C,Xt)}let ct=!1;te.version===Ye.__version?(Ye.needsLights&&Ye.lightsStateVersion!==vt.state.version||Ye.outputColorSpace!==Ne||q.isBatchedMesh&&Ye.batching===!1||!q.isBatchedMesh&&Ye.batching===!0||q.isBatchedMesh&&Ye.batchingColor===!0&&q.colorTexture===null||q.isBatchedMesh&&Ye.batchingColor===!1&&q.colorTexture!==null||q.isInstancedMesh&&Ye.instancing===!1||!q.isInstancedMesh&&Ye.instancing===!0||q.isSkinnedMesh&&Ye.skinning===!1||!q.isSkinnedMesh&&Ye.skinning===!0||q.isInstancedMesh&&Ye.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&Ye.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&Ye.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&Ye.instancingMorph===!1&&q.morphTexture!==null||Ye.envMap!==Ue||te.fog===!0&&Ye.fog!==ve||Ye.numClippingPlanes!==void 0&&(Ye.numClippingPlanes!==ye.numPlanes||Ye.numIntersection!==ye.numIntersection)||Ye.vertexAlphas!==qe||Ye.vertexTangents!==je||Ye.morphTargets!==$e||Ye.morphNormals!==et||Ye.morphColors!==lt||Ye.toneMapping!==St||Ye.morphTargetsCount!==ht)&&(ct=!0):(ct=!0,Ye.__version=te.version);let rn=Ye.currentProgram;ct===!0&&(rn=Es(te,W,q));let Ri=!1,Wt=!1,Ci=!1;const bt=rn.getUniforms(),Ot=Ye.uniforms;if(Se.useProgram(rn.program)&&(Ri=!0,Wt=!0,Ci=!0),te.id!==b&&(b=te.id,Wt=!0),Ri||w!==C){Se.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),bt.setValue(I,"projectionMatrix",C.projectionMatrix),bt.setValue(I,"viewMatrix",C.matrixWorldInverse);const $t=bt.map.cameraPosition;$t!==void 0&&$t.setValue(I,ie.setFromMatrixPosition(C.matrixWorld)),he.logarithmicDepthBuffer&&bt.setValue(I,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(te.isMeshPhongMaterial||te.isMeshToonMaterial||te.isMeshLambertMaterial||te.isMeshBasicMaterial||te.isMeshStandardMaterial||te.isShaderMaterial)&&bt.setValue(I,"isOrthographic",C.isOrthographicCamera===!0),w!==C&&(w=C,Wt=!0,Ci=!0)}if(q.isSkinnedMesh){bt.setOptional(I,q,"bindMatrix"),bt.setOptional(I,q,"bindMatrixInverse");const Xt=q.skeleton;Xt&&(Xt.boneTexture===null&&Xt.computeBoneTexture(),bt.setValue(I,"boneTexture",Xt.boneTexture,we))}q.isBatchedMesh&&(bt.setOptional(I,q,"batchingTexture"),bt.setValue(I,"batchingTexture",q._matricesTexture,we),bt.setOptional(I,q,"batchingIdTexture"),bt.setValue(I,"batchingIdTexture",q._indirectTexture,we),bt.setOptional(I,q,"batchingColorTexture"),q._colorsTexture!==null&&bt.setValue(I,"batchingColorTexture",q._colorsTexture,we));const jt=Q.morphAttributes;if((jt.position!==void 0||jt.normal!==void 0||jt.color!==void 0)&&pe.update(q,Q,rn),(Wt||Ye.receiveShadow!==q.receiveShadow)&&(Ye.receiveShadow=q.receiveShadow,bt.setValue(I,"receiveShadow",q.receiveShadow)),te.isMeshGouraudMaterial&&te.envMap!==null&&(Ot.envMap.value=Ue,Ot.flipEnvMap.value=Ue.isCubeTexture&&Ue.isRenderTargetTexture===!1?-1:1),te.isMeshStandardMaterial&&te.envMap===null&&W.environment!==null&&(Ot.envMapIntensity.value=W.environmentIntensity),Wt&&(bt.setValue(I,"toneMappingExposure",x.toneMappingExposure),Ye.needsLights&&Fn(Ot,Ci),ve&&te.fog===!0&&ue.refreshFogUniforms(Ot,ve),ue.refreshMaterialUniforms(Ot,te,O,X,p.state.transmissionRenderTarget[C.id]),fa.upload(I,vo(Ye),Ot,we)),te.isShaderMaterial&&te.uniformsNeedUpdate===!0&&(fa.upload(I,vo(Ye),Ot,we),te.uniformsNeedUpdate=!1),te.isSpriteMaterial&&bt.setValue(I,"center",q.center),bt.setValue(I,"modelViewMatrix",q.modelViewMatrix),bt.setValue(I,"normalMatrix",q.normalMatrix),bt.setValue(I,"modelMatrix",q.matrixWorld),te.isShaderMaterial||te.isRawShaderMaterial){const Xt=te.uniformsGroups;for(let $t=0,Rs=Xt.length;$t<Rs;$t++){const k=Xt[$t];Je.update(k,rn),Je.bind(k,rn)}}return rn}function Fn(C,W){C.ambientLightColor.needsUpdate=W,C.lightProbe.needsUpdate=W,C.directionalLights.needsUpdate=W,C.directionalLightShadows.needsUpdate=W,C.pointLights.needsUpdate=W,C.pointLightShadows.needsUpdate=W,C.spotLights.needsUpdate=W,C.spotLightShadows.needsUpdate=W,C.rectAreaLights.needsUpdate=W,C.hemisphereLights.needsUpdate=W}function As(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return M},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(C,W,Q){const te=Y.get(C);te.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,te.__autoAllocateDepthBuffer===!1&&(te.__useRenderToTexture=!1),Y.get(C.texture).__webglTexture=W,Y.get(C.depthTexture).__webglTexture=te.__autoAllocateDepthBuffer?void 0:Q,te.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,W){const Q=Y.get(C);Q.__webglFramebuffer=W,Q.__useDefaultFramebuffer=W===void 0};const Mo=I.createFramebuffer();this.setRenderTarget=function(C,W=0,Q=0){A=C,M=W,T=Q;let te=!0,q=null,ve=!1,Ce=!1;if(C){const Ue=Y.get(C);if(Ue.__useDefaultFramebuffer!==void 0)Se.bindFramebuffer(I.FRAMEBUFFER,null),te=!1;else if(Ue.__webglFramebuffer===void 0)we.setupRenderTarget(C);else if(Ue.__hasExternalTextures)we.rebindTextures(C,Y.get(C.texture).__webglTexture,Y.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){const $e=C.depthTexture;if(Ue.__boundDepthTexture!==$e){if($e!==null&&Y.has($e)&&(C.width!==$e.image.width||C.height!==$e.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");we.setupDepthRenderbuffer(C)}}const qe=C.texture;(qe.isData3DTexture||qe.isDataArrayTexture||qe.isCompressedArrayTexture)&&(Ce=!0);const je=Y.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(je[W])?q=je[W][Q]:q=je[W],ve=!0):C.samples>0&&we.useMultisampledRTT(C)===!1?q=Y.get(C).__webglMultisampledFramebuffer:Array.isArray(je)?q=je[Q]:q=je,R.copy(C.viewport),D.copy(C.scissor),L=C.scissorTest}else R.copy(G).multiplyScalar(O).floor(),D.copy(K).multiplyScalar(O).floor(),L=oe;if(Q!==0&&(q=Mo),Se.bindFramebuffer(I.FRAMEBUFFER,q)&&te&&Se.drawBuffers(C,q),Se.viewport(R),Se.scissor(D),Se.setScissorTest(L),ve){const Ue=Y.get(C.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+W,Ue.__webglTexture,Q)}else if(Ce){const Ue=W;for(let qe=0;qe<C.textures.length;qe++){const je=Y.get(C.textures[qe]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+qe,je.__webglTexture,Q,Ue)}}else if(C!==null&&Q!==0){const Ue=Y.get(C.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Ue.__webglTexture,Q)}b=-1},this.readRenderTargetPixels=function(C,W,Q,te,q,ve,Ce,Ne=0){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ue=Y.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Ce!==void 0&&(Ue=Ue[Ce]),Ue){Se.bindFramebuffer(I.FRAMEBUFFER,Ue);try{const qe=C.textures[Ne],je=qe.format,$e=qe.type;if(!he.textureFormatReadable(je)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!he.textureTypeReadable($e)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=C.width-te&&Q>=0&&Q<=C.height-q&&(C.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Ne),I.readPixels(W,Q,te,q,Oe.convert(je),Oe.convert($e),ve))}finally{const qe=A!==null?Y.get(A).__webglFramebuffer:null;Se.bindFramebuffer(I.FRAMEBUFFER,qe)}}},this.readRenderTargetPixelsAsync=async function(C,W,Q,te,q,ve,Ce,Ne=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ue=Y.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Ce!==void 0&&(Ue=Ue[Ce]),Ue)if(W>=0&&W<=C.width-te&&Q>=0&&Q<=C.height-q){Se.bindFramebuffer(I.FRAMEBUFFER,Ue);const qe=C.textures[Ne],je=qe.format,$e=qe.type;if(!he.textureFormatReadable(je))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!he.textureTypeReadable($e))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const et=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,et),I.bufferData(I.PIXEL_PACK_BUFFER,ve.byteLength,I.STREAM_READ),C.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Ne),I.readPixels(W,Q,te,q,Oe.convert(je),Oe.convert($e),0);const lt=A!==null?Y.get(A).__webglFramebuffer:null;Se.bindFramebuffer(I.FRAMEBUFFER,lt);const St=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await Np(I,St,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,et),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,ve),I.deleteBuffer(et),I.deleteSync(St),ve}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,W=null,Q=0){const te=Math.pow(2,-Q),q=Math.floor(C.image.width*te),ve=Math.floor(C.image.height*te),Ce=W!==null?W.x:0,Ne=W!==null?W.y:0;we.setTexture2D(C,0),I.copyTexSubImage2D(I.TEXTURE_2D,Q,0,0,Ce,Ne,q,ve),Se.unbindTexture()};const za=I.createFramebuffer(),ka=I.createFramebuffer();this.copyTextureToTexture=function(C,W,Q=null,te=null,q=0,ve=null){ve===null&&(q!==0?(co("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ve=q,q=0):ve=0);let Ce,Ne,Ue,qe,je,$e,et,lt,St;const mt=C.isCompressedTexture?C.mipmaps[ve]:C.image;if(Q!==null)Ce=Q.max.x-Q.min.x,Ne=Q.max.y-Q.min.y,Ue=Q.isBox3?Q.max.z-Q.min.z:1,qe=Q.min.x,je=Q.min.y,$e=Q.isBox3?Q.min.z:0;else{const jt=Math.pow(2,-q);Ce=Math.floor(mt.width*jt),Ne=Math.floor(mt.height*jt),C.isDataArrayTexture?Ue=mt.depth:C.isData3DTexture?Ue=Math.floor(mt.depth*jt):Ue=1,qe=0,je=0,$e=0}te!==null?(et=te.x,lt=te.y,St=te.z):(et=0,lt=0,St=0);const ht=Oe.convert(W.format),Ye=Oe.convert(W.type);let vt;W.isData3DTexture?(we.setTexture3D(W,0),vt=I.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(we.setTexture2DArray(W,0),vt=I.TEXTURE_2D_ARRAY):(we.setTexture2D(W,0),vt=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,W.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,W.unpackAlignment);const ct=I.getParameter(I.UNPACK_ROW_LENGTH),rn=I.getParameter(I.UNPACK_IMAGE_HEIGHT),Ri=I.getParameter(I.UNPACK_SKIP_PIXELS),Wt=I.getParameter(I.UNPACK_SKIP_ROWS),Ci=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,mt.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,mt.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,qe),I.pixelStorei(I.UNPACK_SKIP_ROWS,je),I.pixelStorei(I.UNPACK_SKIP_IMAGES,$e);const bt=C.isDataArrayTexture||C.isData3DTexture,Ot=W.isDataArrayTexture||W.isData3DTexture;if(C.isDepthTexture){const jt=Y.get(C),Xt=Y.get(W),$t=Y.get(jt.__renderTarget),Rs=Y.get(Xt.__renderTarget);Se.bindFramebuffer(I.READ_FRAMEBUFFER,$t.__webglFramebuffer),Se.bindFramebuffer(I.DRAW_FRAMEBUFFER,Rs.__webglFramebuffer);for(let k=0;k<Ue;k++)bt&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Y.get(C).__webglTexture,q,$e+k),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Y.get(W).__webglTexture,ve,St+k)),I.blitFramebuffer(qe,je,Ce,Ne,et,lt,Ce,Ne,I.DEPTH_BUFFER_BIT,I.NEAREST);Se.bindFramebuffer(I.READ_FRAMEBUFFER,null),Se.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(q!==0||C.isRenderTargetTexture||Y.has(C)){const jt=Y.get(C),Xt=Y.get(W);Se.bindFramebuffer(I.READ_FRAMEBUFFER,za),Se.bindFramebuffer(I.DRAW_FRAMEBUFFER,ka);for(let $t=0;$t<Ue;$t++)bt?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,jt.__webglTexture,q,$e+$t):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,jt.__webglTexture,q),Ot?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Xt.__webglTexture,ve,St+$t):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Xt.__webglTexture,ve),q!==0?I.blitFramebuffer(qe,je,Ce,Ne,et,lt,Ce,Ne,I.COLOR_BUFFER_BIT,I.NEAREST):Ot?I.copyTexSubImage3D(vt,ve,et,lt,St+$t,qe,je,Ce,Ne):I.copyTexSubImage2D(vt,ve,et,lt,qe,je,Ce,Ne);Se.bindFramebuffer(I.READ_FRAMEBUFFER,null),Se.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else Ot?C.isDataTexture||C.isData3DTexture?I.texSubImage3D(vt,ve,et,lt,St,Ce,Ne,Ue,ht,Ye,mt.data):W.isCompressedArrayTexture?I.compressedTexSubImage3D(vt,ve,et,lt,St,Ce,Ne,Ue,ht,mt.data):I.texSubImage3D(vt,ve,et,lt,St,Ce,Ne,Ue,ht,Ye,mt):C.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,ve,et,lt,Ce,Ne,ht,Ye,mt.data):C.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,ve,et,lt,mt.width,mt.height,ht,mt.data):I.texSubImage2D(I.TEXTURE_2D,ve,et,lt,Ce,Ne,ht,Ye,mt);I.pixelStorei(I.UNPACK_ROW_LENGTH,ct),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,rn),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Ri),I.pixelStorei(I.UNPACK_SKIP_ROWS,Wt),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Ci),ve===0&&W.generateMipmaps&&I.generateMipmap(vt),Se.unbindTexture()},this.initRenderTarget=function(C){Y.get(C).__webglFramebuffer===void 0&&we.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?we.setTextureCube(C,0):C.isData3DTexture?we.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?we.setTexture2DArray(C,0):we.setTexture2D(C,0),Se.unbindTexture()},this.resetState=function(){M=0,T=0,A=null,Se.reset(),Ee.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ri}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=dt._getDrawingBufferColorSpace(e),t.unpackColorSpace=dt._getUnpackColorSpace()}}const{sin:yi,cos:Sa,abs:ha,min:Jr,max:Hd,hypot:Iv,sqrt:Dv}=Math,Qr=wi.smoothstep;function Oa(i,e){const t=i.distance-e,n=Jr(8.5,i.width*.28),s=.44*yi(e*.38)+.69*yi(e*.15+i.seed%13),o=(1.75+(Jr(i.width*.215,8.6)+s-1.75)*Qr(e,1,16))*Qr(e,-6,-2.4)*Qr(t,-3,3);return Hd(o,Dv(Hd(0,n*n-t*t)))}const Uv=[[8238166,3049548,13494118],[7448152,2320206,10930775],[14199392,12347713,16764766],[11589357,7380414,15268351],[4371347,1665399,7922342]];function Nv(i,e,t){const n=i.width/2,s=[3,6,10,16,24,36,55,80,120,175],r=s.map(h=>-n-h).reverse(),o=s.map(h=>-10-h).reverse(),a=t?1.4:.73;for(let h=-n;h<n;h+=a)r.push(h);for(let h=-10;h<i.distance+20;h+=a)o.push(h);r.push(n,...s.map(h=>n+h)),o.push(i.distance+20,...s.map(h=>i.distance+20+h));const c=[],l=[],f=[],u=r.length;for(let h=0;h<o.length;++h){const g=o[h],_=ps(i,g),m=Oa(i,g);for(let p=0;p<u;++p){const y=r[p],v=ha(y)<=n?Mt(i,y,g,!0):e(i,y,g),x=h*u+p;c.push(y,v,-g),l.push(_,m),p&&h&&f.push(x-u-1,x-u,x,x-1,x-u-1,x)}}const d=new pt;return d.setAttribute("position",new Ke(c,3)),d.setAttribute("route",new Ke(l,2)),d.setIndex(f),d.computeVertexNormals(),d}function Fv(){const i=new Uint8Array(65536);let e=382948;for(let n=0;n<i.length;n++)e=Math.imul(e,1664525)+1013904223>>>0,i[n]=e>>>24;const t=new po(i,128,128);return t.magFilter=tn,t.minFilter=$n,t.wrapS=t.wrapT=Si,t.generateMipmaps=!0,t.needsUpdate=!0,t}const Ov=`
  varying vec4 vTurf;
  uniform sampler2D detailTile, detailNormal, mixNoise, terrainShade;
  uniform vec4 turfBounds;
  uniform vec3 shortGrass, roughGrass, leafTips;
  uniform float pinZ, halfWidth, skyCover, groundReady, turfTime;
  uniform vec4 turfHazards[TURF_COUNT];

  float cutBand(float d) {
    return smoothstep(-.24,.24,sin(d));
  }

  vec3 surfaceColor(out vec2 slope) {
    vec2 p = vTurf.xy;
    float pin = length(p - vec2(0.,pinZ));
    vec3 slow = texture2D(mixNoise, p * .00067).rgb - .5;
    vec3 patches = texture2D(mixNoise, p * .0047).rgb - .5;
    vec3 fleck = texture2D(mixNoise, p * .029).rgb - .5;
    float lane = p.x - vTurf.z;
    float outer = abs(lane) - vTurf.w;
    float border = max(outer, max(-p.y-5.8, p.y-pinZ-2.));
    float edge = min(border, pin - min(8.5,halfWidth*.56));
    edge += fleck.y*.14 + patches.y*.4;
    float semi = smoothstep(-.08,.14,edge);
    float rough = smoothstep(.30,1.38,edge);
    float approach = 1. - smoothstep(4.5,4.92,pin+fleck.y*.05);
    float brow = exp(-abs(edge+.22)*7.);
    float variation = dot(vec3(.67,.50,.32), vec3(slow.y,patches.y,fleck.r));

    // Fairway grain direction follows the mowers through each dogleg. The
    // opposing pass is softer than the prevailing one and fades into rough.
    float cut = p.y + p.x*.64 + .63*sin(.26*p.y + p.x*.18) - vTurf.z*.18;
    float bands = .834 + .224*cutBand(cut*.94) + .143*cutBand((p.y-p.x*.85)*1.04);
    bands = mix(bands,.977 + .094*cutBand(pin*2.72),approach);
    #if TURF_CLIMATE == 2 || TURF_CLIMATE == 3
      // Desert and alpine courses have a swept lane. Wind-combed ripples
      // replace the checkerboard on sand and packed snow.
      float ripple = p.y*13. + p.x*4. + 1.7*sin(p.x*1.9+p.y*.75)+patches.x*3.;
      float rakes = sin(ripple) * (1. - smoothstep(.68,2.5,fwidth(ripple)));
      bands = mix(1.,bands,.28) + .054*rakes;
    #endif
    vec3 grass = mix(shortGrass,leafTips,.20*approach);
    grass = mix(grass*bands,mix(shortGrass,roughGrass,.66),semi);
    grass = mix(grass,roughGrass,rough*.89);
    grass *= 1. + brow*.067;
    grass *= 1.+variation*vec3(.57,.305,.13);
    grass = mix(grass,leafTips,.13*rough*smoothstep(-.1,.48,patches.z));
    #if TURF_CLIMATE == 1
      grass += vec3(.066,.031,.003)*rough*smoothstep(.22,.61,slow.r+patches.g+fleck.b*.16);
    #elif TURF_CLIMATE == 2 || TURF_CLIMATE == 3
      grass *= 1. + rakes*.077*rough;
    #elif TURF_CLIMATE == 4
      grass += vec3(.061,.013,.135)*rough*smoothstep(.04,.49,patches.g+slow.r);
    #endif

    // The original scan contains both stalks and leaf litter. Read levels as
    // raw sRGB values to tint the detail without inheriting its brown soil.
    vec2 st = p * .357 + .03*patches.rg + .095*slow.rb;
    vec2 st2 = mat2(.32,.61,-.61,.32)*st + vec2(.35,.2);
    float flip = smoothstep(-.39,.39,patches.b+slow.r);
    vec3 detail = texture2D(detailTile, st).rgb;
    #ifndef TURF_LITE
      detail = mix(detail,texture2D(detailTile,st2).rgb,flip);
    #endif
    float stems = dot(detail,vec3(.44,.45,.11)) - .485;
    float speckle = stems * (1.52 + rough*.38 - approach*.22);
    float yellow = clamp((detail.r - detail.g) * .94, -.12,.18);
    #if TURF_CLIMATE == 2 || TURF_CLIMATE == 3
      yellow = 0.;
      speckle *= .44;
    #endif
    grass *= 1. + (vec3(speckle) + vec3(1.2,.21,-.7)*yellow)*groundReady;
    slope = vec2(0.);
    #ifndef TURF_LITE
      vec2 b = texture2D(detailNormal,st).rg * 2. - 1.;
      slope = b * (.52+.23*rough-.2*approach) * groundReady;
    #endif

    // Cut into the top surface at the exact simulation boundary to reveal
    // the 3D hazards and soften the exposed edge with a band of soil.
    for (int i=0; i<TURF_COUNT; ++i) {
      vec4 pit=turfHazards[i];
      float shore=length(p-pit.xy)-pit.z;
      if (shore < 0.) discard;
      if (shore < .74) {
        float fade=1.-smoothstep(.0,.53,shore+fleck.b*.23);
        vec3 soil = pit.w<.5 ? vec3(.38,.29,.095) : pit.w<1.5 ? vec3(.5,.82,.96)
          : pit.w<2.5 ? vec3(.47,.31,.101) : vec3(.36,.131,.064);
        grass = mix(grass,soil*(.9 + stems*1.4),fade*.85);
        grass *= .84+.16*smoothstep(.02,.5,shore);
      }
    }
    float ob = max(abs(p.x)-halfWidth,max(-p.y-15.,p.y-pinZ-140.));
    grass *= 1.-.19*smoothstep(-.03,.29,ob);
    float shade = texture2D(terrainShade,(p+turfBounds.xy)*turfBounds.zw).r;
    grass *= 1. - shade*vec3(.68,.52,.25);
    float cloud = texture2D(mixNoise,p*.00039 + vec2(turfTime*.00036,.66)).g;
    grass *= 1.-vec3(.25,.155,.055)*smoothstep(.47,.82,cloud+slow.g*.33)*(1.-skyCover*.9);
    return max(grass,vec3(.006));
  }
`;function zv(i,e,t,n,s,r,o,a){const c=t.quality==="low",l={value:0},f=new Ua;function u(y){const v=f.load("./turf/leafy_grass_"+y+"_1k.webp",()=>{l.value+=c?1:.5});return v.anisotropy=c?1:4,v.wrapS=v.wrapT=Si,v}const d=u("diff"),h=c?d:u("nor_gl"),g=Fv(),_=e.hazards.map(({x:y,z:v,r:x,type:S})=>new at(y,v,x,["water","ice","sand","ravine"].indexOf(S)));_.length||_.push(new at(0,0,-100,0));const m=new Ai;m.defines={TURF_COUNT:_.length,TURF_CLIMATE:e.world},c&&(m.defines.TURF_LITE=1),m.onBeforeCompile=y=>{Object.assign(y.uniforms,{detailTile:{value:d},detailNormal:{value:h},groundReady:l,mixNoise:{value:g},turfTime:o,terrainShade:{value:s.texture},turfBounds:{value:s.bounds},turfHazards:{value:_},shortGrass:{value:a[0]},roughGrass:{value:a[1]},leafTips:{value:a[2]},skyCover:{value:n},pinZ:{value:e.distance},halfWidth:{value:e.width/2}}),y.vertexShader=`attribute vec2 route; varying vec4 vTurf;
`+y.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      vTurf=vec4(position.x,-position.z,route);
    `),y.fragmentShader=Ov+y.fragmentShader.replace("#include <color_fragment>",`
      vec2 turfNormal;
      diffuseColor.rgb = surfaceColor(turfNormal);
    `).replace("#include <normal_fragment_maps>",`
      normal=normalize(normal+mat3(viewMatrix)*vec3(turfNormal.x,0.,-turfNormal.y));
    `)};const p=new ot(Nv(e,r,c),m);return p.name="Fairway turf",p.receiveShadow=!0,i.add(p),()=>{p.geometry.dispose(),m.dispose(),d.dispose(),c||h.dispose(),g.dispose()}}function kv(i){const e=[],t=[],n=[],s=[],r=[[0,1,.48],[.51,.72,.92],[1,0,1.43]];for(let a=0;a<7;a++){const c=a*2.39996+i()*.43,l=i()*.31,f=Sa(c),u=yi(c),d=.12+i()*.6,h=.031+i()*.039,g=.56+i()*.64,_=.85+i()*.27,m=e.length/3;for(const[p,y,v]of r){const x=l+d*p*p;for(const S of y?[-1,1]:[0])e.push(f*x-u*h*y*S,p*g,u*x+f*h*y*S),t.push(v*_*(.79+p*.39),v*_,v*_*(1.04-.39*p)),n.push(f*.29,.94,u*.29)}s.push(m,m+1,m+2,m+2,m+1,m+3,m+2,m+3,m+4)}const o=new pt;return o.setAttribute("position",new Ke(e,3)),o.setAttribute("color",new Ke(t,3)),o.setAttribute("normal",new Ke(n,3)),o.setIndex(s),o}function Bv(i){const e=[],t=[],n=[];function s(o,a,c,l,f,u){e.push(o,a,c),t.push(l,f,u)}for(let o=0;o<3;++o){const a=(i()-.5)*1.48,c=(i()-.5)*1.48,l=.72+i()*.54,f=.69+i()*.5,u=e.length/3;s(a-.016,0,c,.12,.45,.16),s(a+.016,0,c,.12,.45,.16),s(a+.12,l,c,.33,.71,.26),n.push(u,u+1,u+2);const d=i()*2-1,h=(_,m,p,y)=>{const v=f*m,x=v*Sa(_),S=v*yi(_);s(a+.12+x,l-p+.48*x*d-S*.88,c+S,y*1.11,y,y*.98)};for(let _=0;_<6;_++){const m=_*Math.PI/3,p=e.length/3;h(m,.01,0,.35),h(m-.39,.131,-.009,1.25),h(m,.183,-.03,1.46),h(m+.39,.131,-.009,1.25),n.push(p,p+1,p+2,p,p+2,p+3)}const g=e.length/3;s(a+.12,l+.095,c,1.55,.75,.015);for(let _=0;_<6;_++){const m=_*Math.PI/3;s(a+.12+.054*Sa(m),l+.025-.035*yi(m),c+.05*yi(m),1.7,.74,.03),n.push(g,g+1+_,g+1+(_+1)%6)}}const r=new pt;return r.setAttribute("position",new Ke(e,3)),r.setAttribute("color",new Ke(t,3)),r.setAttribute("normal",new Ke(e.map((o,a)=>a%3===1?1:0),3)),r.setIndex(n),r}function Hv(i,e,t,n,s){const r=new Ai({side:Ft,vertexColors:!0}),o=i.weather.wind;return r.onBeforeCompile=a=>{Object.assign(a.uniforms,{grassClock:t,nearDisc:{value:n},grassReach:{value:s},grassBreeze:{value:new ke(.37+o.x*.17,-o.z*.17).clampLength(.15,1.15)},grassMotion:{value:e.reduced?0:1}}),a.vertexShader=`
      uniform float grassClock,grassReach,grassMotion;
      uniform vec2 grassBreeze;
      uniform vec3 nearDisc;
    `+a.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      vec3 origin=instanceMatrix[3].xyz;
      vec2 p=origin.xz;
      float fade=1.-smoothstep(grassReach*.58,grassReach,distance(cameraPosition,origin));
      float ripple=sin(dot(p,vec2(.68,-.85))+grassClock*1.68);
      float flutter=sin(dot(p,vec2(3.31,.82))+grassClock*3.23);
      vec2 push=p-nearDisc.xz;
      float slip=1.-smoothstep(.09,.81,length(origin-nearDisc));
      vec2 bend=grassBreeze*(.19+.19*ripple+.082*flutter) + slip*push*1.35;
      vec2 localBend=vec2(dot(instanceMatrix[0].xz,bend),dot(instanceMatrix[2].xz,bend));
      transformed.xz+=localBend*(position.y*position.y*grassMotion/max(.01,length(instanceMatrix[0].xyz)));
      transformed.y*=1.-slip*.53*grassMotion;
      transformed*=fade;
    `),a.fragmentShader=a.fragmentShader.replace("#include <normal_fragment_maps>","normal*=faceDirection;")},r}function Vv(i,e,t,n,s,r,o,a,c){const l=t.quality==="low",f=l?.22:t.quality==="medium"?.54:1,u=l?12:22,d=e.world===3,h=e.world===2;let g=e.seed>>>0;const _=()=>(g=Math.imul(g,1664525)+1013904223>>>0)/4294967296,m=kv(_),p=d||h?null:Bv(_),y=n.flowers.map(D=>new Te(D)),v=Hv(e,t,o,a,u),x=[],S=10,M=new xt,T=new Te,A=e.width/2,b=e.distance,w=p?1:d?.11:.36;function R(D,L){const N=[],U=[],F=D<10,X=Math.floor(S*f*w*(F?109:48));for(let ne=0;ne<X;ne++){const j=D+_()*S,G=ps(e,j),K=Oa(e,j),oe=j<6&&j>-.8,_e=_()<.14?-.09-_()*.32:.02+12*_()**2.3,de=G+L*(K+_e);if(ha(de)>A+1||j<1&&j>-3&&ha(de)<1.72||e.hazards.some(re=>Iv(de-re.x,j-re.z)<re.r+.025))continue;const H=yi(.73*de+j*.65)*Sa(j*.47+.09*de)+.42*yi(2.74*de+.56*j);if(_e>.36&&!oe&&_()*.8>H+.55)continue;const V=Qr(_e,-.31,1.04),ie=(.072+(oe?.22:.23)*V)*(.6+_()*.62)*(1+H*.23),fe=r(e,de,j);if(T.copy(s[1]).lerp(s[2],(.09+.64*_()**2+V*.13)*(.92+H*.1)),_e<.43&&T.lerp(s[0],Qr(.43-_e,0,.63)),N.push([de,fe-Jr(.022,ie*.13),-j,ie*(1.09+.4*_()),ie,_()*6.28,T.clone()]),ie>.1&&c.stamp(de+ie*.17,j-ie*.1,ie*1.25+.13,ie*.93+.09,Jr(.57,ie*1.85)),p&&V>.38&&_()<(oe?.098:.063)&&H>-.25){const re=Jr(.32,ie*.96+.073),Ie=y[yi(j*2.5+de)>0?_()>.29?0:2:1];U.push([de,fe-.014,-j,re,re,_()*.75-.37,Ie])}}function O(ne,j){if(!j.length)return;const G=new Kn(ne,v,j.length);G.receiveShadow=!l;for(let K=0;K<j.length;K++){const[oe,_e,de,H,V,ie,fe]=j[K];M.position.set(oe,_e,de),M.rotation.y=ie,M.scale.set(H,V,H),M.updateMatrix(),G.setMatrixAt(K,M.matrix),G.setColorAt(K,fe)}G.computeBoundingSphere(),i.add(G),x.push({mesh:G,z:D+S/2})}O(m,N),O(p,U)}for(let D=-5;D<=b+10;D+=S)R(D,-1),R(D,1);return{update(D){for(const L of x)L.mesh.visible=ha(D.position.z+L.z)<u+S*.6},dispose(){x.forEach(({mesh:D})=>D.dispose()),m.dispose(),p?.dispose(),v.dispose()}}}function Gv(i,e,t,n,s,r,o){const a=new It;i.add(a);const c={value:0},l=new z(0,500,0),f=Uv[e.world].map(h=>new Te(h)),u=zv(a,e,t,s,r,o,c,f),d=Vv(a,e,t,n,f,o,c,l,r);return{clock:c,update(h,g,_){t.reduced||(c.value+=g),_?.pos?l.set(_.pos.x,_.pos.y,-_.pos.z):l.y=500,d.update(h)},dispose(){a.removeFromParent(),d.dispose(),u()}}}const lu=new WeakMap,Vd=new WeakMap,bs=2*Math.PI,Gt=(i,e,t)=>Math.max(e,Math.min(t,i)),Dn="#092440",sr="#ffda49",rr="#6cffe0",Wv=[["#154938","#31844a","#94c34c","#529d54","#78b54e","#a4d15b","#c4e576"],["#063937","#157557","#70b565","#33795a","#4d975d","#78bd68","#b2df79"],["#753d36","#5f7938","#b5ca55","#ce7247","#da9851","#eabc74","#bace69"],["#325975","#46848e","#eceffa","#98bed3","#bcddea","#d9f4fb","#89dad7"],["#282352","#48467f","#b088c3","#466781","#488d89","#69b6a3","#a4dab1"]];function Et(i,e,t,n,s,r,o=1){i.beginPath(),i.arc(e,t,n,0,bs),s&&(i.fillStyle=s,i.fill()),r&&(i.strokeStyle=r,i.lineWidth=o,i.stroke())}function Un(i,e,t,n,s,r,o=1){i.beginPath(),i.moveTo(e,t),i.lineTo(n,s),i.strokeStyle=r,i.lineWidth=o,i.stroke()}function vs(i,e,t,n,s,r="white",o="center"){i.fillStyle=r,i.textAlign=o,i.textBaseline="middle",i.font="950 "+s+'px "Nunito Variable", sans-serif',i.fillText(e,t,n)}function uu(i,e,t,n,s){i.beginPath(),i.roundRect(e,t,n,s,s/2),i.fillStyle="#092440ed",i.fill(),i.strokeStyle="#f0ffff60",i.lineWidth=1,i.stroke()}function Xv(i,e,t,n,s,r){const[o,a,c]=e;if(Et(i,t+s*.46,n+s*.51,s*1.06,"#0b304c51"),Et(i,t,n,s,o,"#092b3be6"),s<3){Et(i,t-.18*s,n-.18*s,.65*s,c);return}const l=r();for(let f=0;f<6;f++){const u=(f/6+l)*bs,d=Math.sin(u),h=Math.cos(u),g=s*(.4+r()*.19);Et(i,t+d*s*.54,n+h*s*.54,g,d+h<.74?a:o)}Et(i,t-s*.16,n-s*.2,s*.66,a),Et(i,t-s*.39,n-s*.51,s*.37,c),Et(i,t-s*.6,n-s*.22,s*.26,c),Et(i,t,n-s*.47,s*.21,c),Et(i,t,n,s*.19,Dn,"#ffffe6ce",.85)}function $v(i,e,t,n){const{w:s,view:r,small:o,hole:a,X:c}=e,[l,f,u]=t,d=o?8:20;for(const h of[-1,1]){const g=c(h*a.width*.5);if(g<0||g>s)continue;i.save(),i.beginPath(),i.rect(g,0,h*s,r),i.clip();const _=Math.min(g,s-g);i.fillStyle=l,i.fillRect(0,0,s,r);for(let p=-d;p<r+d*2;p+=d*.88)for(let y=0;y<=_+d;y+=d*(.5+.6*n())){const v=g+h*(y+d*(n()-.5)),x=p+d*(n()-.6),S=d*(.54+.85*n());i.globalAlpha=.5+.45*n();for(const M of[-1,1])i.beginPath(),i.moveTo(v,x-S),i.lineTo(v+M*S*.45,x-S*.21),i.lineTo(v+M*S*.24,x-S*.26),i.lineTo(v+M*S*.55,x+S*.2),i.lineTo(v+M*S*.29,x+S*.14),i.lineTo(v+M*S*.67,x+S*.72),i.lineTo(v,x+S*.54),i.closePath(),i.fillStyle=M<0?f:l,i.fill();i.globalAlpha=.3,Un(i,v,x-S,v-S*.26,x-S*.5,u,S*.1)}i.globalAlpha=1;const m=i.createLinearGradient(g,0,g+h*Math.max(35,_),0);m.addColorStop(0,"#081f3650"),m.addColorStop(1,"#061b33c8"),i.fillStyle=m,i.fillRect(0,0,s,r),i.restore(),Un(i,g,0,g,r,"#592b2adb",o?1.6:2.3),i.setLineDash(o?[2,3]:[5,5]),Un(i,g,0,g,r,"#ffc0a5",o?1.15:1.9),i.setLineDash([]),!o&&_>33&&h<0&&vs(i,"OB",g-18,r-18,11,"#ffe8d5")}}function qv(i,e,t,n,s,r){const o={sand:["#96704a","#f3d184","#ffe9ae"],water:["#04628b","#15bbce","#147abd"],ice:["#337fae","#bcfbff","#5ac9ec"],ravine:["#663440","#9b4e38","#342336"]},[a,c,l]=o[s],f=i.createRadialGradient(e-.12*n,t-.12*n,.2*n,e,t,n);if(f.addColorStop(0,l),f.addColorStop(1,c),Et(i,e,t,n,f,a,Gt(n*.08,1,3)),!(n<5)){if(i.save(),i.clip(),Et(i,e,t,n*.84,null,"#fffff058",1),s==="sand")for(let u=0;u<n*1.5;u++)Et(i,e+(r()*2-1)*n,t+(r()*2-1)*n,.7,"#d48d47aa");else if(s==="water")for(let u=0;u<3;u++){const d=e+Math.sin(u*2.3)*n*.32,h=t+n*(u-1)*.28;Un(i,d-n*.28,h,d+n*.25,h,"#c3fffa",Gt(n*.07,1,2))}else if(s==="ice")for(const u of[-.7,-.5,.4])Un(i,e+n*u-n,t+n,e+n*u+n,t-n,"#ffffffe5",n*.12);else for(let u=0;u<12;u++){const d=bs*u/12,h=.5+r()*.25;Un(i,e+n*Math.cos(d),t+n*Math.sin(d),e+h*n*Math.cos(d),t+h*n*Math.sin(d),"#5c2c33a6",n*.1)}i.restore()}}function Yv(i,e){const{sx:t,sy:n,X:s,Y:r,hole:o,view:a}=e,c=Math.max(0,s(-o.width*.5)),l=Math.min(e.w,s(o.width*.5)),f=new Path2D,u=new Path2D,d=Gt(Math.ceil(o.distance/90),1,4)*.25,h=Gt(Math.max(e.w,a)/95,3,9);function g(m,p,y){const v=Math.min(m.v,p.v,y.v),x=Math.max(m.v,p.v,y.v);for(let S=Math.floor(v/d)+1;S*d<=x;S++){let b=function(w,R){if(w.v>=M==R.v>=M)return;const D=(M-w.v)/(R.v-w.v),L=w.x+D*(R.x-w.x),N=w.y+D*(R.y-w.y);A?T.moveTo(L,N):T.lineTo(L,N),A=!1};const M=S*d,T=S%4===0?u:f;let A=!0;b(m,p),b(p,y),b(y,m)}}let _=[];for(let m=0;m<a+h;m+=h){let p=[];for(let y=c;y<l+h;y+=h){const v=p.length,x={x:y,y:m,v:Mt(o,(y-s(0))/t,(r(0)-m)/n)};_.length&&v&&(g(_[v-1],_[v],x),g(_[v-1],x,p[v-1])),p.push(x)}_=p}i.lineWidth=.8,i.strokeStyle="#13374724",i.stroke(f),i.lineWidth=1.2,i.strokeStyle="#13374745",i.stroke(u)}function jv(i,e){const{hole:t,w:n,view:s,sx:r,sy:o,X:a,Y:c,small:l}=e,f=gs(t.seed),u=Wv[t.world],[,,,d,h,g,_]=u;i.lineCap=i.lineJoin="round",i.fillStyle=d,i.fillRect(0,0,n,s);const m=new Path2D,p=[],y=Math.max(30,Math.ceil(s/4));for(let M=0;M<=y;M++){const T=-6+M/y*(t.distance+15),A=a(ps(t,T)),b=c(T),w=r*Oa(t,T);m.lineTo(A-w,b),p.push([A+w,b])}for(const M of p.reverse())m.lineTo(...M);m.closePath(),i.strokeStyle=h,i.lineWidth=Gt(r*3,2,24),i.stroke(m),i.fillStyle=g,i.fill(m),i.save(),i.clip(m),i.translate(n/2,s/2),i.rotate(.49);const v=Gt(o*5,5,28);i.fillStyle="#ffffff17";for(let M=-s-n;M<n+s;M+=v*2)i.fillRect(-n-s,M,2*n+2*s,v);i.restore(),i.save(),i.scale(1,o/r);const x=Math.min(t.distance*.14,t.width*.22,7)*r;Et(i,a(0),c(t.distance)*r/o,x,_,"#fffffb9b",1),i.restore(),l||Yv(i,e);for(let M=0;M<n*s/56;M++)i.fillStyle=f()>.5?"#f9ffd123":"#06385513",i.fillRect(n*f(),s*f(),1+f(),1);$v(i,e,u,f),i.save(),i.scale(r/o,1);for(const M of t.hazards)qv(i,a(M.x)*o/r,c(M.z),M.r*o,M.type,f);i.restore();for(const M of t.trees){const T=Gt((M.r+1.17)*Math.sqrt(r*o),l?2.5:5.5,l?5:15);Xv(i,u,a(M.x),c(M.z),T,f)}const S=i.createRadialGradient(n*.5,s*.5,0,n*.5,s*.5,Math.hypot(n,s)*.5);S.addColorStop(.5,"#081a3900"),S.addColorStop(1,"#05183179"),i.fillStyle=S,i.fillRect(0,0,n,s),l||Kv(i,e)}function Kv(i,e){const{hole:t,X:n,Y:s,w:r,sx:o,sy:a,view:c,unit:l,meters:f}=e,u=Math.min(t.distance*a,c),d=[1,2,5,10,15,20,25,50,75,100,150,200,300,500].find(_=>_*f*a>=Math.max(45,u/5));if(!d)return;const h=n(t.basket.x),g=s(t.basket.z);i.save(),i.beginPath(),i.rect(n(-t.width*.5),0,t.width*o,c),i.clip();for(let _=d*f*a;_<u-12;_+=d*f*a)i.setLineDash([3,4]),i.beginPath(),i.ellipse(h,g,_*o/a,_,0,0,bs),i.strokeStyle="#1434585e",i.lineWidth=2.1,i.stroke(),i.strokeStyle="#ffffffc5",i.lineWidth=1.1,i.stroke();i.restore();for(let _=d;_*f*a<u-12;_+=d){const m=_*f,p=Math.min(t.width*.5,(r-61-h)/o),y=Math.sqrt(Math.max(0,m*m-p**2)),v=g+y*a;if(v>c-13||y===0)continue;const x=r-35,S=n(p);S<x-27&&Un(i,S,v,x-27,v,"#f0fffca6",1),uu(i,x-27,v-9,54,18),vs(i,_+" "+l,x,v+1,11)}}function Zv(i,e,t,n){i.save(),i.translate(e,t),i.scale(n,n),Et(i,0,0,5,Dn,"#fff",1.5),Un(i,0,-21,0,-1,Dn,4.5),Un(i,0,-21,0,-1,"#fff",2),i.beginPath(),i.moveTo(1,-21),i.lineTo(19,-15),i.lineTo(1,-9),i.closePath(),i.lineWidth=4.5,i.strokeStyle=Dn,i.stroke(),i.lineWidth=1.6,i.strokeStyle="white",i.stroke(),i.fillStyle="#ff522f",i.fill(),i.restore()}function ba(i,e,t,n,s,r,o="white"){i.save(),i.translate(e,t),i.rotate(Math.atan2(n,-s)),i.scale(r,r),i.beginPath(),i.moveTo(0,-1),i.lineTo(.64,.8),i.lineTo(0,.45),i.lineTo(-.64,.8),i.closePath(),i.strokeStyle=Dn,i.lineWidth=.33,i.stroke(),i.fillStyle=o,i.fill(),i.restore()}function Jv(i,e,t){const{hole:n,meters:s,lie:r,X:o,Y:a,small:c}=e,l=t?.pos||r,f=ms(n,l,t?.time||0,t);if(f.tornado){const h=o(f.tornado.x),g=a(f.tornado.z),_=c?6:14;for(let m=0;m<3;m++){const p=m*bs/3+(e.reduced?0:t?.time||0);i.beginPath(),i.moveTo(h,g),i.quadraticCurveTo(h+Math.sin(p)*_,g+Math.cos(p)*_,h+Math.sin(p+1)*_,g+Math.cos(p+1)*_),i.lineWidth=c?2:4,i.strokeStyle="#572c88",i.stroke(),i.lineWidth=c?1:2,i.strokeStyle="#f8eaff",i.stroke()}}if(c)return;const u=Math.hypot(f.x,f.z);if(u>.35&&o(-n.width*.5)>36)for(let h=1;h<=3;h++){const g=n.distance*h*.25,_=a(g);if(_>e.view-42||_<65)continue;const m=ms(n,{x:ps(n,g),z:g},t?.time||0,t),p=Math.hypot(m.x,m.z);p>.15&&ba(i,22,_,m.x,-m.z,Gt(5+p*.72,5,10),rr)}const d=u<.05?"Calm":(u*(s===1?3.6:2.237)).toFixed(1)+(s===1?" km/h":" mph");uu(i,9,9,u<.05?72:100,30),u<.05?Et(i,25,24,4,null,rr,2):ba(i,25,24,f.x,-f.z,10,rr),vs(i,d,40,25,12,"white","left")}function Ll(i,e,t,n,s,r,o=!1){if(e?.length){i.beginPath();for(const a of e)i.lineTo(t(a.x,a.z),n(a.z,a.y));o&&i.setLineDash([5,4]),i.strokeStyle=Dn,i.lineWidth=r+2,i.stroke(),i.strokeStyle=s,i.lineWidth=r,i.stroke(),i.setLineDash([])}}function Qv(i,e,t,n){const{w:s,h:r,view:o,profile:a,meters:c,unit:l}=e;if(!a)return;const{values:f,lo:u,hi:d,delta:h,total:g,ax:_,az:m}=a,p=99,y=s-16,v=r-10,x=(b,w)=>p+Gt(((b-e.lie.x)*_+(w-e.lie.z)*m)/g,0,1)*(y-p);let S=d+1.5;for(const b of t)S=Math.max(S,b.y);const M=(b,w)=>v-5-Gt((w-u)/(S-u),0,1)*(v-o-15);i.fillStyle="#092440f5",i.fillRect(0,o,s,r-o),Un(i,0,o,s,o,"#ffffff4a");const T=(h>=0?"+":"−")+(Math.abs(h)/c).toFixed(1)+" "+l;vs(i,"ELEVATION",13,o+(r-o)*.34,10,"#aed4e6","left"),vs(i,T,13,o+(r-o)*.66,16,"white","left"),i.beginPath(),i.moveTo(p,v),f.forEach((b,w)=>i.lineTo(p+w/(f.length-1)*(y-p),M(0,b))),i.lineTo(y,v);const A=i.createLinearGradient(0,o,0,v);if(A.addColorStop(0,"#36cdaf"),A.addColorStop(1,"#166774"),i.fillStyle=A,i.fill(),i.lineWidth=1.6,i.strokeStyle=rr,i.stroke(),Ll(i,t,x,M,sr,2,!n),n){const{x:b,y:w,z:R}=n.pos;Et(i,x(b,R),M(R,w),4,sr,Dn,1.5)}Et(i,y,M(0,f.at(-1)),3,"white")}function e1(i,e){const t=i.basket.x-e.x,n=i.basket.z-e.z,s=Array.from({length:100},(r,o)=>Mt(i,e.x+t*o/99,e.z+n*o/99));return{values:s,lo:Math.min(...s),hi:Math.max(...s),delta:s.at(-1)-s[0],total:Math.max(.001,t*t+n*n),ax:t,az:n}}function t1(i,e,t,n){const{lie:s,hole:r,meters:o,unit:a}=e,{x:c,y:l}=t,f=(c-e.X(0))/e.sx,u=(e.Y(0)-l)/e.sy,d=Math.hypot(f-s.x,u-s.z)/o,h=(Mt(r,f,u)-s.y)/o,g=Math.abs(f)>r.width/2||u<-15||u>r.distance+140,_=d.toFixed(d<10?1:0)+" "+a,m=g?"OB":(h>=0?"+":"−")+Math.abs(h).toFixed(1)+" "+a,p=Gt(l,24,e.view-24);function y(M){if(M<43||M>e.w-43)return 1/0;const T=b=>Math.abs(e.X(b.x)-M)<42&&Math.abs(e.Y(b.z)-p)<29;let A=T(r.basket)||T(s)||M<147&&p<63?3:0;return n.some(T)&&(A+=2),A+Math.min(M,e.w-M)/e.w}const v=y(c+49)<=y(c-49)?1:-1,x=Gt(c+v*49,43,e.w-43),S=g?"#ff9f85":sr;Et(i,c,l,7,null,Dn,4),Et(i,c,l,7,null,S,2),Et(i,c,l,2.5,S,Dn,1),uu(i,x-34,p-20,68,40),vs(i,_,x,p-6,13,"white"),vs(i,m,x,p+8,11,S)}function n1(i,e,t,n,s,r){const o=i.clientWidth,a=i.clientHeight,c=!n&&o>=240&&a>=234,l=c?a-Gt(a*.17,56,86):a,f=n?Gt(l*.18,13,24):Math.min(52,l*.23),u=n?Gt(l*.14,10,17):Math.min(32,l*.18),d=Math.hypot(e.distance-t.z,t.x),h=d<e.distance*.55,g=Math.min(e.distance,Math.max(d*1.45,2.5)),_=h?Math.min(t.z,e.distance)-Math.max(0,g-Math.abs(t.z-e.distance))*.5:Math.min(0,t.z),m=h?_+Math.max(g,Math.abs(t.z-e.distance)):Math.max(e.distance,t.z),p=e.layout==="practice"?Math.min(e.width/2,Math.max(4,d*.35)):e.width/2,y=h?Math.min(p,Math.max(1.8,d*.64)):p,v=h?t.x*.5:0,x=o*.39/Math.max(y,Math.abs(t.x-v)),S=Math.min(x,(l-f-u)/Math.max(.1,m-_)),M=Math.max(S,Math.min(x*(n?1:.88),S*3.5)),T=o/2-v*M,A=(l+f-u+(_+m)*S)/2,b=N=>T+N*M,w=N=>A-N*S,R={hole:e,lie:{...t},w:o,h:a,view:l,X:b,Y:w,sx:M,sy:S,small:n,dpr:s,profile:c?e1(e,t):null,meters:r?1:.3048,unit:r?"m":"ft"},D=document.createElement("canvas");i.width=D.width=Math.round(o*s),i.height=D.height=Math.round(a*s);const L=D.getContext("2d");return L.scale(s,s),jv(L,R),R.layer=D,lu.set(i,R),R}function sh(i){let e=Vd.get(i);if((!e||e.time>i.time)&&(e={time:-1,path:[{...i.start,y:i.start.y+1.15}]},Vd.set(i,e)),e.time!==i.time){const t=e.path.at(-2);t&&Math.hypot(t.x-i.pos.x,t.z-i.pos.z,t.y-i.pos.y)<.2?Object.assign(e.path.at(-1),i.pos):e.path.push({...i.pos}),e.time=i.time}return e.path}function Ac(i,e,{lie:t=e.tee,aim:n=0,preview:s=[],flight:r,settings:o={},small:a=!1}={}){if(!i||i.clientWidth<32||i.clientHeight<32)return;const c=Math.min(window.devicePixelRatio||1,2),l=o.units==="m",f=r?.start||t;a=a||i.clientWidth<220||i.clientHeight<156;let u=lu.get(i);if((!u||u.hole!==e||u.w!==i.clientWidth||u.h!==i.clientHeight||u.dpr!==c||u.small!==a||u.lie.x!==f.x||u.lie.z!==f.z||l!==(u.unit==="m"))&&(u=n1(i,e,f,a,c,l)),!u.tap&&u.aim===n&&u.preview===s&&u.flight===r&&u.time===r?.time)return;Object.assign(u,{aim:n,preview:s,flight:r,time:r?.time,reduced:o.reduced});const{w:d,h,X:g,Y:_,view:m}=u,p=i.getContext("2d");if(p.setTransform(c,0,0,c,0,0),p.drawImage(u.layer,0,0,d,h),p.lineCap=p.lineJoin="round",p.save(),p.beginPath(),p.rect(0,0,d,m),p.clip(),e.gate&&!r?.gate){const b=g(e.gate.x),w=_(e.gate.z),R=a?4:8;Et(p,b,w,R,null,"#4a2174",R*.8),Et(p,b,w,R,null,"#fb98ff",R*.43)}const y=g(f.x),v=_(f.z),x=n*bs/360,S=Math.atan2(Math.sin(x)*u.sx,Math.cos(x)*u.sy),M=Math.sin(S),T=-Math.cos(S),A=r?sh(r):s||[];if(!r&&!a){p.setLineDash([1,6]);const b=Math.hypot(d,h);Un(p,y,v,y+M*b,v+T*b,"#11253dcc",3.4),Un(p,y,v,y+M*b,v+T*b,"white",1.8),p.setLineDash([])}if(r&&!a&&s?.length&&Ll(p,s,g,_,"#ffffff",7,!0),Ll(p,A,g,_,r?sr:"#ffffff",a?1.3:2.9),r&&!a)for(const b of r.events)!b.pos||!["land","tree","band","chainOut","cage","pole"].includes(b.type)||Et(p,g(b.pos.x),_(b.pos.z),3.8,"#fff8e1",Dn,1.8);if(Zv(p,g(e.basket.x),_(e.basket.z),a?Gt(m/190,.43,.8):1.12),Et(p,y,v,a?3.2:6,r?"white":rr,Dn,a?1.5:2.6),r){const b=g(r.pos.x),w=_(r.pos.z),R=a?6:10,D=Gt(b,R,d-R),L=Gt(w,R,m-R);D===b&&L===w?Et(p,b,w,a?4.1:7,sr,Dn,a?1.6:2.6):ba(p,D,L,b-D,w-L,R,sr)}else{const b=a?7:16;ba(p,y+M*b,v+T*b,M,T,a?4:7.5,rr)}Jv(p,u,r),!r&&!a&&u.tap?.bearing===n&&t1(p,u,u.tap,A),u.tap=null,p.restore(),Qv(p,u,A,r)}function i1(i,e,t,n){const s=lu.get(i);if(!s)return null;const r=i.getBoundingClientRect();if(!r.width||!r.height)return null;const o=(t-r.left)*i.offsetWidth/r.width-i.clientLeft,a=(n-r.top)*i.offsetHeight/r.height-i.clientTop;if(o<0||o>s.w||a<0||a>s.view)return null;const c=o-s.X(e.x),l=s.Y(e.z)-a;if(Math.hypot(c,l)<5)return null;const f=Math.atan2(c/s.sx,l/s.sy)*360/bs;return s.tap={x:o,y:a,bearing:f},f}const vr=(i,e,t)=>Math.max(e,Math.min(t,i)),eo=i=>vr(i,0,1);function s1(i){return{timing:i,spinFactor:1-.14*Math.abs(i),launchWobble:Math.abs(i)*.24,releaseKind:"Meter"}}function r1(i,e,t,n,s){const r=vr(Math.min(n*.235,n-e-19),48,225);return{x:i,y:e,time:t,target:s,length:r,draw:0,snap:0,power:s,peak:{x:i,y:e,time:t},drift:0,samples:[{x:i,y:e,time:t}]}}function Rc(i,e,t,n){if(n<i.samples.at(-1).time)return;const s={x:e,y:t,time:n},r=i.samples.at(-1);(r.x!==e||r.y!==t)&&i.samples.push(s),t>i.peak.y&&(i.peak=s);const o=i.peak.y-i.y,a=i.peak.y-t,c=o>Math.max(9,i.length*.085);i.draw=eo(o/i.length),i.snap=eo(a/(i.length*.82)),i.pulling=c,i.power=c?vr(i.draw,.05,1):i.target,i.drift=(e-i.peak.x)/Math.max(35,a),i.forward=a,i.current=s}function o1(i){const{samples:e,length:t,peak:n,forward:s=0,pulling:r,power:o}=i,a=s>Math.max(16,t*.18);if(!a&&!r)return null;let c=0,l=0,f=0,u=n,d=Math.max(e.indexOf(n),0);for(let y=d+1;y<e.length;y++){const v=e[y];for(;d<y-1&&e[d+1].time<=v.time-55;)d++;const x=e[d],S=(x.y-v.y)/Math.max(34,v.time-x.time);c=Math.max(c,S);const M=Math.hypot(v.x-u.x,v.y-u.y);l+=M,M>0&&(f+=Math.abs(v.x-u.x-i.drift*(u.y-v.y))),u=v}const h=eo(c*135/t),g=eo(f/Math.max(25,l)*1.6),_=a?i.drift:(i.x-n.x)/Math.max(30,n.y-i.y),m=vr(Math.sign(_)*Math.max(0,Math.abs(_)-.022)*2.45,-1,1),p=1-g*.41-Math.abs(m)*.16;return{power:o,timing:m,spinFactor:vr((.81+.4*h)*p,.68,1.24),launchWobble:eo(.06+g*.72+Math.abs(m)*.4),releaseKind:a?"Flick":"Pull"}}function Gd(i,e){const t=i.clientWidth,n=i.clientHeight,s=Math.min(devicePixelRatio||1,2);(i.width!==Math.round(t*s)||i.height!==Math.round(n*s))&&(i.width=Math.round(t*s),i.height=Math.round(n*s));const r=i.getContext("2d");r.setTransform(s,0,0,s,0,0),r.clearRect(0,0,t,n);const{x:o,y:a,length:c,peak:l}=e,f=o>t*.55?-1:1,u=vr(o+f*Math.min(t*.26,165),46,t-46),d="#ffd546",h="#76ffdc";r.lineCap="round",r.lineJoin="round";function g(v,x,S){r.beginPath();for(const[M,T]of v)r.lineTo(M,T);r.strokeStyle=x,r.lineWidth=S,r.stroke()}const _="#fffff4";r.shadowColor="#061a35aa",r.shadowBlur=5,g([[u,a],[u,a+c]],"#061c35dd",19);for(let v=0;v<=10;v++){const x=a+v*c/10;g([[u+8,x],[u+(v%5?12:17),x]],_,1.5)}e.draw>0&&g([[u,a],[u,a+c*e.draw]],d,10);const m=a+e.target*c;g([[u-14,m],[u+14,m]],h,3),r.fillStyle="#0a1e39ed",r.beginPath(),r.roundRect(u-39,a-49,78,37,13),r.fill(),r.font='23px "Lilita One", sans-serif',r.textAlign="center",r.fillStyle=d,r.fillText(Math.round(e.power*100)+"%",u,a-22);const p=l.y,y=Math.max(44,p-c*.85);r.setLineDash([4,9]),g([[l.x,p],[l.x,y]],_,2.4),r.setLineDash([]),g([[l.x-12,y+12],[l.x,y],[l.x+12,y+12]],_,4),g(e.samples.slice(-80).map(v=>[v.x,v.y]),e.snap>.15?h:d,4),r.beginPath(),r.arc(e.current?.x??o,e.current?.y??a,10,0,Math.PI*2),r.strokeStyle=_,r.lineWidth=3,r.stroke()}const a1={grip:[.025,.625],snap:[.75,.385],rush:[1.25,.7],grass:[2,.6],turf:[2.7,.6],sand:[3.4,.63],snow:[4.1,.62],ice:[4.8,.52],tree:[5.4,.76],cage:[6.25,.65],pole:[7,.8],chainOut:[7.85,.78],water:[8.75,1.2],air:[10,3.25],skid:[13.5,1.25]},Qo=new WeakMap,Qn=i=>Math.max(0,Math.min(1,i||0));function c1(i){if(!Qo.has(i)){const e={buffer:null};Qo.set(i,e),fetch(new URL("feedback/contacts.mp3",document.baseURI)).then(t=>t.ok?t.arrayBuffer():Promise.reject()).then(t=>i.decodeAudioData(t)).then(t=>{e.buffer=t}).catch(()=>Qo.delete(i))}return Qo.get(i)}function l1(i){const e=yh();if(!e||typeof document>"u")return{update(){},pause(){},dispose(){}};const t=e.context,n=c1(t),s=new Set,r=new WeakMap;let o=0,a=!1,c,l,f=!1;const u=(v,x,S=.038)=>v.setTargetAtTime(x,t.currentTime,S);function d(v,x,S,M,T=14500,A=!1){const[b,w]=a1[v],R=t.createBufferSource(),D=t.createGain(),L=t.createBiquadFilter(),N=t.createStereoPanner();R.buffer=n.buffer,R.playbackRate.value=S,D.gain.value=x,L.type="lowpass",L.frequency.value=T,L.Q.value=.75,N.pan.value=M,R.connect(L).connect(N).connect(D).connect(e);const U={source:R,gain:D.gain,pitch:R.playbackRate,pan:N.pan,cutoff:L.frequency};s.add(U),R.onended=()=>{D.disconnect(),s.delete(U)};const F=b+(n.buffer.duration>15.02?1105/48e3:0);return A?(R.loop=!0,R.loopStart=F,R.loopEnd=F+w,R.start(0,F)):R.start(0,F,w),U}function h(v){!v||!s.delete(v)||(u(v.gain,0,.006),v.source.stop(t.currentTime+.04))}function g(v,x){const S=Qn(v.launchSpeed/29),M=Qn(v.launchRPM/1e3),T=v.hand*.14,A=d("snap",(.11+.53*S)*x,.77+M*.52,T,3700+9900*S);if(u(A.pan,0,.055),S<.23)return;const b=d("rush",x*.48*S,1.13+S*.47,-T,2600+6100*S);u(b.pan,T,.08),u(b.pitch,.68+S*.38,.16)}function _(v,x){const S=Math.sqrt(Qn(v.strength)),M=(.15+.66*S)*x,T=Math.tanh((v.vel?.x||0)*.06)*.34,A=1.13-.23*S+Math.sin(v.time*91)*.065,{type:b,material:w}=v;if(b==="tree"||b==="band"||b==="pole"||b==="cage"||b==="chainOut")d(b==="band"?"cage":b,M,b==="band"?A*1.23:A,T);else if(b==="penalty"&&w==="water")d("water",M,A,T);else if(["land","roll","skip","bounce"].includes(b)){const R=v.time%.2<.1?"grass":"turf",D=["ice","sand","snow"].includes(w)?w:R;d(D,M*(b==="roll"?.56:b==="bounce"?.68:1),A*(b==="skip"?1.26:1),T,4300+9400*S)}}function m(v,x,S){if(f)return;const M=!!n.buffer&&!i.muted&&i.sfx!==0&&!document.hidden,T=i.reduced?.58:1,A=Qn(S?.draw),b=Qn(S?.snap),w=A>o?Qn((A-o)/Math.max(.01,v)*.38):0;if((!S||x)&&(a=!1),!x&&!a&&A>=.12&&(a=!0,M&&d("grip",T*.28,.79+.26*w,.22,4900)),o=A,x){const L=r.get(x),N=x.events;if(M){L===void 0&&x.time<=.25&&g(x,T);for(let U=L||0;U<N.length;U++){const F=N[U];F.type==="land"&&N[U+1]?.time===F.time&&["roll","skip","bounce"].includes(N[U+1].type)||_(F,T)}}r.set(x,N.length)}if(!M){p();return}const R=x&&!x.done&&!x.grounded,D=x&&!x.done&&x.grounded;if(R||!x&&(A||b)){c??=d("air",0,1,0,500,!0);const L=R?Qn(x.airspeed/33):0,N=R?Qn(Math.abs(x.spinRate)/105):0,U=R?Math.sin(x.roll):-.27*A,F=R?Math.atan2(x.vel.x,x.vel.z)-x.launchAzimuth*Math.PI/180:0,X=R?Qn(x.wobble*5):0,O=R?L*(.1+.36*L+.09*Math.abs(U)+X*.1):w*.085+A*A*.037+b*.27;u(c.gain,O*T),u(c.cutoff,380+2600*L+2100*N+1700*b+710*A),u(c.pitch,.62+L*1.58+N*.38+A*.69+b*1.07),u(c.pan,U*-.46+.35*Math.sin(F),.08)}else c&&(h(c),c=null);if(D){const L=Qn(Math.hypot(x.vel.x,x.vel.z)/11),N=x.surface==="ice",U=x.rolling?.8+.2*Math.sin(x.spin):1;l??=d("skid",0,1,0,3400,!0),u(l.pitch,(.71+.95*L)*(N?1.7:1)),u(l.gain,T*(N?.21:.39)*Math.sqrt(L)*U),u(l.cutoff,(N?3500:1300)+5500*L)}else l&&(h(l),l=null)}function p(){for(const v of s)h(v);c=l=null}function y(){f=!0,p()}return{update:m,pause:p,dispose:y}}const{sin:Vn,cos:Bi,atan2:Qs,hypot:Or,exp:ea}=Math,{lerp:Tn,smoothstep:er,clamp:Fi,degToRad:zr}=wi,Cc=Math.PI,Oi=i=>er(i,0,1),Wd=i=>Qs(Vn(i),Bi(i)),ta=.111;function u1(i,e,t,n){let s,r,o=0,a=0,c=0,l=0;const f=new z,u=new z,d=new z,h=new z,g=new z,_=new z,m={x:0,y:0,rx:0,ry:0};let p=null;const y=e.basket,v=()=>Fi(Number(t.camera)||1,.6,1.6);function x(){i.position.y=Math.max(Mt(e,i.position.x,-i.position.z)+.46,i.position.y)}function S({lie:M,aim:T,angle:A,nose:b,hyzer:w,disc:R,type:D,flight:L,dt:N,gesture:U,replay:F},X,O,ne,j){const G=zr(T),K=zr(D==="forehand"?-w:w),oe=zr(A+b),_e=Or(M.z-y.z,y.x-M.x),de=D==="putt",H=ne/j,V=1-er(_e,3.5,14),ie=H<1?62:55,fe=t.reduced,re=1.62,Ie=-.078+Fi(Qs(y.y-M.y-.73,_e+1),-.49,.3)*.87,He=.53+.65*V,I=L?.time??0,ce=U?.draw||0,be=U?.snap||0,he=ce*(1-be)*(fe?.22:1),Se=D==="forehand"?.38:de?-.13:-.85,Z=fe?0:.0035*Vn(O*2.8),Y=L?Oi(I/.13):0,we=r!==L;if(r=L,(!L||we)&&(s=l=G,o=c=0,a=Ie),L){L.done&&(o+=N);const Ve=L.pos,ze=L.vel,P=Or(ze.x,ze.z),E=Mt(e,Ve.x,Ve.z),$=Or(y.x-Ve.x,y.z-Ve.z),ee=L.scored?Oi(o/.33):0;if(P>1&&(l=Qs(ze.x,ze.z),!L.grounded&&!fe)){const Xe=Wd(l-s);s+=Fi(Xe*(1-ea(-3.8*N)),-1.25*N,1.25*N)}d.set(Bi(s),0,Vn(s)),h.set(Vn(s),0,-Bi(s));const ue=L.roll||0;if(f.set(Ve.x,Math.max(Ve.y,E+(L.rolling?.11:.03)),-Ve.z),L.scored){const Xe=L.events.at(-1)?.pos;f.addScaledVector(h,-.281),Xe&&(f.x=Tn(Xe.x,f.x,ee),f.z=Tn(-Xe.z,f.z,ee)),f.y=Tn(Xe?.y??f.y,y.y+.51,ee)}const J=Or(Ve.z-M.z,Ve.x-M.x),Ae=Oi(Math.min(I/.42,J/4.6)),ye=1-ea(-2.5*I),Le=F&&!fe?1:0,Fe=t.view==="tee"&&!F,pe=Fe?1:V*(1-Le),Me=v(),We=(2.85+.83*er(P,5,26)+Le*1.6)*Me,Oe=Math.min(He+J,We),Ee=Fi(ze.y*.028,-.21,.26),Je=(.78+Le*.77+Ee)*Me,B=(Le?-1:1)*(fe?0:1),me=Ae*B*(Le?1.05+1.32*Vn(Math.min(Cc,I*1.17)):.38*Bi(I*1.55));if(i.position.copy(f).addScaledVector(h,-Oe).addScaledVector(d,-me),i.position.y=Tn(M.y+re,f.y+Je,Ae),!fe&&o>0&&(i.position.y+=.24*Oi(o/.85)),pe>0){const Xe=He-Math.min(.5,J*.07)*Number(Fe);i.position.lerp(u.set(M.x-Xe*Vn(G),M.y+re,-M.z+Xe*Bi(G)),pe)}x();const xe=u.subVectors(f,i.position),Re=Or(xe.x,xe.z),ge=G+Wd(Qs(xe.x,-xe.z)-G)*Ae,le=Tn(.085,.14,Le)+.025*Oi($/10),De=Tn(Ie,Qs(xe.y,Re)+le*(1-pe),Ae);a=Tn(a,De,1-ea(-14*N)),c=Tn(c,fe?0:Fi(ue*.072,-.04,.04)*Ae*(1-pe),1-ea(-5*N)),i.rotation.set(a,-ge,c,"YXZ");const Qe=fe?0:7*er(P,13,32)*Ae*(1-ye*.55);if(i.fov=Tn(ie+Qe,Fe?Fi(650/Math.max(10,Re),13,ie):ie-5,pe*Ae),L.scored&&!fe){const Xe=Oi(o/(F?.75:1.12)),Dt=2*Math.atan((H<1?1.95:1.68)/Math.max(Re,1))*180/Cc;i.fov=Tn(i.fov,Fi(Dt,i.fov*.62,i.fov),Xe);const fn=Qs(y.y+1.05-i.position.y,Re);i.rotation.x=Tn(i.rotation.x,fn,Xe)}i.updateMatrixWorld();const ft=L.spin*(fe?.1:1);if(X.position.copy(f),p&&Y<1&&!F){X.position.y+=(p.y-M.y-1.15)*(1-Y),X.position.addScaledVector(d,((p.x-M.x)*Bi(G)+(p.z+M.z)*Vn(G))*(1-Y));const Xe=(p.x-M.x)*Vn(G)-(p.z+M.z)*Bi(G);X.position.addScaledVector(h,Xe*(1-Y))}if(X.rotation.set(L.pitch*(1-ee),-l,ue*(1-ee),"YXZ"),X.rotateY(-ft),X.scale.setScalar(Tn(ta,.154,er(Re,1.5,3.6)*(1-er(o,0,.35))*(1-V))),n.group.visible=I<.21&&!F&&!fe,n.group.visible){const Xe=Oi(I/.21),Dt=D==="forehand"?-.35:de?.17:.5;n.group.position.copy(_),n.group.position.x+=Dt*Xe,n.group.position.y-=.4*Xe,n.group.position.z-=.12*Vn(Cc*Xe),n.group.position.applyMatrix4(i.matrixWorld),n.group.rotation.set(oe-.26*Xe,-G-Dt*Xe,K-.25*Xe,"YXZ"),n.update({type:D,discType:R.type,draw:1,snap:1,open:Oi(I/.065),time:O,reduced:fe})}}else{const Ve=Fi(.48/H,.46,.84),ze=(.14+.029*V+.16*Se*he)*(1-.96*be),P=(H<.82?.606:.64)+.032*he+.012*be,E=Ve*(1-.1*he+.35*be),$=2*Math.tan(zr(ie/2))*E;i.fov=ie,i.position.set(M.x-He*Vn(G),M.y+re-.038*he,-M.z+He*Bi(G)),i.rotation.set(Ie-.012*he,-G,he*Se*.022,"YXZ"),i.updateMatrixWorld(),X.position.set($*H*ze,$*(.5-P)+Z,-E).applyMatrix4(i.matrixWorld),X.rotation.set(oe+.145*(1-be)+Z*1.6,-G-.22*Se*he,K-.04+.14*Se*he,"YXZ"),X.scale.setScalar(ta),n.group.visible=!0,n.group.position.copy(X.position),n.group.quaternion.copy(X.quaternion),n.group.scale.setScalar(ta),n.update({type:D,discType:R.type,draw:ce,snap:be,open:0,time:O,reduced:fe}),p??=new z,p.copy(X.position),_.copy(p).applyMatrix4(i.matrixWorldInverse)}if(i.aspect=H,i.updateProjectionMatrix(),!L){g.copy(X.position).project(i);const Ve=j*ta/(2*Math.tan(zr(i.fov/2))*i.position.distanceTo(X.position));m.x=(g.x*.5+.5)*ne,m.y=(.5-g.y*.5)*j,m.rx=Ve*1.16,m.ry=Math.max(44,m.rx*(.57+Math.abs(Vn(K))*.58))}return{yaw:s,settle:o}}return{draw:S,hit:m}}const Xd={distance:[[.88,.051],[.931,.037],[.987,.012],[.998,.005],[1,.001],[.998,-.003],[.986,-.008],[.903,-.026],[.864,-.039],[.824,-.058],[.81,-.069],[.803,-.072],[.791,-.072],[.784,-.068],[.78,-.059],[.777,.017]],fairway:[[.884,.053],[.943,.038],[.984,.02],[.997,.009],[1,.002],[.998,-.004],[.988,-.013],[.914,-.033],[.874,-.056],[.86,-.069],[.851,-.074],[.832,-.074],[.822,-.069],[.818,-.059],[.814,.015]],midrange:[[.889,.055],[.933,.047],[.969,.036],[.991,.022],[.998,.011],[1,0],[.998,-.009],[.989,-.023],[.96,-.042],[.922,-.059],[.91,-.073],[.901,-.078],[.874,-.078],[.863,-.072],[.858,-.06],[.854,.013]],putter:[[.896,.056],[.943,.049],[.971,.04],[.988,.029],[.997,.015],[1,0],[.997,-.02],[.987,-.039],[.968,-.06],[.955,-.069],[.946,-.078],[.936,-.08],[.914,-.08],[.902,-.075],[.896,-.061],[.892,.012]]};function d1(i){const e=Xd[i.type]||Xd.midrange,t=e.at(-1)[0],n=[[0,.08],[.18,.079],[.4,.076],[.6,.07],[.75,.064],[.802,.061],[.805,.059],[.811,.059],[.814,.061],[.82,.061],[.823,.059],[.828,.059],[.831,.06],...e,[t-.003,.02],[t-.012,.025],[t-.032,.028],[.65,.034],[.44,.039],[.24,.042],[.07,.043],[.044,.043],[.04,.039],[.034,.039],[.03,.042],[0,.042]].reverse(),s=n.findIndex(([u])=>u===1);n.splice(s,0,n[s]);const r=144,o=new nu(n.map(([u,d])=>new ke(u,d)),r),{position:a,normal:c,uv:l}=o.attributes,f=[];for(let u=0;u<a.count;u++){const d=u%n.length,[h,g]=n[d],_=d>s,m=a.getX(u),p=a.getZ(u),y=!_&&h<=t&&g>-.059?.89-.45*Math.exp(-9*(t-h)):1;if(f.push(y,y,y),h===1&&c.setXYZ(u,m,0,p),h||c.setXYZ(u,0,_?1:-1,0),l.setXY(u,(_?.25:.75)+m*.24,.5+p*(_?-.48:.48)),i.cyborg&&h>.87){const v=Math.atan2(m,p)*r/(2*Math.PI),S=1-Math.max(0,(h-.87)/.13)*Math.max(0,Math.cos(v*Math.PI/6)-.5)*.09;a.setXYZ(u,m*S,g,p*S)}}return i.cyborg&&o.computeVertexNormals(),o.setAttribute("color",new Ke(f,3)),o}function kr(i,e,t,n){i.save(),i.fillStyle="#fffbe3",i.textAlign="center",i.textBaseline="middle",i.font="900 19px Arial,sans-serif";const s=n?Math.min(.036,.33/Math.max(1,e.length-1)):.046;i.rotate(t+(e.length-1)*s/2);for(const r of e)i.fillText(r,0,414,Math.min(16,s*390)),i.rotate(-s);i.restore()}function f1(i,e){const n=document.createElement("canvas");n.width=2*768,n.height=768;const s=n.getContext("2d");s.fillStyle=e.rim,s.fillRect(0,0,768*2,768),s.translate(768/2,768/2),s.scale(768*.48/450,768*.48/450);const r=(a,c,l)=>{s.strokeStyle=l,s.lineWidth=c,s.beginPath(),s.arc(0,0,a,0,Math.PI*2),s.stroke()};for(const a of[!1,!0]){s.save(),a&&s.translate(450/.48,0);const c=mf(i,768,e,a);if(s.save(),s.beginPath(),s.arc(0,0,a?344:379,0,Math.PI*2),s.clip(),e.finish==="jewel"&&s.clearRect(-380,-380,760,760),s.drawImage(c,-414,-414,828,828),s.restore(),a)r(331,2,"#15122b38"),r(333,2,"#fffac940");else{r(379,5,"#09182688"),r(383,2,"#fff4da"),r(390,4,e.accent),r(395,1.8,"#41080047"),r(432,3,"#ffe2c377");for(let d=0;d<4;d++){s.save(),s.rotate((d+.5)*Math.PI/2);for(let h=-3;h<=3;h++)s.rotate(.032),s.fillStyle="#fffcedba",s.fillRect(-1.6,404+Math.abs(h)*1.6,3.2,18-Math.abs(h)*3.2);s.restore()}const l=i.cyborg?Math.PI/12:0,f=i.weight+" G";l&&kr(s,f,-l,!0),kr(s,i.type.toUpperCase()+(l?"":"   /   "+f),l,i.cyborg),kr(s,i.name.toUpperCase(),Math.PI+l,i.cyborg);const u=[i.speed,i.glide,i.turn,i.fade].join("  ");kr(s,u,Math.PI/2+l,i.cyborg),kr(s,"D G F",-Math.PI/2+l,i.cyborg)}s.restore()}const o=new Ss(n);return o.colorSpace=Tt,o.anisotropy=8,o}function h1(i,e,t,n,s){const r=i.finish!=="satin",o=new Zn({map:t,vertexColors:!0,roughness:r?.28:.41,metalness:.04,clearcoat:r?.56:.28,clearcoatRoughness:r?.18:.27,transparent:i.finish==="jewel",emissive:i.glow,emissiveIntensity:i.intensity*.45});return o.onBeforeCompile=a=>{a.uniforms.thumbAxis=n,a.uniforms.shutter=s,a.uniforms.finish={value:new at(i.finish==="pearl"?.45:i.finish==="iris"?1:0,i.finish==="flake"?1:0,e?1:0,r?1:.66)},a.vertexShader=`varying vec3 mold;
`+a.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 mold = position;`),a.fragmentShader=`varying vec3 mold; uniform vec4 finish, thumbAxis; uniform vec3 shutter;
`+a.fragmentShader.replace("#include <map_fragment>",`
        if (shutter.z > .01) {
          vec2 origin = vec2(vMapUv.x < .5 ? .25 : .75, .5);
          vec2 offsetUV = (vMapUv - origin) * vec2(2.,1.);
          mat2 rot = mat2(shutter.x,shutter.y,-shutter.y,shutter.x);
          vec2 delta = rot * offsetUV, reverseDelta = offsetUV * rot;
          vec2 invScale = vec2(.5,1.);
          vec4 pigment = texture2D(map,vMapUv,shutter.z) * .26;
          pigment += texture2D(map,origin + delta * invScale,shutter.z) * .23;
          pigment += texture2D(map,origin + reverseDelta * invScale,shutter.z) * .23;
          pigment += texture2D(map,origin + (rot * delta) * invScale,shutter.z) * .14;
          pigment += texture2D(map,origin + (reverseDelta * rot) * invScale,shutter.z) * .14;
          diffuseColor *= pigment;
        } else {
          #include <map_fragment>
        }
      `).replace("#include <roughnessmap_fragment>",`
        #include <roughnessmap_fragment>
        float radius = length(mold.xz);
        float shoulder = smoothstep(.816,.89,radius);
        float angle = atan(mold.z,mold.x + 1e-6);
        float swirls = 24. * radius + sin(5. * angle + 12. * radius)
          + 3. * sin(2. * angle + 27. * radius) + .34 * sin(17. * angle);
        float dye = .5 + .3 * sin(swirls) + .2 * sin(2.74 * swirls + radius * 64.);
        float grain = fract(52.982 * fract(dot(floor(mold.xz * 207.), vec2(.0671,.00583))));
        float detail = 1. - smoothstep(.003,.011,length(fwidth(mold.xz)));
        float flake = smoothstep(.953,1.,grain) * finish.y * detail;
        diffuseColor.rgb *= .98 + .06 * detail * grain + shoulder * (.26 * dye - .11);
        roughnessFactor *= 1. - shoulder * .29 - flake * .45;
        float parting = shoulder * (1. - smoothstep(.0008,.003+fwidth(mold.y),abs(mold.y-.001)));
        diffuseColor.rgb *= 1. - .42 * parting;
        float arc = cos(12. * angle);
        float fillet = clamp(fwidth(arc),.025,.3);
        float groove = smoothstep(.42-fillet,.42+fillet,arc);
        float strips = groove * smoothstep(.881,.889,radius) * finish.z;
        diffuseColor.rgb = mix(diffuseColor.rgb,vec3(.009,.016,.039),strips);
      `).replace("#include <emissivemap_fragment>",`
        #include <emissivemap_fragment>
        float windowLine = 1. - smoothstep(.005,.015+fwidth(mold.y),abs(mold.y));
        float vents = smoothstep(.67-fillet,.67+fillet,arc) * strips;
        float emitter = 1. - smoothstep(.007,.012+fwidth(radius),abs(radius-.916));
        totalEmissiveRadiance *= (.01 + shoulder * (.21*(1.-strips) + 1.28*windowLine)
           + vents * (1.9 * windowLine + 2.8 * emitter));
      `).replace("#include <opaque_fragment>",`
        vec3 V = normalize(vViewPosition);
        vec3 R = inverseTransformDirection(reflect(-V,normal),viewMatrix);
        float fresnel = pow(1. - clamp(dot(V,normal),0.,1.),3.5);
        float halfSky = smoothstep(-.07,.055,R.y + .035*sin(23.*R.x+R.z));
        vec3 env = mix(vec3(.19,.28,.13),vec3(.57,.8,1.),halfSky);
        float cloud = sin(9.*R.x + 2.*R.y) + cos(14.*R.y+6.*R.z) + .25*cos(29.*R.x);
        float highlight = smoothstep(.73,1.85,cloud) * halfSky;
        float sunlight = max(0.,dot(R,normalize(vec3(-.74,.84,-.36))));
        vec3 foil = .57 + .43*cos(vec3(0.,2.1,4.2) + 12.*R.y + 3.*radius);
        env = mix(env,vec3(1.,.98,.91),highlight);
        env *= mix(vec3(1.),foil*1.6,finish.x);
        float polish = (.009 + .08*fresnel + .021*highlight + .069*shoulder) * finish.w;
        outgoingLight += env * (polish + .9*flake + .16*finish.x*halfSky);
        outgoingLight += vec3(1.,.89,.65)*pow(sunlight,44.)*(.16+.48*shoulder);
        // Analytic fingertip contact is smaller than a world shadow texel.
        if (thumbAxis.x > 0. && mold.y > .015) {
          vec2 p = mold.xz - thumbAxis.xy;
          vec2 joint = thumbAxis.zw - thumbAxis.xy;
          float t = clamp(dot(p, joint) / dot(joint, joint), 0., 1.52);
          float d = length(p - t * joint - vec2(.024,.034)*(1. + .42*t));
          float opacity = (1. - smoothstep(.059, .198 + t*.045, d)) * (.68-.21*t);
          outgoingLight *= 1. - opacity * vec3(1.,.95,.86);
        }
        #include <opaque_fragment>`)},o}function p1(i){const e=Mh(i),t={value:new at},n={value:new z},s=h1(e,i.cyborg,f1(i,e),t,n),r=new ot(d1(i),s);r.castShadow=!0,r.receiveShadow=!0;function o(a,c,l,f=1/60){a?t.value.x=0:c==="forehand"?t.value.set(.53,.04,.77,.22):c==="putt"||c==="approach"?t.value.set(.73,-.09,.9,.13):t.value.set(.61,-.024,.83,.16);const d=a&&!a.done&&!l.reduced&&l.quality!=="low"?Math.min(.33,Math.abs(a.spinRate||0)*f*.108):0;n.value.set(Math.cos(d),Math.sin(d),d*4)}return{model:r,style:e,edgeMaterial:s,update:o}}function rh(i,e=!1){const t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new pt;let l=0;for(let f=0;f<i.length;++f){const u=i[f];let d=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const h in u.attributes){if(!n.has(h))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+'. All geometries must have compatible attributes; make sure "'+h+'" attribute exists among all geometries, or in none of them.'),null;r[h]===void 0&&(r[h]=[]),r[h].push(u.attributes[h]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const h in u.morphAttributes){if(!s.has(h))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+".  .morphAttributes must be consistent throughout all geometries."),null;o[h]===void 0&&(o[h]=[]),o[h].push(u.morphAttributes[h])}if(e){let h;if(t)h=u.index.count;else if(u.attributes.position!==void 0)h=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,h,f),l+=h}}if(t){let f=0;const u=[];for(let d=0;d<i.length;++d){const h=i[d].index;for(let g=0;g<h.count;++g)u.push(h.getX(g)+f);f+=i[d].attributes.position.count}c.setIndex(u)}for(const f in r){const u=$d(r[f]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" attribute."),null;c.setAttribute(f,u)}for(const f in o){const u=o[f][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[f]=[];for(let d=0;d<u;++d){const h=[];for(let _=0;_<o[f].length;++_)h.push(o[f][_][d]);const g=$d(h);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" morphAttribute."),null;c.morphAttributes[f].push(g)}}return c}function $d(i){let e,t,n,s=-1,r=0;for(let l=0;l<i.length;++l){const f=i[l];if(e===void 0&&(e=f.array.constructor),e!==f.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=f.itemSize),t!==f.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=f.normalized),n!==f.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=f.gpuType),s!==f.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=f.count*t}const o=new e(r),a=new Ct(o,t,n);let c=0;for(let l=0;l<i.length;++l){const f=i[l];if(f.isInterleavedBufferAttribute){const u=c/t;for(let d=0,h=f.count;d<h;d++)for(let g=0;g<t;g++){const _=f.getComponent(d,g);a.setComponent(d+u,g,_)}}else o.set(f.array,c);c+=f.count*t}return s!==void 0&&(a.gpuType=s),a}function qd(i,e){if(e===cp)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Al||e===Af){let t=i.getIndex();if(t===null){const o=[],a=i.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)o.push(c);i.setIndex(o),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}const n=t.count-2,s=[];if(e===Al)for(let o=1;o<=n;o++)s.push(t.getX(0)),s.push(t.getX(o)),s.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(s.push(t.getX(o)),s.push(t.getX(o+1)),s.push(t.getX(o+2))):(s.push(t.getX(o+2)),s.push(t.getX(o+1)),s.push(t.getX(o)));s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const r=i.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}const{sin:gn,cos:Vi,PI:Xi}=Math,or=Xi*2,Gi=z,Il=new Gi(0,1,0),mn=16759302,Pc=16767817,Bn=1716296,Qt=14280173,Lt=(i,e,t)=>new Gi(gn(i)*e,t,Vi(i)*e);function oh(i){const e=new dn({vertexColors:i,metalness:.83,roughness:.31});return e.onBeforeCompile=t=>{t.fragmentShader=t.fragmentShader.replace("#include <opaque_fragment>",`
      #ifndef USE_ENVMAP
        vec3 reflected = inverseTransformDirection(reflect(-normalize(vViewPosition), normal), viewMatrix);
        float h = reflected.y;
        vec3 sky = mix(vec3(1.04, 1.07, 1.13), vec3(.23, .44, .67), smoothstep(.12, .64, h));
        vec3 ground = mix(vec3(.2, .23, .18), vec3(.023, .041, .051), smoothstep(-.7, -.20, h));
        vec3 reflection = mix(ground, sky, smoothstep(-.04, .18, h));
        float glint = max(0.,1.-abs(dot(reflected,vec3(-.8,0.,.6))-.08)*3.);
        outgoingLight += (reflection + .65*glint*glint) * diffuseColor.rgb * .74;
      #endif
      #include <opaque_fragment>`)},e}function du(i,e,t){const n=new ot(e,t);return n.castShadow=n.receiveShadow=!0,i.add(n),n}function pa(i=!1){const e=[];function t(n,s){const r=n.attributes.position.count,o=new Float32Array(r*3),a=new Te(s);for(let c=0;c<r;c++)a.toArray(o,c*3);n.setAttribute("color",new Ct(o,3)),e.push(n)}return{ring(n,s,r,o){t(new Ki(n,r,i?5:8,i?20:64).rotateX(Xi/2).translate(0,s,0),o)},band(n,s,r,o){t(new ai(n,n,r,i?18:48).translate(0,s,0),o)},rod(n,s,r,o,a=8){const c=s.clone().sub(n),l=n.clone().lerp(s,.5),f=new ai(r,r,c.length(),a);f.applyQuaternion(new sn().setFromUnitVectors(Il,c.normalize())),t(f.translate(l.x,l.y,l.z),o)},finish(n,s){return du(n,rh(e),s)}}}function ah(i,e,t){if(typeof document>"u")return null;const n=document.createElement("canvas");n.width=i,n.height=e,t(n.getContext("2d"));const s=new Ss(n);return s.colorSpace=Tt,s.anisotropy=4,s}function Yd(i,e){const t=i.createLinearGradient(0,0,0,96);for(const[n,s]of[[0,"#ea9505"],[.05,"#ffe768"],[.24,"#ffd325"],[.9,"#ffb609"],[1,"#dd6e00"]])t.addColorStop(n,s);i.fillStyle=t,i.fillRect(0,0,2048,96),i.fillStyle="#162c45",i.textAlign="center",i.textBaseline="middle";for(let n=0;n<4;n++){i.save(),i.translate(256+n*512,48),i.transform(1,0,-.14,1,0,0),i.font='900 78px "Nunito Variable", sans-serif',i.fillText(String(e).padStart(2,"0"),0,4,116);for(const s of[-1,1]){i.fillRect(72*s,-30,3*s,60);for(let r=0;r<3;r++)i.fillRect((88+r*14)*s,-14,9*s,28)}i.font='900 20px "Nunito Variable", sans-serif',i.fillText("DISC GOLF",188,-10),i.font='900 28px "Nunito Variable", sans-serif',i.fillText("FRENZY",188,12),i.restore()}}function m1(i){const e=pa(),t=pa(),n=new dn({vertexColors:!0,metalness:.08,roughness:.31});t.band(.07,.745,1.74,Qt),e.band(.102,.032,.135,Bn),e.band(.089,.118,.056,mn),t.ring(.081,.143,.009,Qt),e.band(.12,.414,.092,Bn),e.band(.098,.49,.071,mn),e.band(.087,1.42,.105,Bn),t.band(.031,2.085,1.01,Qt),e.band(.086,1.63,.048,Bn),e.band(.057,1.67,.042,mn),t.ring(.038,1.695,.007,Qt);for(const u of[2.145,2.548])e.band(.04,u,.022,Bn);e.band(.047,2.587,.036,mn),t.ring(.037,2.605,.006,Qt);for(const u of[.19,.28,.37,.448])e.ring(u,.46,.011,mn);e.ring(.438,.436,.016,Bn),e.ring(.514,.565,.011,mn),e.ring(.553,.655,.015,Bn),e.ring(.554,.685,.017,mn);for(let u=0;u<24;u++){const d=(u+.5)*or/24;e.rod(Lt(d,.11,.451),Lt(d,.451,.451),.011,mn),e.rod(Lt(d,.451,.451),Lt(d,.556,.682),.011,mn),u%4===0&&(t.rod(Lt(d,.067,.34),Lt(d,.27,.445),.013,Qt),t.rod(Lt(d,.069,1.565),Lt(d,.525,1.57),.012,Qt),t.rod(Lt(d,.067,1.64),Lt(d,.12,1.64),.015,Qt,6))}e.ring(.511,1.46,.018,Bn),e.ring(.516,1.604,.014,Pc),e.band(.522,1.589,.016,mn),t.ring(.481,1.448,.009,Qt),t.ring(.273,1.448,.009,Qt),t.ring(.152,.711,.014,Qt),t.ring(.109,.711,.01,Qt);for(let u=0;u<4;u++){const d=(u+.5)*or/4;t.rod(Lt(d,.526,1.53),Lt(d,.537,1.53),.009,Qt,6),t.rod(Lt(d,.109,.711),Lt(d,.15,.711),.009,Qt),t.rod(Lt(d,.273,1.448),Lt(d,.273,1.583),.009,Qt),t.rod(Lt(d,.481,1.448),Lt(d,.481,1.583),.009,Qt)}const s=e.finish(i,n),r=t.finish(i,oh(!0)),o=pa(!0);o.band(.069,.725,1.68,8949652),o.band(.03,2.075,1.02,12240334),o.band(.106,.077,.16,Bn),o.band(.515,1.456,.035,Bn),o.band(.527,1.593,.035,Pc),o.ring(.45,.46,.025,mn),o.ring(.517,.57,.014,mn),o.ring(.553,.665,.024,Bn),o.ring(.553,.687,.021,Pc);for(let u=0;u<16;u++){const d=u*or/16;o.rod(Lt(d,.445,.45),Lt(d,.55,.675),.013,mn,5)}const a=o.finish(i,new Ai({vertexColors:!0}));let c=1;const l=ah(2048,96,u=>Yd(u,c)),f=du(i,new ai(.53,.53,.145,72,1,!0,-Xi/4),new dn({map:l,side:Ft,color:l?16777215:mn,metalness:.09,roughness:.32,emissiveMap:l,emissive:10724253}));return f.position.y=1.534,(u,d)=>{s.visible=r.visible=d,a.visible=!d,!(!l||u===c)&&(c=u,Yd(l.image.getContext("2d"),u),l.needsUpdate=!0)}}function g1(){const i=new Ki(.016,.0056,6,14),{position:e,normal:t}=i.attributes;for(let n=0;n<e.count;n++){const s=n%15,r=or*Math.floor(n/15)/6,o=s<=6||s===14,a=(s===14?0:o?s:s-1)*Xi/6,c=.016+.0059*Vi(r);e.setXYZ(n,c*Vi(a),c*gn(a)+(o?.021:-.021),.0059*gn(r)),t.setXYZ(n,Vi(a)*Vi(r),gn(a)*Vi(r),gn(r))}return i}function _1(i){const e=[],t=pa(!0);let n=0;for(const x of[!1,!0]){const S=x?9:18;for(let M=0;M<S;M++){const T=(M+(x?.5:0))*or/S,A=Lt(T,x?.273:.481,1.453),b=Lt(T,x?.109:.152,.71),w=x?12:13,R=T+.29*gn(M*9),D=[R,R+Xi/2].map(L=>new sn().setFromAxisAngle(Il,L));e.push({top:A,end:b,rows:w,turns:D,inner:x}),n+=w,x||t.rod(A,b,.013,M%2?4872290:9545394,5)}}const s=new It;i.add(s),t.finish(s,new Ai({vertexColors:!0}));const r=new Kn(g1(),oh(!1),n);r.instanceMatrix.setUsage(Yn),r.castShadow=r.receiveShadow=!0,r.boundingSphere=new Nn(new Gi(0,1.06,0),.95),i.add(r);const o=new Ze,a=new sn,c=new Gi,l=new Gi,f=new Gi,u=new Gi(1,1,1),d=new Te;function h(x,S){const M=x?x.pos.x-i.position.x:0,T=x?-x.pos.z-i.position.z:0,A=x?Math.max(.01,Math.hypot(x.vel.x,x.vel.z)):1;let b=0;for(const w of e){const R=Math.hypot(w.top.x-M,w.top.z-T),D=Math.max(0,S-R*.085),L=x?(.04+.164*x.strength)*Math.exp(-3.25*D-2.5*R)*gn((19+R*6)*D):0;l.copy(w.top);for(let N=0;N<w.rows;N++,b++){const U=(N+1)/w.rows;if(f.lerpVectors(w.top,w.end,U),x){const F=L*(gn(Xi*U)+.15*gn(3*Xi*U)*Vi(D*29));f.x+=x.vel.x/A*F,f.z-=x.vel.z/A*F}if(c.subVectors(l,f),u.y=c.length()/.062,a.setFromUnitVectors(Il,c.normalize()).multiply(w.turns[N%2]),o.compose(l.lerp(f,.5),a,u),r.setMatrixAt(b,o),!x){const F=(w.inner?.48:.96)*(.73+.27*gn(Xi*U));r.setColorAt(b,d.setRGB(F*.94,F*.97,F))}l.copy(f)}}r.instanceMatrix.needsUpdate=!0}h(null,0);let g,_=0,m=0,p,y=!1;function v(x,S,M,T){if(r.visible=T,s.visible=!r.visible,(S!==p||S?.time<m)&&(g=null),p=S,m=S?.time??0,!M.reduced&&S?.events?.length){const A=S.events.findLast(b=>b.pos&&b.vel&&(b.type==="chains"||b.type==="chainOut"));A&&A!==g&&(g=A,_=0)}g&&(_+=x),r.visible&&(g&&_<1.65&&!M.reduced?(h(g,_),y=!0):y&&(h(null,0),y=!1))}return{chains:r,update:v}}function x1(i,e){const t=ah(512,256,f=>{f.fillStyle="#ff321a",f.fillRect(0,0,512,256),f.fillStyle="#ae1817",f.fillRect(0,0,19,256),f.strokeStyle="#ffc298",f.setLineDash([5,4]),f.lineWidth=2,f.strokeRect(12,7,491,242),f.setLineDash([]),f.fillStyle="#fffbe6",f.beginPath(),f.ellipse(123,125,64,20,-.24,0,or),f.fill(),f.beginPath(),f.moveTo(65,155),f.quadraticCurveTo(109,166,189,117),f.quadraticCurveTo(137,191,65,155),f.fill()}),n=new Ei(1,1,28,8),s=du(i,n,new dn({map:t,color:t?16777215:16725529,side:Ft,roughness:.84,emissiveMap:t,emissive:9205366}));s.position.set(0,2.546,0);const{position:r,uv:o}=n.attributes;r.setUsage(Yn),n.boundingSphere=new Nn(new Gi(.45,-.2,0),.7);let a,c=(e.seed??0)%29;function l(f,u,d,h){const g=ms(e,e.basket,u?.time||0,u),_=Math.hypot(g.x,g.z),m=Math.min(1,_/6),p=_<.15?0:Math.atan2(g.z,g.x);a==null||h.reduced?a=p:a+=Math.atan2(gn(p-a),Vi(p-a))*(1-Math.exp(-f*4.6)),h.reduced||(c+=f*(3.3+m*6)),s.rotation.y=a+.09*gn(c*.63);const y=1-m;for(let v=0;v<r.count;v++){const x=o.getX(v),S=1-o.getY(v),M=gn(8.4*x-c+.7*S)+.33*gn(15*x-1.6*c-S),T=.028+x*(.88-y*.097),A=-.392*(S*(1-x*.98)+.49*x)-y*x*x*.122+x*M*.023,b=M*(.014+.08*x)*Math.min(1,12*x);r.setXYZ(v,T,A,b)}r.needsUpdate=!0,n.computeVertexNormals()}return{flag:s,update:l}}function v1(i){const e=new It,t=m1(e),n=_1(e),s=x1(e,i);return{basket:e,flag:s.flag,chains:n.chains,update(r,o,a,c={},l,f=1){const u=l?l.position.distanceTo(e.position):0,d=c.quality==="low";t(f,u<(d?16:29)),n.update(r,o,c,u<(d?8:16)),s.update(r,o,a,c)}}}class fu extends wr{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new w1(t)}),this.register(function(t){return new T1(t)}),this.register(function(t){return new U1(t)}),this.register(function(t){return new N1(t)}),this.register(function(t){return new F1(t)}),this.register(function(t){return new A1(t)}),this.register(function(t){return new R1(t)}),this.register(function(t){return new C1(t)}),this.register(function(t){return new P1(t)}),this.register(function(t){return new b1(t)}),this.register(function(t){return new L1(t)}),this.register(function(t){return new E1(t)}),this.register(function(t){return new D1(t)}),this.register(function(t){return new I1(t)}),this.register(function(t){return new M1(t)}),this.register(function(t){return new O1(t)}),this.register(function(t){return new z1(t)})}load(e,t,n,s){const r=this;let o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){const l=Zr.extractUrlBase(e);o=Zr.resolveURL(l,this.path)}else o=Zr.extractUrlBase(e);this.manager.itemStart(e);const a=function(l){s?s(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new Kf(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,o,function(f){t(f),r.manager.itemEnd(e)},a)}catch(f){a(f)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r;const o={},a={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===ch){try{o[rt.KHR_BINARY_GLTF]=new k1(e)}catch(u){s&&s(u);return}r=JSON.parse(o[rt.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const l=new J1(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let f=0;f<this.pluginCallbacks.length;f++){const u=this.pluginCallbacks[f](l);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let f=0;f<r.extensionsUsed.length;++f){const u=r.extensionsUsed[f],d=r.extensionsRequired||[];switch(u){case rt.KHR_MATERIALS_UNLIT:o[u]=new S1;break;case rt.KHR_DRACO_MESH_COMPRESSION:o[u]=new B1(r,this.dracoLoader);break;case rt.KHR_TEXTURE_TRANSFORM:o[u]=new H1;break;case rt.KHR_MESH_QUANTIZATION:o[u]=new V1;break;default:d.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,s)}parseAsync(e,t){const n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}}function y1(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}const rt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class M1{constructor(e){this.parser=e,this.name=rt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){const r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){const t=this.parser,n="light:"+e;let s=t.cache.get(n);if(s)return s;const r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e];let l;const f=new Te(16777215);c.color!==void 0&&f.setRGB(c.color[0],c.color[1],c.color[2],un);const u=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new Zf(f),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new Fm(f),l.distance=u;break;case"spot":l=new Um(f),l.distance=u,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),ti(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),s=Promise.resolve(l),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(t.cache,a,c)})}}class S1{constructor(){this.name=rt.KHR_MATERIALS_UNLIT}getMaterialType(){return Yt}extendParams(e,t,n){const s=[];e.color=new Te(1,1,1),e.opacity=1;const r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){const o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],un),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,Tt))}return Promise.all(s)}}class b1{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}}class w1{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Zn}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],o=s.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){const a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new ke(a,a)}return Promise.all(r)}}class T1{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_DISPERSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Zn}extendMaterialParams(e,t){const s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=s.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}}class E1{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Zn}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],o=s.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}}class A1{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_SHEEN}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Zn}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[];t.sheenColor=new Te(0,0,0),t.sheenRoughness=0,t.sheen=1;const o=s.extensions[this.name];if(o.sheenColorFactor!==void 0){const a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],un)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,Tt)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}}class R1{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Zn}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],o=s.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}}class C1{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_VOLUME}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Zn}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],o=s.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;const a=o.attenuationColor||[1,1,1];return t.attenuationColor=new Te().setRGB(a[0],a[1],a[2],un),Promise.all(r)}}class P1{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_IOR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Zn}extendMaterialParams(e,t){const s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=s.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}}class L1{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_SPECULAR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Zn}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],o=s.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));const a=o.specularColorFactor||[1,1,1];return t.specularColor=new Te().setRGB(a[0],a[1],a[2],un),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,Tt)),Promise.all(r)}}class I1{constructor(e){this.parser=e,this.name=rt.EXT_MATERIALS_BUMP}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Zn}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],o=s.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}}class D1{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Zn}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],o=s.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}}class U1{constructor(e){this.parser=e,this.name=rt.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;const r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}}class N1{constructor(e){this.parser=e,this.name=rt.EXT_TEXTURE_WEBP}loadTexture(e){const t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;const o=r.extensions[t],a=s.images[o.source];let c=n.textureLoader;if(a.uri){const l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}}class F1{constructor(e){this.parser=e,this.name=rt.EXT_TEXTURE_AVIF}loadTexture(e){const t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;const o=r.extensions[t],a=s.images[o.source];let c=n.textureLoader;if(a.uri){const l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}}class O1{constructor(e){this.name=rt.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){const t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){const s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){const c=s.byteOffset||0,l=s.byteLength||0,f=s.count,u=s.byteStride,d=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(f,u,d,s.mode,s.filter).then(function(h){return h.buffer}):o.ready.then(function(){const h=new ArrayBuffer(f*u);return o.decodeGltfBuffer(new Uint8Array(h),f,u,d,s.mode,s.filter),h})})}else return null}}class z1{constructor(e){this.name=rt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const s=t.meshes[n.mesh];for(const l of s.primitives)if(l.mode!==Cn.TRIANGLES&&l.mode!==Cn.TRIANGLE_STRIP&&l.mode!==Cn.TRIANGLE_FAN&&l.mode!==void 0)return null;const o=n.extensions[this.name].attributes,a=[],c={};for(const l in o)a.push(this.parser.getDependency("accessor",o[l]).then(f=>(c[l]=f,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{const f=l.pop(),u=f.isGroup?f.children:[f],d=l[0].count,h=[];for(const g of u){const _=new Ze,m=new z,p=new sn,y=new z(1,1,1),v=new Kn(g.geometry,g.material,d);for(let x=0;x<d;x++)c.TRANSLATION&&m.fromBufferAttribute(c.TRANSLATION,x),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,x),c.SCALE&&y.fromBufferAttribute(c.SCALE,x),v.setMatrixAt(x,_.compose(m,p,y));for(const x in c)if(x==="_COLOR_0"){const S=c[x];v.instanceColor=new mr(S.array,S.itemSize,S.normalized)}else x!=="TRANSLATION"&&x!=="ROTATION"&&x!=="SCALE"&&g.geometry.setAttribute(x,c[x]);xt.prototype.copy.call(v,g),this.parser.assignFinalMaterial(v),h.push(v)}return f.isGroup?(f.clear(),f.add(...h),f):h[0]}))}}const ch="glTF",Br=12,jd={JSON:1313821514,BIN:5130562};class k1{constructor(e){this.name=rt.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,Br),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==ch)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const s=this.header.length-Br,r=new DataView(e,Br);let o=0;for(;o<s;){const a=r.getUint32(o,!0);o+=4;const c=r.getUint32(o,!0);if(o+=4,c===jd.JSON){const l=new Uint8Array(e,Br+o,a);this.content=n.decode(l)}else if(c===jd.BIN){const l=Br+o;this.body=e.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class B1{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=rt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},c={},l={};for(const f in o){const u=Dl[f]||f.toLowerCase();a[u]=o[f]}for(const f in e.attributes){const u=Dl[f]||f.toLowerCase();if(o[f]!==void 0){const d=n.accessors[e.attributes[f]],h=ar[d.componentType];l[u]=h.name,c[u]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(f){return new Promise(function(u,d){s.decodeDracoFile(f,function(h){for(const g in h.attributes){const _=h.attributes[g],m=c[g];m!==void 0&&(_.normalized=m)}u(h)},a,l,un,d)})})}}class H1{constructor(){this.name=rt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}}class V1{constructor(){this.name=rt.KHR_MESH_QUANTIZATION}}class lh extends mo{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,s){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,f=s-t,u=(n-t)/f,d=u*u,h=d*u,g=e*l,_=g-l,m=-2*h+3*d,p=h-d,y=1-m,v=p-d+u;for(let x=0;x!==a;x++){const S=o[_+x+a],M=o[_+x+c]*f,T=o[g+x+a],A=o[g+x]*f;r[x]=y*S+v*M+m*T+p*A}return r}}const G1=new sn;class W1 extends lh{interpolate_(e,t,n,s){const r=super.interpolate_(e,t,n,s);return G1.fromArray(r).normalize().toArray(r),r}}const Cn={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},ar={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Kd={9728:ln,9729:tn,9984:vf,9985:Yr,9986:Xr,9987:$n},Zd={33071:Wi,33648:_a,10497:Si},Lc={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Dl={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},zi={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},X1={CUBICSPLINE:void 0,LINEAR:oo,STEP:ro},Ic={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function $1(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new dn({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Mi})),i.DefaultMaterial}function ss(i,e,t){for(const n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function ti(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function q1(i,e,t){let n=!1,s=!1,r=!1;for(let l=0,f=e.length;l<f;l++){const u=e[l];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);const o=[],a=[],c=[];for(let l=0,f=e.length;l<f;l++){const u=e[l];if(n){const d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):i.attributes.position;o.push(d)}if(s){const d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):i.attributes.normal;a.push(d)}if(r){const d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):i.attributes.color;c.push(d)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){const f=l[0],u=l[1],d=l[2];return n&&(i.morphAttributes.position=f),s&&(i.morphAttributes.normal=u),r&&(i.morphAttributes.color=d),i.morphTargetsRelative=!0,i})}function Y1(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function j1(i){let e;const t=i.extensions&&i.extensions[rt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Dc(t.attributes):e=i.indices+":"+Dc(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+Dc(i.targets[n]);return e}function Dc(i){let e="";const t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Ul(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function K1(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const Z1=new Ze;class J1{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new y1,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"){const a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;const c=a.match(/Version\/(\d+)/);s=n&&c?parseInt(c[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&o<98?this.textureLoader=new Ua(this.options.manager):this.textureLoader=new zm(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Kf(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){const a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return ss(r,a,s),ti(a,s),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(const c of a.scenes)c.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){const o=t[s].joints;for(let a=0,c=o.length;a<c;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){const o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;const s=n.clone(),r=(o,a)=>{const c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(const[l,f]of o.children.entries())r(f,a.children[l])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){const s=e(t[n]);if(s)return s}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const n=[];for(let s=0;s<t.length;s++){const r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){const n=e+":"+t;let s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){const n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[rt.KHR_BINARY_GLTF].body);const s=this.options;return new Promise(function(r,o){n.load(Zr.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){const s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){const t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){const o=Lc[s.type],a=ar[s.componentType],c=s.normalized===!0,l=new a(s.count*o);return Promise.resolve(new Ct(l,o,c))}const r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){const a=o[0],c=Lc[s.type],l=ar[s.componentType],f=l.BYTES_PER_ELEMENT,u=f*c,d=s.byteOffset||0,h=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,g=s.normalized===!0;let _,m;if(h&&h!==u){const p=Math.floor(d/h),y="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+p+":"+s.count;let v=t.cache.get(y);v||(_=new l(a,p*h,s.count*h/f),v=new kf(_,h/f),t.cache.add(y,v)),m=new lo(v,c,d%h/f,g)}else a===null?_=new l(s.count*c):_=new l(a,d,s.count*c),m=new Ct(_,c,g);if(s.sparse!==void 0){const p=Lc.SCALAR,y=ar[s.sparse.indices.componentType],v=s.sparse.indices.byteOffset||0,x=s.sparse.values.byteOffset||0,S=new y(o[1],v,s.sparse.count*p),M=new l(o[2],x,s.sparse.count*c);a!==null&&(m=new Ct(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let T=0,A=S.length;T<A;T++){const b=S[T];if(m.setX(b,M[T*c]),c>=2&&m.setY(b,M[T*c+1]),c>=3&&m.setZ(b,M[T*c+2]),c>=4&&m.setW(b,M[T*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){const t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r];let a=this.textureLoader;if(o.uri){const c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){const s=this,r=this.json,o=r.textures[e],a=r.images[t],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];const l=this.loadImageSource(t,n).then(function(f){f.flipY=!1,f.name=o.name||a.name||"",f.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(f.name=a.uri);const d=(r.samplers||{})[o.sampler]||{};return f.magFilter=Kd[d.magFilter]||tn,f.minFilter=Kd[d.minFilter]||$n,f.wrapS=Zd[d.wrapS]||Si,f.wrapT=Zd[d.wrapT]||Si,f.generateMipmaps=!f.isCompressedTexture&&f.minFilter!==ln&&f.minFilter!==tn,s.associations.set(f,{textures:e}),f}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){const n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());const o=s.images[e],a=self.URL||self.webkitURL;let c=o.uri||"",l=!1;if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(u){l=!0;const d=new Blob([u],{type:o.mimeType});return c=a.createObjectURL(d),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");const f=Promise.resolve(c).then(function(u){return new Promise(function(d,h){let g=d;t.isImageBitmapLoader===!0&&(g=function(_){const m=new zt(_);m.needsUpdate=!0,d(m)}),t.load(Zr.resolveURL(u,r.path),g,void 0,h)})}).then(function(u){return l===!0&&a.revokeObjectURL(c),ti(u,o),u.userData.mimeType=o.mimeType||K1(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),u});return this.sourceCache[e]=f,f}assignTexture(e,t,n,s){const r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[rt.KHR_TEXTURE_TRANSFORM]){const a=n.extensions!==void 0?n.extensions[rt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){const c=r.associations.get(o);o=r.extensions[rt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,c)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){const t=e.geometry;let n=e.material;const s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){const a="PointsMaterial:"+n.uuid;let c=this.cache.get(a);c||(c=new Wf,In.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(e.isLine){const a="LineBasicMaterial:"+n.uuid;let c=this.cache.get(a);c||(c=new Gf,In.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(s||r||o){let a="ClonedMaterial:"+n.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),r&&(c.vertexColors=!0),o&&(c.flatShading=!0),s&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return dn}loadMaterial(e){const t=this,n=this.json,s=this.extensions,r=n.materials[e];let o;const a={},c=r.extensions||{},l=[];if(c[rt.KHR_MATERIALS_UNLIT]){const u=s[rt.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),l.push(u.extendParams(a,r,t))}else{const u=r.pbrMetallicRoughness||{};if(a.color=new Te(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){const d=u.baseColorFactor;a.color.setRGB(d[0],d[1],d[2],un),a.opacity=d[3]}u.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",u.baseColorTexture,Tt)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=Ft);const f=r.alphaMode||Ic.OPAQUE;if(f===Ic.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,f===Ic.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==Yt&&(l.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new ke(1,1),r.normalTexture.scale!==void 0)){const u=r.normalTexture.scale;a.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==Yt&&(l.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==Yt){const u=r.emissiveFactor;a.emissive=new Te().setRGB(u[0],u[1],u[2],un)}return r.emissiveTexture!==void 0&&o!==Yt&&l.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,Tt)),Promise.all(l).then(function(){const u=new o(a);return r.name&&(u.name=r.name),ti(u,r),t.associations.set(u,{materials:e}),r.extensions&&ss(s,u,r),u})}createUniqueName(e){const t=_t.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,n=this.extensions,s=this.primitiveCache;function r(a){return n[rt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return Jd(c,a,t)})}const o=[];for(let a=0,c=e.length;a<c;a++){const l=e[a],f=j1(l),u=s[f];if(u)o.push(u.promise);else{let d;l.extensions&&l.extensions[rt.KHR_DRACO_MESH_COMPRESSION]?d=r(l):d=Jd(new pt,l,t),s[f]={primitive:l,promise:d},o.push(d)}}return Promise.all(o)}loadMesh(e){const t=this,n=this.json,s=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let c=0,l=o.length;c<l;c++){const f=o[c].material===void 0?$1(this.cache):this.getDependency("material",o[c].material);a.push(f)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(c){const l=c.slice(0,c.length-1),f=c[c.length-1],u=[];for(let h=0,g=f.length;h<g;h++){const _=f[h],m=o[h];let p;const y=l[h];if(m.mode===Cn.TRIANGLES||m.mode===Cn.TRIANGLE_STRIP||m.mode===Cn.TRIANGLE_FAN||m.mode===void 0)p=r.isSkinnedMesh===!0?new lm(_,y):new ot(_,y),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===Cn.TRIANGLE_STRIP?p.geometry=qd(p.geometry,Af):m.mode===Cn.TRIANGLE_FAN&&(p.geometry=qd(p.geometry,Al));else if(m.mode===Cn.LINES)p=new mm(_,y);else if(m.mode===Cn.LINE_STRIP)p=new Ql(_,y);else if(m.mode===Cn.LINE_LOOP)p=new gm(_,y);else if(m.mode===Cn.POINTS)p=new _m(_,y);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&Y1(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),ti(p,r),m.extensions&&ss(s,p,m),t.assignFinalMaterial(p),u.push(p)}for(let h=0,g=u.length;h<g;h++)t.associations.set(u[h],{meshes:e,primitives:h});if(u.length===1)return r.extensions&&ss(s,u[0],r),u[0];const d=new It;r.extensions&&ss(s,d,r),t.associations.set(d,{meshes:e});for(let h=0,g=u.length;h<g;h++)d.add(u[h]);return d})}loadCamera(e){let t;const n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new cn(wi.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new ru(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),ti(t,n),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){const r=s.pop(),o=s,a=[],c=[];for(let l=0,f=o.length;l<f;l++){const u=o[l];if(u){a.push(u);const d=new Ze;r!==null&&d.fromArray(r.array,l*16),c.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Zl(a,c)})}loadAnimation(e){const t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],c=[],l=[],f=[];for(let u=0,d=s.channels.length;u<d;u++){const h=s.channels[u],g=s.samplers[h.sampler],_=h.target,m=_.node,p=s.parameters!==void 0?s.parameters[g.input]:g.input,y=s.parameters!==void 0?s.parameters[g.output]:g.output;_.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",y)),l.push(g),f.push(_))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(f)]).then(function(u){const d=u[0],h=u[1],g=u[2],_=u[3],m=u[4],p=[];for(let v=0,x=d.length;v<x;v++){const S=d[v],M=h[v],T=g[v],A=_[v],b=m[v];if(S===void 0)continue;S.updateMatrix&&S.updateMatrix();const w=n._createAnimationTracks(S,M,T,A,b);if(w)for(let R=0;R<w.length;R++)p.push(w[R])}const y=new Tm(r,void 0,p);return ti(y,s),y})}createNodeMesh(e){const t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){const o=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=s.weights.length;c<l;c++)a.morphTargetInfluences[c]=s.weights[c]}),o})}loadNode(e){const t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=s.children||[];for(let l=0,f=a.length;l<f;l++)o.push(n.getDependency("node",a[l]));const c=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),c]).then(function(l){const f=l[0],u=l[1],d=l[2];d!==null&&f.traverse(function(h){h.isSkinnedMesh&&h.bind(d,Z1)});for(let h=0,g=u.length;h<g;h++)f.add(u[h]);return f})}_loadNodeShallow(e){const t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],c=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(l){return s._getNodeRef(s.cameraCache,r.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let f;if(r.isBone===!0?f=new Vf:l.length>1?f=new It:l.length===1?f=l[0]:f=new xt,f!==l[0])for(let u=0,d=l.length;u<d;u++)f.add(l[u]);if(r.name&&(f.userData.name=r.name,f.name=o),ti(f,r),r.extensions&&ss(n,f,r),r.matrix!==void 0){const u=new Ze;u.fromArray(r.matrix),f.applyMatrix4(u)}else r.translation!==void 0&&f.position.fromArray(r.translation),r.rotation!==void 0&&f.quaternion.fromArray(r.rotation),r.scale!==void 0&&f.scale.fromArray(r.scale);if(!s.associations.has(f))s.associations.set(f,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){const u=s.associations.get(f);s.associations.set(f,{...u})}return s.associations.get(f).nodes=e,f}),this.nodeCache[e]}loadScene(e){const t=this.extensions,n=this.json.scenes[e],s=this,r=new It;n.name&&(r.name=s.createUniqueName(n.name)),ti(r,n),n.extensions&&ss(t,r,n);const o=n.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(s.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let f=0,u=c.length;f<u;f++)r.add(c[f]);const l=f=>{const u=new Map;for(const[d,h]of s.associations)(d instanceof In||d instanceof zt)&&u.set(d,h);return f.traverse(d=>{const h=s.associations.get(d);h!=null&&u.set(d,h)}),u};return s.associations=l(r),r})}_createAnimationTracks(e,t,n,s,r){const o=[],a=e.name?e.name:e.uuid,c=[];zi[r.path]===zi.weights?e.traverse(function(d){d.morphTargetInfluences&&c.push(d.name?d.name:d.uuid)}):c.push(a);let l;switch(zi[r.path]){case zi.weights:l=gr;break;case zi.rotation:l=_r;break;case zi.translation:case zi.scale:l=xr;break;default:n.itemSize===1?l=gr:l=xr;break}const f=s.interpolation!==void 0?X1[s.interpolation]:oo,u=this._getArrayFromAccessor(n);for(let d=0,h=c.length;d<h;d++){const g=new l(c[d]+"."+zi[r.path],t.array,u,f);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const n=Ul(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){const s=this instanceof _r?W1:lh;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function Q1(i,e,t){const n=e.attributes,s=new Ti;if(n.POSITION!==void 0){const a=t.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(s.set(new z(c[0],c[1],c[2]),new z(l[0],l[1],l[2])),a.normalized){const f=Ul(ar[a.componentType]);s.min.multiplyScalar(f),s.max.multiplyScalar(f)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const r=e.targets;if(r!==void 0){const a=new z,c=new z;for(let l=0,f=r.length;l<f;l++){const u=r[l];if(u.POSITION!==void 0){const d=t.json.accessors[u.POSITION],h=d.min,g=d.max;if(h!==void 0&&g!==void 0){if(c.setX(Math.max(Math.abs(h[0]),Math.abs(g[0]))),c.setY(Math.max(Math.abs(h[1]),Math.abs(g[1]))),c.setZ(Math.max(Math.abs(h[2]),Math.abs(g[2]))),d.normalized){const _=Ul(ar[d.componentType]);c.multiplyScalar(_)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}i.boundingBox=s;const o=new Nn;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function Jd(i,e,t){const n=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(c){i.setAttribute(a,c)})}for(const o in n){const a=Dl[o]||o.toLowerCase();a in i.attributes||s.push(r(n[o],a))}if(e.indices!==void 0&&!i.index){const o=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});s.push(o)}return dt.workingColorSpace!==un&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${dt.workingColorSpace}" not supported.`),ti(i,e),Q1(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?q1(i,e.targets,t):i})}let uh;function ey(){const i=new URL("./grip/glove.glb",document.baseURI);return uh??=new fu().loadAsync(i.href).then(({scene:e})=>{const t=e.getObjectByName("Glove").geometry,{position:n,normal:s}=t.attributes;return t.morphAttributes.normal=t.morphAttributes.position.map(r=>{const o=n.clone();for(let l=0;l<o.array.length;l++)o.array[l]+=r.array[l];const a=new pt().setIndex(t.index).setAttribute("position",o);a.computeVertexNormals();const c=a.attributes.normal;for(let l=0;l<c.array.length;l++)c.array[l]-=s.array[l];return c}),t})}const go=z,dh=new go(1.365,-.148,.651),ty=new go(.654,-.492,.599).normalize(),ny=new go(.34,-.25,.91).normalize(),{PI:ma,cos:iy,sin:Nl}=Math,{smoothstep:Uc}=wi;function sy(){const i=new dn({roughness:.68});return i.onBeforeCompile=e=>{e.vertexShader=`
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
    `)},i}function ry(){const i=[[-.217,.104,.143,0],[-.175,.215,.26,0],[-.117,.253,.329,1],[-.08,.278,.353,2],[-.04,.281,.358,3],[.027,.289,.347,3],[.038,.318,.361,0],[.052,.329,.367,1],[.068,.329,.367,2],[.075,.329,.367,3],[.09,.325,.36,3],[.245,.331,.362,3],[.267,.334,.367,2],[.284,.333,.367,1],[.298,.314,.353,0],[.32,.306,.345,0],[.339,.323,.364,1],[.4,.328,.366,2],[.408,.325,.36,2],[.42,.321,.355,0],[.442,.323,.356,1],[.48,.343,.369,2],[.54,.351,.378,3],[.62,.36,.388,3],[.675,.372,.401,2],[.736,.375,.404,2],[.83,.393,.417,3],[1.1,.435,.453,3],[1.48,.467,.492,3],[1.9,.485,.496,3],[2.29,.478,.484,3],[2.48,.454,.466,3],[2.68,.44,.467,3],[3.22,.5,.53,3],[4.2,.527,.57,3]],e=[],t=[],n=[],s=[],r=dh.clone(),o=64;for(let c=0;c<i.length;c++){const[l,f,u,d]=i[c],h=ny.clone().lerp(ty,Uc(l,-.2,.57)).normalize();r.addScaledVector(h,l-(c?i[c-1][0]:0));const g=h.clone().cross(new go(-.66,.52,.61)).normalize(),_=g.clone().cross(h).normalize();for(let m=0;m<=o;m++){const p=2*ma*(m/o-.5),y=Nl(p),v=iy(p),x=Uc(l,.43,.62)*(1-Uc(l,.64,1.15)),S=r.clone().addScaledVector(g,f*y*.964).addScaledVector(_,u*v*.937);S.addScaledVector(h,x*(.018*Nl(p*4+l*16)+.036*y)),e.push(...S.toArray()),t.push(m/o,l);const M=[.24,.52,.82,1][d];n.push(M,M,M);const T=c*(o+1)+m,A=T+o+1;m<o&&c<i.length-1&&s.push(T,T+1,A,T+1,A+1,A)}}const a=new pt;return a.setAttribute("position",new Ke(e,3)),a.setAttribute("uv",new Ke(t,2)),a.setAttribute("color",new Ke(n,3)),a.setIndex(s),a.computeVertexNormals(),a}function oy(){const i=document.createElement("canvas");i.width=1024,i.height=2048;const e=i.getContext("2d");e.scale(1,-1),e.translate(0,-2048),e.scale(1024,2048/4.6),e.translate(0,.3);const t="#132745",n="#09172b",s="#ffbe20",r="#00aeda",o="#ecf5ed";function a(u,d,h){e.fillStyle=h,e.fillRect(-.01,u,1.02,d-u)}a(-.3,4.3,t),a(-.11,-.064,r),a(.045,.29,n),a(.065,.08,s),a(.263,.287,s),a(.31,.45,n),a(.342,.391,o),a(.432,.63,"#1855a3"),a(.655,.713,r),a(.738,.762,o);for(let u=0;u<400;u++)e.fillStyle="#09172b49",e.fillRect(u/400,-.3,.001,.36),e.fillRect(u/400,.31,.001,.12);for(const u of[.093,.25]){e.fillStyle="#9dabca";for(let d=0;d<66;d++)e.fillRect(d/66,u,.01,.0035)}e.save(),e.translate(.5,.172),e.scale(1/1024,4.6/2048),e.fillStyle="#325480",e.beginPath(),e.roundRect(-97,-42,249,84,16),e.fill(),e.fillStyle=t,e.beginPath(),e.roundRect(-94,-39,243,78,13),e.fill(),e.fillStyle=s,e.beginPath(),e.ellipse(0,0,52,15,.23,0,2*ma),e.fill(),e.fillStyle="#fbfcf4",e.beginPath(),e.ellipse(0,-6,50,11,.23,0,2*ma),e.fill(),e.fillStyle=t,e.beginPath(),e.ellipse(3,-5,37,7,.23,0,2*ma),e.fill();for(let u=0;u<3;u++)e.fillStyle=u===0?s:r,e.setTransform(1,0,0,-1,590+u*20,1838),e.transform(1,0,.38,1,0,0),e.fillRect(-5,-21,10,42);e.restore();for(let u=0;u<8;u++)e.strokeStyle=u===3?r:"#214878",e.lineWidth=u===3?.02:.01,e.beginPath(),e.moveTo(u*.125,.77),e.lineTo(u*.125+.25,2.6),e.lineTo(u*.125+.18,4.4),e.stroke();const c=document.createElement("canvas");c.width=c.height=8;const l=c.getContext("2d");for(const u of[0,4])l.fillStyle="rgba(255,255,255,.38)",l.fillRect(u,u,2,3),l.fillStyle="rgba(0,0,0,.32)",l.fillRect(u+2,u,2,4);e.setTransform(1,0,0,1,0,0),e.globalCompositeOperation="overlay",e.fillStyle=e.createPattern(c,"repeat"),e.fillRect(0,0,1024,2048);const f=new Ss(i);return f.colorSpace=Tt,f.anisotropy=4,f.repeat.set(1,1/4.6),f.offset.set(0,.3/4.6),f}function ay(){const i=new It,e=new It;e.visible=!1,i.add(e);const t=new ke,n=new go,s=new sn;let r,o={},a=!1;ey().then(f=>{if(a)return;r=new ot(f.clone(),sy()),e.add(r);const u=new dn({map:oy(),vertexColors:!0,roughness:.79});u.onBeforeCompile=h=>{h.uniforms.wristTurn={value:t},h.uniforms.pivot={value:dh},h.vertexShader=`
        uniform vec2 wristTurn;
        uniform vec3 pivot;
      `+h.vertexShader.replace("#include <beginnormal_vertex>",`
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
        `)};const d=new ot(ry(),u);e.add(d),e.visible=!0,c(o)}).catch(f=>{uh=null,a||console.warn("Could not initialize the throwing glove.",f)});function c(f={}){if(o=f,!r)return;const{type:u,open:d=0,draw:h=0,snap:g=0,time:_=0,reduced:m=!1}=f;n.set(0,1,0).applyQuaternion(s.copy(i.quaternion).invert());const p=Math.atan2(n.x,n.y),y=m?0:h*(1-g);t.set(-p*.55+(m?0:.012*Nl(_*2.8)-d*.13),y*(u==="forehand"?.16:-.21));const{morphTargetInfluences:v}=r;v[0]=u==="forehand"?1-d:0,v[1]=u==="putt"||u==="approach"?1-d:0,v[2]=d}function l(){a=!0,i.traverse(f=>{f.geometry?.dispose(),f.material?.map?.dispose(),f.material?.dispose()}),i.removeFromParent()}return{group:i,update:c,dispose:l}}const{clamp:Hr,smoothstep:Vr}=wi,{sin:Rt,cos:En,PI:ls}=Math,rs=2*ls,An=z,Nc=0,Qd=1,ef=2,na=3,tf=4,ia=5,nf=6,wa=192,Ks={grass:[3695654,6393120,12376149,13559388,5275445],soil:[5455650,5850409,9859656],leaves:[3570483,5870648,9352759,15053124],wood:[11498561,12487238,7421211],sand:[14002286,16769186,16176289,11305809],snow:[15135999,16383999,13231871],ice:[9559513,13236479,15990783],water:[8379622,13827327,16449535]},sa=new Te(15399679),fh={speed:new Te(16741147),glide:new Te(8775935),turn:new Te(15703807),wind:new Te(8060895)},cy=Object.keys(fh);function ly(){const i=new Jf;i.setAttribute("position",new Ke([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),i.setIndex([0,1,2,0,2,3]),i.instanceCount=0;const e=c=>{const l=new mr(new Float32Array(wa*4),4);return i.setAttribute(c,l.setUsage(Yn)),l},t=e("anchor"),n=e("wing"),s=e("rise"),r=e("tint"),o=new Mn({transparent:!0,depthWrite:!1,side:Ft,forceSinglePass:!0,vertexShader:`
      attribute vec4 anchor, wing, rise, tint;
      varying vec2 uvLocal;
      varying float kind, seed, age, lift;
      varying vec4 shade;
      void main(){
        uvLocal = position.xy;
        kind = anchor.w;
        seed = wing.w;
        age = rise.w;
        shade = tint;
        vec3 p = anchor.xyz + position.x * wing.xyz + position.y * rise.xyz;
        lift = p.y - anchor.y;
        vec4 view = viewMatrix * vec4(p, 1.);
        shade.a *= smoothstep(.28, .82, -view.z);
        gl_Position = projectionMatrix * view;
      }`,fragmentShader:`
      varying vec2 uvLocal;
      varying float kind, seed, age, lift;
      varying vec4 shade;
      float hash(vec2 p) {
        vec3 q = fract(vec3(p.xyx) * vec3(.1031,.11369,.13787));
        q += dot(q, q.yzx + 19.19);
        return fract((q.x + q.y) * q.z);
      }
      float noise(vec2 p) {
        vec2 a = floor(p), f = fract(p);
        f = f * f * (3. - 2. * f);
        return mix(mix(hash(a),hash(a+vec2(1.,0.)),f.x),
                   mix(hash(a+vec2(0.,1.)),hash(a+vec2(1.,1.)),f.x),f.y);
      }
      void main(){
        vec2 p = uvLocal;
        vec3 rgb = shade.rgb;
        float alpha = shade.a;
        float r = dot(p,p);
        if (kind < .5) {
          // Facets of an irregular chip of soil, ice or bark.
          float edge = max(dot(abs(p),vec2(.7,.5)),abs(p.x-.4*p.y));
          alpha *= 1. - smoothstep(.75,.94,edge);
          rgb *= p.x + .5*p.y > -.1 ? 1.04 : .58;
        } else if(kind < 2.5) {
          float x = p.x + (.28+seed*.21) * p.y*p.y - .2;
          float width = kind < 1.5 ? (.52-.38*p.y) : .86*(1.-p.y*p.y) + .05*sin(p.y*22.);
          alpha *= 1.-smoothstep(width-.13,width+.04,abs(x));
          rgb *= .85 + .27 * sign(x) + .12*p.y + .32*(1.-smoothstep(0.,.09,abs(x)));
        } else if (kind < 3.5) {
          vec2 q = p*2.2 + vec2(seed*93., seed*26.-age*.7);
          float billow = .58*noise(q)+.29*noise(q*2.3)+.13*noise(q*5.);
          alpha *= smoothstep(.16,.8,billow) * (1.-smoothstep(.01,.92,r));
          alpha *= smoothstep(-.14,.01,lift);
          rgb *= 1.+.28*p.y+.42*(billow-.5);
        } else if (kind < 4.5) {
          alpha *= 1.-smoothstep(.45,1.,r);
          rgb *= .68 + .65*r;
          rgb += .94*(1.-smoothstep(.02,.34,length(p-vec2(.31,.3))));
        } else if (kind < 5.5) {
          vec2 a = abs(p);
          float ray = min(a.x, a.y);
          alpha *= (1.-smoothstep(.0,1.,r)) * min(1.,exp(-9.*r)+.87*exp(-30.*ray));
        } else {
          float grain = noise(p * vec2(6.,9.)+seed*11.);
          alpha *= (1.-smoothstep(.05,.97,r)) * (.35+.95*grain);
        }
        gl_FragColor = vec4(rgb,alpha);
        #include <colorspace_fragment>
      }`}),a=new ot(i,o);return a.name="Surface response",a.frustumCulled=a.visible=!1,a.renderOrder=5,{mesh:a,begin(){i.instanceCount=0},add(c,l,f,u,d,h){if(i.instanceCount>=wa)return;const g=i.instanceCount++;t.setXYZW(g,l.x,l.y,l.z,c.kind),n.setXYZW(g,f.x,f.y,f.z,c.seed),s.setXYZW(g,u.x,u.y,u.z,d),r.setXYZW(g,c.color.r,c.color.g,c.color.b,h)},end(){a.visible=i.instanceCount>0,a.visible&&(t.needsUpdate=n.needsUpdate=s.needsUpdate=r.needsUpdate=!0)}}}function uy(){const i=new pt,e=new Ct(new Float32Array(480*9),3).setUsage(Yn),t=new Ct(new Float32Array(480*12),4).setUsage(Yn),n=new Ct(new Uint16Array(480*12),1).setUsage(Yn);i.setIndex(n),i.setAttribute("position",e),i.setAttribute("color",t);const s=new ot(i,new Yt({transparent:!0,side:Ft,depthWrite:!1,vertexColors:!0,forceSinglePass:!0}));s.name="Edge vortices and spray",s.frustumCulled=s.visible=!1,s.renderOrder=4;let r,o;return{mesh:s,begin(){r=o=0},point(a,c,l,f,u){if(!(r+3>e.count)){if(!a)for(let d=r;d<r+2;d++){const h=n.array;h[o++]=d-3,h[o++]=d,h[o++]=d-2,h[o++]=d-2,h[o++]=d,h[o++]=d+1}for(let d=-1;d<=1;d++)e.setXYZ(r,c.x+l.x*d,c.y+l.y*d,c.z+l.z*d),t.setXYZW(r,f.r,f.g,f.b,d===0?u:0),r++}},end(){s.visible=o>0,s.visible&&(i.setDrawRange(0,o),e.needsUpdate=t.needsUpdate=n.needsUpdate=!0)}}}function dy(i,e,t,n){const s=ly(),r=uy();i.add(s.mesh,r.mesh);const o=Array.from({length:wa},()=>({born:-100,life:0,origin:new An,velocity:new An,color:new Te})),a=new An,c=new An,l=new An,f=new An,u=new An,d=new An,h=new An,g=new An,_=new An,m=new An(e.weather.wind.x,0,-e.weather.wind.z),p=["rain","hurricane"].includes(e.weather.type),y=e.hazards.filter(G=>G.type==="water");let v,x,S,M,T,A,b,w,R,D;function L(G,K,oe,_e,de,H,V,ie,fe){const re=o[T++%wa];return re.kind=G,re.origin.set(K.x,K.y,-K.z),re.velocity.set(0,0,0),re.born=_e,re.color.setHex(de),re.width=H,re.length=V,re.seed=oe(),re.alpha=ie,re.life=fe,re.gravity=9.81,re.drag=1,re}function N(G){if(!G.pos||!G.vel||!G.material)return;const{material:K,time:oe,pos:_e,vel:de}=G;if(K==="ravine"||K==="out"||K==="recovery"||oe===R?.time&&K===R.material)return;R=G;const H=Hr(G.strength??.6,.08,1),V=gs((e.seed^Math.round(oe*1e4))>>>0),ie=Z=>Z[Math.floor(V()*Z.length)],fe=Z=>Math.round(Z*x*(.54+.46*H));if(K==="chain"||K==="steel"){if(t.reduced)return;if(G.type==="chains"){const Z=fe(34);for(let Y=0;Y<Z;Y++){const we=rs*(Y+V()*.44)/Z,Ve=1.6+V()*2.3,ze=Y%3===0,P=ze?.048+V()*.042:.019+V()*.013,E=L(ze?ia:Nc,_e,V,oe+V()*.12,ie([16768057,16774601,16756008,7471063]),P,ze?P:P*1.6,1,.55+V()*.5);E.velocity.set(En(we)*Ve,1.5+V()*2.5,Rt(we)*Ve*.62),E.drag=2,E.gravity=ze?2.9:4.7}}for(let Z=0;Z<fe(K==="chain"?6:3);Z++){const Y=(Z===0?.12:.032+.042*V())*(.73+.37*H),we=L(ia,_e,V,oe+Z*.032,16775385,Y,Y,.95,.19);if(Z>0){const Ve=V()*rs;we.origin.x+=En(Ve)*.17,we.origin.z+=Rt(Ve)*.17,we.origin.y+=(V()-.5)*.32}we.gravity=0}return}const re=K==="water",Ie=K==="wood",He=K==="grass",I=K==="snow"||K==="sand";!re&&!Ie&&(b=K,_.set(_e.x,0,_e.z)),re&&(w=G);const ce=Ks[K]||Ks.soil,be=fe(re?135:Ie?27:I?35:23);for(let Z=0;Z<be;Z++){const Y=V()*rs,we=(.5+H)*(.2+.8*V()),Ve=re||p&&He&&Z%3===0,ze=Ie&&Z%3===0,P=He&&!Ve&&Z%3!==0,E=ze?ef:P?Qd:Ve?tf:Nc,$=ie(ze?Ks.leaves:Ve?Ks.water:He&&!P?Ks.soil:ce),ee=(ze?.042:P?.011:Ve?.009:.013)*(.43+V()),ue=we*(re?2.4:Ie?2.2:1.7),J=L(E,_e,V,oe,$,ee,ee*(P?3.8:ze?1.8:1.15),.95,.45+.45*V()),Ae=re?.095:Ie?.025:.145;J.velocity.set(de.x*Ae+En(Y)*ue,(re?3.9:2.4)*we*(.45+.6*V())+.35,-de.z*Ae+Rt(Y)*ue),J.origin.y+=.03,ze&&(J.life=1.65,J.gravity=2.3,J.origin.y+=.35+V()*.43,J.velocity.y*=.3,J.velocity.addScaledVector(m,.2)),Ve&&(J.drag=.65)}const he=re?13366783:Ie?15258001:K==="sand"?16768425:I||K==="ice"?16121343:13942919,Se=I?.27:re?.21:p?.08:Ie?.19:.17;for(let Z=0;Z<fe(I||re?14:6);Z++){const Y=(I?.47:.35)*(.47+H*.5)*(.75+V()*.65),we=L(na,_e,V,oe,he,Y,Y*.82,Se,.35+V()*.56);we.gravity=0,we.drag=3,we.velocity.set(de.x*.1+V()*2-1,.25+V()*1.3,-de.z*.1+V()*2-1),we.velocity.addScaledVector(m,.22)}if(re)for(let Z=0;Z<fe(36);Z++){const Y=Z*2.39996+V()*.24,we=.105+V()*.09,Ve=L(na,_e,V,oe,16056319,we,we*.68,.61,.42+V()*.31),ze=(1.35+V()*1.25)*(.6+.45*H);Ve.gravity=1.9,Ve.drag=2.6,Ve.velocity.set(Rt(Y)*ze,.4+.48*V(),En(Y)*ze)}}function U(G){if(!b||t.reduced)return;const{x:K,z:oe}=G.pos;if(!G.grounded||G.surface==="water"||G.penalty){_.set(K,0,oe);return}const _e=K-_.x,de=oe-_.z,H=Math.hypot(_e,de);if(H<.095)return;const V=Math.min(10,Math.ceil(H/.13)),ie=gs(e.seed^G.tick),fe=G.surface||b,re=fe==="ice"?15400959:fe==="snow"?7641797:fe==="grass"?3758366:8672050;for(let Ie=1;Ie<=V;Ie++){const He=_.x+_e*Ie/V,I=_.z+de*Ie/V,ce={x:He,y:Mt(e,He,I)+.014,z:I};L(nf,ce,ie,S,re,(G.rolling?.034:.098)*(.9+.3*ie()),.17,.22,.95).velocity.set(_e/H,0,-de/H),ie()<x*.73&&fe!=="ice"&&L(fe==="grass"?Qd:Nc,ce,ie,S,Ks[fe]?.[0]??6308642,.007,.019,.79,.25).velocity.set(ie()-.5,ie()*.95+.23,ie()-.5)}_.set(K,0,oe)}function F(G){h.setFromMatrixColumn(G.matrixWorld,0),g.setFromMatrixColumn(G.matrixWorld,1);for(const K of o){const oe=S-K.born;if(oe<0||oe>=K.life)continue;const _e=oe/K.life,de=K.seed*rs+oe*(K.seed-.5)*26;let H=K.alpha*(1-Vr(_e,.45,1));if(d.copy(K.origin),K.kind===nf){u.copy(K.velocity),f.set(-u.z,0,u.x);for(const V of[f,u])V.y=(Mt(e,d.x+.1*V.x,-d.z-.1*V.z)-Mt(e,d.x-.1*V.x,-d.z+.1*V.z))*5;f.multiplyScalar(K.width),u.multiplyScalar(K.length)}else{const V=Math.exp(-K.drag*oe);if(d.addScaledVector(K.velocity,(1-V)/K.drag),d.y-=K.gravity*.5*oe*oe,K.kind!==na&&K.kind!==ia&&d.y<Mt(e,d.x,-d.z))continue;let ie=K.width,fe=K.length,re=de;K.kind===tf?(c.copy(K.velocity).multiplyScalar(V),c.y-=K.gravity*oe,re=Math.atan2(-c.dot(h),c.dot(g)),fe+=.003*c.length()):K.kind===na?(re=K.seed*rs+_e*.45,ie*=.46+_e,fe*=.46+_e,H*=1-_e):K.kind===ia?(re=.28,H*=Rt(ls*_e),ie*=.55+.5*Rt(ls*_e)):(ie*=.23+.77*Math.abs(Rt(de*1.39)),K.kind===ef&&(d.x+=.18*oe*Rt(de))),f.copy(h).multiplyScalar(En(re)*ie).addScaledVector(g,Rt(re)*ie),u.copy(g).multiplyScalar(En(re)*fe).addScaledVector(h,-Rt(re)*fe)}s.add(K,d,f,u,_e,H)}}function X(){const G=S-w.time;if(G>1.53)return;const K=w.pos,oe=.59+.41*Hr(w.strength??1,0,1);for(let _e=0;_e<3;_e++){const de=G-.115*_e;if(de<0||de>=1.3)continue;const H=.14+oe*de*(1.93-de*.48);for(let V=0;V<=72;V++){const ie=rs*V/72,fe=En(ie),re=Rt(ie),Ie=H*(1+.022*Rt(7*ie+de*11)+.012*Rt(17*ie-de*9));d.set(K.x+fe*Ie,0,-K.z+re*Ie),d.y=Mt(e,d.x,-d.z)+.026;let He=y.length?0:1;for(const I of y){const ce=(d.x-I.x)**2+(d.z+I.z)**2;He=Math.max(He,1-Vr(ce,(I.r*.86)**2,I.r**2))}f.set(fe,0,re).multiplyScalar(.021+.032*de),r.point(V===0,d,f,sa,He*(.7-_e*.15+.1*Rt(14*ie+de*8))*(1-Vr(de,.08,1.3)))}}if(!(G>.34||t.reduced))for(let _e=0;_e<=176;_e++){const de=rs*_e/176,H=En(de),V=Rt(de),ie=.09+G*oe*(1.5+.18*Rt(de*7)+.24*En(de*17))+.022*En(de*32),fe=.19*oe*Rt(ls*G/.34)*(.61+.19*Rt(de*11)+.24*Rt(29*de+.3)+.13*Rt(de*47));d.set(K.x+H*ie,0,-K.z+V*ie),d.y=Mt(e,d.x,-d.z)+.023+fe,f.set(.088*H,fe,.088*V),r.point(_e===0,d,f,sa,.45*(1-G/.34))}}function O(G,K,oe){if(G.landed||G.done||t.reduced||!K?.visible)return;const _e=G.airspeed??Math.hypot(G.vel.x,G.vel.y,G.vel.z),de=n==="frenzy"&&cy.find(I=>G.active[I]>0),H=fh[de]||sa,V=1-Vr(G.time,.05,.49),ie=Vr(_e,7,22)*(.64+.24*V+(de?.35:0))*x;if(ie<.03||G.time<=0)return;const fe=K.scale.x,re=K.position,Ie=Math.min(_e*G.time,oe.position.distanceTo(re)*.67,_e*.108),He=Math.abs(G.spinRate);c.set(G.vel.x,G.vel.y,-G.vel.z).normalize(),a.set(0,1,0).applyQuaternion(K.quaternion),l.crossVectors(c,a).normalize(),a.crossVectors(l,c).normalize();for(const I of[-1,1]){const ce=t.quality==="low"?1:2;for(let be=0;be<ce;be++){const he=-G.time*8+I*.7+be*ls,Se=be?sa:H,Z=be?.004:de?.019:.011;for(let Y=0;Y<=24;Y++){const we=Y/24,Ve=he+we*He*.115,ze=we*(.034+.058*ie),P=fe*(1+.36*we)+En(Ve)*ze;d.copy(re).addScaledVector(c,-we*Ie).addScaledVector(l,P*I).addScaledVector(a,ze*Rt(Ve)-.09*we*we),u.subVectors(d,oe.position),f.crossVectors(u,c).normalize().multiplyScalar(Z*(1+.4*we)),r.point(Y===0,d,f,Se,ie*(be?.57:1)*(1-we)**1.12)}}for(let be=0;be<=20;be++){const he=be/20,Se=G.spin*.125+(I===1?ls:0)+he*1.52;f.copy(l).multiplyScalar(En(Se)).addScaledVector(c,Rt(Se)),d.copy(re).addScaledVector(f,fe*1.055).addScaledVector(a,fe*.038),f.multiplyScalar(fe*.076).addScaledVector(a,fe*.042),r.point(be===0,d,f,H,Rt(ls*he)*ie*Hr(He/65,0,1))}}}function ne(G,K,oe,_e){if(s.begin(),r.begin(),(oe!==v||oe&&oe.time<D)&&(v=oe,M=T=A=0,R=b=w=null,o.forEach(H=>H.life=0)),D=oe?.time,x=(t.quality==="low"?.53:t.quality==="medium"?.78:1)*Hr(t.particles??1,0,1)*(t.reduced?.28:1),oe&&x>0){for(S=oe.time+M,oe.done&&(M+=Hr(K,0,.125));A<oe.events.length;)N(oe.events[A++]);U(oe),F(G),w&&X(),O(oe,_e,G)}s.end(),r.end()}function j(){for(const G of[s.mesh,r.mesh])i.remove(G),G.geometry.dispose(),G.material.dispose()}return{update:ne,dispose:j}}const fy={Leaves_NormalTree:[.16,7912244],Leaves_TwistedTree:[.16,8496709],Leaves_Pine:[.08,2656354],Leaves:[.2,8697652],Flowers:[.36,16751683],Grass:[.77,9686080],Rocks:[.09,10920590],PathRocks:[.11,9927514]},hh=`
  varying vec2 vShaft;
  float sunbreak(vec2 p) {
    vec2 twist = sin(p.yx*3.7+p.xy*2.2);
    vec2 wave = sin(p*12.5+twist*2.4);
    return .45*(wave.x+wave.y)+.23*sin(21.*p.x-12.*p.y);
  }
`;function hy(){const i=new qf({depthPacking:Rf});return i.onBeforeCompile=e=>{e.vertexShader=`varying vec2 vShaft;
`+e.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
       vec3 local = (instanceMatrix * vec4(position,1.)).xyz;
       vShaft = local.xz + vec2(.74,.36)*local.y/.84;`),e.fragmentShader=hh+e.fragmentShader.replace("#include <alphatest_fragment>",`#include <alphatest_fragment>
       if(sunbreak(vShaft)>.54) discard;`)},i}function py(i,e,t,{wind:n,reduced:s,clock:r,snow:o,overcast:a=0,discView:c}){const l=i.name.startsWith("Leaves"),f=i.name.includes("Rocks"),u=!s&&r&&n&&!f,d=o&&(l||f),h=i.name.startsWith("Bark");i.map&&(i.map.anisotropy=2),i.onBeforeCompile=g=>{if(u&&(g.uniforms.canopyTime=r,g.uniforms.breeze={value:new ke(n.x+1.1,-.33-n.z).clampLength(0,9).multiplyScalar(e?.0038:.029)},g.vertexShader=`uniform float canopyTime; uniform vec2 breeze;
`+g.vertexShader.replace("#include <project_vertex>",`
          vec4 plant = instanceMatrix * vec4(transformed, 1.);
          vec3 root = instanceMatrix[3].xyz;
          float bend = smoothstep(-.86, .82, transformed.y);
          float pulse = sin(1.86 * canopyTime + dot(root.xz, vec2(.25,.36)));
          float flutter = sin(4.96 * canopyTime + dot(plant.xyz,vec3(1.5,1.9,.6)));
          plant.xz += breeze * bend * (.46 + .54 * pulse + .13 * flutter) * length(instanceMatrix[1].xyz);
          vec4 mvPosition = modelViewMatrix * plant;
          gl_Position = projectionMatrix * mvPosition;
        `)),t&&(g.uniforms.baseLuma={value:t[0]},g.fragmentShader=`uniform float baseLuma;
`+g.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
         float luma = dot(diffuseColor.rgb, vec3(.213, .715, .072));
         diffuseColor.rgb = vec3(.09 + .91 * min(luma / baseLuma, 2.1));`)),l||h||f){const _=`varying vec3 vWood;
`,m=e&&!o;g.vertexShader=_+(m?`varying vec2 vShaft;
`:"")+g.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
        vec3 local = (instanceMatrix * vec4(position,1.)).xyz;
        ${m?"vShaft = local.xz + vec2(.74,.36)*local.y/.84;":""}
        float sunlit = smoothstep(-.42,1.13,position.y - position.x*.42);
        float fleck = dot(sin(local * vec3(2.5,3.7,2.15)), vec3(.31,.24,.45));
        vWood=vec3(sunlit,fleck,position.y);`),g.uniforms.woodLight={value:1-a},g.fragmentShader=_+(m?hh:"")+`uniform float woodLight;
`+g.fragmentShader.replace("#include <opaque_fragment>",`
          float lightMask=smoothstep(-.36,.8,vWood.y);
          float shafts=${m?"smoothstep(.22,.69,sunbreak(vShaft))*woodLight":"0."};
          ${l?`
            float leafHeight = clamp(.18 + .82*vWood.x + .22*vWood.y,0.,1.);
            vec3 back = normalize((viewMatrix*vec4(-.74,.84,-.36,0.)).xyz);
            float transmission=pow(max(0.,dot(back,-normalize(vViewPosition))),3.);
            float glint = pow(max(0.,dot(normal.xy, back.xy)),3.);
            float edge = pow(1. - max(0.,dot(normal,normalize(vViewPosition))),3.);
            vec3 warm=vec3(1.28,1.22,.75);
            outgoingLight *= mix(vec3(.54,.74,.99),warm,leafHeight);
            outgoingLight += diffuseColor.rgb * vec3(.88,.77,.32)*shafts*(.45+.55*lightMask);
            outgoingLight += diffuseColor.rgb * vec3(1.65,1.,.37) * woodLight *
              (.45*transmission + .1*edge + glint*.22) * (.3 + .7*lightMask);
          `:h?`
            outgoingLight *= mix(vec3(.59,.71,.81),vec3(1.18,1.12,.83),lightMask);
            outgoingLight += vec3(.025,.012,.006)*(.54+lightMask+2.8*shafts);
          `:`
            outgoingLight *= mix(vec3(.59,.69,.81),vec3(1.12,1.09,.94),smoothstep(-.76,.55,vWood.z));
          `}
        #include <opaque_fragment>`)}if(d){const _=`varying float drift;
`;g.vertexShader=_+g.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
         drift = normal.y + .23 * position.y - .28 * length(position.xz);`),g.fragmentShader=_+g.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
         float powder = smoothstep(.66, .76, drift);
         diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.81,.95,1.), powder);`)}e&&(g.uniforms.discView=c??{value:[0,0,0]},g.fragmentShader=`uniform vec3 discView;
`+g.fragmentShader.replace("#include <alphatest_fragment>",`#include <alphatest_fragment>
         float along=clamp(dot(vViewPosition,discView)/max(.01,dot(discView,discView)),0.,1.);
         float clearance=distance(vViewPosition,discView*along);
         float coverage = min(smoothstep(.64, 3.3, length(vViewPosition)),smoothstep(.28,1.36,clearance));
         float dither = fract(52.982 * fract(dot(gl_FragCoord.xy, vec2(.06711,.00584))));
         if (coverage <= dither) discard;`))},i.customProgramCacheKey=()=>`nature-${e}-${l}-${f}-${h}-${!!t}-${!!u}-${!!d}-${!!o}`}function my(i,e,t,n){const{geometry:s,material:r}=i,o=new Ai({name:r.name,color:r.color,map:r.map,alphaTest:r.alphaTest,side:r.side,vertexColors:r.vertexColors}),a=fy[o.name],c=e.startsWith("tree_"),l=e.startsWith("flower_")?o.name==="Flowers":o.name!=="Flowers",f=s.getAttribute("color");if(f&&o.name!=="Flowers"){const _=o.name==="Grass"?.59:c?.22:.43;for(let m=0;m<f.count;m++){const p=_+(1-_)*f.getX(m);f.setXYZ(m,p,p,p)}}py(o,c,a,n);const u=new Kn(s,o,t.length);!n.low&&!n.snow&&c&&o.name.startsWith("Leaves")&&(u.customDepthMaterial=hy()),u.castShadow=!n.low&&(c||e==="bush_common"||e.startsWith("rock_")||e==="bush_flowering"),u.receiveShadow=!n.low,u.name=`${e}/${o.name}`;const d=new Ze,h=new Ze,g=new Te;if(t.forEach(({x:_,y:m,z:p,sx:y=1,sy:v=y,sz:x=y,angle:S=0,color:M},T)=>{h.makeScale(y,v,x).premultiply(d.makeRotationY(S)),h.setPosition(_,m,p).multiply(i.matrixWorld),u.setMatrixAt(T,h),a&&u.setColorAt(T,g.set(l&&M!=null?M:a[1]))}),n.cull){const _=e.startsWith("bush_")||e.startsWith("rock_")?49:22,m=c?n.treeRadius:_*(n.low?.65:1),p=u.instanceMatrix.array.slice(),y=u.instanceColor?.array.slice();u.computeBoundingSphere(),n.cull.push(({x:v,z:x},S,M)=>{let T=0;for(let A=0;A<t.length;A++){const b=t[A],w=b.x-v,R=b.z-x,D=w*w+R*R;if(!b.interactive&&D>m*m)continue;const L=c?17:u.castShadow?6:3;w*S.x+R*S.z+L<Math.sqrt(D)*M||(u.instanceMatrix.array.set(p.subarray(16*A,16*A+16),16*T),y&&u.instanceColor.array.set(y.subarray(3*A,3*A+3),3*T),++T)}u.count=T,u.instanceMatrix.needsUpdate=!0,y&&(u.instanceColor.needsUpdate=!0)})}return u}function sf(i){const{geometry:e,material:t}=i;i.customDepthMaterial?.dispose(),e.dispose(),t.map?.dispose(),t.map?.image?.close?.(),t.dispose()}function gy(i,e,t={}){const n=new AbortController,s=new fu,r=[],o=new Map;for(const c of e)o.has(c.name)||o.set(c.name,[]),o.get(c.name).push(c);async function a(c,l){const{signal:f}=n;try{const u=await fetch(`./nature/${c}.glb`,{signal:f});if(!u.ok)throw new Error(`HTTP ${u.status}`);const{scene:d}=await s.parseAsync(await u.arrayBuffer(),"");d.updateMatrixWorld(),d.traverse(h=>{if(!h.isMesh)return;if(f.aborted)return sf(h);const g=my(h,c,l,t);r.push(g),i.add(g)})}catch(u){f.aborted||console.warn(`Could not load scenery model ${c}`,u)}}for(const[c,l]of o)a(c,l);return()=>{n.abort();for(const c of r)c.removeFromParent(),c.dispose(),sf(c);r.length=0}}const _y=[["meadow",25293,11330530,.23],["woodland",4100813,10802903,.25],["canyon",2376359,16234906,.19],["glacier",823001,11524849,.255],["tempest",4602e3,9800382,.235]],rf=`
  uniform sampler2D skyMap;
  uniform sampler2D skyDeck;
  uniform vec3 skyZenith, skyFog;
  uniform vec2 skyOrigin, skyDrift;
  uniform float skyCover, skyVisibility, skyLoaded;
  uniform vec3 skyTint;
  vec3 skyRadiance(vec3 dir) {
    float az = atan(dir.x, -dir.z + 1.e-7);
    float h = asin(clamp(dir.y, -1., 1.));
    float longitude = az * 0.47746483 + skyOrigin.x;
    float u = fract(longitude + .05) - .05;
    float v = h * 1.68 + skyOrigin.y;
    // Use derivatives of the continuous angular coordinates. Implicit LOD
    // would pick the coarsest mip at the azimuth seam and leave a dark line.
    vec2 d = vec2(longitude * .91, v);
    vec2 dx = dFdx(d), dy = dFdy(d);
    dx.x -= round(dx.x / 2.73) * 2.73;
    dy.x -= round(dy.x / 2.73) * 2.73;
    vec2 uv = vec2(.045 + u * .91, v);
    vec3 col = textureGrad(skyMap, uv, dx, dy).rgb;
    if (u < .05) {
      vec3 right = textureGrad(skyMap, uv + vec2(.91, 0.), dx, dy).rgb;
      col = mix(right, col, smoothstep(-.05,.05,u));
    }
    vec3 high = skyZenith * (1.08 - .56 * smoothstep(.34, 1.44, h));
    float highBlend = smoothstep(.84,1.,v);
    vec3 gradient = mix(skyFog, high, smoothstep(-.1, .45, h));
    col = mix(gradient, mix(col, high, highBlend), skyLoaded);
    float sun = max(0.,dot(dir, normalize(vec3(-.74, .84, -.36))));
    // Stereographic projection keeps the cloud deck continuous over the poles.
    mat2 spin = mat2(skyDrift.x, -skyDrift.y, skyDrift.y, skyDrift.x);
    vec2 deckUv = .5 + spin * vec2(dir.x,-dir.z) * .62 / (1. + max(.26,dir.y));
    vec3 cloud = texture(skyDeck, deckUv).rgb;
    // Key the blue gaps by their missing red channel. Preserve the light
    // underneath where the two banks first overlap, avoiding dark fringes.
    float cover = smoothstep(.31,.54,h) * smoothstep(.05,.245,cloud.r);
    vec3 billow = cloud * skyTint;
    col = mix(col, mix(max(col,billow),billow,smoothstep(.34,.53,h)),cover);
    col += vec3(1., .84, .61) * (.095 * pow(sun, 6.) + .45 * pow(sun, 48.) +
                              2. * pow(sun, 720.) + 1.8 * smoothstep(.99974,.99994,sun)) *
                              (1. - cover)*(1.-skyCover);
    float gray = dot(col, vec3(.2126, .7152, .0722));
    vec3 rain = vec3(.75,.86,1.) * (.06 + gray * .31) + col * .11;
    col = mix(col, rain, skyCover);
    float banks = mix(1.,.32, smoothstep(-.06,.24,h));
    float fog = .5*(1.-smoothstep(-.03,.065,h))+.5*(1.-smoothstep(-.055,.19,h)) + skyVisibility*banks;
    return mix(col, skyFog, clamp(max(fog, 1. - smoothstep(.0,.09,v)),0.,1.));
  }
`;function xy(i,e,t,n,s=0){const[r,o,a,c]=_y[e.world],l=["snow","blizzard"].includes(e.weather.type),f=e.world===4,d=.27+.56*(((Math.imul(e.seed,17033)>>>0)/4294967296+.618034*e.index)%1),h=e.weather.wind,g=(h.x<0?-1:1)*(.002+Math.hypot(h.x,h.z)*8e-4);let _=(d-.5)*1.6+e.world*.73;const m={skyMap:{value:null},skyDeck:{value:null},skyDrift:{value:new ke(Math.cos(_),Math.sin(_))},skyTint:{value:new Te(f?12624625:e.world===2?16761018:16777215)},skyLoaded:{value:0},skyOrigin:{value:new ke(d,c)},skyZenith:{value:new Te(o)},skyFog:{value:new Te(a).lerp(new Te(9734573),s*.72)},skyCover:{value:s*(l?.38:f?.33:.98)},skyVisibility:{value:s*(l?.9:.43)}},p=new bi(2,2,2),y=new Mn({side:nn,depthWrite:!1,uniforms:m,vertexShader:`
      varying vec3 direction;
      void main(){
        direction=position;
        vec4 clip=projectionMatrix * vec4(mat3(viewMatrix)*position,1.);
        gl_Position=clip.xyww;
      }`,fragmentShader:`
      ${rf}
      varying vec3 direction;
      void main(){
        gl_FragColor=vec4(skyRadiance(normalize(direction)),1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}),v=new ot(p,y);v.frustumCulled=!1,v.renderOrder=100,i.add(v);let x=!1;const S="./",M=new Ua,T=M.load(S+"skies/"+r+".webp",b=>{if(x)return b.dispose();m.skyMap.value=b,m.skyLoaded.value=1},void 0,()=>{});T.colorSpace=Tt;const A=t.quality==="low"?null:M.load(S+"skies/cirrus.webp",b=>{if(x)return b.dispose();m.skyDeck.value=b});return A&&(A.colorSpace=Tt),{uniforms:m,skyGLSL:rf,update(b,w=1/60){m.skyOrigin.y=c+b.position.y*.0016,A&&!t.reduced&&(_+=w*g,m.skyDrift.value.set(Math.cos(_),Math.sin(_)))},dispose(){x=!0,v.removeFromParent(),T.dispose(),A?.dispose(),y.dispose(),p.dispose()}}}const $i=Math.PI*2,{sin:vn,cos:Gn,abs:ph,max:ra,min:Fl}=Math,fs=(i,e,t)=>new Te(i).lerp(new Te(e),t);let os;function vy(){if(!os){let c=function(l,f,u,d){const h=u*f/256,g=d*f/256,_=Math.floor(h),m=Math.floor(g),p=h-_,y=g-m,v=_,x=(_+1)%f,S=m*f,M=(m+1)%f*f,T=p*p*(3-2*p),A=y*y*(3-2*y);return((1-T)*l[S+v]+T*l[S+x])*(1-A)+((1-T)*l[M+v]+T*l[M+x])*A};const t=gs(1214610017);os=new Uint8Array(256*256*4);const n=l=>Float32Array.from({length:l*l},t),s=n(16),r=n(64),o=n(8),a=n(8);for(let l=0;l<256*256;l++){const f=l%256,u=l/256|0,d=f*8/256,h=u*8/256;let g=10,_=10;for(let m=Math.floor(d)-1;m<=Math.floor(d)+1;m++)for(let p=Math.floor(h)-1;p<=Math.floor(h)+1;p++){const y=(m&7)+8*(p&7),v=m+.09+o[y]*.82-d,x=p+.09+a[y]*.82-h,S=v*v+x*x;S<g?(_=g,g=S):S<_&&(_=S)}os[4*l]=255*c(s,16,f,u),os[4*l+1]=255*c(r,64,f,u),os[4*l+2]=255*Fl(1,Math.sqrt(_)-Math.sqrt(g)),os[4*l+3]=255*t()}}const e=new po(os,256,256);return e.wrapS=e.wrapT=Si,e.minFilter=$n,e.magFilter=tn,e.generateMipmaps=!0,e.needsUpdate=!0,e}const yy=`
  varying vec3 bankPosition, basin;
  uniform sampler2D shoreField;
  uniform float seconds, clouds, wet;
  uniform vec3 shoreColor;
  uniform vec2 current;
  #ifdef BANK_SHADOW
  uniform sampler2D bankShade;
  uniform vec4 bankBounds;
  #endif
  vec4 field(vec2 p) { return texture2D(shoreField,p); }
  float lip(float x,float width) {
    float aa=min(.18,fwidth(x)*.62);
    return 1.-smoothstep(.0,width+aa,abs(x));
  }
`,My=`
  vec2 p=bankPosition.xz;
  vec2 delta=p-basin.xy;
  float d=basin.z-length(delta);
  vec3 eye=normalize(cameraPosition-bankPosition);
  vec4 raw=field(.143*p);
  vec4 detail=field(p*.53);
  float grit=detail.g*.45+raw.g*.38+detail.a*.17;
  float rim=d+.26*(raw.r-.5)+.128*(grit-.5);
  vec3 light=outgoingLight;
  #ifdef BANK_SHADOW
    float ao=texture2D(bankShade,(p*vec2(1.,-1.)+bankBounds.xy)*bankBounds.zw).r;
    light*=1.-vec3(.58,.48,.31)*ao;
  #endif

  #ifdef WATER
    // Scrolling in two directions gives an interference pattern. Keep the
    // normals physically small so low grazing reflections stay readable.
    vec2 uv=mat2(current.x,-current.y,current.y,current.x)*p;
    float t=seconds;
    vec4 w=field(uv*vec2(.071,.38)+vec2(.017,-.114)*t);
    vec4 q=field(uv*vec2(.18,.67)-vec2(.036,.119)*t+.021*w.rg);
    vec2 disturbed=(w.rg+q.gr-1.)*vec2(.07,.14);
    float ripples=(w.r+q.r)*.5;
    vec2 normalXZ=mat2(current.x,current.y,-current.y,current.x)*disturbed;
    vec3 up=normalize(vec3(normalXZ.x,1.,normalXZ.y));
    vec3 reflected=reflect(-eye,up);
    vec3 landscape=skyRadiance(normalize(vec3(reflected.x,max(.004,reflected.y),reflected.z)));
    float fresnel=pow(clamp(1.-dot(up,eye),0.,1.),3.4);
    vec3 deep=vec3(.007,.18,.27);
    vec3 pool=mix(vec3(.074,.64,.58),deep,smoothstep(.05,1.8,rim+.38*raw.r));
    float caustic=lip(w.b+q.b,.18);
    pool+=vec3(.16,.3,.21)*caustic*(1.-smoothstep(.15,.94,rim));
    pool=pool*(.84+.26*ripples)*light;
    vec3 wave=mix(pool,landscape*vec3(.72,.93,1.03),.105+.58*fresnel);
    vec3 sun=normalize(vec3(-.74,.84,-.36));
    float shine=pow(max(0.,dot(sun,reflected)),125.);
    float fleck=smoothstep(.73,.955,ripples)*smoothstep(.29,.72,q.g);
    wave+=vec3(1.,.94,.72)*(5.*shine+1.25*fleck)*(1.-clouds);
    float fringe=lip(rim-.076-.048*sin(2.6*t+8.*raw.r),.068);
    wave+=vec3(.51,.76,.8)*fringe*(.045+.64*w.g);
    vec3 bank=mix(vec3(.21,.136,.065),vec3(.53,.42,.188),grit)*light;
    outgoingLight=mix(bank,wave,smoothstep(-.03,.045,rim));
  #endif

  #ifdef ICE
    vec2 shift=eye.xz/max(.35,eye.y)*.01;
    vec2 uv=p*.105+.009*(raw.gr-.5)+.002*detail.rg;
    vec4 shelf=field(uv);
    float edge=smoothstep(.18,.89,d);
    float stress=1.-smoothstep(.007,.034,shelf.b);
    float vein=1.-smoothstep(.0,.031,field(uv*2.37+shift).b);
    float chasm=(1.-smoothstep(.01,.084,field(uv+shift).b))*edge;
    float drift=smoothstep(.39,.79,.36*detail.g+.9*raw.r-.26*edge);
    float frost=clamp(.64*stress+.42*vein+.86*drift+.23*(1.-edge),0.,1.);
    vec3 blue=vec3(.039,.368,.61)*(.92+.22*shelf.r-.34*chasm);
    vec3 solid=mix(blue,vec3(.72,.94,1.),frost);
    vec3 ref=reflect(-eye,normalize(vec3(.03*(raw.r-.5),1.,.028*(detail.g-.5))));
    vec3 reflection=skyRadiance(ref);
    solid=mix(solid*light,reflection,(.12+.29*pow(1.-max(0.,eye.y),4.))*(1.-frost));
    vec3 rimColor=mix(vec3(.37,.66,.79),vec3(.83,.94,.97),smoothstep(-.145,.17,rim+.13*raw.g));
    outgoingLight=mix(light*rimColor,solid,smoothstep(-.01,.25,rim));
  #endif

  #ifdef SAND
    float rake=length(delta+vec2(5.6,1.8))+.059*raw.r;
    float freq=61.*rake;
    float grooves=sin(freq)*(1.-smoothstep(.4,3.,fwidth(freq)))*smoothstep(.035,.6,raw.r);
    float tone=.34+.42*raw.r+.58*(grit-.5)+.29*(detail.a-.5);
    vec3 floorTint=mix(vec3(.62,.373,.15),vec3(1.1,.91,.58),tone);
    floorTint*=.92+.075*grooves-.17*wet;
    floorTint*=.74+.25*smoothstep(-.09,.44,rim);
    vec3 rimColor=mix(vec3(.15,.067,.023),vec3(.53,.31,.118),grit);
    rimColor=mix(vec3(.32,.24,.066),rimColor,smoothstep(-.2,-.064,rim));
    outgoingLight=mix(rimColor,floorTint,smoothstep(-.005,.078,rim))*light;
  #endif

  #ifdef RAVINE
    float depth=smoothstep(-.13,1.52,d);
    float elevation=bankPosition.y+.18*raw.r+.057*raw.g+.011*detail.g;
    float fracture=field(p*.092+vec2(.02*detail.g,.008*elevation)).b;
    float band=.5+.5*sin(25.*elevation+sin(7.*elevation));
    float strata=.5+.45*sin(4.*elevation+raw.r);
    vec3 wall=mix(vec3(.26,.056,.025),vec3(.85,.337,.12),strata*.76+grit*.39);
    wall*=.63+.21*band+.32*grit-.38*(1.-smoothstep(0.,.073,fracture));
    vec3 pit=mix(light*wall,vec3(.022,.01,.026),depth*.94);
    outgoingLight=mix(light*shoreColor*.75,pit,smoothstep(-.15,.01,rim));
  #endif
`;function Sy(i,e,t){const n=i==="water"||i==="ice",s=new Ai;return s.defines={[i.toUpperCase()]:1},e.bankShade&&(s.defines.BANK_SHADOW=1),s.customProgramCacheKey=()=>"basin-"+i+"-"+!!t?.skyGLSL,s.onBeforeCompile=r=>{Object.assign(r.uniforms,e),n&&Object.assign(r.uniforms,t?.uniforms),r.vertexShader=`attribute vec3 pool; varying vec3 bankPosition, basin;
`+r.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
bankPosition=position;basin=pool;`);const o=t?.skyGLSL??"vec3 skyRadiance(vec3 dir){return mix(vec3(.65,.83,.98),vec3(.065,.38,.89),smoothstep(.0,.5,dir.y));}";r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
`+yy+(n?o:"")).replace("#include <opaque_fragment>",My+`
#include <opaque_fragment>`)},s}function by(i,e,t){const n=[],s=[],r=[];for(const a of i){const c=Math.ceil(ra(36,a.r*(t?8:15))),l=Math.ceil(a.r*(t?1.5:a.type==="ravine"?5:2.8)),f=Array.from({length:l},(g,_)=>(_+1)/l*(a.r-.36));f.push(a.r-.22,a.r-.105,a.r-.025,a.r+.057,a.r+.12,a.r+.31);const u=n.length/3,d=(g,_,m)=>{n.push(g,e(g,_)+m,-_),s.push(a.x,-a.z,a.r)},h={water:.052,ice:.017,ravine:.052,sand:.007}[a.type];d(a.x,a.z,.002);for(let g=0;g<f.length;g++){const _=f[g],m=n.length/3;for(let p=0;p<c;p++){const y=$i*p/c,v=.48+.34*vn(6*y+a.z)+.18*Gn(13*y+a.x),x=a.x+_*Gn(y),S=a.z+_*vn(y),M=_-a.r,T=h*(.13+v)*ra(0,1-ph(M-.05)/(.094+.15*v)),b=(a.type==="ravine"?Fl(1,ra(0,-M*2))*ra(0,1+Fl(0,M+1.4)):0)*(.12*vn(y*18)+.11*Gn(y*13+M*4)+.057*vn(M*16+y*5)),w=M>0?-.18*(M/.31)**1.6:0;d(x,S,T+w+b+.002);const R=m+p,D=m+(p+1)%c;g===0?r.push(u,R,D):r.push(R-c,R,D,R-c,D,D-c)}}}const o=new pt;return o.setAttribute("position",new Ke(n,3)),o.setAttribute("pool",new Ke(s,3)),o.setIndex(r),o.computeVertexNormals(),o}function wy(i,e,t,n,s,r){const o=gs(i.seed^128073158),a=[],c=(l,f,u,d,h,g,_,m=.03)=>{const p=d.x+u*Gn(f),y=d.z+u*vn(f);s&&s.push({name:l,x:p,y:r(p,y)-m,z:-y,sx:h,sy:g,sz:h,angle:f+o()*$i,color:_});const v=l.startsWith("pebble")?h*.3:l.startsWith("rock")?h*1.95:h;n?.stamp(p,y,v*1.45,v,.76)};for(const l of i.hazards){const f=l.type==="water",u=l.type==="ice",d=l.type==="ravine",h=l.type==="sand",g=Math.ceil(l.r*(t?.72:d?2.1:1.23)),_=o()*$i;for(let m=0;m<g;m++){const p=_+(m+o()*.69)/g*$i,y=.55+o()*.65;if(!h)for(let v=0;v<(t?1:d?3:2);v++){const x=p+v*(.23+.34*o())/l.r,S=(d?.36:u?.21:.17)*y*(.55+o()*.85),M=fs(e.stone,d?16761733:u?13432575:13221777,o()*.47);c(v%2?"rock_medium_1":"rock_medium_2",x,l.r+o()*.13-.02,l,S,S*(d?.98:.77),M,S*.68)}if(f){const v=p-(.7+.8*o())/l.r;c("plant_broad_large",v,l.r+.15,l,y*.67,y,6463794,.04),t||c("fern_1",v,l.r+.63,l,y*.42,y*.55,3376970),a.push({h:l,angle:v,scale:y})}else h&&!t&&c("grass_common_short",p,l.r+.14,l,.275,.17,e.rough);if(!t)for(let v=0;v<(d?4:3);v++){const x=(.17+.54*o())*y,S=fs(e.stone,d?12870195:u?15204351:14664087,o());c("pebble_round_1",p+(.5+v*.15)/l.r,l.r+.36*o(),l,x,x*1.45,S,.003)}}}return a}function Ty(i,e,t,n,s){const r=gs(e.seed^43839),o=[],a=[],c=[],l=[];function f(m,p,y,v,x=0){return o.push(m,p,-y),a.push(v.r,v.g,v.b),c.push(x),c.length-1}function u(m,p,y,v,x){const S=r()*$i,M=Gn(S),T=vn(S),A=x?.14:.14+r()*.52,b=fs(3232039,5866277,r()),w=fs(9218089,13286745,r());for(let D=0;D<4;D++){const L=D/3,N=v*(x?.011:.021*(1.17-L*L)),U=b.clone().lerp(w,L),F=v*A*L*L,X=v*L*(1-A*.32*L*L),O=f(m+M*F-N*T,p+X,y+T*F+N*M,U,L*L*v);f(m+M*F+N*T,p+X,y+T*F-N*M,U,L*L*v),D&&l.push(O-2,O-1,O,O,O-1,O+1)}if(!x)return;const R=fs(6767655,10180906,r());for(let D=0;D<4;D++){const L=[-.052,-.026,.145,.17][D],N=D===0||D===3?.01:.034,U=c.length;for(let F=0;F<5;F++){const X=$i*F/5,O=v*(M*A*(1+2*L)+N*Gn(X)),ne=v*(T*A*(1+2*L)+N*vn(X)),j=f(m+O,p+v*(1-A*.32+L),y+ne,R,v),G=U+(F+1)%5;D&&l.push(j-5,G-5,j,G-5,j,G)}}}function d(m,p,y,v){const x=t(m,p)+.012,S=fs(4288312,8566334,r()),M=f(m,x,p,S.clone().multiplyScalar(.58)),T=r()*$i;for(let R=0;R<=12;R++){const D=T+R*.49,L=f(m+y*Gn(D),x+.008*(1+vn(D*3)),p+y*vn(D),S);R&&l.push(M,L-1,L)}if(!v)return;const A=new Te(16760114),b=fs(16744621,16774381,r()),w=f(m,x+.032,p,A);for(let R=0;R<9;R++){const D=R*$i/9,L=Gn(D)*y,N=vn(D)*y,U=f(m+L*.32-N*.16,x+.049,p+N*.32+L*.16,b);f(m+L*.63,x+.083,p+N*.63,b.clone().multiplyScalar(1.5)),f(m+L*.32+N*.16,x+.049,p+N*.32-L*.16,b),l.push(w,U,U+1,w,U+1,U+2)}}for(const{h:m,angle:p,scale:y}of i){const v=(.63+r()*.93)*y,x=n?16:48;for(let S=0;S<x;S++){const M=(r()-.5)*v,T=p+M/m.r,A=m.r-.3+r()*.63,b=m.x+Gn(T)*A,w=m.z+vn(T)*A,R=S<4,D=y*(R?.81:.45)*(.63+r()*.68)*(1-.45*ph(M)/v);u(b,t(b,w)-.036,w,D,R)}if(!n&&r()>.22){const S=p+(.4+r())/m.r,M=2+Math.floor(5*r());for(let T=0;T<M;T++){const A=T*2.4,b=Math.sqrt(T)*.27;d(m.x+(m.r-1.17)*Gn(S)+Gn(A)*b,m.z+(m.r-1.17)*vn(S)+vn(A)*b,T?.066+r()*.077:.14,T===0)}}}const h=new pt;h.setAttribute("position",new Ke(o,3)),h.setAttribute("color",new Ke(a,3)),h.setAttribute("flex",new Ke(c,1)),h.setIndex(l),h.computeVertexNormals();const g=new Ai({vertexColors:!0,side:Ft});g.onBeforeCompile=m=>{m.uniforms.seconds=s,m.vertexShader=`uniform float seconds;attribute float flex;
      ${m.vertexShader.replace("#include <begin_vertex>",`
        #include <begin_vertex>
        transformed.xz+=vec2(.042,.016)*flex*sin(1.95*seconds+.88*position.z+1.7*position.x);
      `)}`};const _=new ot(h,g);return _.receiveShadow=!0,_}function Ey(i,e,t={},n,s=0,r,o=Mt,a,c){if(!e.hazards?.length)return{update(){},dispose(){}};const l=new It;l.name="Hazard banks",i.add(l);const f=t.quality==="low",u=(p,y)=>o(e,p,y),d=vy(),h={value:0},g=e.weather.wind,_={shoreField:{value:d},seconds:h,clouds:{value:s},shoreColor:{value:new Te(n.rough)},wet:{value:["rain","hurricane"].includes(e.weather.type)?1:0},current:{value:new ke(1+g.x*.1,-g.z*.1).normalize()}};r?.texture&&r.bounds&&(_.bankShade={value:r.texture},_.bankBounds={value:r.bounds});const m=wy(e,n,f,r,a,u);m.length&&l.add(Ty(m,e,u,f,h));for(const p of new Set(e.hazards.map(y=>y.type))){const y=e.hazards.filter(x=>x.type===p),v=new ot(by(y,u,f),Sy(p,_,c));v.name=p,v.receiveShadow=!0,l.add(v)}return{update(p,y=1/60){t.reduced||(h.value+=y)},dispose(){l.removeFromParent(),l.traverse(p=>{p.geometry?.dispose(),p.material?.dispose()}),d.dispose()}}}const Gr=new z;function Rn(i,e,t,n,s,r){const o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;Gr.copy(e),Gr[n]=0,Gr.normalize();const l=.5*o/(o+a),f=1-Gr.angleTo(i)/c;return Math.sign(Gr[t])===1?f*l:a/(o+a)+l+l*(1-f)}class hu extends bi{constructor(e=1,t=1,n=1,s=2,r=.1){const o=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},o===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const c=new z,l=new z,f=new z(e,t,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,d=this.attributes.normal.array,h=this.attributes.uv.array,g=u.length/6,_=new z,m=.5/o;for(let p=0,y=0;p<u.length;p+=3,y+=2)switch(c.fromArray(u,p),l.copy(c),l.x-=Math.sign(l.x)*m,l.y-=Math.sign(l.y)*m,l.z-=Math.sign(l.z)*m,l.normalize(),u[p+0]=f.x*Math.sign(c.x)+l.x*r,u[p+1]=f.y*Math.sign(c.y)+l.y*r,u[p+2]=f.z*Math.sign(c.z)+l.z*r,d[p+0]=l.x,d[p+1]=l.y,d[p+2]=l.z,Math.floor(p/g)){case 0:_.set(1,0,0),h[y+0]=Rn(_,l,"z","y",r,n),h[y+1]=1-Rn(_,l,"y","z",r,t);break;case 1:_.set(-1,0,0),h[y+0]=1-Rn(_,l,"z","y",r,n),h[y+1]=1-Rn(_,l,"y","z",r,t);break;case 2:_.set(0,1,0),h[y+0]=1-Rn(_,l,"x","z",r,e),h[y+1]=Rn(_,l,"z","x",r,n);break;case 3:_.set(0,-1,0),h[y+0]=1-Rn(_,l,"x","z",r,e),h[y+1]=1-Rn(_,l,"z","x",r,n);break;case 4:_.set(0,0,1),h[y+0]=1-Rn(_,l,"x","y",r,e),h[y+1]=1-Rn(_,l,"y","x",r,t);break;case 5:_.set(0,0,-1),h[y+0]=Rn(_,l,"x","y",r,e),h[y+1]=1-Rn(_,l,"y","x",r,t);break}}static fromJSON(e){return new hu(e.width,e.height,e.depth,e.segments,e.radius)}}const qr=z,{sin:qt,cos:en,PI:ci,max:ys,min:qi}=Math,mh=ci*2,oa="#142f3a",Ta="#fff1c7",Ay=["#067865","#245847","#9c361c","#16569a","#5d3593"];function Zi(i,e,t,n,s=0){const r=new It;return r.position.set(e,t,-n),r.rotation.y=s,i.add(r),r}function Ms(i,e){const t=[],n=[];function s(c,l,f,u,d,h,g){c.index&&(c=c.toNonIndexed());const _=c.attributes.uv,m=new Te(l),p=[];for(let y=0;y<c.attributes.position.count;y++)if(p.push(m.r,m.g,m.b),g){const v=_.getX(y),x=_.getY(y),[S,M]=g==="y"?[x,v]:[v,x];_.setXY(y,S*.97+.015,.3-M*.29)}c.setAttribute("color",new Ke(p,3)),h&&c.applyQuaternion(h),c.translate(f,u,d),(g?n:t).push(c)}function r(c,l,f,u,d,h,g,_,m=0,p=0,y=0,v=0){const x=new sn().setFromEuler(new yn(p,y,v,"YXZ"));s(m?new hu(u,d,h,1,m):new bi(u,d,h),g,c,l,f,x,_)}function o(c,l,f,u,d,h=!0){const g=new qr(...l).sub(new qr(...c)),_=new sn().setFromUnitVectors(new qr(0,1,0),g.clone().normalize()),m=g.clone().multiplyScalar(.5).add(new qr(...c));s(new bi(f,g.length(),u),d,m.x,m.y,m.z,_,h?"y":null)}function a(){for(const c of[t,n]){if(!c.length)continue;const l=c===n?e:new dn({vertexColors:!0,roughness:.81}),f=new ot(rh(c),l);f.castShadow=f.receiveShadow=!0,i.add(f);for(const u of c)u.dispose()}}return{box:r,add:s,beam:o,finish:a}}function Ry(i,e){const t=document.createElement("canvas");t.width=512,t.height=640;const n=t.getContext("2d");n.lineJoin="round",n.lineCap="round",n.textAlign="center";const s=(p,y,v,x)=>{n.fillStyle=x,n.beginPath(),n.arc(p,y,v,0,mh),n.fill()},r=(p,y,v,x,S,M=Ta)=>{n.font="400 "+x+'px "Lilita One", Arial, sans-serif',n.fillStyle=M,n.fillText(p,y,v,S)},o=Ay[i.world];n.fillStyle=o,n.fillRect(0,0,512,640),n.fillStyle="#f7ebbd",n.fillRect(0,191,512,384),n.fillStyle="#efb546",n.fillRect(0,183,512,8),r(String((i.index??0)+1).padStart(2,"0"),122,156,175,187),r("PAR "+i.par,353,84,79,215);const a=e.units==="m";r(Math.round(i.distance/(a?1:.3048))+(a?" M":" FT"),353,154,67,196,"#ffdb64"),n.fillStyle=oa,n.fillRect(0,569,512,71),r((i.name||"Disc Golf Frenzy").toUpperCase(),256,623,49,422);const c=i.layout==="practice"?qi(i.width,i.distance):i.width,l=qi(423/c,297/i.distance),f=p=>256+p*l,u=p=>532-p*l,d=(()=>{let p=i.seed;return()=>(p=Math.imul(1664525,p)+1013904223>>>0)/4294967296})();n.save(),n.beginPath(),n.rect(0,191,512,377),n.clip();const h=new Path2D;for(let p=0;p<=48;p++){const y=i.distance*p/48;h.lineTo(f(ps(i,y)),u(y))}for(const[p,y]of[[289,"#dddca0"],[182,"#abcc67"],[122,"#8abf58"]])n.lineWidth=qi(p,l*c*p/388),n.strokeStyle=y,n.stroke(h);for(let p=0;p<36;p++){const y=d()*512,v=d()*375+190,x=(532-v)/l;if(Math.abs(y-f(ps(i,x)))<qi(100,l*c*.22))continue;const S=7+d()*20;s(y+2,v+4,S,"#648340"),s(y,v,S,p%2?"#90ae50":"#6c9e57"),s(y-S*.23,v-S*.27,S*.78,p%2?"#a5c456":"#85bc64")}for(const p of i.hazards){const y=f(p.x),v=u(p.z),x=p.r*l;s(y,v,x+3,"#fffae3"),s(y,v,x,{water:"#2b9fc7",sand:"#d69b41",ice:"#85d8f5",ravine:"#7b4330"}[p.type])}for(const p of i.trees){const y=f(p.x),v=u(p.z),x=ys(7,l*p.r*2);s(y,v+3,x,"#174f32"),s(y,v-2,x,"#398849")}n.lineWidth=8,n.setLineDash([9,15]),n.strokeStyle="#fffeec",n.stroke(h),n.fillStyle=oa,n.fillRect(230,519,52,21);const g=f(i.basket.x),_=u(i.basket.z);s(g,_+12,21,Ta),s(g,_+12,13,oa),n.fillStyle=oa,n.fillRect(g-3,_-35,6,50),n.beginPath(),n.moveTo(g+2,_-35),n.lineTo(g+56,_-20),n.lineTo(g+2,_-4),n.fillStyle="#d72e1f",n.fill(),n.restore(),n.strokeStyle="#ffebaa",n.lineWidth=5,n.strokeRect(10,10,492,620);for(const p of[27,485])for(const y of[27,613])s(p,y+2,8,"#142127"),s(p,y,8,"#ffc16c"),s(p-2,y-3,4,"#fff0ce");const m=new Ss(t);return m.colorSpace=Tt,m.anisotropy=4,m}function Cy(i,e,t,n,s,r){const c=Zi(i,-2.55,s(e,-2.55,3.66),3.66,.48),{box:l,add:f,finish:u}=Ms(c,n);l(0,.74,0,.164,1.77,.176,15190441,"y",.012),l(0,.14,0,.18,.28,.196,4538683,null,.009),l(0,.317,0,.17,.032,.185,15643979,null,.004),l(0,1.25,.15,.95,1.156,.12,14856595,"x",.032),l(0,1.25,.214,.857,1.061,.042,2431508,null,.012);for(const g of[.713,1.791]){l(0,g,.18,.967,.12,.153,16772556,"x",.014);for(const _ of[-1,1])f(new ai(.016,.018,.014,6),11698754,.433*_,g,.26,new sn().setFromAxisAngle(new qr(1,0,0),ci/2))}for(const g of[-1,1])l(g*.45,1.25,.177,.067,.965,.146,16768940,"y",.009),l(g*.37,.61,.172,.084,.09,.096,15056270,"y",.012);l(0,1.868,.16,1.044,.071,.36,4796715,null,.012,.087),l(0,1.904,.163,1.056,.025,.371,e.world===3?16775935:11758906,null,.009,.087),u();const d=Ry(e,t),h=new ot(new Ei(.79,.962),new dn({map:d,roughness:.74,emissiveMap:d,emissive:10066329}));return h.position.set(0,1.25,.237),c.add(h),r?.stamp(-2.55,3.66,.34,.27,.88),r?.stamp(-2.55+.55,3.66-.16,.75,.39,.54),c}function Py(i,e,t,n){const s=Zi(i,e.tee.x,e.tee.y,e.tee.z),{box:r,finish:o}=Ms(s,t),a=document.createElement("canvas");a.width=384,a.height=512;const c=a.getContext("2d");c.fillStyle=["#294e47","#283f38","#4b3732","#334653","#302e52"][e.world],c.fillRect(0,0,384,512);for(let u=1;u<512;u+=4)c.fillStyle="#e3f2df2a",c.fillRect(0,u,384,1),c.fillStyle="#11202555",c.fillRect(0,u+1,384,1);c.strokeStyle="#fdf7cf88",c.lineWidth=3,c.strokeRect(11,9,362,494),c.lineWidth=9,c.strokeStyle="#ffda72",c.beginPath(),c.moveTo(11,40),c.lineTo(373,40),c.stroke();for(const u of[93,121])c.lineWidth=7,c.beginPath(),c.moveTo(156,u),c.lineTo(192,u-16),c.lineTo(228,u),c.stroke();const l=new Ss(a);l.colorSpace=Tt,l.anisotropy=4;const f=new ot(new Ei(2.34,3.36),new dn({map:l}));f.rotation.x=-ci/2,f.position.set(0,.047,.66),f.receiveShadow=!0,s.add(f);for(const u of[-1,1]){r(u*1.244,-.04,.66,.15,.177,3.63,16772820,"x",.013),r(0,-.04,.66+u*1.748,2.35,.177,.143,16772820,"x",.013);for(let d=-1;d<=1;d++)r(u*1.24,.052,.66+d*1.6,.044,.01,.044,13349019,null,.005)}o(),n?.stamp(0,-.66,1.78,2.1,.5)}function of(i){const e=new Set;i.traverse(t=>{t.isMesh&&(t.isInstancedMesh&&e.add(t),e.add(t.geometry),e.add(t.material),t.material.map&&e.add(t.material.map))}),i.removeFromParent();for(const t of e)t.image?.close?.(),t.dispose()}function Ly(i,e,t={},n,s,r,o=Mt){const a=Zi(i,0,0,0),c=new dn({color:9197359,roughness:.9,vertexColors:!0}),l=[],f=new AbortController,u=new fu;async function d(p,y){const{signal:v}=f;try{const x=await fetch("./landmarks/"+p+".glb",{signal:v});if(!x.ok)throw new Error("HTTP "+x.status);const{scene:S}=await u.parseAsync(await x.arrayBuffer(),"");if(v.aborted)return of(S);S.traverse(M=>{M.isMesh&&(M.castShadow=M.receiveShadow=!0,M.material.map&&(M.material.map.anisotropy=4))}),S.updateMatrixWorld(),y(S)}catch(x){v.aborted||console.warn("Landmark "+p+" unavailable",x)}}const h=(p,y)=>o(e,p,y),g=Cy(a,e,t,c,o,r);Py(a,e,c,r);const _={group:a,hole:e,site:h,wood:c,model:d,atlas:r,controllers:l};Iy(_),e.layout!=="practice"&&(e.world===0&&Dy(_),e.world===1&&Uy(_),e.world===2&&Ny(_),e.world===3&&Fy(_),e.world===4&&Oy(_));let m=0;return{update(p,y=0){t.reduced||(m+=y);for(const S of l)S(m);const v=g.position.x-p.position.x,x=g.position.z-p.position.z;g.visible=v*v+x*x>1},dispose(){f.abort(),of(a),l.length=0}}}function Iy({group:i,hole:e,wood:t,model:n,site:s,atlas:r}){const o=[];function a(c,l,f,u){for(let d=0;d<u;d++){const h=en(f)*2.07,g=qt(f)*2.07,_=s(c,l),m=s(c+h,l+g),p=c+h*.5,y=l+g*.5,v=new yn(0,f,Math.atan2(m-_,2.07),"YXZ"),x=new Ze().makeRotationFromEuler(v).setPosition(p,(_+m)*.5-.036,-y);o.push(x),r?.stamp(p,y,1.21,.38,.34),c+=h,l+=g}}if(a(3.45,4.2,.38,5),a(-12.65,7.35,-.28,4),e.layout!=="practice"){const c=e.width*.5+1;for(const l of[-1,1])a(l*c,e.distance*.48,ci/2,5),a(l*c,e.distance*.95,ci/2,5)}n("fence",c=>{c.traverse(l=>{if(!l.isMesh)return;const f=new Kn(l.geometry,l.material,o.length);t.map=l.material.map,t.color.setHex(16777215),t.needsUpdate=!0,f.castShadow=f.receiveShadow=!0,o.forEach((u,d)=>f.setMatrixAt(d,u.clone().multiply(l.matrixWorld))),i.add(f)})}),e.world<2&&(r?.stamp(4.95,3.78,1.24,.53,.72),n("bench",c=>{c.rotation.y=-.67,c.position.set(4.95,s(4.95,3.78)-.04,-3.78),i.add(c)}))}function gh({model:i,group:e,site:t,controllers:n,atlas:s},r,o,a,c,l){s?.stamp(o,a,4*l,3*l,.76),i(r,f=>{f.position.set(o,t(o,a)-l*.27,-a),f.rotation.y=c,f.scale.setScalar(l);const u=f.getObjectByName("Rotor");if(r==="mill"){const{box:d,finish:h}=Ms(u);for(let g=0;g<8;g++){const _=.282+g*ci/4;d(2.49*qt(_),2.49*en(_),.134,.417,2.88,.02,16774878,null,0,0,0,-_),d(3.64*qt(_),3.64*en(_),.157,.42,.24,.02,13973527,null,0,0,0,-_)}h()}n.push(d=>{u.rotation.z=d*(r==="mill"?-.285:-.79)}),e.add(f)})}function Dy(i){const{group:e,hole:t,model:n,site:s,atlas:r}=i,o=t.index||0,a=o%2===0?1:-1,c=qi(t.distance+20,91),l=a*(c>t.distance+12?c*.243:ys(t.width*.5+5,c*.26)),f=1.63+.18*(o%3);gh(i,"mill",l,c,-a*.63,f);const u=l+a*(f*5.8),d=c-3.2;r?.stamp(u,d,7,7,.72),n("barn",h=>{h.position.set(u,s(u,d)-.34,-d),h.rotation.y=-a*.98,h.scale.setScalar(1.36),e.add(h)})}function Uy({group:i,hole:e,wood:t,site:n,atlas:s}){const r=e.index%2?-1:1,o=(e.width/2+5)*r,a=65,c=Zi(i,o,n(o,a),a,.28),{beam:l,box:f,add:u,finish:d}=Ms(c,t),h=15916724,g=8735016,_=1853250,m=9490639,p=v=>3.3-v*.08;for(let v=0;v<4;v++){const x=v*ci/2,S=(M,T,A)=>[M*en(x)+A*qt(x),T,A*en(x)-M*qt(x)];l(S(p(-2),-2,p(-2)),S(p(15),15,p(15)),.43,.43,h);for(let M=0;M<15;M+=5){for(const T of[-1,1])l(S(p(M)*T,M,p(M)),S(-p(M+5)*T,M+5,p(M+5)),.22,.21,h);l(S(p(M),M,p(M)),S(-p(M),M,p(M)),.39,.37,h)}for(const M of[15.2,15.8,16.4])l(S(-3.55,M,3.55),S(3.55,M,3.55),.12,.1,h);for(let M=-3.5;M<=3.5;M+=1.75){l(S(M,15,3.5),S(M,16.45,3.5),.1,.11,h);const T=S(M*.68,17.8,2.41);f(...T,.14,2,.14,Ta)}}f(0,14.96,0,7.32,.4,7.32,h,"x"),f(0,15.98,0,4.9,1.87,4.9,g),f(0,17.88,0,4.75,2,4.75,m),f(0,18.79,0,6.28,.28,6.28,Ta);const y=new eu(4.74,2.3,4).rotateY(ci/4);u(y,_,0,20,0),f(0,22,0,.13,3.6,.13,g),f(.7,23.2,0,1.31,.72,.07,15552549),d(),s?.stamp(o,a,5,5,.6)}function Ny(i){const{group:e,hole:t,site:n}=i,s=t.index%2?1:-1,r=qi(75,t.distance+18),o=s*ys(t.width*.5+18,r*.48),a=Zi(e,o,n(o,r)-3,r,-s*.47),c=[],l=[],f=[],u=[],d=62,h=32;for(let m=0;m<=d;m++){const p=m/d*ci,y=1-Math.sin(p),v=en(p)*14,x=qt(p)*21,S=2.72+y**1.4*6+qt(p*8)*.54;for(let M=0;M<=h;M++){const T=mh*M/h,A=.13*en(x*2)+.25*en(x*.86)+.25*qt(T*6+p*7),b=S*(1+.09*qt(T*4)-.07*en(T*3)+.047*qt(T*2+x))+A,w=x+b*en(T)*qt(p);c.push(v+en(p)*b*en(T),w-1.1,1.34*b*qt(T)+en(7*p)),l.push(m/d,M/h);const R=en(w*.92)+qt(w*3.4)*.25,D=new Te(R<-.4?13591875:R>.86?16757857:15959880);if(D.multiplyScalar((.83+.17*en(T))*(1+.074*qt(T*6+x))),u.push(D.r,D.g,D.b),m&&M){const L=m*(h+1)+M;f.push(L-h-2,L-h-1,L,L-h-2,L,L-1)}}}const g=new pt;for(const[m,p,y]of[["position",c,3],["color",u,3],["uv",l,2]])g.setAttribute(m,new Ke(p,y));g.setIndex(f),g.computeVertexNormals();const _=new ot(g,new dn({vertexColors:!0,side:Ft,roughness:1}));_.castShadow=_.receiveShadow=!0,a.add(_),gh(i,"windpump",-s*(t.width*.5+5),ys(50,t.distance*.5),s*.51,1.32)}function Fy({group:i,site:e,controllers:t}){const r=ys(e(-42,74)+23,e(42,74)+23,e(0,74)+28),o=Zi(i,0,r,74),{beam:a,box:c,finish:l}=Ms(o);for(const u of[-1,1]){const d=u*42,h=r-e(d,74)+2;c(d,-h/2,0,1.4,h,1.4,4808821),c(d,-.45,0,1.24,1.25,6.1,3228507),c(d,.32,0,1.3,.42,6.2,15990015)}const f=u=>5.1*(u*u-1);for(const u of[-1,1]){const d=u*1.84;for(let _=-24;_<24;_++){const m=_/24,p=(_+1)/24;a([m*42,f(m),d],[p*42,f(p),d],.102,.1,2504007,!1)}const h=Zi(o,0,0,-d),g=Ms(h);g.box(0,-1,0,.15,2,.15,2504007),g.box(0,0,0,1.4,.38,.56,2504007),g.box(0,-3.51,0,3.42,3.31,2.73,12463642,null,.6),g.box(0,-3.21,0,3.565,1.63,2.84,1588309,null,.23),g.box(0,-2.01,0,3.6,.42,2.8,15595519,null,.16);for(const _ of[-1,0,1])g.box(1.41*_,-3.19,0,.12,2,2.9,15618106);g.finish(),t.push(_=>{const m=((_*.05+1.44+u*.29)%2-1)*u;h.position.set(m*42,f(m),d),h.rotation.z=qt(_*1.35+u)*.029;const p=qi(1,(1-Math.abs(m))*9);h.scale.setScalar(p)})}l()}function Oy({group:i,hole:e,model:t,site:n,controllers:s}){const o=e.index%2?-1:1,a=(e.width/2+11)*o,c=Zi(i,a,n(a,89)+18,89,-o*.36),{add:l,finish:f}=Ms(c);for(const[h,g]of[[9,9000563],[9.6,6155007],[10.1,5644354]])l(new Ki(h,h===9?.34:.12,8,80),g,0,0,0);f();const u=new dn({color:10055918,emissive:15033343,roughness:.14,metalness:.35,flatShading:!0}),d=[];for(const h of[7.2,7.84]){const g=new ot(new Ki(h,.19,12,64),u);d.push(g),c.add(g)}s.push(h=>{d[0].rotation.set(.51,.55+h*.26,0),d[1].rotation.set(h*.23,1.36,0)}),t("shard",h=>{h.traverse(g=>{if(!g.isMesh)return;const _=new Kn(g.geometry,g.material,13),{position:m,normal:p}=g.geometry.attributes,y=[],v=new Te(6169537),x=new Te(9109484),S=new Te(16686847);for(let T=0;T<m.count;T++){const A=.5+m.getY(T)*.42-p.getX(T)*.42,b=v.clone().lerp(x,qi(1,ys(0,A)));b.lerp(S,ys(0,-p.getY(T))*.85),y.push(b.r,b.g,b.b)}g.geometry.setAttribute("color",new Ke(y,3)),g.material.vertexColors=!0,g.material.color.setHex(16777215),g.material.emissive.setHex(1642065),g.material.roughness=.28,g.material.fog=!1;const M=new Ze;for(let T=0;T<12;T++){const A=T*ci/6,b=T%3===0?1.75:1.12;M.makeScale(b,b,b).premultiply(new Ze().makeRotationZ(-A)).setPosition(qt(A)*9.6,en(A)*9.6,0).multiply(g.matrixWorld),_.setMatrixAt(T,M)}_.setMatrixAt(12,M.makeScale(3.8,6.1,3.8).multiply(g.matrixWorld)),c.add(_),s.push(T=>{_.rotation.z=.1*qt(.18*T)})})})}const zy=[{sky:1280234,haze:12907263,hill:5487781,ridge:5737164,turf:9754960,rough:5683269,green:11921767,fringe:4302406,leaves:[7450159,9616696,6399286,4360265,11782455],stone:9544344,flowers:[16776940,16763674,16746637]},{sky:2462913,haze:16773050,hill:2455653,ridge:5868692,turf:9748309,rough:4429399,green:12442724,fringe:4752949,leaves:[1537364,4227893,9352770,15303462,12272677],stone:8361610,flowers:[16756550,11896575,16740756]},{sky:3839487,haze:16771258,hill:14381899,ridge:11817822,turf:14987106,rough:14448192,green:12505189,fringe:12089412,leaves:[10788668,12031288,12879414,7961417,5143395],stone:11818051,flowers:[16762165,16726368,16580581]},{sky:4156111,haze:16768981,hill:5740472,ridge:4216740,turf:12246519,rough:16186623,green:7920857,fringe:9290726,leaves:[2653833,1729648,2396309,4621741,3497596],stone:6715551,flowers:[9427452,16777215,14022655]},{sky:3679364,haze:16756131,hill:4474252,ridge:6963599,turf:5488281,rough:3699835,green:9562293,fringe:2988166,leaves:[3359866,3048585,3760519,7685538,12600470],stone:5394569,flowers:[8191989,16745420,16692584]}],Ol=Math.PI*2,{sin:Xn,cos:fo,max:cr,min:ga,abs:ky,hypot:By}=Math,Ea=i=>new Te(i),Fc=(i,e,t)=>Ea(i).lerp(Ea(e),t);function Hy(i,e){const t=e?4:7,n=Math.ceil(i.width/2)+20,s=n*2*t,r=(Math.ceil(i.distance)+76)*t,o=new Uint8Array(s*r),a=new po(o,s,r,Pa);a.minFilter=a.magFilter=tn,a.needsUpdate=!0;function c(l,f,u,d,h,g=!1){const _=(l+n)*t,m=(f+28)*t;u*=t,d*=t;for(let p=cr(1,Math.floor(m-d));p<ga(r-1,m+d);++p){const y=((p-m)/d)**2;for(let v=cr(1,Math.floor(_-u));v<ga(s-1,_+u);++v){const x=1-y-((v-_)/u)**2;if(x<=0)continue;let S=x*x;if(g){const M=Xn(v*.54+p*.73)+Xn(p*1.1-v*.36)+fo(v*2.14-p*1.61);S=ga(1,x*4)*(.18+.82*wi.smoothstep(M,-1.3,.83))}o[p*s+v]=cr(o[p*s+v],S*h*255)}}}return{texture:a,stamp:c,bounds:new at(n,28,t/s,t/r)}}function hs(i,e,t){const n=cr(ky(e)-i.width*.5-.5,0),s=wi.smoothstep(n,0,60),r=i.seed%31*.25,o=Xn(e*.123+t*.055+r)+.68*fo(t*.16+e*.04);return Mt(i,e,t)+s*(6.4+o*4.34)+cr(0,t-i.distance-105)*.015}function Vy(i,e,t,n,s,r,o,a,c){if(t.world===2)return;const l=[],f=new Ua().load("./nature/trees.webp",()=>{for(const v of l)v.visible=!0});f.colorSpace=Tt;const u=t.world===3;function d(v,x,S){const M=new Yt({map:f,alphaTest:.25,fog:!x});M.customProgramCacheKey=()=>"woodline-"+x,M.onBeforeCompile=R=>{R.uniforms.haze={value:o},R.uniforms.snow={value:u?1:0},R.vertexShader=`attribute vec3 tile;
`+R.vertexShader.replace("#include <uv_vertex>",`
          #include <uv_vertex>
          vMapUv=(tile.xy+uv)*vec2(.25,.5);
        `).replace("#include <project_vertex>",`
          vec4 mvPosition = modelViewMatrix * instanceMatrix[3];
          mvPosition.xyz += vec3(transformed.x, mat3(modelViewMatrix)[1].yz*transformed.y) * instanceMatrix[0].x;
          gl_Position = projectionMatrix * mvPosition;
          if(tile.z>0. && distance(cameraPosition.xz,instanceMatrix[3].xz)<tile.z) gl_Position=vec4(2.,2.,2.,1.);
          ${x?"gl_Position.z = mix(gl_Position.z,gl_Position.w,.895);":""}
        `),R.fragmentShader=`uniform vec3 haze; uniform float snow;
`+R.fragmentShader.replace("#include <color_fragment>",`
          if (diffuseColor.b >= diffuseColor.r * .55) {
            vec3 leaf = diffuseColor.rgb;
            diffuseColor.rgb *= vColor;
            diffuseColor.rgb = mix(diffuseColor.rgb,leaf,snow*smoothstep(.4,1.,leaf.g));
          }
          ${x?"diffuseColor.rgb=mix(diffuseColor.rgb,haze,.8);":""}
        `)};const T=new Ei(1,1).translate(0,.46,0),A=new mr(new Float32Array(S.length*3),3);T.setAttribute("tile",A);const b=new Kn(T,M,S.length);b.renderOrder=x?40:30,b.visible=!1,l.push(b);const w=new Ze;S.forEach(({x:R,y:D,z:L,h:N,lod:U,tint:F},X)=>{const O=N/.93;b.setMatrixAt(X,w.makeScale(O,O,O).setPosition(R,D,-L));const ne=U?U.includes("pine"):u||x||s()<(t.world===0?.3:.68),j=ne&&t.world<2?[2451782,1532997,2712916]:n.leaves;A.setXYZ(X,(ne?2:0)+Math.floor(s()*2),Math.floor(s()*2),U?c-2.5:0),b.setColorAt(X,Ea(F??j[Math.floor(s()*j.length)]))}),v.add(b)}const h=[],g=t.width/2;for(const v of[-1,1])for(let x=-30;x<t.distance+156;x+=s()*1.1+(r?1.42:.31)){const S=v*(g+8+s()*48),M=hs(t,S,x)-.93,T=(t.world===1?11:6)+s()*10;h.push({x:S,y:M,z:x,h:T})}const _=t.distance+38,m=t.world===1?1:4;for(const v of[-1,1]){for(let x=0;x<(r?28:68);x++){const S=v*(m+s()*39),M=_+s()*34;h.push({x:S,y:hs(t,S,M)-.56,z:M,h:4+8*s()+2*Xn(x*.42)})}for(let x=0;x<(r?26:70);x++){const S=v*s()*50,M=-21-s()*45;h.push({x:S,y:hs(t,S,M)-.56,z:M,h:6+9*s()})}}for(const v of a)!v.interactive&&v.name.startsWith("tree_")&&!v.name.includes("dead")&&h.push({x:v.x,y:v.y,z:-v.z,h:v.height,lod:v.name,tint:v.color});d(i,!1,h);const p=[],y=r?225:424;for(let v=0;v<y;v++){const x=Ol*v/y,S=147+s()*17;p.push({x:S*Xn(x),y:-3,z:S*fo(x),h:5+s()*3+Xn(x*10)*.88})}return d(e,!0,p),f}function Gy(i,e,t,n,s,r){const{world:o,trees:a,width:c,distance:l,hazards:f}=e,u=o===1,d=o===2,h=o===3,g=o===4,_=o===0,m=L=>L[Math.floor(n()*L.length)],p=c*.5,y=[],v=()=>Fc(t.rough,t.turf,.72*n());function x(L,N,U,F,X=F,O,ne=.035,j=n()*Ol,G=F){const K=hs(e,N,U)-ne;return y.push({name:L,x:N,y:K,z:-U,sx:F,sy:X,sz:G,angle:j,color:O}),K}const S=[["tree_common_1",7],["tree_common_3",9.2],["tree_common_5",6.8],["tree_pine_4",10],["tree_pine_5",8.6],["tree_dead_1",9.3],["tree_twisted_1",16.5]],M=()=>d?5:m(h?[3,4]:g?[3,4,5]:u?[1,3,3,4]:[0,1,2]),T=new Map;i.addEventListener("childadded",({child:L})=>{const N=L.name.split("/")[0];T.has(N)&&(T.get(N).visible=!1)});function A(L,N,U,F,X){if(!T.has(L)){const j=new It;i.add(j),T.set(L,j)}const O=F*(d?.98:.63),ne=new ot(new ai(X*.46,X,O,9),new Ai({color:7882290}));ne.position.set(N,Mt(e,N,U)+O/2,-U),T.get(L).add(ne)}function b(L,N,U,F,X,O=!1,ne=!1){const[j,G]=S[X],K=U/G,oe=X<3||O,_e=O?.72:ga(K*(oe?1.36:1.04),F*2.9),de=O?[8963640,14187548,12624179,3639402,13524430][o]:m((_||u)&&!oe?[1467718,2390850,4034380]:t.leaves);x(j,L,N,_e,K,de,ne?.03:.24,O?-.16+.19*Xn(e.seed):n()*Ol),Object.assign(y.at(-1),{interactive:ne,height:U}),ne&&A(j,L,N,U,F);const H=_e*(O?5:oe?3.6:2.62);if(s.stamp(L,N,F*2.1,F*2.05,.87),s.stamp(L,N,H,H,.46),r&&s.stamp(L+(O?.87:.58)*U,N-.32*U,H*(O?1.4:1),H*.85,.82,!0),!r&&ne&&!d&&!h)for(let V=0;V<6;V++){const ie=V*2.39,fe=F*(1.35+1.75*n());x(V%2?"fern_1":"plant_broad_large",L+Xn(ie)*fe,N+fo(ie)*fe,.38+n()*.6,.58+n()*.45,v(),.055)}}for(const L of a){const N=L.teeCanopy&&!h,U=N?6:M();b(L.x,L.z,L.height,L.r,U,N,!0)}function w(L,N,U){const F=n()<.25&&!h?"bush_flowering":"bush_common";x(F,L,N,U,U*(.64+n()*.37),v(),.06),s.stamp(L,N,U*1.72,U*1.28,.59)}function R(L,N,U){const F=d?Fc(t.stone,12603950,n()):Fc(t.stone,6775120,n()*.38);x(m(["rock_medium_1","rock_medium_2"]),L,N,U,U*(.5+n()*.55),F,U*.26),s.stamp(L,N,U*1.7,U*1.44,.76)}for(const L of[-1,1]){let N=2+n()*4;const U=l+37;for(;N<U;){const F=L*(p+3+n()*8),X=r?1:2;for(let O=0;O<X;O++){const ne=F+L*n()*5.5,j=N+2.6*O,G=d?5+n()*4:(u?12:7)+n()*8;(!d||O===0&&n()>.48)&&b(ne,j,G,.84,_&&n()<.42?m([3,4]):M()),!d&&O===0&&w(ne-L*2,j,1.35+n()*1.15)}for(let O=0;O<(r?2:7);O++){const ne=F-L*2+3.7*Xn(O*2.41),j=N+O*1.4,G=.42+n()*(d?2.8:1.9);d||n()<.38?R(ne,j,G):w(ne,j,G)}N+=(u?8:13)+n()*8}for(let F=0;F<(r?6:17);F++){const X=5+(l+31)*n(),O=L*(p+3*n());h||d||n()<.46?R(O,X,.26+n()*.78):w(O,X,.58+n()*.98)}}function D(L,N,U,F=1){const X=m(t.flowers);for(let O=0;O<U;O++){const ne=2.4*O,j=Math.sqrt(O)*.24*F,G=L+fo(ne)*j,K=N+Xn(ne)*j,oe=(.13+n()*.16)*F;if((h||d)&&O%4===2)x("plant_broad_large",G,K,oe*1.6,oe*(h?.84:1.3),m(t.leaves),.036);else if(h||d||n()<.14)O%3?x("pebble_round_1",G,K,oe*3,oe*3,t.stone,.013):R(G,K,oe);else if(O%5===0){const _e=O%10===0?"plant_leafy_large":"fern_1";x(_e,G,K,oe*1.1,oe*.85,v(),.024)}else if(O%2){const _e=n()<.69?X:m(t.flowers);x(O%3?"flower_a_group":"flower_b_group",G,K,oe,oe*.8,_e,.018)}else O%4===0&&x("plant_broad_large",G,K,oe*1.15,oe*.82,v(),.035);s.stamp(G,K,oe*1.52,oe*1.24,.38)}}for(const L of[-1,1]){D(L*2.45,2.5,r?4:10,.78),D(L*3.25,4.9,r?6:14,1.04),D(L*3.95,5.7,r?3:7),L===1&&(D(5.8,6.6,r?3:8,1.37),R(4.62,5.66,.49));for(let N=8;N<l+5;N+=(r?9:4)+n()*7){const U=ps(e,N)+L*(Oa(e,N)+1.3+n()*2.8);f.some(F=>By(F.x-U,F.z-N)<F.r+2)||D(U,N,r?3:7,.78+n()*.52)}}for(let L=0;L<(r?6:16);L++){const N=Xn(L*2.41)*(5+n()*17),U=-17-n()*7,F=.8+n()*(d?4.1:1.46);d||L%3===0?R(N,U,F):w(N,U,F)}return y}function Wy(i,e,t){const n=[];for(const r of[-1,1])for(let o=-15;o<=e.distance+140;o+=9){const a=e.width*.5*r,c=Mt(e,a,o);for(const[l,f,u,d]of[[.29,.6,.055,16774623],[.48,.1,.058,15087651]])n.push([new Ze().makeScale(u,f,u).setPosition(a,c+l,-o),Ea(d)]);t.stamp(a,o,.22,.21,.52)}const s=new Kn(new ai(1,1,1,8),new Ai,n.length);n.forEach(([r,o],a)=>{s.setMatrixAt(a,r),s.setColorAt(a,o)}),s.receiveShadow=!0,i.add(s)}function Xy(i,e,t={}){let n=e.seed>>>0;const s=()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296,r=zy[e.world],o=t.quality==="low",a={clear:0,breezy:.06,rain:.64,overcast:.38,snow:.33,tornado:.69,hurricane:.86,blizzard:.56}[e.weather.type]??0,c=new It;c.name="Course landscape";const l=new It;c.add(l),i.add(c);const f=xy(c,e,t,r,a),u=f.uniforms.skyFog.value;i.fog=new Kl(u,6,cr(e.world<2?183:152,e.distance+47)-44*a),i.background=u;const d=new Zf(16772029,3.35-2.83*a),h=new Im(15070463,11182997,1.47+.64*a),g=new z(-.74,.84,-.36).normalize().multiplyScalar(64);if(d.position.copy(g),c.add(h,d,d.target),!o){d.castShadow=!0;const U=d.shadow,F=t.quality==="medium"?1024:2048;U.mapSize.set(F,F),Object.assign(U.camera,{left:-26,right:26,bottom:-23,top:23,near:.1,far:136}),U.camera.updateProjectionMatrix(),U.bias=-16e-5,U.normalBias=.035,U.intensity=.93,U.autoUpdate=!1,U.needsUpdate=!0}const _=Hy(e,o),m=[],p=Gy(c,e,r,s,_,o),y=o?37:t.quality==="medium"?43:53,v=Vy(c,l,e,r,s,o,u,p,y);Wy(c,e,_);const x=Gv(c,e,t,r,a,_,hs),S=x.clock,M=Ey(c,e,t,r,a,_,hs,p,f),T=Ly(c,e,t,r,a,_,hs);let A=!0;c.addEventListener("childadded",()=>{A=!0});const b={value:new z},w=gy(c,p,{reduced:t.reduced,wind:e.weather.wind,clock:S,snow:e.world===3,low:o,overcast:a,cull:m,treeRadius:y,discView:b}),R=new z(1/0,0,0),D=new z,L=new z;let N=0;return{update(U,F=1/60,X,O){if(l.position.set(U.position.x,0,U.position.z),X?.pos){const{x:ne,y:j,z:G}=X.pos;b.value.set(ne,j,-G).applyMatrix4(U.matrixWorldInverse).negate()}else b.value.set(0,0,0);if(f.update?.(U,F,X,O),x.update?.(U,F,X,O),M.update?.(U,F,X,O),T.update?.(U,F,X,O),U.getWorldDirection(L),A||R.distanceToSquared(U.position)>6.25||D.dot(L)<.995||N!==U.aspect){R.copy(U.position),D.copy(L),N=U.aspect;const ne=Math.cos(Math.atan(.68*U.aspect)+.19+Math.abs(L.y)*.72);for(const j of m)j(R,L,ne);A&&(d.shadow.needsUpdate=!0),A=!1}if(!o){const ne=Math.round((U.position.x+10*L.x)/5)*5,j=Math.round((U.position.z+10*L.z)/5)*5;(ne!==d.target.position.x||j!==d.target.position.z)&&(d.target.position.set(ne,Mt(e,ne,-j),j),d.position.copy(d.target.position).add(g),d.shadow.needsUpdate=!0)}},dispose(){w();for(const F of[x,M,T,f])F.dispose?.();i.remove(c),_.texture.dispose(),v?.dispose(),d.shadow.dispose();const U=new Set;c.traverse(F=>{F.isInstancedMesh&&F.dispose(),F.isMesh&&(F.geometry.dispose(),U.add(F.material))});for(const F of U)F.dispose();m.length=0}}}const _h=Math.PI*2,{clamp:yr,lerp:Aa}=wi;function $y(i,e,t){const n=new Jf;n.setIndex([0,1,2,0,2,3]),n.setAttribute("position",new Ke([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3));const s=Float32Array.from({length:e*4},t);n.setAttribute("seed",new mr(s,4)),n.instanceCount=e;const r=new Mn({transparent:!0,depthWrite:!1,defines:{[i]:1},uniforms:{time:{value:0},opacity:{value:1},drift:{value:new ke},wind:{value:new ke}},vertexShader:`
      attribute vec4 seed;
      uniform float time, opacity;
      uniform vec2 drift, wind;
      varying vec2 local;
      varying vec4 tint;
      void main() {
        const vec3 box = vec3(42.0, 20.0, 42.0);
        float phase = seed.w * 6.2831853;
        vec3 p = seed.xyz * box;
        p.xz += drift;
        vec2 halfSize, axis;
        #ifdef RAIN
          float fall = 14.0 + 5.0 * seed.w;
          p.y -= time * fall;
          vec3 v = mat3(viewMatrix) * vec3(wind.x, -fall, wind.y);
          axis = normalize(v.xy + vec2(0.001, 0.0));
          halfSize = vec2(0.012, 0.16 + length(v.xy) * 0.004);
          tint = vec4(0.75, 0.97, 1.0, 0.46 + 0.18 * seed.z);
          #ifdef BANDS
            // Successive curtains sweep in at an oblique angle.
            float band = sin(dot(p.xz, vec2(0.36, 0.29)) - time * 2.3);
            tint.a *= 0.43 + 0.57 * smoothstep(-0.65, 0.55, band);
          #endif
        #else
          float angle = phase + time * (0.55 + seed.x);
          p.xz += vec2(sin(angle), cos(angle * 1.5)) * 0.53;
          axis = vec2(cos(angle), sin(angle));
          #ifdef SNOW
            p.y -= time * (1.05 + 1.65 * seed.w);
            halfSize = vec2(0.019 + 0.041 * seed.w);
            tint = vec4(0.96, 0.99, 1.0, 0.84);
          #else
            p.y += sin(angle * 0.8) * 0.45 - time * 0.3;
            halfSize = vec2(0.029, 0.075) * (0.5 + seed.w);
            halfSize.x *= 0.35 + 0.65 * abs(cos(angle * 2.0));
            tint = mix(vec4(1.0, 0.73, 0.19, 0.78),
                       vec4(1.0, 0.99, 0.8, 0.86), seed.z);
          #endif
        #endif
        vec3 offset = mod(p - cameraPosition, box) - box * 0.5;
        vec3 view = mat3(viewMatrix) * offset;
        float d = length(view);
        // Avoid large flakes over the disc and soften the volume boundaries.
        tint.a *= opacity * smoothstep(1.5, 4.5, d) * (1.0 - smoothstep(14.0, 21.0, d));
        tint.a *= 1.0 - smoothstep(7.0, 10.0, abs(offset.y));
        local = position.xy;
        vec2 quad = local * halfSize;
        view.xy += axis * quad.y + vec2(axis.y, -axis.x) * quad.x;
        gl_Position = projectionMatrix * vec4(view, 1.0);
      }`,fragmentShader:`
      varying vec2 local;
      varying vec4 tint;
      void main() {
        #ifdef RAIN
          float mask = smoothstep(-1.0, 0.7, local.y);
        #else
          float mask = 1.0 - smoothstep(0.56, 1.0, dot(local, local));
        #endif
        gl_FragColor = vec4(tint.rgb, tint.a * mask);
        #include <colorspace_fragment>
      }`}),o=new ot(n,r);return o.name="Airborne particles",o.frustumCulled=!1,o.renderOrder=4,o}function qy(i){const e=new tu(1),t=e.getAttribute("normal"),n=[];for(let o=0;o<t.count;o++){const a=.63+.37*t.getY(o);n.push(a,a,a)}e.setAttribute("color",new Ke(n,3));const s=new Kn(e,new Yt({vertexColors:!0,transparent:!0,depthWrite:!1}),39),r=new xt;for(let o=0;o<s.count;o++){const a=_h*o/13,c=o<13,l=(c?2:o<26?11:4)+i()*(c?1:3),f=c?.22+i()*.26:26+i()*2.2;r.position.set(Math.cos(a)*l,f,Math.sin(a)*l),r.rotation.set(.1*i(),a*2.7,.14*i()),r.scale.set(4.7+i()*2.8,1.9+i()*1.7,4.5+i()*1.5),c&&r.scale.multiplyScalar(.2),r.updateMatrix(),s.setMatrixAt(o,r.matrix),s.setColorAt(o,new Te(c?11380669:8951496))}return s}function Yy(i,e){const t=new It,n=yr(e/152,.52,1);t.name="Tornado";const s=new Mn({transparent:!0,depthWrite:!1,uniforms:{time:{value:0},opacity:{value:1}},vertexShader:`
      uniform float time;
      varying vec2 coord;
      varying float sun;
      void main() {
        coord = uv;
        float h = uv.y, theta = uv.x * 6.2831853;
        vec2 center = vec2(sin(5.0 * h + 1.1 * time),
                           cos(6.0 * h + 1.3 * time)) * (1.8 * h);
        center.x += 1.8 * h * h;
        float r = 0.88 + 2.8 * h + 9.5 * h * h * h;
        r += 1.8 * exp(-h * 23.0);
        r *= 1.0 + 0.095 * sin(3.0 * theta + 18.0 * h - time * 4.1)
                 + 0.056 * sin(6.0 * theta - 21.0 * h + time * 4.8);
        vec3 p = vec3(0.0, 30.0 * h - 0.46, 0.0);
        p.xz = position.xz * r + center;
        sun = 0.5 + 0.5 * dot(position.xz, vec2(-0.86, 0.5));
        gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
      }`,fragmentShader:`
      uniform float time, opacity;
      varying vec2 coord;
      varying float sun;
      void main() {
        float height = coord.y;
        float loop = 8.5 * sqrt(height + 0.022) - 2.0 * coord.x - time * 0.84;
        float swirl = sin(coord.x * 18.84956 + height * 25.0 - time * 6.0);
        float band = fract(loop + 0.084 * swirl);
        float trim = smoothstep(0.86, 0.91, band) - smoothstep(0.96, 1.0, band);
        vec3 dusk = vec3(0.036, 0.038, 0.14), sky = vec3(0.28, 0.38, 0.65);
        vec3 color = mix(dusk, sky, 0.52 * sun + 0.48 * band);
        color += vec3(0.12, 0.54, 0.64) * trim * (0.52 + 0.48 * swirl);
        float fade = smoothstep(0.0, 0.033, height) * (1.0 - smoothstep(0.75, 1.0, height));
        gl_FragColor = vec4(color, opacity * fade * (0.7 + 0.3 * band));
        #include <colorspace_fragment>
      }`}),r=new ot(new ai(1,1,1,32,44,!0),s);r.frustumCulled=!1;const o=qy(i);t.add(r,o);const a=new Kn(new Da(1),new Yt({transparent:!0,depthWrite:!1}),96),c=Array.from({length:a.count},(u,d)=>{const h=d%3===0;return a.setColorAt(d,new Te(h?11269631:d%2?4797538:15776882)),{offset:i(),angle:_h*i(),speed:.15+i()*.15,radius:1.7+2*i(),size:.074+.13*i(),wisp:h}});a.instanceMatrix.setUsage(Yn),a.frustumCulled=!1,a.renderOrder=1,t.add(a);const l=new xt;function f(u,d,h,g,_){t.position.set(d.x,d.y,-d.z);const m=u.position.distanceTo(t.position),p=.15+.85*yr((m-3)/10,0,1),y=.65+.35*g;t.scale.set(y,n,y),s.uniforms.time.value=h,s.uniforms.opacity.value=p*(.62+.3*g),o.material.opacity=p*(.42+.23*g),o.rotation.y=-h*.31,a.count=Math.round(c.length*_),a.material.opacity=p*(.5+.45*g);for(let v=0;v<a.count;v++){const x=c[v],S=(x.offset+h*x.speed)%1,M=x.angle-h*x.speed*16,T=x.size*Math.sin(S*Math.PI),A=x.radius+S*S*4;l.position.set(Math.sin(M)*A,.2+16*S**2,Math.cos(M)*A),l.rotation.set(x.wisp?0:M,M,x.wisp?-.17:-M),l.scale.set(x.wisp?8*T:1.5*T,x.wisp?T*.46:T,T*.4),l.updateMatrix(),a.setMatrixAt(v,l.matrix)}a.instanceMatrix.needsUpdate=!0}return{group:t,update:f}}function jy(i,e){const n=new pt,s=new Ct(new Float32Array(i*15*6),3);s.setUsage(Yn);const r=[],o=Array.from({length:i},(u,d)=>{for(let h=0;h<14;h++){const g=2*(d*15+h);r.push(g,g+1,g+2,g+2,g+1,g+3)}return{x:0,y:0,z:0,last:1/0,speed:.38+e()*.25,phase:e(),length:3+e()*6}});n.setAttribute("position",s),n.setIndex(r);const a=new ot(n,new Yt({color:14220543,transparent:!0,depthWrite:!1,side:Ft,forceSinglePass:!0}));a.frustumCulled=!1,a.renderOrder=2;const c=new ke;let l;function f(u,d,h,g,_){const m=Math.round(i*g),p=l==null?1:1-Math.exp(-7*(d-l));l=d,c.set(Aa(c.x,h.x,p),Aa(c.y,-h.z,p));const y=c.length();if(a.visible=m>0&&y>.25,!a.visible)return;a.material.opacity=(.21+.21*_)*yr((y-.25)/2,0,1),n.setDrawRange(0,m*14*6);const v=c.x/y,x=c.y/y;let S=0;for(let M=0;M<m;M++){const T=o[M],A=(T.phase+d*T.speed)%1;A<T.last&&(T.x=u.position.x+(e()-.5)*54,T.z=u.position.z+(e()-.5)*54,T.y=u.position.y+e()*8-1.4),T.last=A;const b=Math.hypot(T.x-u.position.x,T.z-u.position.z),w=.054*Math.sin(Math.PI*A)*yr((b-8)/7,0,1);for(let R=0;R<=14;R++){const D=R/14,L=(A-.5)*(y+6)+(D-.5)*T.length,N=.42*Math.sin(.44*L+A*2.1),U=T.x+v*L+x*N,F=T.z+x*L-v*N,X=T.y+N,O=w*Math.sin(D*Math.PI);s.setXYZ(S++,U,X-O,F),s.setXYZ(S++,U,X+O,F)}}s.needsUpdate=!0}return{mesh:a,update:f}}function Ky(i,e){const t=new Mn({uniforms:e,defines:{BLIZZARD:i?1:0},transparent:!0,depthWrite:!1,side:nn,vertexShader:`
      varying vec3 ray;
      void main() {
        ray = position / 22.0;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }`,fragmentShader:`
      varying vec3 ray;
      uniform vec2 drift;
      uniform float time, opacity;
      void main() {
        vec2 p = ray.xz * 18.0 - drift * 0.65;
        float cover = sin(p.x * 0.23 + p.y * 0.34);
        #if BLIZZARD
          float height = ray.y + 0.03 * sin(p.x - p.y + time);
          float streak = 0.5 + 0.5 * cos(48.0 * height + p.x * 0.4);
          vec3 color = vec3(0.75, 0.94, 1.0);
        #else
          float band = p.x + p.y + ray.y * 8.0;
          float streak = 0.5 + 0.5 * sin(band * 3.0 + sin(band * 1.2));
          vec3 color = vec3(0.026, 0.068, 0.14);
        #endif
        float alpha = (0.23 + 0.12 * cover + 0.065 * streak) * opacity;
        gl_FragColor = vec4(color, alpha * smoothstep(-0.12, 0.08, ray.y));
        #include <colorspace_fragment>
      }`}),n=new ot(new uo(22,24,14),t);return n.renderOrder=-1,n}const Zy={clear:110,overcast:126,breezy:205,snow:1150,rain:1300,tornado:720,hurricane:3200,blizzard:2700};function Jy(i,e,t={}){const n=gs(e.seed),s=e.weather.type,r=Zy[s],o=["snow","blizzard"].includes(s)?"SNOW":["rain","hurricane","tornado"].includes(s)?"RAIN":"PETAL",a=$y(o,r,n);s==="hurricane"&&(a.material.defines.BANDS=1);const c=s==="tornado"&&Yy(n,e.distance),l=s==="blizzard"||s==="hurricane",f=l&&Ky(s==="blizzard",a.material.uniforms),u=(l||s==="breezy")&&jy(l?56:26,n),d=l&&i.fog?.isFog?i.fog:null,h=d?.far,g=new It;g.name="Weather",g.add(a),f&&g.add(f),c&&g.add(c.group),u&&g.add(u.mesh),i.add(g);let _=0,m=.2;function p(v,x=1/60,S,M){const T=ms(e,S?.pos??M??e.tee,S?.time??0,S),A=t.reduced,w=(t.quality==="low"?.36:t.quality==="medium"?.65:1)*(A?.25:1)*yr(t.particles??1,0,1),R=yr(x,0,.1),D=R*(A?.4:1);_+=D,m=Aa(m,T.intensity??1,1-Math.exp(-4*R));const L=a.material.uniforms;if(L.time.value=_,L.wind.value.set(T.x,-T.z),L.drift.value.addScaledVector(L.wind.value,D),L.opacity.value=(A?.62:1)*(l?.72+.28*m:1),a.geometry.instanceCount=Math.round(r*w),a.visible=a.geometry.instanceCount>0,c&&T.tornado&&c.update(v,T.tornado,_,m,w),u&&u.update(v,_,T,w,m),f&&(f.position.copy(v.position),f.visible=!A&&t.quality!=="low"),d){const N=Math.max(d.near+45,s==="blizzard"?98:142);d.far=Aa(h,Math.min(h,N),m*(A?.28:1))}}function y(){i.remove(g),d&&(d.far=h),g.traverse(v=>{v.geometry?.dispose(),v.material?.dispose(),v.isInstancedMesh&&v.dispose()})}return{update:p,dispose:y}}const ii=z,lr=Math.PI*2,{clamp:si,degToRad:xh}=wi;function vh(i,e,t){const n=document.createElement("canvas");n.width=i*3,n.height=e*3;const s=n.getContext("2d");s.scale(3,3),s.lineJoin="round",s.lineCap="round",t(s);const r=new Ss(n);r.colorSpace=Tt,r.minFilter=Yr;const o=new am(new Bf({map:r,depthWrite:!1,depthTest:!1,fog:!1,transparent:!0}));return o.renderOrder=20,o}function Qy(i){const e=vh(60,60,t=>{t.translate(30,25),t.strokeStyle="#fff9e7",t.lineWidth=8;const n=t.createLinearGradient(0,-20,0,26);n.addColorStop(0,"#fff482"),n.addColorStop(.44,"#ffce22"),n.addColorStop(1,"#ff9822"),t.fillStyle=n,t.beginPath(),t.arc(0,0,20,Math.PI*.76,Math.PI*2.24),t.lineTo(0,31),t.closePath(),t.stroke(),t.strokeStyle="#102b49",t.lineWidth=5,t.stroke(),t.fill(),t.fillStyle="#102b49",t.font='22px "Lilita One", "Arial Black", sans-serif',t.textAlign="center",t.fillText(String(i).padStart(2,"0"),0,8)});return e.center.set(.5,0),e}function eM(){return vh(36,36,i=>{i.translate(18,18),i.beginPath();for(let e=0;e<4;e++)i.moveTo(7,0),i.lineTo(13,0),i.rotate(lr/4);i.moveTo(0,0),i.lineTo(0,.1),i.strokeStyle="#0b2348bb",i.lineWidth=5,i.stroke(),i.strokeStyle="white",i.lineWidth=2.25,i.stroke()})}function tM(i){const e=new It;e.position.set(i.x,i.y,-i.z);const t=i.r??3;function n(r,o,a,c=1,l=lr,f=0){const u=new ot(new Ki(r,o,6,56,l),new Yt({color:a,transparent:c<1,opacity:c,depthWrite:c===1}));return u.rotation.z=f,e.add(u),u}n(t,.089,3472341),n(t*.972,.032,16777215);const s=n(t,.23,2293722,.24);for(let r=0;r<3;r++)n(t*1.082,.054,16763955,1,lr/5,r*lr/3);return{gate:e,aura:s}}function nM(i,e){const t=new It,n=i.basket;for(const[s,r]of e?[[3,16764212],[6,16777215],[9,3726845]]:[[1.55,16774058]]){const o=new iu(s-(e?.16:.085),s,64);o.rotateX(-Math.PI/2).translate(n.x,0,-n.z);const a=o.getAttribute("position");for(let c=0;c<a.count;c++)a.setY(c,Mt(i,a.getX(c),-a.getZ(c))+.055);t.add(new ot(o,new Yt({color:r,transparent:!0,opacity:.82,depthWrite:!1,side:Ft})))}return t}function af(i){const e=document.createElement("canvas");e.width=e.height=96;const t=e.getContext("2d"),n=t.createRadialGradient(48,48,0,48,48,48);return n.addColorStop(0,"#ffffff"),n.addColorStop(.48,"#ffffffba"),n.addColorStop(1,"#ffffff00"),t.fillStyle=n,t.fillRect(0,0,96,96),new ot(new Ei(i*2,i*2).rotateX(-Math.PI/2),new Yt({color:1059377,map:new Ss(e),opacity:.42,transparent:!0,depthWrite:!1}))}function Ra(i,e,t=1){const n=new Kn(i,new Yt({transparent:t<1,opacity:t,depthWrite:t===1,fog:!1}),e);return n.frustumCulled=!1,n.instanceMatrix.setUsage(Yn),n.count=0,n}const Zs=new xt;function zl(i,e,t,n,s){const r=i.count++;Zs.position.copy(e),s?Zs.quaternion.copy(s):Zs.quaternion.identity(),Zs.scale.setScalar(t),Zs.updateMatrix(),i.setMatrixAt(r,Zs.matrix),i.setColorAt(r,n),i.instanceMatrix.needsUpdate=!0,i.instanceColor.needsUpdate=!0}const iM=new Te(16776948),sM=new Te(3011583);function rM(i,e,t,n){if(i.count=0,!e?.length)return;const s=new ii,r=new Te,o=new ii,a=new ii,c=new ii(e[0].x,e[0].y,-e[0].z),l=n.position.clone().project(t),f=n.position.clone().add(new ii(0,2.7,0)).project(t);let u,d;for(let h=1;h<e.length;h++){const g=e[h-1],_=e[h];a.set(g.x,g.y,-g.z);const m=h<4?16:1;for(let p=1;p<=m;p++){if(s.set(_.x,_.y,-_.z).lerp(a,1-p/m),s.distanceToSquared(c)<.52||(o.copy(s).project(t),l.z<1&&o.y>l.y-.012&&o.y<f.y+.012&&Math.abs(o.x-l.x)*t.aspect<(f.y-l.y)*.23+.012)||u!==void 0&&Math.hypot((o.x-u)*t.aspect,o.y-d)<.043)continue;const y=si(s.distanceTo(t.position)*.0037,.005,.15);if(zl(i,s,y,r.copy(iM).lerp(sM,h/e.length)),u=o.x,d=o.y,i.count===i.instanceMatrix.count)return}}}const oM={fire:16737835,ice:9693951,stars:16760883},cf={speed:16738587,glide:6743039,turn:15233535,wind:6684621};function aM(i,e){const n=Array.from({length:48},()=>new ii),s=new pt,r=new Ct(new Float32Array(432),3),o=new Ct(new Float32Array(576),4),a=[];for(let v=3;v<144;v+=3)a.push(v-3,v-2,v,v,v-2,v+1,v-2,v-1,v+1,v+1,v-1,v+2);s.setIndex(a),s.setAttribute("position",r.setUsage(Yn)),s.setAttribute("color",o.setUsage(Yn));const c=new ot(s,new Yt({vertexColors:!0,transparent:!0,side:Ft,depthWrite:!1,fog:!1,forceSinglePass:!0}));c.frustumCulled=!1;const l=Ra(new Da(1),48,.76),f=Ra(new Ki(1,.04,4,24),48,.44);i.add(c,l,f);const u=new ii,d=new ii,h=new Te,g=new Te,_=new sn,m=new ii(0,1,0),p=new Te(16777215);let y=0;return function(x,S,M,T,A,b){if(l.count=f.count=0,(A||!S)&&(y=0),c.visible=!1,!S||b>.18||((!y||n[0].distanceToSquared(x.position)>.026)&&(n.unshift(n.pop().copy(x.position)),y=Math.min(y+1,48)),y<2))return;c.visible=!0,d.set(Math.cos(T),0,Math.sin(T)),_.setFromAxisAngle(m,-T);const w=e.reduced,R=w?"wake":M.trail,D=Object.keys(cf).find(X=>S.active?.[X]>0);if(R==="wake"&&!D){c.visible=!1;return}const L=cf[D]||oM[R]||(R==="wake"?M.rim:M.glow);h.set(L||M.color);const N=w?1.6:Math.min(2.1*M.length,(e.camera||1)*3.2);let U=0,F=0;for(let X=0;X<y;X++){X>0&&(U+=n[X].distanceTo(n[X-1]));const O=si(U/N,0,1),ne=(1-b/.18)*(1-O)*(D?1:R==="wake"?.6:.9),j=(R==="bolt"||R==="sparks"?.063:.14)*(1-O);u.copy(n[X]),R==="prism"&&h.setHSL(O,.95,.53),R==="bolt"&&X>0&&u.addScaledVector(d,Math.sin(X*8)*.135),g.copy(h).lerp(p,R==="prism"?.1:.64);for(let G=-1;G<=1;G++){const K=X*3+G+1,oe=G?h:g;r.setXYZ(K,u.x+j*G*d.x,u.y,u.z+j*G*d.z),o.setXYZW(K,oe.r,oe.g,oe.b,ne*(G?.44:1))}if((R==="rings"||R==="echo")&&X%3===2&&zl(f,u,R==="rings"?.25+O*.3:.21,h,R==="echo"?x.quaternion:_),["fire","ice","stars","sparks","comet"].includes(R)){const G=(S.time*25-X)*1.74;u.addScaledVector(d,Math.sin(G)*(.16+.21*O)),u.y+=Math.sin(G*1.7)*.23+(R==="fire"?.33*O:0),zl(l,u,ne*(R==="ice"?.12:.049),X%2?p:h)}if(F=X,O===1)break}s.setDrawRange(0,F*12),r.needsUpdate=o.needsUpdate=!0}}function lf(i){const e=new Set;i.traverse(t=>{t.isInstancedMesh&&e.add(t),t.geometry&&!t.isSprite&&e.add(t.geometry),t.material&&(t.material.map&&e.add(t.material.map),e.add(t.material))}),e.forEach(t=>t.dispose()),i.removeFromParent()}function cM(i,e,t,n){const s=i.getContext("webgl2",{alpha:!1,antialias:t.quality!=="low",powerPreference:"high-performance"});if(!s)return lM(i,e,t);const r=new Lv({canvas:i,context:s}),o=Math.min(window.devicePixelRatio||1,t.quality==="low"?1:1.75);let a=o,c=0,l=0,f=o;r.setPixelRatio(a),r.shadowMap.enabled=t.quality!=="low",r.shadowMap.type=_f;const u=new om,d=new cn(55,1,.027,1200),h=Xy(u,e,t),g=Jy(u,e,t),_=new It;u.add(_);const m=v1(e),{basket:p}=m,y=ay();u.add(y.group);const v=u1(d,e,t,y),x=dy(u,e,t,n),S=e.basket;p.position.set(S.x,S.y,-S.z);const M=af(.82);M.position.copy(p.position),M.position.y+=.045;const T=af(.24),A=eM(),b=Ra(new uo(1,8,6),80,.92),w=Ra(new uo(1.32,8,6),80,.52);w.material.color.setHex(1059657),w.instanceMatrix=b.instanceMatrix,b.renderOrder=1;const R=n==="frenzy"&&e.gate?tM(e.gate):null;R&&_.add(R.gate),_.add(p,M,T,A,b,w);const D=aM(_,t),L=new ii;let N,U,F,X,O,ne,j=0,G=0;function K({lie:oe,aim:_e,disc:de,flight:H,preview:V,dt:ie=1/60,index:fe=0,practice:re=!1,gesture:Ie,replay:He,angle:I=0,nose:ce=0,hyzer:be=0,type:he}){F||(F=Qy(fe+1),F.position.copy(p.position),F.position.y+=2.75,_.add(F,nM(e,re))),ie>.036?(c++,l=0,c>=6&&(f=Math.max(Math.min(.65,o),f*(ie>.08?.69:.86)),c=0)):ie<.022&&(c=Math.max(0,c-1),++l>100&&(f=Math.min(o,f*1.14),l=0));const Se=H?.done?o:H||Ie?f:o;Se!==a&&(r.setPixelRatio(Se),a=Se),(i.clientWidth!==N||i.clientHeight!==U)&&(N=Math.max(1,i.clientWidth),U=Math.max(1,i.clientHeight),r.setSize(N,U,!1),d.aspect=N/U,d.fov=d.aspect<1?58:51,d.updateProjectionMatrix());const Z=de.id+JSON.stringify(de.design);Z!==O&&(O=Z,X&&lf(X.model),X=p1(de),_.add(X.model)),j+=ie;const{model:Y,style:we,edgeMaterial:Ve}=X;X.update?.(H,he,t,ie);const ze=H?.pos||oe,P=Mt(e,ze.x,ze.z),E=!H||ne==null||H.time<ne;ne=H?.time;const $=v.draw({lie:oe,aim:_e,angle:I,nose:ce,hyzer:be,disc:de,type:he,flight:H,dt:ie,gesture:Ie,replay:He},Y,j,N,U),ee=$.yaw;G=$.settle;const ue=Y.position.y,J=Math.hypot(ze.z-S.z,ze.x-S.x);Ve.emissiveIntensity=we.intensity*.45+(H?.active?.speed?.8:0);const Ae=H?.done&&["water","ravine"].includes(H.surface);T.visible=!!H&&!H.scored&&!Ae,Y.visible=!Ae||G<.23,Ae&&(Y.position.y-=Math.min(.8,G*(H.surface==="water"?1.9:3.4))),T.position.set(ze.x,P+.042,-ze.z),T.rotation.x=Math.atan(Mt(e,ze.x,ze.z+.5)-Mt(e,ze.x,ze.z-.5)),T.rotation.z=Math.atan(Mt(e,ze.x+.5,ze.z)-Mt(e,ze.x-.5,ze.z)),T.scale.setScalar(si(.76+(ue-P)*.22,.76,2.1)),T.material.opacity=si(.59-(ue-P)*.046,.12,.53);const ye=2*Math.tan(xh(d.fov/2)),Le=-L.copy(F.position).applyMatrix4(d.matrixWorldInverse).z;F.visible=Le>7&&L.y/Le<.25,F.scale.setScalar(Le*ye*si(U*.055,27,46)/U),F.material.opacity=si((Le-7)/9,0,1),A.visible=!H&&J>5&&!V?.length,H||(A.position.set(0,.01,-3.6).applyMatrix4(d.matrixWorld),A.scale.setScalar(3.6*ye*si(U*.046,22,36)/U)),R&&(R.gate.visible=!H?.gate,t.reduced||(R.gate.rotation.z=j*.68,R.aura.material.opacity=.25+Math.sin(j*3)*.09)),m.update(ie,H,j,t,d,fe+1),rM(b,H?null:V,d,p),w.count=b.count,D(Y,H,we,ee,E,G),h.update?.(d,ie,H,oe),g.update(d,ie,H,oe),x.update(d,ie,H,Y),r.render(u,d)}return{draw:K,hit:v.hit,dispose(){y.dispose(),x.dispose(),g.dispose(),h.dispose(),lf(_),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),r.resetState(),r.dispose()}}}function lM(i,e,t){const n=i.getContext("2d"),[s,r,o]=[["#388857","#9dd85c","#14674f"],["#195545","#79ba50","#044038"],["#b65336","#f5b963","#408369"],["#71a8da","#d1f7ff","#4068a2"],["#413e78","#49b89e","#225489"]][e.world],a={water:"#18b6e6",ravine:"#412635",sand:"#ffdc80",ice:"#94f9fa"},c=document.createElement("canvas");c.width=c.height=224;const l=c.getContext("2d");l.fillStyle=s,l.fillRect(0,0,c.width,c.height);let f=e.seed;const u=()=>(f=1664525*f+1013904223>>>0)/4294967296;for(let T=0;T<38;T++){const A=u()*c.width,b=u()*c.height,w=T<12?8+u()*14:1+u()*2;for(const R of[-224,0,224])for(const D of[-224,0,224])for(const[L,N]of[[.23,"#102b4933"],[0,o],[-.16,"#ffffff1c"]])l.fillStyle=N,l.beginPath(),l.arc(A+R,b+D+L*w,w*(L<0?.8:1),0,lr),l.fill()}const d=n.createPattern(c,"repeat"),h=["hurricane","tornado","rain"].includes(e.weather.type),g=["snow","blizzard"].includes(e.weather.type),_=Array.from({length:180},()=>({x:u(),y:u(),speed:u()+.5}));let m=0,p=0,y,v;const x=[];function S(T,A,b,w,R,D=2){n.beginPath(),n.arc(T,A,b,0,lr),w&&(n.fillStyle=w,n.fill()),R&&(n.lineWidth=D,n.strokeStyle=R,n.stroke())}function M({lie:T,flight:A,disc:b,aim:w,preview:R,practice:D,index:L=0,dt:N=1/60}){const U=Math.max(1,i.clientWidth),F=Math.max(1,i.clientHeight),X=Math.min(2,window.devicePixelRatio||1);(i.width!==Math.floor(U*X)||i.height!==Math.floor(F*X))&&(i.width=U*X,i.height=F*X),n.setTransform(X,0,0,X,0,0),t.reduced||(p+=N);const O=A?.pos||T,ne=xh(w),j=e.basket,G=A?si(t.camera||1,.55,1.8):1,K=F*.395/Math.max(12,Math.hypot(j.z-T.z,j.x-T.x)*G),oe=(he,Se)=>[U/2+((he-O.x)*Math.cos(ne)-(Se-O.z)*Math.sin(ne))*K,F*.645-((he-O.x)*Math.sin(ne)+(Se-O.z)*Math.cos(ne))*K];n.save(),n.translate(...oe(0,0)),n.rotate(-ne);const _e=Math.hypot(U,F),de=O.x*K,H=-O.z*K;n.fillStyle=d,n.fillRect(de-_e,H-_e,_e*2,_e*2),n.scale(K,-K);const V=e.width/2;n.fillStyle=s,n.fillRect(-V-3,-18,e.width+6,e.distance+161),n.fillStyle=r,n.fillRect(-V,-15,e.width,e.distance+155),n.fillStyle="#ffffff14";for(let he=-15;he<e.distance+135;he+=10)n.fillRect(-V,he,e.width,5);n.lineWidth=2/K,n.strokeStyle="#fff8ac",n.setLineDash([2,1]),n.strokeRect(-V,-15,e.width,e.distance+155),n.setLineDash([]),S(j.x,j.z,8,"#fff8ac40","#fffde6aa",.2),n.fillStyle="#1c5b53",n.fillRect(-1.5,-2.5,3,3);for(const he of e.hazards)S(he.x,he.z,he.r,a[he.type],"#fff7c3",.24);for(const he of e.trees)S(he.x+.55,he.z-.72,1.55,"#19334d4a"),S(he.x,he.z,1.55,o),S(he.x-.45,he.z+.45,.93,"#c8ffad60"),S(he.x,he.z,he.r,"#603d2f");if(D)for(const he of[3,6,9])S(j.x,j.z,he,null,"#fffbee",2/K);e.gate&&!A?.gate&&S(e.gate.x,e.gate.z,3,"#11e7ed66","#ffffff",.32),n.restore();const ie=n.createRadialGradient(U/2,F/2,0,U/2,F/2,_e*.54);if(ie.addColorStop(0,"#11244100"),ie.addColorStop(1,"#11244180"),n.fillStyle=ie,n.fillRect(0,0,U,F),h||g){n.fillStyle="#ffffff88";const he=Math.round((t.reduced?36:_.length)*si(t.particles??1,0,1));for(let Se=0;Se<he;Se++){const Z=_[Se],Y=(Z.x*U+p*31)%U,we=(Z.y*F+p*(h?540:63)*Z.speed)%F;n.fillRect(Y,we,h?1:3,h?9:3)}}if(e.weather.type==="tornado"){const he=ms(e,O,A?.time||0).tornado,[Se,Z]=oe(he.x,he.z);for(let Y=0;Y<7;Y++)S(Se,Z-Y*5,4+Y*3,"#4e557bed","#b1cfde")}const[fe,re]=oe(j.x,j.z);S(fe,re,17,"#ffce22","#122948",3),n.fillStyle="#122948",n.textAlign="center",n.font="900 18px Arial, sans-serif",n.fillText(String(L+1),fe,re+6),(!A||m>A.time)&&(x.length=0),A&&A.time!==m&&(!x.length||Math.hypot(O.x-x.at(-1).x,O.z-x.at(-1).z)*K>=5)&&x.push({...O}),m=A?.time||0;for(const he of A?x:R||[])S(...oe(he.x,he.z),2.6,"#fffef6","#102b4999",1);const Ie=b.id+JSON.stringify(b.design);v!==Ie&&(v=Ie,y=mf(b,160));const[He,I]=oe(O.x,O.z),ce=A?13:21,be=A?si((O.y-Mt(e,O.x,O.z))*4,0,55):0;S(He,I,ce,"#0d285450"),n.save(),n.translate(He,I-be),n.rotate((A?.spin||0)*(t.reduced?.06:1)),n.drawImage(y,-ce,-ce,2*ce,2*ce),n.restore(),A||(n.fillStyle="#102948",n.beginPath(),n.moveTo(He,I-ce-19),n.lineTo(He-8,I-ce-4),n.lineTo(He+8,I-ce-4),n.fill())}return{draw:M,dispose(){x.length=0}}}const ki=["speed","glide","turn","wind"],uf=["backhand","forehand","approach","putt"],Oc=(i,e,t)=>Math.max(e,Math.min(t,i)),Js=(i,e)=>Math.hypot(i.x-e.x,i.z-e.z),zc=(i,e)=>Math.atan2(e.x-i.x,e.z-i.z)*180/Math.PI,Wr=i=>i-360*Math.floor((i+180)/360),Hn=i=>i.charAt(0).toUpperCase()+i.slice(1),df=i=>i>0?"+"+i:String(i),kc=i=>Math.round(i*100)+"%",ff=i=>i.reduce((e,t)=>e+t.strokes,0),aa=i=>String(i).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll('"',"&quot;"),Bc=i=>Math.abs(i)<=.16?"Perfect release":Math.abs(i)<=.38?"Good release":i<0?"Early release":"Late release",uM=(i,e)=>i===1?"Hole in one!":{"-3":"Albatross!","-2":"Eagle!","-1":"Birdie!",0:"Par",1:"Bogey",2:"Double bogey"}[i-e]||"Hole complete",ei=i=>`<span class="g-label">${i}</span>`,Ut=(i,e)=>`<span>${ei(i)}<strong>${e}</strong></span>`,ut=(i,e,t="",n="")=>`<button type="button" class="g-btn ${t}" data-do="${i}" ${n}>${e}</button>`,hf=["KeyA","KeyD","KeyW","KeyS","KeyQ","KeyE","Space","KeyR","KeyM","Digit1","Digit2","Digit3","Digit4"],pf=i=>`<span class="g-stats">${["speed","glide","turn","fade"].map(e=>Ut(e,i[e])).join("")}</span>`,Hc=i=>`<img class="g-art" src="${Ch(i,128)}" alt="">`;function gi(i,e,t,n,s,r="°",o=1){return`<label class="g-slider"><span class="g-row g-split">${e}
    <output data-value="${i}">${s}${r}</output></span>
    <input type="range" aria-label="${e}" min="${t}" max="${n}" step="${o}" data-param="${i}" value="${s}"></label>`}function dM(i){return{round:i,id:Array.from(crypto.getRandomValues(new Uint32Array(4))).join("-"),index:0,scores:[],strokes:0,penalties:0,lie:i.holes[0].tee,previousLie:null,duration:0,shots:0}}function hM(i,e,t=!1,n=!1){const{save:s,root:r,commit:o,go:a}=i,{settings:c}=s,l=e.kind==="practice",{mode:f}=e,u=f==="frenzy",d=t&&!l&&s.round?s.round:dM(e),h=e.holes.length,g=mu(s,e.id),_=c.units==="m",m=k=>{const se=_?k:k/.3048;return(se<10?se.toFixed(1):Math.round(se))+(_?" m":" ft")},p=k=>_?(k*3.6).toFixed(1)+" km/h":(k*2.237).toFixed(1)+" mph",y=aa(e.name),v=l?"Practice":Sh[e.preset].name,x=()=>Ba(e.kind,I.weather.type,e.world,!0),S=d.index,M=k=>c.keys?.[k]||k,T=new Map(hf.map(k=>[M(k),k])),A=k=>T.get(k)||(hf.includes(k)?"":k),b=k=>aa(M(k).replace(/^(Key|Digit)/,"")),w=k=>`<kbd>${b(k)}</kbd>`,R=ki.map((k,se)=>b("Digit"+(se+1))).join("/"),D=()=>we?ut("replay",`Replay ${w("KeyR")}`):"",L=()=>hn("trace","ChartSpline","Review throw");r.innerHTML=`<section class="dg-play" aria-label="${y}">
    <div class="g-scene"><canvas aria-label="Drag the course to aim. Flick the disc up to throw, or use the timing meter."></canvas></div>
    <canvas class="g-trace" aria-hidden="true" hidden></canvas>
    <div class="g-hud"></div>
    <div class="g-flash" role="status" hidden></div>
    <div class="g-modal"></div>
  </section>`;const N=r.querySelector(".dg-play"),U=k=>N.querySelector(k),F=U("canvas"),X=U(".g-hud"),O=U(".g-modal"),ne=U(".g-flash"),j=new Set,G=U(".g-trace"),K=l1(c);let oe,_e=0,de=null,H=0,V=0,ie=null;const fe=new AbortController,re=(k,se,ae)=>k.addEventListener(se,ae,{signal:fe.signal});let Ie,He,I,ce,be,he,Se=!0,Z,Y,we,Ve,ze,P,E,$,ee,ue,J,Ae,ye,Le,Fe,pe=0,Me,We=0,Oe=0,Ee,Je=!1,B,me=c.preview!==!1;function xe(k,se=2){ne.hidden=!1,ne.textContent=k,Le=se}function Re(){j.clear(),G.hidden=!0,Me=Ee=null,We=Oe=0}function ge(){He=d.index,I=e.holes[He],Ie?.dispose(),Ie=cM(F,I,c,f),Ba(e.kind,I.weather.type,e.world),P=we=null,De()}function le(k){const se=d.lie,ae=Js(se,I.basket),Ge=Ha(s),Be={hole:I,mode:f,disc:Ge,skills:_u(s),lie:se,type:k||(ae<=15?"putt":ae<=35?"approach":"backhand"),seed:I.seed+d.strokes>>>0,familiarity:g.benefit,timing:0};Z={...Be,...wh(Be)},Z.aim=Wr(Z.aim),ee=!0}function De(k=!1){ce="ready",de=null,H=0,Y=null,k?Z={...Z,disc:Ha(s),skills:_u(s),timing:0,spinFactor:1,launchWobble:0,releaseKind:null}:le(),ee=!0,Re(),As(),Sn()}function Qe(){ce="timing",de={draw:0,snap:0},Ae=-1,ye=0,Re(),ne.hidden=!0,Sn()}function ft(k){Object.assign(Z,k??s1(Ae)),V=0;const se=k?de?.snap??0:0;H=c.reduced?0:.105*(1-se),de={draw:k?de?.draw??Z.power:Z.power,snap:se},we={options:{...Z},inputs:[]},Y=yu(Z),i.inspectFlight?.(Y,Z),ce="flight",pe=0,Re(),Sn(),xe(Z.releaseKind==="Meter"?Bc(Z.timing):Math.abs(Z.timing)>.35?Z.timing<0?"Pulled left":"Pulled right":Z.spinFactor>1.08?"Clean snap!":Z.launchWobble>.24?"Wobbly release":Z.spinFactor<.91?"Soft release":"Clean release",.92)}function Xe(){!we||!["ready","summary"].includes(ce)||(Ve={phase:ce,flight:Y,shot:Z},de=null,H=0,ce="replay",Z=we.options,Y=yu(Z),i.inspectFlight?.(Y,Z),pe=ze=_e=0,Re(),As(),ne.hidden=!0,Sn())}function Dt(){({phase:ce,flight:Y,shot:Z}=Ve),Ve=null,ne.hidden=!0,ce==="summary"?C():Sn()}function fn(){const{scored:k,penalty:se,lie:ae,outcome:Ge}=Y,Be=ms(I,Z.lie,0),wt=Eh(s,{id:`${d.id}:t${++d.shots}`,roundId:d.id,discId:Z.disc.id,mode:f,type:Z.type,practice:l,scored:k,timing:Z.timing,power:Z.power,distance:Y.distance,wind:Math.hypot(Be.x,Be.z),penalty:se,miss:Js(Y.pos,I.basket)});if($=P,P={...Z,scored:k,penalty:se,xp:wt,outcome:Ge,time:Y.time,flight:Y,launchRPM:Y.launchRPM,launchSpeed:Y.launchSpeed,apex:V,finish:Y.events.filter(Pt=>["tree","skip","roll","cage","band","chainOut","bounce"].includes(Pt.type)).map(Pt=>Hn(Pt.type==="chainOut"?"chain out":Pt.type)).join(" · "),distance:Y.distance,miss:Js(Y.pos,I.basket),strokes:d.strokes+1+se},l)d.strokes++,s.tutorial===4&&(s.tutorial=5);else if(d.strokes=P.strokes,d.penalties+=se,d.previousLie=se?null:d.lie,d.lie=ae,k){s.tutorial===2&&(s.tutorial=3);const Pt={strokes:d.strokes,penalties:d.penalties};d.scores.push(Pt),Ah(s,{id:`${d.id}:h${He}`,roundId:d.id,round:e,index:He,...Pt}),d.index++,d.strokes=d.penalties=0,d.previousLie=null,d.index<h?d.lie=e.holes[d.index].tee:(E=Rh(s,{id:d.id,round:e,scores:d.scores,duration:d.duration}),s.round=null)}o(),ce="landed",Fe=c.reduced?.4:k?1.55:1.16,(k||se)&&Va(k?"chains":"penalty"),xe(k?"In the chains!":se?Ge:Ge+" · "+m(Y.distance),Fe),Sn()}function ws(){ne.hidden=!0,P.scored||l?(!l&&d.index===h&&Va("win"),C()):De()}function li(){const k=ce==="replay";let se;if(k)se=we.inputs[ze++];else{const Ge=Y.time<.1;se=u?{steer:We||mt()||Oe,ability:Ge?void 0:Ee}:{},we.inputs.push(se),Ge||(Ee=null)}const ae=Y.events.length;bh(Y,se),(Y.tick%4===0||Y.events.length!==ae||Y.done)&&sh(Y),V=Math.max(V,Y.pos.y-Mt(I,Y.pos.x,Y.pos.z));for(let Ge=ae;Ge<Y.events.length;Ge++){const Be=Y.events[Ge];["band","tree","skip","roll","cage","chainOut","pole"].includes(Be.type)&&xe({tree:"Tree hit",band:"Top band",roll:"Rolling",skip:"Skip!",cage:"Off the cage",chainOut:"Chain out",pole:"Pole hit"}[Be.type],.68),(ki.includes(Be.type)||Be.type==="gate")&&(Va(Be.type),xe(Be.type==="gate"?"Influence refill!":So[Be.type].name,.85))}return Y.done?(k?(_e=c.reduced?.25:.9,xe(Y.outcome,_e)):fn(),!1):!0}const At=i.icon,hn=(k,se,ae)=>ut(k,At(se,22),"g-square",`title="${ae}" aria-label="${ae}"`);function _o(){const k=ce==="flight"?1:0;return l?`<div class="g-row g-pane g-score g-practice">${At("Target")}${Ut("Practice","#"+(d.shots+1))}</div>`:ut("pause",`
        <span class="g-hole">${ei("Hole")}<strong>${String(He+1).padStart(2,"0")}<small>/${h}</small></strong></span>
        <span class="g-scorebody"><strong class="g-course-name">${y}</strong>
        <span class="g-scoreline">${Ut("Par",I.par)}${Ut("Strokes",d.scores[He]?.strokes??d.strokes+k)}
        ${Ut("Round",`${ff(d.scores)+d.strokes+k}<small>/${e.par}</small>`)}</span></span>`,"g-pane g-score g-row",'aria-label="Open scorecard"')}function Ts(){const{disc:k,type:se,skills:ae}=Z,Ge=k.speed>Ga(ae);return`
      <div class="g-bottom g-ready">
        ${ut("discs",`
          <span class="g-row">${Hc(k)}
            <span class="g-fill">${ei(`Lv ${k.level} · ${k.type}`)}
              <strong>${k.name}</strong></span>
            ${At(Ge?"TriangleAlert":"ChevronUp",19)}
          </span>
          ${pf(k)}`,"g-pane g-disc",'aria-label="Change disc"')}
        <div class="g-pane g-launch">
          <div class="g-aim g-row g-split">
            ${hn("left","ChevronLeft","Aim left")}
            <span class="g-row">${At("MoveHorizontal",17)} Drag to aim <span class="g-angle"></span></span>
            ${hn("right","ChevronRight","Aim right")}
          </div>
          <div class="g-row g-action">
            ${gi("power","Power",5,100,Math.round(Z.power*100),"%")}
            ${ut("throw",At("Play",18)+" Throw "+w("Space"),"g-primary")}
          </div>
        </div>
        <div class="g-pane g-shape">
          ${ut("shape",`${At("SlidersHorizontal",19)} ${Hn(se)} ${At("ChevronUp",17)}`,"g-shape-btn")}
          <div class="g-profile">
          ${gi("angle","Loft",-5,36,Math.round(Z.angle*10)/10,"°",.1)}
          ${gi("hyzer","Hyzer",-45,45,Z.hyzer)}
          </div>
        </div>
      </div>`}function xo(){return`<div class="g-bottom">
      <div class="g-pane g-meter">
        <div class="g-row g-split">Tap release in the center ${hn("cancel","X","Cancel throw")}</div>
        <div class="g-row g-action">
          <div class="g-fill">
            <div class="g-target"><i></i></div>
            <div class="g-row g-split">${ei("Early")}${ei("Perfect")}${ei("Late")}</div>
          </div>
          ${ut("throw","Release "+w("Space"),"g-primary")}
        </div>
      </div>
    </div>`}function Es(){return`<div class="g-bottom">
      <div class="g-pane g-powers">
        <div class="g-row">${At("Zap",18)} Influence <div class="g-fill g-charge"><i></i></div><span class="g-energy"></span></div>
        <div class="g-row">
          ${hn("steerL","ChevronLeft","Steer left")}
          ${ki.map((k,se)=>ut(k,`${w("Digit"+(se+1))} ${Hn(k)} <small></small>`,"g-power g-fill",`title="${So[k].name}"`)).join("")}
          ${hn("steerR","ChevronRight","Steer right")}
        </div>
      </div>
    </div>`}function vo(){if(ce!=="ready")return"";if(P)return`<div class="g-last g-row">
        ${ut("replay",At("RotateCcw",17)+" Replay "+w("KeyR"))}
        ${L()}
        <span>${P.outcome}${P.penalty?"":" · "+m(P.distance)}<small>${P.releaseKind==="Meter"?Bc(P.timing):Math.round(P.launchRPM)+" rpm"} · +${P.xp?.discXP||0} XP</small></span>
      </div>`;if(u&&d.shots===0)return`<div class="g-note">${At("Zap",18)} Steer with arrows in flight. Tap a boost or press ${R}.</div>`;if(g.benefit){const{wind:k,gust:se}=I.weather,ae=I.basket.y-Z.lie.y,Ge=Math.abs(ae)<.2?"Level":m(Math.abs(ae))+(ae>0?" uphill":" downhill");return`<div class="g-note">${At("Flag",18)} ${Ge} · Gusts to ${p(Math.hypot(k.x,k.z)+se)}</div>`}return""}function Sn(){N.dataset.phase=ce,B="",X.innerHTML=`
      <div class="g-top">
        <div class="g-corner">
          ${ce==="replay"?ut("endReplay",At("Square",17)+" End replay"):_o()}
          ${vo()}
        </div>
        <div class="g-pane g-distance g-row">${At("Flag",22)}${Ut("To basket",'<span class="g-remaining"></span>')}</div>
        <div class="g-weather">
          <div class="g-pane g-row" title="Gust forecast · ${p(Math.hypot(I.weather.wind.x,I.weather.wind.z)+I.weather.gust)}">
            <span class="g-compass">${At("ArrowUp",22)}</span>
            ${Ut(Hn(I.weather.type),'<span class="g-speed"></span>')}
          </div>
          <div class="g-warning" hidden></div>
        </div>
        ${hn("pause","Pause","Pause")}
      </div>
      ${ce==="ready"?Ts():ce==="timing"?xo():ce==="flight"&&u?Es():""}
      ${ce==="gesture"?'<div class="g-snap g-pane"><span>Pull down for power</span><small>Flick up for spin</small></div>':""}
      ${ce==="ready"?`<div class="g-tools">${hn("map","Map",`Plan your line (${b("KeyM")})`)}${hn("view","Eye",c.view==="tee"?"Watch from tee · Switch to chase":"Chase camera · Switch to tee")}${hn("quickHelp","CircleHelp","Throw controls")}</div>
      ${!P&&(d.shots<2||!we&&He===S)?`<div class="g-flick-hint">${At("ArrowUp",17)} Flick up to throw</div>`:""}`:""}
      ${Y?`<div class="g-pane g-flight g-row">${Ut("Flown",'<span class="g-travel"></span>')}${Ut(Y.done?"Launch":"Speed",'<span class="g-velocity"></span>')}${Ut("Spin",'<span class="g-rpm"></span>')}${Ut(Y.done?"Peak":"Height",'<span class="g-alt"></span>')}</div>
        <canvas aria-label="Flight map" class="g-mini"></canvas>`:""}`,ie=U(".g-mini"),yo()}function yo(){const k=Y?.pos||Z.lie,se=ms(I,k,Y?.time||0,Y),ae=Math.hypot(se.x,se.z),Ge=zc({x:0,z:0},se)-Z.aim;if(U(".g-compass").style.transform=`rotate(${Ge}deg)`,U(".g-compass").style.opacity=ae<.05?.4:1,U(".g-speed").textContent=p(ae),U(".g-remaining").textContent=m(Js(k,I.basket)),B!==se.phase){const Be=U(".g-warning");Be.hidden=se.phase==="calm",Be.innerHTML=`${At("TriangleAlert",16)} ${Hn(I.weather.type)} ${se.phase}`,B=se.phase}if(ce==="ready"){const Be=Wr(Z.aim-zc(Z.lie,I.basket));U(".g-angle").textContent=df(+Be.toFixed(1))+"°"}else if(ce==="timing")U(".g-target i").style.left=kc((Ae+1)/2);else if(Y&&(U(".g-travel").textContent=m(Js(k,Z.lie)),U(".g-velocity").textContent=p(ce==="landed"?Y.launchSpeed:Math.hypot(Y.vel.x,Y.vel.y,Y.vel.z)),U(".g-rpm").textContent=Math.round(ce==="landed"?Y.launchRPM:Math.abs(Y.spinRate)*30/Math.PI)+" rpm",U(".g-alt").textContent=m(ce==="landed"?P.apex:Math.max(0,k.y-Mt(I,k.x,k.z))),ce==="flight"&&u)){U(".g-charge i").style.width=Y.influence+"%",U(".g-energy").textContent=Math.ceil(Y.influence);for(const Be of ki){const wt=U(`[data-do="${Be}"]`),Pt=Y.active[Be]||Y.cooldowns[Be];wt.disabled=!xu(Y,Be),wt.classList.toggle("is-on",Y.active[Be]>0),wt.querySelector("small").textContent=Pt?Pt.toFixed(1)+"s":Math.ceil(vu(Y,Be))+" pts"}}}function Fn(k,se,ae){be=k,K.pause(),Re(),ne.hidden=!0,X.inert=!0,O.innerHTML=`<div class="g-sheet" role="dialog" aria-modal="true" aria-labelledby="g-title">
      <header class="g-row g-split">
        <div>${ei(`${Hn(f)} · ${v} · ${y}`)}
          <h1 id="g-title">${se}</h1>
        </div>
        ${k==="summary"?"":hn("close","X","Close")}
      </header>
      ${ae}
    </div>`,O.scrollTop=0,(O.querySelector(".g-primary")||O.querySelector("button"))?.focus({preventScroll:!0})}function As(){Je&&x(),Je=!1,oe=null,O.innerHTML="",X.inert=!1,be=null}function Mo(){const{scores:k}=d;return`<div class="g-scroll"><table class="g-card" aria-label="Round scorecard">
      <tbody>${[["Hole",...e.holes.map((ae,Ge)=>Ge+1),"All"],["Par",...e.holes.map(ae=>ae.par),e.par],["Score",...e.holes.map((ae,Ge)=>k[Ge]?.strokes??(Ge===d.index&&d.strokes?d.strokes:"–")),ff(k)+d.strokes],["Penalty",...e.holes.map((ae,Ge)=>k[Ge]?.penalties??(Ge===d.index&&d.strokes?d.penalties:"–")),k.reduce((ae,Ge)=>ae+Ge.penalties,d.penalties)]].map(ae=>`<tr><th scope="row">${ae[0]}</th>${ae.slice(1).map((Ge,Be)=>`<td class="${Be===He?"g-current":""}">${Ge}</td>`).join("")}</tr>`).join("")}</tbody>
    </table></div>`}function za(){const{timing:k,miss:se,scored:ae,power:Ge,type:Be,disc:wt,time:Pt,xp:pn}=P,Kt=$&&$.miss-se,it=Object.values(pn?.skillXP||{}).reduce((Ht,Cs)=>Ht+Cs,0),bn=$&&!$.penalty&&!P.penalty?`<p>Last throw with ${$.disc.name} · ${m($.distance)} carry.
        ${Math.abs(Kt)<.05?"Same accuracy.":`You finished ${m(Math.abs(Kt))} ${Kt>0?"closer to":"farther from"} the basket.`}</p>`:"";return`
      <div class="g-row g-split g-metrics">
        ${Ut("Carry",m(P.distance))}${Ut("To basket",m(se))}${Ut("Time",Pt.toFixed(2)+" s")}
      </div>
      <div class="g-row">${Hc(wt)} <div>${ei(P.releaseKind==="Meter"?Bc(k):P.releaseKind+" · "+Math.round(P.launchWobble*100)+"% wobble")}
        ${wt.name} · ${Hn(Be)} · ${kc(Ge)} power<br>
        Launch ${p(P.launchSpeed)} · ${Math.round(P.launchRPM)} rpm · Apex ${m(P.apex)}<br>
        ${P.finish?P.finish+"<br>":""}
        +${pn?.discXP||0} disc XP · +${it} skill XP
      </div></div>
      ${bn}
      ${ae?"<p>In the chains! Try moving the target farther away.</p>":`<p>${P.outcome} · ${se<=3?"Inner ring":se<=6?"Middle ring":se<=9?"Outer ring":"Outside the rings"}.
          ${Math.abs(k)>.38?P.releaseKind==="Meter"?"Wait for the center mark for a straighter flight.":"Finish the flick straight up for a truer line.":se<=3?"Try a smaller aim adjustment to hit the chains.":Y.pos.z>I.basket.z?"Try a little less power.":"Check your power and release angle."}</p>`}
      <div class="g-row g-wrap">
        ${ut("next","Throw again","g-primary g-fill")}${D()}${L()}
      </div>
      <div class="g-row g-wrap">${ut("setup","Range settings","g-fill")}${ut("hub","Hub","g-fill")}</div>`}function ka(){const{stars:k,best:se,cash:ae,gems:Ge,delta:Be,expired:wt,objectiveMet:Pt,first:pn}=E,Kt=wt?"Rotation ended. Regular round pay only.":e.objective?(Pt?"Objective complete! ":"Objective missed. ")+aa(e.objective):"",it=mu(s,e.id),bn=e.kind==="campaign"?`<p>${pn?"First clear! ":""}${it.name} · ${it.xp} course XP</p>`:"";return k?`
      <div class="g-row g-split g-metrics">
        ${Ut("To par",Be===0?"Even":df(Be))}
        ${Ut(se?"Personal best":"Stars",`<span class="g-stars" aria-label="${k} stars">
          ${[1,2,3].map(Ht=>`<span class="${Ht<=k?"lit":""}">${At("Star")}</span>`).join("")}</span>`)}
        ${Ut("Earned",`+${i.money(ae)}${Ge?` · ${Ge} ${At("Gem",16)}`:""}`)}
      </div>
      ${bn}
      ${Kt?`<p>${Kt}</p>`:""}`:"<p>This scorecard could not be verified. No round rewards.</p>"}function C(){ce="summary",N.dataset.phase=ce,X.innerHTML="";const k=He+1===h,se=k&&e.world===4&&e.number===5&&e.kind==="campaign";if(l){Fn("summary",P.scored?"Bullseye!":"Shot analysis",za());return}const ae=e.holes[He+1];Fn("summary",k?se?"Storm conquered!":"Round complete!":uM(P.strokes,I.par),`
      ${k?ka():`<p>Hole ${He+1} · ${P.strokes} ${P.strokes===1?"stroke":"strokes"} · ${m(P.distance)} finish · +${P.xp?.discXP||0} disc XP</p>`}
      ${Mo()}
      ${ae?`<p>Next up · Hole ${He+2} · ${m(ae.distance)} · Par ${ae.par} · ${Hn(ae.weather.type)}</p>`:""}
      <div class="g-row g-wrap">
        ${ut(k?"hub":"next",k?"Back to hub":"Next hole","g-primary g-fill")}
        ${D()}${L()}
        ${k?ut("retry","Play again"):ut("hub","Save & exit")}
      </div>`)}function W(){be||(ce==="gesture"&&vt(),Je=!0,Ba("pause"),Fn("pause","Paused",`
      <div class="g-row g-split g-wrap">
        <span>${Th[e.world].name} · Hole ${He+1}</span>
        <span>${i.money(s.cash)} · ${s.gems} Gems</span>
      </div>
      ${l?"":Mo()}
      ${e.objective?`<p>${aa(e.objective)}</p>`:""}
      <div class="g-row g-wrap">
        ${ut("close","Resume","g-primary g-fill")}
        ${ut("help",At("CircleHelp",18)+" Controls")}
        ${ut("options",At("Settings",18)+" Options")}
      </div>
      <div class="g-row g-wrap">
        ${l?ut("setup","Range settings","g-fill"):ut("retry","Restart","g-fill")}
        ${ut("hub",l?"Back to hub":"Save & exit","g-fill")}
      </div>
      ${d.previousLie&&ce==="ready"?ut("reset","Return to previous lie (+1 stroke)"):""}
      ${l?"":"<p>Resuming from the hub starts at the last settled lie.</p>"}`))}function Q(){const{weather:k}=I,se=Math.hypot(k.wind.x,k.wind.z)+k.gust;Fn("help","Controls",`
      <p><b>Grab the disc.</b> Flick it straight up for the selected power. Or pull down first to set your own power, then snap forward. A quicker flick adds spin. A sideways finish pulls the shot off line.</p>
      <p>Drag horizontally or use ${b("KeyA")}/${b("KeyD")} to aim. ${b("KeyW")}/${b("KeyS")} adjusts power. ${b("KeyQ")}/${b("KeyE")} changes release angle. Pick a throw style in the sliders panel. The dotted guide estimates the first part of your flight.</p>
      <p>Tap the map or press ${b("KeyM")} to pick a line. Use the eye to swap chase and tee cameras. Tap Throw or press ${b("Space")}, then release in the center of the meter. ${b("KeyR")} replays your last shot. Escape pauses.</p>
      ${u?`<p>Hold left or right to steer. Press ${R} or tap a boost between 0.1 and 9 seconds in flight, before landing. Each throw gets 100 influence. A gate adds up to 30 more.</p>
        <div class="g-scroll"><table class="g-card" aria-label="Boost costs and timing">
          <thead><tr><th>Boost</th><th>Cost</th><th>Lasts</th><th>Cooldown</th></tr></thead>
          <tbody>${ki.map(ae=>`<tr><th scope="row">${Hn(ae)}</th><td>${+vu(Z,ae).toFixed(2)}</td>
            <td>${So[ae].duration}s</td><td>${So[ae].cooldown}s</td></tr>`).join("")}</tbody>
        </table></div>`:""}
      <p>Standard gamepad · Left stick aims and adjusts power. Bumpers change angle. A throws, B opens discs, X changes style, Y replays and Start pauses. Use the D-pad and A in menus.
      ${u?"In flight, steer with the stick and press A/B/X/Y for speed, glide, turn or wind.":""}</p>
      <p>Gust forecast · ${p(se)} · ${k.temp} °C. The wind arrow shows where air is blowing. Rain affects grip, ice lengthens slides, and sand stops rolls. Landing in water, a ravine or out of bounds costs one stroke.</p>
      ${l?"":`<p>Finish for one star. Two require ${e.par+h} strokes or fewer. Three require par (${e.par}) or better.</p>`}
      ${ut("pauseBack","Back","g-primary")}`)}function te(){if(!P)return;const{flight:k,aim:se,releaseKind:ae,disc:Ge,power:Be,type:wt,launchSpeed:Pt,launchRPM:pn,apex:Kt}=P,it=Wr(k.launchAzimuth-se),bn=Math.abs(it)<.05?"On line":Math.abs(it).toFixed(1)+"° "+(it<0?"left":"right"),Ht=me?Wa({...we.options,spinFactor:1,launchWobble:0}):[];Fn("trace","Shot review",`
      <div class="g-row g-split"><span><b>${Ge.name}</b> · ${Hn(wt)} · ${kc(Be)}</span><b>${ae} · ${bn}</b></div>
      <canvas class="g-plan g-review" aria-label="Flight path and elevation profile"></canvas>
      <div class="g-row g-split g-metrics">
        ${Ut("Launch",p(Pt))}${Ut("Spin",Math.round(pn)+" rpm")}${Ut("Peak",m(Kt))}${Ut("Carry",m(P.distance))}
      </div>
      <p>Gold shows your throw${Ht.length?" and white dashes show the guide":""}. ${P.scored?"In the chains!":P.penalty?P.outcome:m(P.miss)+" from the basket."}</p>
      <div class="g-row">${D()}${ut("close","Back","g-primary g-fill")}</div>`);const Cs=U(".g-review");oe=()=>Ac(Cs,I,{lie:k.start,aim:se,settings:c,flight:k,preview:Ht}),oe()}function q(){Fn("map","Plan your line",`
      <canvas class="g-plan" aria-label="Tap to set the direction of the throw"></canvas>
      <p>Tap the fairway to aim. The dashed line shows your bearing. ${me?"The white arc estimates your flight.":""}</p>
      <div class="g-row"><button class="g-btn" data-do="center">Center aim</button>${ut("close","Ready","g-primary g-fill")}</div>`);const k=U(".g-plan"),se=oe=()=>{ue=me?Wa(Z):[],Ac(k,I,{lie:Z.lie,aim:Z.aim,preview:ue,settings:c})};se(),k.onclick=ae=>{const Ge=i1(k,Z.lie,ae.clientX,ae.clientY);Ge!=null&&(Z.aim=Ge,ee=!0,se())},O.querySelector("[data-do=center]").onclick=()=>{Z.aim=zc(Z.lie,I.basket),ee=!0,se()}}function ve(){Fn("options","Options",`
      ${gi("camera","Follow distance",65,160,Math.round(c.camera*100),"%")}
      ${gi("sfx","Sound effects",0,100,Math.round(c.sfx*100),"%")}
      ${gi("siren","Storm siren",0,100,Math.round(c.siren*100),"%")}
      <div class="g-row g-wrap">
        ${ut("toggleSound",c.muted?"Unmute":"Mute all")}
        ${ut("togglePreview",me?"Hide trajectory":"Show trajectory")}
      </div>
      ${e.kind==="campaign"?`<p>${g.name} · ${+(g.benefit*100).toFixed(1)}% less release variance from familiarity.</p>`:""}
      ${ut("pauseBack","Done","g-primary")}`)}function Ce(){const k=[...new Set([...s.loadout||[],s.equipped,...Object.keys(s.inventory)])];Fn("discs","Choose disc",`
      <p>At Strength ${Z.skills.strength} you can reach Speed ${Ga(Z.skills)}. Faster discs are harder to control.</p>
      <div class="g-list">${k.filter(se=>s.inventory[se]).map(se=>{const ae=Ha(s,se),Ge=ae.cyborg&&!u,Be=Ge?"Frenzy only":ae.speed>Ga(Z.skills)?"High speed":ae.rarity;return ut("equip",`
          ${Hc(ae)}
          <span class="g-fill">${ei(`Lv ${ae.level} · ${ae.type}`)}
            ${ae.name}
            ${ei(Be)}</span>
          ${pf(ae)}`,"g-choice"+(se===s.equipped?" is-on":""),`data-disc="${ae.id}" ${Ge?"disabled":""}`)}).join("")}</div>
      ${ut("close","Back","g-primary")}`)}function Ne(){Fn("shape","Shape your throw",`
      <div class="g-shots">${uf.map(k=>ut(k,Hn(k),k===Z.type?"is-on":"")).join("")}</div>
      <p>A new style resets your aim and power. Raise the nose to add lift and drag. Hyzer banks the disc into a curve.</p>
      ${gi("angle","Release angle",-5,36,+Z.angle.toFixed(1),"°",.1)}
      ${gi("nose","Nose angle",-10,10,Z.nose)}
      ${gi("hyzer","Hyzer",-45,45,Z.hyzer)}
      <div class="g-row">${ut("suggest","Reset aim")}${ut("close","Done","g-primary g-fill")}</div>`)}function Ue(){l?De(!0):d.index===h?a("hub"):(As(),ge())}function qe(){Je&&["help","options"].includes(be)?(o(),be=null,W()):be==="trace"&&ce==="summary"?C():be==="summary"?Ue():(As(),Sn())}function je(k){u&&ce==="flight"&&(Y.time<.1||xu(Y,k))&&(Ee=k)}function $e(k,se){switch(k){case"trace":te();break;case"map":q();break;case"quickHelp":Q();break;case"view":c.view=c.view==="tee"?"chase":"tee",o(),Sn(),xe(c.view==="tee"?"Tee camera":"Chase camera",1);break;case"throw":ce==="ready"?Qe():ce==="timing"&&ft();break;case"cancel":De(!0);break;case"next":Ue();break;case"left":lt(-.5);break;case"right":lt(.5);break;case"shape":Ne();break;case"suggest":le(Z.type),Ne();break;case"discs":Ce();break;case"equip":Ph(s,se.dataset.disc)&&(o(),le(Z.type),qe());break;case"options":ve();break;case"toggleSound":c.muted=!c.muted,Mu(c),ve();break;case"togglePreview":c.preview=me=!me,ee=!0,ve();break;case"help":Q();break;case"close":case"pauseBack":qe();break;case"pause":W();break;case"reset":if(!d.previousLie||ce!=="ready")return;d.lie=d.previousLie,d.previousLie=null,d.strokes++,d.penalties++,o(),De(),xe("Previous lie · +1 stroke");break;case"replay":Xe();break;case"endReplay":Dt();break;case"hub":o(),a("hub");break;case"setup":a("practice");break;case"retry":a("play",{round:e,retry:!0});break;default:uf.includes(k)?(le(k),Ne()):ki.includes(k)&&je(k)}}function et(k,se){k==="power"?Z.power=Oc(Math.round(se),5,100)/100:k==="angle"?Z.angle=Oc(Math.round(se*10)/10,-5,36):k==="nose"||k==="hyzer"?Z[k]=se:(c[k]=se/100,Mu(c));const ae=k==="power"?Math.round(Z.power*100):k==="angle"?Z.angle:se,Ge=["angle","nose","hyzer"].includes(k)?"°":"%";N.querySelectorAll(`[data-param="${k}"]`).forEach(Be=>Be.value=ae),N.querySelectorAll(`[data-value="${k}"]`).forEach(Be=>Be.value=ae+Ge),ee=!0}function lt(k){Z.aim=Wr(Z.aim+k),ee=!0}const St=(k,se)=>Number(j.has(k)||j.has(se)),mt=()=>St("ArrowRight","KeyD")-St("ArrowLeft","KeyA");function ht(k){if(!j.size)return;const se=St("ArrowUp","KeyW")-St("ArrowDown","KeyS"),ae=+j.has("KeyE")-+j.has("KeyQ");for(mt()&&lt(mt()*k*28),J+=k;J>=.04;)se&&et("power",Z.power*100+se),ae&&et("angle",Z.angle+ae*.5),J-=.04}function Ye(k){if(k.ctrlKey||k.altKey||k.metaKey||!Se||document.querySelector("dialog[open]"))return;const se=A(k.code);if(se==="Escape"){if(k.repeat)return;k.preventDefault(),k.stopPropagation(),be?qe():ce==="timing"||ce==="gesture"?vt():ce==="replay"?Dt():W();return}if(se==="KeyR"&&(!be||be==="summary"||be==="trace")&&!k.repeat){Xe();return}if(!(be||ce==="gesture")){if(se==="KeyM"&&ce==="ready")return q();if(!(k.target.matches("input")&&se.startsWith("Arrow")))if(se==="Space"||se==="Enter"){if(["Space","Enter"].includes(k.code)&&k.target.matches("button:focus-visible")||(k.preventDefault(),k.repeat))return;ce==="landed"?ws():ce==="replay"?Dt():$e("throw")}else/^(Arrow(Left|Right|Up|Down)|Key[WASDQE])$/.test(se)?(k.preventDefault(),k.repeat||(j.add(se),J=0,ce==="ready"&&ht(.04))):/^Digit[1-4]$/.test(se)&&!k.repeat&&je(ki[Number(se.slice(-1))-1])}}function vt(){ce==="gesture"&&Me?.stroke&&(Z.power=Me.stroke.target),De(!0)}function ct(k,se){const ae=Ie.hit||{x:F.clientWidth*.5,y:F.clientHeight*.645,rx:40,ry:40};return((k-ae.x)/(ae.rx+10))**2+((se-ae.y)/(ae.ry+12))**2<=1}function rn(k){if(be||k.button!==0||Me)return;if(k.target===F&&ce==="replay")return Dt();const se=k.target.closest("button")?.dataset.do,ae=se==="steerL"?-1:se==="steerR"?1:0;if(!((k.target!==F||!["ready","flight"].includes(ce))&&!ae)&&(Me={id:k.pointerId,x:k.clientX,y:k.clientY,aim:Z.aim,angle:Z.angle,direction:ae},k.target.setPointerCapture(k.pointerId),We=ae,ce==="ready"&&ct(k.clientX,k.clientY))){const Ge=r1(k.clientX,k.clientY,k.timeStamp,F.clientHeight,Z.power);Me.stroke=Ge,ce="gesture",de={draw:0,snap:0},G.hidden=!1,ne.hidden=!0,Sn(),Gd(G,Ge)}}function Ri(k){if(!Me&&k.target===F&&ce==="ready"&&(F.style.cursor=ct(k.clientX,k.clientY)?"grab":"crosshair"),k.pointerId!==Me?.id||Me.direction)return;const se=k.clientX-Me.x;if(ce==="gesture"){const ae=Me.stroke;for(const Kt of k.getCoalescedEvents?.()||[])Rc(ae,Kt.clientX,Kt.clientY,Kt.timeStamp);Rc(ae,k.clientX,k.clientY,k.timeStamp),Z.power=ae.power,de.draw=Math.max(ae.draw,ae.snap*.17),de.snap=ae.snap*.67;const Ge=ae.forward>Math.max(16,ae.length*.18),Be=U(".g-snap span"),wt=U(".g-snap small"),Pt=Ge?"Release to throw":ae.pulling?"Flick up for spin":"Pull down for power",pn=Ge?ae.drift<-.15?"Aiming left":ae.drift>.15?"Aiming right":"On line":ae.pulling?"Mint mark = selected power":"Flick up for spin";Be.textContent!==Pt&&(Be.textContent=Pt),wt.textContent!==pn&&(wt.textContent=pn),F.style.cursor="grabbing",ee=!0,Gd(G,ae)}else if(ce==="ready"){Z.aim=Wr(Me.aim+65*se/F.clientWidth);const ae=Me.y-k.clientY;Math.abs(ae)>9&&et("angle",Me.angle+(ae-Math.sign(ae)*9)*27/F.clientHeight),ee=!0}else We=Oc(se/60,-1,1)}function Wt(k){if(k.pointerId===Me?.id){if(ce==="gesture"){F.style.cursor="grab";const se=Me.stroke;Rc(se,k.clientX,k.clientY,k.timeStamp);const ae=o1(se);if(k.type!=="pointerup"||!ae){vt(),k.type==="pointerup"&&xe("Flick up to throw",1.3);return}ft(ae)}Me=null,We=0}}let Ci=!!navigator.getGamepads,bt=0,Ot=0,jt=-1;function Xt(k){if(!Ci)return;let se;try{se=Array.from(navigator.getGamepads()).find(it=>it?.connected&&it.mapping==="standard")}catch{Ci=!1}if(!se){Oe=0,jt=-1;return}let ae=0;for(let it=0;it<16;it++)se.buttons[it]?.pressed&&(ae|=1<<it);const Ge=se.index===jt?ae&~bt:0;if(jt=se.index,bt=ae,document.hidden||document.querySelector("dialog[open]"))return;const Be=it=>!!(Ge&1<<it),wt=it=>+!!(ae&1<<it),Pt=it=>Math.sign(se.axes[it])*Math.max(0,(Math.abs(se.axes[it])-.22)/.78),pn=Pt(0),Kt=Pt(1);if(Ot-=k,!ae&&!pn&&!Kt){Oe=Ot=0;return}if(N.dataset.pad="true",be){if(Be(1)||Be(9))return qe();const it=[...O.querySelectorAll("button:enabled,input:enabled")],bn=it.indexOf(document.activeElement),Ht=it[bn]||it[0];if(Be(0))return Ht?.click();const Cs=wt(15)-wt(14);if(Ot<=0&&Cs&&Ht?.matches("input"))Cs>0?Ht.stepUp():Ht.stepDown(),et(Ht.dataset.param,Ht.valueAsNumber),Ot=.075;else{const pu=+Be(13)-+Be(12)||!Ht?.matches("input")&&+Be(15)-+Be(14);pu&&it[(bn+pu+it.length)%it.length]?.focus()}return}if(Be(9))return W();if(ce==="flight"){Oe=pn||wt(15)-wt(14);for(let it=0;it<4;it++)Be(it)&&je(ki[it])}else if(ce==="ready"){if(Be(0))return Qe();if(Be(1))return Ce();if(Be(2))return Ne();if(Be(3))return Xe();if(pn&&lt(pn*k*34),Ot<=0){const it=wt(12)-wt(13)||-Math.sign(Kt),bn=wt(5)-wt(4),Ht=wt(15)-wt(14);Ht&&lt(Ht*.5),it&&et("power",Z.power*100+it),bn&&et("angle",Z.angle+bn*.5),(Ht||it||bn)&&(Ot=.105-.07*Math.abs(Kt))}}else ce==="timing"?Be(0)?ft():Be(1)&&De(!0):ce==="replay"&&Ge?Dt():ce==="landed"&&Be(0)&&ws()}function $t(k){if(!Se)return;const se=Math.min(.125,Math.max((k-Rs)/1e3,0));if(Rs=k,Xt(se),!!Se){if(!be){if(Le>0&&(Le-=se)<=0&&(ne.hidden=!0),ce!=="replay"&&(d.duration+=se),ce==="ready"&&ht(se),ce==="timing"){ye+=se;const ae=c.reduced?5.2:3.6;Ae=1-4*Math.abs(ye%ae/ae-.5),de.draw=Z.power*Math.min(1,ye/.52)*(.95+.05*Ae)}if(ce==="replay"&&Y.done)_e-=se,_e<=0&&Dt();else if(ce==="flight"||ce==="replay"){const ae=Math.min(H,se);H-=ae,de&&(de.snap=1-H/.105);const Ge=ce==="replay"&&!c.reduced&&!Y.grounded&&(Js(Y.pos,I.basket)<2.6||!Y.contacted&&Y.pos.y-Mt(I,Y.pos.x,Y.pos.z)<.56);for(pe+=(se-ae)*(Ge?.42:1);pe>=gu&&(pe-=gu,!!li()););}else ce==="landed"&&(Fe-=se)<=0&&ws();if(!be){(ee||Y||ce==="timing")&&yo(),ee&&!Y&&(ue=me?Wa(Z):[],ee=!1);const ae=H>0?null:Y;ie&&ae&&Ac(ie,I,{lie:Z.lie,aim:Z.aim,flight:ae,settings:c,small:!0}),K.update(se,ae,ae?null:de),Ie.draw({...Z,flight:ae,gesture:de,replay:ce==="replay",preview:Y?[]:ue,dt:se,index:He,practice:l})}}he=requestAnimationFrame($t)}}re(N,"click",k=>{const se=k.target.closest("button[data-do]");!se||se.disabled||(k.detail>0&&se.blur(),$e(se.dataset.do,se))}),re(N,"input",k=>{k.target.dataset.param&&et(k.target.dataset.param,k.target.valueAsNumber)}),re(window,"resize",()=>{(be==="map"||be==="trace")&&oe?.()}),re(window,"keydown",Ye),re(window,"keyup",k=>j.delete(A(k.code))),re(window,"blur",()=>{ce==="gesture"?vt():Re()}),re(document,"visibilitychange",()=>{document.hidden&&!be&&W()}),re(N,"pointerdown",rn),re(N,"pointermove",Ri),re(N,"pointerup",Wt),re(N,"pointercancel",Wt),re(N,"lostpointercapture",Wt),ge(),l||(n&&(s.stats.retries=(s.stats.retries??0)+1),s.round=d,o());let Rs=performance.now();return he=requestAnimationFrame($t),()=>{Se=!1,fe.abort(),cancelAnimationFrame(he),K.dispose(),Ie.dispose()}}export{hM as play};
