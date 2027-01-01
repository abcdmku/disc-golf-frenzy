const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./debug-Bht_OT-K.css"])))=>i.map(i=>d[i]);
(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))n(a);new MutationObserver(a=>{for(const r of a)if(r.type==="childList")for(const l of r.addedNodes)l.tagName==="LINK"&&l.rel==="modulepreload"&&n(l)}).observe(document,{childList:!0,subtree:!0});function s(a){const r={};return a.integrity&&(r.integrity=a.integrity),a.referrerPolicy&&(r.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?r.credentials="include":a.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(a){if(a.ep)return;a.ep=!0;const r=s(a);fetch(a.href,r)}})();const va="modulepreload",$a=function(e,t){return new URL(e,t).href},js={},_t=function(t,s,n){let a=Promise.resolve();if(s&&s.length>0){let c=function(h){return Promise.all(h.map(d=>Promise.resolve(d).then(u=>({status:"fulfilled",value:u}),u=>({status:"rejected",reason:u}))))};const l=document.getElementsByTagName("link"),i=document.querySelector("meta[property=csp-nonce]"),o=i?.nonce||i?.getAttribute("nonce");a=c(s.map(h=>{if(h=$a(h,n),h in js)return;js[h]=!0;const d=h.endsWith(".css"),u=d?'[rel="stylesheet"]':"";if(n)for(let y=l.length-1;y>=0;y--){const v=l[y];if(v.href===h&&(!d||v.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${h}"]${u}`))return;const p=document.createElement("link");if(p.rel=d?"stylesheet":va,d||(p.as="script"),p.crossOrigin="",p.href=h,o&&p.setAttribute("nonce",o),document.head.appendChild(p),d)return new Promise((y,v)=>{p.addEventListener("load",y),p.addEventListener("error",()=>v(new Error(`Unable to preload CSS for ${h}`)))})}))}function r(l){const i=new Event("vite:preloadError",{cancelable:!0});if(i.payload=l,window.dispatchEvent(i),!i.defaultPrevented)throw l}return a.then(l=>{for(const i of l||[])i.status==="rejected"&&r(i.reason);return t().catch(r)})};const wa={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"};const on=([e,t,s])=>{const n=document.createElementNS("http://www.w3.org/2000/svg",e);return Object.keys(t).forEach(a=>{n.setAttribute(a,String(t[a]))}),s?.length&&s.forEach(a=>{const r=on(a);n.appendChild(r)}),n},ka=(e,t={})=>{const n={...wa,...t};return on(["svg",n,e])};const Ma=[["path",{d:"M12 5v14"}],["path",{d:"m19 12-7 7-7-7"}]];const Sa=[["path",{d:"m12 19-7-7 7-7"}],["path",{d:"M19 12H5"}]];const Aa=[["path",{d:"M5 12h14"}],["path",{d:"m12 5 7 7-7 7"}]];const Ca=[["path",{d:"m5 12 7-7 7 7"}],["path",{d:"M12 19V5"}]];const za=[["path",{d:"M4 10a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z"}],["path",{d:"M8 10h8"}],["path",{d:"M8 18h8"}],["path",{d:"M8 22v-6a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v6"}],["path",{d:"M9 6V4a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2"}]];const xa=[["path",{d:"M12 7v14"}],["path",{d:"M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"}]];const La=[["path",{d:"M20 6 9 17l-5-5"}]];const Ta=[["path",{d:"m15 18-6-6 6-6"}]];const Pa=[["path",{d:"m9 18 6-6-6-6"}]];const Ea=[["path",{d:"m18 15-6-6-6 6"}]];const ja=[["path",{d:"m6 17 5-5-5-5"}],["path",{d:"m13 17 5-5-5-5"}]];const Ra=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"m9 12 2 2 4-4"}]];const qa=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"}],["path",{d:"M12 17h.01"}]];const Fa=[["circle",{cx:"12",cy:"12",r:"10"}]];const Ha=[["path",{d:"M20.2 6 3 11l-.9-2.4c-.3-1.1.3-2.2 1.3-2.5l13.5-4c1.1-.3 2.2.3 2.5 1.3Z"}],["path",{d:"m6.2 5.3 3.1 3.9"}],["path",{d:"m12.4 3.4 3.1 4"}],["path",{d:"M3 11h18v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z"}]];const Oa=[["path",{d:"M6 16.326A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 .5 8.973"}],["path",{d:"m13 12-3 5h4l-3 5"}]];const Da=[["path",{d:"m2 2 20 20"}],["path",{d:"M5.782 5.782A7 7 0 0 0 9 19h8.5a4.5 4.5 0 0 0 1.307-.193"}],["path",{d:"M21.532 16.5A4.5 4.5 0 0 0 17.5 10h-1.79A7.008 7.008 0 0 0 10 5.07"}]];const Ia=[["path",{d:"M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242"}],["path",{d:"M16 14v6"}],["path",{d:"M8 14v6"}],["path",{d:"M12 16v6"}]];const Na=[["path",{d:"M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242"}],["path",{d:"M8 15h.01"}],["path",{d:"M8 19h.01"}],["path",{d:"M12 17h.01"}],["path",{d:"M12 21h.01"}],["path",{d:"M16 15h.01"}],["path",{d:"M16 19h.01"}]];const Ba=[["path",{d:"M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"}]];const Ga=[["path",{d:"M16.17 7.83 2 22"}],["path",{d:"M4.02 12a2.827 2.827 0 1 1 3.81-4.17A2.827 2.827 0 1 1 12 4.02a2.827 2.827 0 1 1 4.17 3.81A2.827 2.827 0 1 1 19.98 12a2.827 2.827 0 1 1-3.81 4.17A2.827 2.827 0 1 1 12 19.98a2.827 2.827 0 1 1-4.17-3.81A1 1 0 1 1 4 12"}],["path",{d:"m7.83 7.83 8.34 8.34"}]];const Wa=[["path",{d:"m15 14 5-5-5-5"}],["path",{d:"M4 20v-7a4 4 0 0 1 4-4h12"}]];const Ua=[["path",{d:"M20 20v-7a4 4 0 0 0-4-4H4"}],["path",{d:"M9 14 4 9l5-5"}]];const Va=[["circle",{cx:"12",cy:"12",r:"10"}],["line",{x1:"22",x2:"18",y1:"12",y2:"12"}],["line",{x1:"6",x2:"2",y1:"12",y2:"12"}],["line",{x1:"12",x2:"12",y1:"6",y2:"2"}],["line",{x1:"12",x2:"12",y1:"22",y2:"18"}]];const Za=[["path",{d:"M11.562 3.266a.5.5 0 0 1 .876 0L15.39 8.87a1 1 0 0 0 1.516.294L21.183 5.5a.5.5 0 0 1 .798.519l-2.834 10.246a1 1 0 0 1-.956.734H5.81a1 1 0 0 1-.957-.734L2.02 6.02a.5.5 0 0 1 .798-.519l4.276 3.664a1 1 0 0 0 1.516-.294z"}],["path",{d:"M5 21h14"}]];const Ka=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M6 12c0-1.7.7-3.2 1.8-4.2"}],["circle",{cx:"12",cy:"12",r:"2"}],["path",{d:"M18 12c0 1.7-.7 3.2-1.8 4.2"}]];const _a=[["circle",{cx:"12",cy:"12",r:"10"}],["circle",{cx:"12",cy:"12",r:"2"}]];const Xa=[["path",{d:"M17.596 12.768a2 2 0 1 0 2.829-2.829l-1.768-1.767a2 2 0 0 0 2.828-2.829l-2.828-2.828a2 2 0 0 0-2.829 2.828l-1.767-1.768a2 2 0 1 0-2.829 2.829z"}],["path",{d:"m2.5 21.5 1.4-1.4"}],["path",{d:"m20.1 3.9 1.4-1.4"}],["path",{d:"M5.343 21.485a2 2 0 1 0 2.829-2.828l1.767 1.768a2 2 0 1 0 2.829-2.829l-6.364-6.364a2 2 0 1 0-2.829 2.829l1.768 1.767a2 2 0 0 0-2.828 2.829z"}],["path",{d:"m9.6 14.4 4.8-4.8"}]];const Qa=[["path",{d:"M4 22V4a1 1 0 0 1 .4-.8A6 6 0 0 1 8 2c3 0 5 2 7.333 2q2 0 3.067-.8A1 1 0 0 1 20 4v10a1 1 0 0 1-.4.8A6 6 0 0 1 16 16c-3 0-5-2-8-2a6 6 0 0 0-4 1.528"}]];const Ya=[["path",{d:"m17 3-5 5-5-5h10"}],["path",{d:"m17 21-5-5-5 5h10"}],["path",{d:"M4 12H2"}],["path",{d:"M10 12H8"}],["path",{d:"M16 12h-2"}],["path",{d:"M22 12h-2"}]];const Ja=[["path",{d:"m12 14 4-4"}],["path",{d:"M3.34 19a10 10 0 1 1 17.32 0"}]];const eo=[["path",{d:"M10.5 3 8 9l4 13 4-13-2.5-6"}],["path",{d:"M17 3a2 2 0 0 1 1.6.8l3 4a2 2 0 0 1 .013 2.382l-7.99 10.986a2 2 0 0 1-3.247 0l-7.99-10.986A2 2 0 0 1 2.4 7.8l2.998-3.997A2 2 0 0 1 7 3z"}],["path",{d:"M2 9h20"}]];const to=[["rect",{x:"3",y:"8",width:"18",height:"4",rx:"1"}],["path",{d:"M12 8v13"}],["path",{d:"M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7"}],["path",{d:"M7.5 8a2.5 2.5 0 0 1 0-5A4.8 8 0 0 1 12 8a4.8 8 0 0 1 4.5-5 2.5 2.5 0 0 1 0 5"}]];const so=[["path",{d:"M12 13V2l8 4-8 4"}],["path",{d:"M20.561 10.222a9 9 0 1 1-12.55-5.29"}],["path",{d:"M8.002 9.997a5 5 0 1 0 8.9 2.02"}]];const no=[["path",{d:"M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5"}]];const Rs=[["path",{d:"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"}],["path",{d:"M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"}]];const ao=[["path",{d:"M6 16c5 0 7-8 12-8a4 4 0 0 1 0 8c-5 0-7-8-12-8a4 4 0 1 0 0 8"}]];const oo=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M12 16v-4"}],["path",{d:"M12 8h.01"}]];const ro=[["path",{d:"m15.5 7.5 2.3 2.3a1 1 0 0 0 1.4 0l2.1-2.1a1 1 0 0 0 0-1.4L19 4"}],["path",{d:"m21 2-9.6 9.6"}],["circle",{cx:"7.5",cy:"15.5",r:"5.5"}]];const io=[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17"}]];const lo=[["path",{d:"M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"}],["path",{d:"M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"}]];const co=[["rect",{width:"18",height:"11",x:"3",y:"11",rx:"2",ry:"2"}],["path",{d:"M7 11V7a5 5 0 0 1 10 0v4"}]];const ho=[["path",{d:"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"}],["circle",{cx:"12",cy:"10",r:"3"}]];const uo=[["path",{d:"M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z"}],["path",{d:"M15 5.764v15"}],["path",{d:"M9 3.236v15"}]];const po=[["path",{d:"M7.21 15 2.66 7.14a2 2 0 0 1 .13-2.2L4.4 2.8A2 2 0 0 1 6 2h12a2 2 0 0 1 1.6.8l1.6 2.14a2 2 0 0 1 .14 2.2L16.79 15"}],["path",{d:"M11 12 5.12 2.2"}],["path",{d:"m13 12 5.88-9.8"}],["path",{d:"M8 7h8"}],["circle",{cx:"12",cy:"17",r:"5"}],["path",{d:"M12 18v-2h-.5"}]];const fo=[["rect",{width:"20",height:"14",x:"2",y:"3",rx:"2"}],["line",{x1:"8",x2:"16",y1:"21",y2:"21"}],["line",{x1:"12",x2:"12",y1:"17",y2:"21"}]];const mo=[["path",{d:"m18 8 4 4-4 4"}],["path",{d:"M2 12h20"}],["path",{d:"m6 8-4 4 4 4"}]];const go=[["path",{d:"M9 18V5l12-2v13"}],["circle",{cx:"6",cy:"18",r:"3"}],["circle",{cx:"18",cy:"16",r:"3"}]];const bo=[["path",{d:"m14.622 17.897-10.68-2.913"}],["path",{d:"M18.376 2.622a1 1 0 1 1 3.002 3.002L17.36 9.643a.5.5 0 0 0 0 .707l.944.944a2.41 2.41 0 0 1 0 3.408l-.944.944a.5.5 0 0 1-.707 0L8.354 7.348a.5.5 0 0 1 0-.707l.944-.944a2.41 2.41 0 0 1 3.408 0l.944.944a.5.5 0 0 0 .707 0z"}],["path",{d:"M9 8c-1.804 2.71-3.97 3.46-6.583 3.948a.507.507 0 0 0-.302.819l7.32 8.883a1 1 0 0 0 1.185.204C12.735 20.405 16 16.792 16 15"}]];const yo=[["path",{d:"M12 22a1 1 0 0 1 0-20 10 9 0 0 1 10 9 5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z"}],["circle",{cx:"13.5",cy:"6.5",r:".5",fill:"currentColor"}],["circle",{cx:"17.5",cy:"10.5",r:".5",fill:"currentColor"}],["circle",{cx:"6.5",cy:"12.5",r:".5",fill:"currentColor"}],["circle",{cx:"8.5",cy:"7.5",r:".5",fill:"currentColor"}]];const vo=[["rect",{x:"14",y:"3",width:"5",height:"18",rx:"1"}],["rect",{x:"5",y:"3",width:"5",height:"18",rx:"1"}]];const $o=[["path",{d:"M12 17v5"}],["path",{d:"M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z"}]];const wo=[["path",{d:"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z"}]];const ko=[["path",{d:"M12 2v10"}],["path",{d:"M18.4 6.6a9 9 0 1 1-12.77.04"}]];const Mo=[["path",{d:"m2 9 3-3 3 3"}],["path",{d:"M13 18H7a2 2 0 0 1-2-2V6"}],["path",{d:"m22 15-3 3-3-3"}],["path",{d:"M11 6h6a2 2 0 0 1 2 2v10"}]];const So=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"}],["path",{d:"M3 3v5h5"}]];const Ao=[["path",{d:"m16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"}],["path",{d:"m2 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"}],["path",{d:"M7 21h10"}],["path",{d:"M12 3v18"}],["path",{d:"M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2"}]];const Co=[["path",{d:"M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915"}],["circle",{cx:"12",cy:"12",r:"3"}]];const zo=[["path",{d:"M16 10a4 4 0 0 1-8 0"}],["path",{d:"M3.103 6.034h17.794"}],["path",{d:"M3.4 5.467a2 2 0 0 0-.4 1.2V20a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6.667a2 2 0 0 0-.4-1.2l-2-2.667A2 2 0 0 0 17 2H7a2 2 0 0 0-1.6.8z"}]];const xo=[["path",{d:"m21 17-2.156-1.868A.5.5 0 0 0 18 15.5v.5a1 1 0 0 1-1 1h-2a1 1 0 0 1-1-1c0-2.545-3.991-3.97-8.5-4a1 1 0 0 0 0 5c4.153 0 4.745-11.295 5.708-13.5a2.5 2.5 0 1 1 3.31 3.284"}],["path",{d:"M3 21h18"}]];const Lo=[["path",{d:"M21 4v16"}],["path",{d:"M6.029 4.285A2 2 0 0 0 3 6v12a2 2 0 0 0 3.029 1.715l9.997-5.998a2 2 0 0 0 .003-3.432z"}]];const To=[["path",{d:"M10 5H3"}],["path",{d:"M12 19H3"}],["path",{d:"M14 3v4"}],["path",{d:"M16 17v4"}],["path",{d:"M21 12h-9"}],["path",{d:"M21 19h-5"}],["path",{d:"M21 5h-7"}],["path",{d:"M8 10v4"}],["path",{d:"M8 12H3"}]];const Po=[["path",{d:"m10 20-1.25-2.5L6 18"}],["path",{d:"M10 4 8.75 6.5 6 6"}],["path",{d:"m14 20 1.25-2.5L18 18"}],["path",{d:"m14 4 1.25 2.5L18 6"}],["path",{d:"m17 21-3-6h-4"}],["path",{d:"m17 3-3 6 1.5 3"}],["path",{d:"M2 12h6.5L10 9"}],["path",{d:"m20 10-1.5 2 1.5 2"}],["path",{d:"M22 12h-6.5L14 15"}],["path",{d:"m4 10 1.5 2L4 14"}],["path",{d:"m7 21 3-6-1.5-3"}],["path",{d:"m7 3 3 6h4"}]];const Eo=[["path",{d:"M22 17v1c0 .5-.5 1-1 1H3c-.5 0-1-.5-1-1v-1"}]];const jo=[["path",{d:"M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z"}]];const qs=[["path",{d:"M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z"}],["path",{d:"M20 2v4"}],["path",{d:"M22 4h-4"}],["circle",{cx:"4",cy:"20",r:"2"}]];const Ro=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}]];const qo=[["path",{d:"M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"}]];const Fo=[["circle",{cx:"12",cy:"12",r:"4"}],["path",{d:"M12 2v2"}],["path",{d:"M12 20v2"}],["path",{d:"m4.93 4.93 1.41 1.41"}],["path",{d:"m17.66 17.66 1.41 1.41"}],["path",{d:"M2 12h2"}],["path",{d:"M20 12h2"}],["path",{d:"m6.34 17.66-1.41 1.41"}],["path",{d:"m19.07 4.93-1.41 1.41"}]];const Ho=[["circle",{cx:"12",cy:"12",r:"10"}],["circle",{cx:"12",cy:"12",r:"6"}],["circle",{cx:"12",cy:"12",r:"2"}]];const Oo=[["line",{x1:"10",x2:"14",y1:"2",y2:"2"}],["line",{x1:"12",x2:"15",y1:"14",y2:"11"}],["circle",{cx:"12",cy:"14",r:"8"}]];const Do=[["path",{d:"M21 4H3"}],["path",{d:"M18 8H6"}],["path",{d:"M19 12H9"}],["path",{d:"M16 16h-6"}],["path",{d:"M11 20H9"}]];const Io=[["rect",{width:"16",height:"16",x:"4",y:"3",rx:"2"}],["path",{d:"M4 11h16"}],["path",{d:"M12 3v8"}],["path",{d:"m8 19-2 3"}],["path",{d:"m18 22-2-3"}],["path",{d:"M8 15h.01"}],["path",{d:"M16 15h.01"}]];const No=[["path",{d:"M10 10v.2A3 3 0 0 1 8.9 16H5a3 3 0 0 1-1-5.8V10a3 3 0 0 1 6 0Z"}],["path",{d:"M7 16v6"}],["path",{d:"M13 19v3"}],["path",{d:"M12 19h8.3a1 1 0 0 0 .7-1.7L18 14h.3a1 1 0 0 0 .7-1.7L16 9h.2a1 1 0 0 0 .8-1.7L13 3l-1.4 1.5"}]];const Bo=[["path",{d:"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"}],["path",{d:"M12 9v4"}],["path",{d:"M12 17h.01"}]];const Go=[["path",{d:"M10 14.66v1.626a2 2 0 0 1-.976 1.696A5 5 0 0 0 7 21.978"}],["path",{d:"M14 14.66v1.626a2 2 0 0 0 .976 1.696A5 5 0 0 1 17 21.978"}],["path",{d:"M18 9h1.5a1 1 0 0 0 0-5H18"}],["path",{d:"M4 22h16"}],["path",{d:"M6 9a6 6 0 0 0 12 0V3a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1z"}],["path",{d:"M6 9H4.5a1 1 0 0 1 0-5H6"}]];const Wo=[["path",{d:"M12 4v16"}],["path",{d:"M4 7V5a1 1 0 0 1 1-1h14a1 1 0 0 1 1 1v2"}],["path",{d:"M9 20h6"}]];const Uo=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"}],["path",{d:"M16 9a5 5 0 0 1 0 6"}],["path",{d:"M19.364 18.364a9 9 0 0 0 0-12.728"}]];const Vo=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"}],["line",{x1:"22",x2:"16",y1:"9",y2:"15"}],["line",{x1:"16",x2:"22",y1:"9",y2:"15"}]];const Zo=[["path",{d:"M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1"}],["path",{d:"M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4"}]];const Ko=[["path",{d:"M2 6c.6.5 1.2 1 2.5 1C7 7 7 5 9.5 5c2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"}],["path",{d:"M2 12c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"}],["path",{d:"M2 18c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"}]];const _o=[["path",{d:"M12.8 19.6A2 2 0 1 0 14 16H2"}],["path",{d:"M17.5 8a2.5 2.5 0 1 1 2 4H2"}],["path",{d:"M9.8 4.4A2 2 0 1 1 11 8H2"}]];const Xo=[["path",{d:"M18 6 6 18"}],["path",{d:"m6 6 12 12"}]];const Qo=[["path",{d:"M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"}]],Yo={ArrowDown:Ma,ArrowLeft:Sa,ArrowRight:Aa,ArrowUp:Ca,Backpack:za,BookOpen:xa,Check:La,ChevronLeft:Ta,ChevronRight:Pa,ChevronUp:Ea,ChevronsRight:ja,CircleCheck:Ra,CircleHelp:qa,Clapperboard:Ha,Cloud:Ba,CloudLightning:Oa,CloudOff:Da,CloudRain:Ia,CloudSnow:Na,Clover:Ga,CornerUpLeft:Ua,CornerUpRight:Wa,Crosshair:Va,Crown:Za,Disc:_a,Disc3:Ka,Dumbbell:Xa,Flag:Qa,FlipVertical2:Ya,Gauge:Ja,Gem:eo,Gift:to,Goal:so,Heart:no,Home:Rs,House:Rs,Infinity:ao,Info:oo,Key:ro,Layers:io,Leaf:lo,Lock:co,Map:uo,MapPin:ho,Medal:po,Monitor:fo,MoveHorizontal:mo,Music:go,Paintbrush:bo,Palette:yo,Pause:vo,Pin:$o,Play:wo,Power:ko,Repeat2:Mo,RotateCcw:So,Scale:Ao,Settings:Co,ShoppingBag:zo,Signature:xo,SkipForward:Lo,SlidersHorizontal:To,Snowflake:Po,Space:Eo,Sparkle:jo,Sparkles:qs,Square:Ro,Star:qo,Stars:qs,Sun:Fo,Target:Ho,Timer:Oo,Tornado:Do,Train:Io,Trees:No,TriangleAlert:Bo,Trophy:Go,Type:Wo,Volume2:Uo,VolumeX:Vo,Wallet:Zo,Waves:Ko,Wind:_o,X:Xo,Zap:Qo},Bt=new Map;function H(e,t=22){const s=e+t;if(!Bt.has(s)){const n=ka(Yo[e]||Fa);n.setAttribute("width",t),n.setAttribute("height",t),n.setAttribute("stroke-width","2.5"),n.setAttribute("aria-hidden","true"),Bt.set(s,n.outerHTML)}return Bt.get(s)}const Jo={coin:'<circle cx="24" cy="25" r="20" fill="#dc791a"/><circle cx="24" cy="22" r="19" fill="#ffce27"/><circle cx="24" cy="22" r="14" stroke="#d48613" fill="#ffb912"/><path d="M11 16Q15 6 27 8" stroke="#fff28d" fill="none"/><path d="M24 11l3.5 7.3L36 20l-6 5.5 1 8-7-4-7 4 1-8-6-5.5 8.5-1.7Z" fill="#fff582" stroke="none"/>',gem:'<path d="M3 18 12 6h24l9 12-21 25Z" fill="#8055fa"/><path d="M12 8h24l7 10H5Z" fill="#f1bcff" stroke="none"/><path d="m13 8 4 10 7-10 8 10 4-10M5 18h38L24 41Z" fill="#9c55ff" stroke="#7032c9" stroke-width="1.5"/><path d="m6 19 18 21-8-21Z" fill="#cd96ff" stroke="none"/><path d="m17 19 7 21 7-21Z" fill="#b667ff" stroke="none"/><path d="M9 15l5-6h9" fill="none" stroke="#fff"/>',bag:'<path d="M18 12V7q0-4 6-4t6 4v5" fill="none" stroke="#f0ad4a"/><rect x="4" y="25" width="40" height="18" rx="5" fill="#b44a16"/><path d="M8 38V21Q8 7 24 7t16 14v17q0 6-6 6H14q-6 0-6-6Z" fill="#ff8828"/><path d="M12 21q1-10 12-10t12 10" stroke="#ffc564" fill="none"/><rect x="13" y="27" width="22" height="13" rx="3" fill="#ffb738"/><path d="M14 31h20M22 17h4v4h-4z" fill="white"/><path d="M30 32v3" stroke="white"/>',cup:'<path d="M12 9H3q0 17 13 17m20-17h9q0 17-13 17M21 26h6v10h-6z" fill="#ffc132"/><path d="M10 5h28q0 24-14 24T10 5" fill="#ffcf24"/><path d="M15 9q0 10 5 14" stroke="#fff79f" fill="none"/><path d="M24 9l2 4 5 1-4 3 1 5-4-3-4 3 1-5-4-3 5-1Z" fill="#ff8c11" stroke="none"/><rect x="13" y="35" width="22" height="8" rx="2" fill="#e77923"/><path d="M18 39h12" stroke="#ffdf64"/>',play:'<path d="M10 9Q10 3 16 6L41 21Q46 24 41 27L16 42Q10 45 10 39Z" fill="#112c51"/>',egg:'<path d="M7 28Q7 16 18 5q6-5 12 0 11 10 11 23a17 17 0 1 1-34 0Z" fill="#fef9d8"/><path d="m8 22 9 3 7-6 7 6 9-3v8l-9 4-7-6-7 6-10-4Z" stroke="none" fill="#fb8b36"/><circle cx="23" cy="11" r="3" fill="#ffab27" stroke="none"/>'},le=e=>`<svg class="item-art" aria-hidden="true" viewBox="0 0 48 48" stroke="#0c2446" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round">${Jo[e]}</svg>`,as=e=>"$"+e.toLocaleString("en-US"),Rt=e=>`<div class="landscape" aria-hidden="true" style="--x:${e%2*100}%;--y:${Math.floor(e/2)*50}%"></div>`,kt=[[["Clover Run","orchard","clear",0],["Buttercup Bend","bend","clear",1],["Bluebird Banks","banks","breezy",-1],["Willow Pond","island","overcast",1],["Sunset Green","avenue","breezy",-1]],[["Fern Hollow","grove","overcast",-1],["Foxglove Trail","bend","clear",1],["Timberline","avenue","breezy",1],["Mossy Narrows","throat","rain",-1],["The Cathedral","arch","overcast",1]],[["Redstone Rim","banks","clear",1],["Copper Gulch","throat","breezy",-1],["Coyote Crossing","island","overcast",1],["Switchback","bend","breezy",-1],["Devil’s Bridge","bridge","clear",1]],[["Crystal Lake","island","clear",-1],["Aspen Pass","avenue","snow",1],["Blue Ice Run","banks","breezy",-1],["Avalanche Alley","throat","snow",1],["Glacier’s Edge","bridge","snow",-1]],[["Storm Harbor","banks","rain",-1],["Siren Point","arch","breezy",1],["Thunderhead","grove","overcast",1],["Maelstrom","island","rain",-1],["Eye of the Storm","vortex","rain",1]]],Fs={par:"Finish at par or better",birdie:"Make a birdie or better",clean:"Avoid penalty strokes",under:"Beat par",bogeyFree:"Play a bogey-free round"},mt=864e5,er=new Map;function Ae(e){let t=5381;for(const s of e)t=Math.imul(t,33)^s.charCodeAt(0);return er.get(t>>>0)??t>>>0}function Ce(e){function t(){return e=Math.imul(1664525,e)+1013904223>>>0,e/4294967296}for(let s=0;s<4;s++)t();return t}function it(e,t){const s=[...e];for(let n=s.length-1;n>0;n--){const a=Math.floor(t()*(n+1));[s[n],s[a]]=[s[a],s[n]]}return s}function Hs(e,t=Date.now()){const s=Math.floor(Number(t)/mt)*mt,n=e==="weekly",a=(new Date(s).getUTCDay()+6)%7,r=n?s-a*mt:s;return{start:r,end:r+mt*(n?7:1),key:new Date(r).toISOString().slice(0,10)}}const O=[{name:"Beginner",holes:3,multiplier:1,minutes:4,extra:0},{name:"Advanced",holes:5,multiplier:2.5,minutes:8,extra:13},{name:"Expert",holes:7,multiplier:5,minutes:13,extra:29},{name:"Championship",holes:9,multiplier:10,minutes:20,extra:44}],F=[{name:"Sunny Meadows",color:"#8eca48",description:"Open greens, soft breezes and quiet ponds.",hazard:"sand",weather:["clear","clear","breezy","overcast"],storm:"tornado",width:46,grade:.013,temp:24},{name:"Whispering Woods",color:"#37b484",description:"Thread the trees on rolling, wooded fairways.",hazard:"water",weather:["clear","overcast","breezy","rain"],storm:"hurricane",width:35,grade:.033,temp:17},{name:"Canyon Reach",color:"#f48946",description:"Crosswinds sweep the narrow red rock ridges.",hazard:"ravine",weather:["clear","breezy","breezy","overcast"],storm:"tornado",width:39,grade:.04,temp:29},{name:"Frostbound Peaks",color:"#78c5ff",description:"Steep mountain lines with icy landings.",hazard:"ice",weather:["clear","breezy","snow","snow"],storm:"blizzard",width:37,grade:.044,temp:-4},{name:"Tempest Dominion",color:"#a38bf7",description:"Gusty headlands, exposed greens and stormy skies.",hazard:"water",weather:["breezy","overcast","rain","rain"],storm:"hurricane",width:34,grade:.04,temp:19}];function rn(e,t){return{world:e,number:t+1,reward:30+14*e+4*t}}const _=kt.flatMap((e,t)=>e.map(([s,n,a,r],l)=>{const i=`w${t+1}c${l+1}`;return{...rn(t,l),id:i,name:s,kind:"campaign",seed:Ae(i),layout:n,sky:a,slope:r,finale:t===4&&l===4,requires:t===0?[]:kt[t-1].map((o,c)=>`w${t}c${c+1}`)}}));function Os(e,t){const s=e==="weekly",n=Ce(Ae(e+t.key)),a=F.map((i,o)=>o),r=s?a:it(a,n).slice(0,3),l=it(Object.keys(Fs),n);return r.map((i,o)=>{const c=`${e}-${t.key}-${o+1}`,h=l[o],[d,u,p]=kt[i][Math.floor(n()*5)],y=s&&o===4;return{...rn(i,o),kind:e,id:c,name:d+(s?" Masters":" Dash"),seed:Ae(c),rotation:t.key,startsAt:t.start,endsAt:t.end,objectiveId:h,objective:Fs[h],layout:u,sky:p,slope:n()<.5?-1:1,bonus:s?{cash:y?250:150,gems:y?5:3}:{cash:50,gems:1},finale:y}})}function He(e=Date.now()){const t=Hs("daily",e),s=Hs("weekly",e);return{daily:Os("daily",t),weekly:Os("weekly",s),dailyReset:t.end,weeklyReset:s.end}}function Ie(e,t,s){const n=Math.min(1,Math.max(0,s/e.distance));return(e.elevation??0)*n*n*(3-2*n)+(e.swell??0)*16*n*n*(1-n)*(1-n)}const ln=["clear","breezy","overcast","rain","snow"],Mt=["tornado","hurricane","blizzard"],Oe=e=>Math.round(e*10)/10+0;function cn(e,t,s,n){const a=Mt.includes(t),r=(n()<.5?-1:1)*(Math.PI/2+n()-.5),l=e===2?r:n()*2*Math.PI,i=Math.min(a?8.9:5.9,s*(a?1.5:t==="clear"?.6:1)),o=t==="snow"||t==="blizzard"?-5:t==="rain"||t==="hurricane"?Math.max(8,F[e].temp-3):F[e].temp;return{type:t,temp:o,gust:Oe(Math.min(3,i*.46)),wind:{x:Oe(Math.sin(l)*i),z:Oe(Math.cos(l)*i)}}}function tr(e,t,s,n,a){const{world:r,number:l,kind:i,sky:o,finale:c}=e,h=F[r],d=n===O[t].holes-1;let u=n===0||d?o:h.weather[Math.floor(a()*h.weather.length)];s==="frenzy"&&(c?u=["tornado","blizzard","hurricane"][n%3]:d&&(t>0||l>=3||r>=2||i!=="campaign")?u=h.storm:r===4&&n%2===0&&(u=l===2?"tornado":"hurricane"));const p=e.id==="w1c1"&&!n&&!t,y=.6+r*.53+t*.8+l*.12+(i==="weekly"?.7:0);return cn(r,u,p?0:y*(.8+a()*.35),a)}function sr(e,t,s,n){const{distance:a,width:r,world:l,trees:i,hazards:o,layout:c}=e,h=[6.6,4.4,3.1,2.4][t]-(s?.3:0),d=n()<.5?-1:1,u=(f,$,m=0)=>{const g=Oe(.33+n()*.32),b=$*Math.min(r/2-1,h+1+m+n()*1.4),w=f*a+n()-.5;o.some(k=>Math.hypot(b-k.x,w-k.z)<g+k.r+1)||i.some(k=>Math.hypot(b-k.x,w-k.z)<3.2)||i.push({x:b,z:w,r:g,height:Oe((l===1?10:6)+n()*5)})},p=(f,$,m=F[l].hazard,g=0)=>{const b=Math.min((r/2-h-1)/2,3.2+n()*1.4+t*.6+g);o.push({x:$*(h+b+n()*.7),z:f*a,r:b,type:m})},y=(f,$)=>{u(f,-1,$),u(f,1,$)};switch(c){case"orchard":p(.74,d,"sand"),y(.26,6),y(.54,4);break;case"avenue":p(.86,d);for(const f of[.18,.34,.5,.66])y(f,1);break;case"island":for(const f of[-1,1])p(.83,f,l===0?"water":void 0,2);y(.24,3);break;case"grove":p(.56,d);for(let f=0;f<8;f++)u(.16+f*.1,f%2?d:-d,f%3);break;case"banks":for(const f of[.28,.52,.76])p(f,d,l===0?"water":void 0);for(const f of[.32,.62,.82])u(f,-d);break;case"bend":p(.35,-d),p(.72,d),u(.33,d),u(.68,-d);break;case"bridge":for(const f of[.35,.5,.65])p(f,-1,void 0,3),p(f,1,void 0,3);y(.8);break;case"throat":p(.21,d),p(.8,-d),y(.37,3),y(.52),y(.67,3);break;case"arch":p(.6,-d),y(.26),y(.74);break;case"vortex":for(let f=0;f<5;f++)p(.18+f*.16,f%2?d:-d,f%2?"ravine":"water",2);y(.91);break;default:throw new Error("Unknown layout "+c)}const v=t+(s?1:0)+(l===1?4:0);for(let f=0;f<v;f++)y(.14+.72*n(),n()*5)}function nr(e,t,s,n,a){const{world:r,number:l}=e,i=F[r],o=e.kind==="weekly",c=e.id==="w1c1"&&!n&&!t,h=n===O[t].holes-1,d=Ae(`${e.seed}/${t}/${n}`),u=Ce(d),p=56+r*13+(l-1)*5+O[t].extra,y=h?12:[-12,0,8,-5,10,-9,6,-3][n],v=c?44:p+y+(o?8:0)+Math.floor(u()*5)-2,f=h?e.slope:u()<.5?-1:1,$=c?0:Oe(v*f*i.grade*(.55+u()*.45)),m={world:r,seed:d,layout:a,distance:v,elevation:$,preset:t,swell:c?0:(u()-.5)*.008*v,width:i.width-t*3-(o?2:0),par:v<130?3:v<178?4:5,tee:{x:0,y:0,z:0},basket:{x:0,y:$,z:v},trees:[],hazards:[],gate:null,weather:tr(e,t,s,n,Ce(Ae("wind"+d)))};if(sr(m,t,o,u),s==="frenzy"&&(n%2===0||e.finale)){const g=Math.min(49,v*.52);m.gate={x:(u()-.5)*3,z:g,y:Ie(m,0,g)+3}}return m}function ar(e,t){const{tee:s,basket:n,distance:a,weather:r,trees:l,hazards:i,width:o,gate:c}=e;return!(a>=35&&a<=195&&o>=22)||s.x!==0||s.z!==0||s.y!==Ie(e,0,0)||n.x!==0||n.z!==a||n.y!==Ie(e,0,a)||!(Math.abs(n.y)<=a*.05&&Math.abs(e.swell)<=a*.004)||!(Math.hypot(r.wind.x,r.wind.z)<=9&&r.gust>=0&&r.gust<=3)||!ln.includes(r.type)&&!(t==="frenzy"&&Mt.includes(r.type))||c&&!(t==="frenzy"&&Math.abs(c.x)<=2&&c.z>5&&c.z<a-5)?!1:[...l,...i].every(({x:h,z:d,r:u})=>u>0&&d>=5&&d<=a-4&&Math.abs(h)-u>=2&&Math.abs(h)+u<=o/2&&Math.hypot(h,d)-u>=5&&Math.hypot(h,d-a)-u>=5)}function qt(e,t,s){if(!Number.isInteger(t)||!O[t])throw new RangeError("Invalid preset");if(!["realistic","frenzy"].includes(s))throw new RangeError("Invalid mode");const n=Ce(Ae(`${e.seed}-layouts-${t}`)),a=kt[e.world].map(([,o])=>o).filter(o=>o!==e.layout),r=[...it(a,n),...it(a,n)];r[3]===r[4]&&r.splice(4,2,r[5],r[4]);const l=O[t].holes,i=Array.from({length:l},(o,c)=>{const h=c===l-1?e.layout:r[c],d=nr(e,t,s,c,h);if(!ar(d,s))throw new Error(`Invalid hole for ${e.id} at ${c+1}`);return d});return{...e,preset:t,mode:s,holes:i,par:i.reduce((o,c)=>o+c.par,0)}}function or(e,t,s,n){if(!F[e]||!Number.isFinite(t)||t<3||t>360)throw new RangeError("Invalid practice range");const a=ln.includes(s)||n==="frenzy"&&Mt.includes(s)?s:"clear",r=Ae(`practice/${e}/${a}`),l=a==="clear"?0:Mt.includes(a)?5:3.5;return{world:e,seed:r,distance:t,width:96,par:3,elevation:0,swell:0,layout:"practice",tee:{x:0,y:0,z:0},basket:{x:0,y:0,z:t},trees:[],hazards:[],gate:null,weather:cn(e,a,l,Ce(r))}}function dn(e,t){return e.delta-t.delta||e.strokes-t.strokes||e.penalties-t.penalties||t.birdies+t.eagles-e.birdies-e.eagles||e.time-t.time}const rr={daily:[[1,500,15],[3,350,10],[10,200,6],[25,100,3],[100,50,1]],weekly:[[1,2500,50],[3,1500,30],[10,900,20],[25,500,10],[100,250,5]]};function ir(e,t=400){const s=t<8?0:Math.floor(t/4),n=[];let a=1;for(const[r,l,i]of rr[e]){if(a>s)break;n.push({from:a,to:Math.min(r,s),cash:l,gems:i}),a=r+1}return n}const ut=["realistic","frenzy"],Ds=.3048,lr=.1,os={daily:{objective:35,cash:100,gems:2},weekly:{objective:75,cash:300,gems:5}},Pe=[{name:"Unfamiliar",xp:0},{name:"Recognizing",xp:3},{name:"Comfortable",xp:9},{name:"Experienced",xp:18},{name:"Expert",xp:36}],gt={holes:[[1,10,0],[10,30,0],[50,75,1],[100,150,2],[500,500,5]],birdies:[[1,20,0],[5,40,1],[25,100,2],[100,250,4]],aces:[[1,250,5],[5,350,6],[10,500,8]],throws:[[10,15,0],[100,75,1],[1e3,300,3]],discs:[[1,10,0],[10,75,2],[50,550,5]],discLevel:[[5,25,1],[10,50,1],[25,100,2],[50,400,5]],distance:[[100,15,0],[200,30,1],[300,100,2],[400,125,3],[500,150,3],[600,200,4],[750,250,5],[1e3,500,8]]};function cr(e){let t=0,s=0;for(const n of e)s=n===-1?s+1:0,t=Math.max(t,s);return t}function ye(e,t){return Number.isInteger(t)&&!!F[t]&&_.every(s=>s.world>=t||e.completed[s.id])}function hn(e,t){const s=_.some(l=>l.id===t),n=e.familiarity[t],a=s&&n>0?Math.min(n,Pe.at(-1).xp):0,r=Pe.findLastIndex(l=>l.xp<=a);return{name:Pe[r].name,xp:a,next:Pe[r+1]?.xp??null,benefit:e.settings.familiarity?lr*(r/(Pe.length-1)):0}}function ze({id:e,mode:t,preset:s}){return`${e}:${t}:${s}`}function rs(){return{holes:0,rounds:0,throws:0,aces:0,birdies:0,eagles:0,par:0,strokes:0,penalties:0,accurate:0,parked:0,daily:0,weekly:0,seconds:0,usage:{},longest:0,longestMake:0,bestStreak:0}}function Ne(e,t){const s=rs();for(const n of t?[t]:ut){const a=e.stats[n];if(a){for(const r of Object.keys(s))r!=="usage"&&(["longest","longestMake","bestStreak"].includes(r)?s[r]=Math.max(s[r],a[r]??0):s[r]+=a[r]??0);for(const[r,l]of Object.entries(a.usage??{}))s.usage[r]=(s.usage[r]??0)+l}}return s}function un(e,t){return t&&e.ledger.some(s=>s.id==="round:"+t)}function pn(e,t){if(typeof t.id!="string"||!t.id.trim()||un(e,t.roundId))return!1;const s=e.stats.recent??=[];return s.includes(t.id)?!1:(s.push(t.id),s.length>128&&s.shift(),!0)}function fn(e,t){return(!e.stats.active||e.stats.active.id!==t)&&(e.stats.active={id:t,holes:{},throws:0,puttersOnly:!0}),e.stats.active}function Wi(e,t){const{discId:s,mode:n,practice:a,distance:r,power:l,timing:i}=t,o=te.find(u=>u.id===s);if(!ut.includes(n)||!o||!e.inventory[s]||!["backhand","forehand","putt","approach"].includes(t.type)||n==="realistic"&&o.cyborg||!Number.isFinite(r)||r<0||!Number.isFinite(l)||l<0||l>1||!Number.isFinite(i)||Math.abs(i)>1||!pn(e,t))return;const c=Mr(e,t);if(a)return c;const h=fn(e,t.roundId);h.throws++,h.puttersOnly&&=o.type==="putter";const d=e.stats[n]??=rs();return d.throws++,d.usage[s]=(d.usage[s]??0)+1,Math.abs(i)<=.2&&d.accurate++,!t.penalty&&!t.teleported&&(d.longest=Math.max(d.longest,r),t.scored?d.longestMake=Math.max(d.longestMake,r):Number.isFinite(t.miss)&&t.miss>=0&&t.miss<=2&&(d.parked=(d.parked??0)+1)),c}const mn=e=>Number.isSafeInteger(e?.strokes)&&Number.isSafeInteger(e.penalties)&&e.penalties>=0&&e.strokes>2*e.penalties;function gn(e,t,s,n){const a=e.stats[t.mode]??=rs(),r=t.holes[s].par;a.holes++,a.par+=r,a.strokes+=n.strokes,a.penalties+=n.penalties,n.strokes===1&&a.aces++,n.strokes===r-1&&a.birdies++,n.strokes===r-2&&a.eagles++}function Ui(e,t){const{round:s,roundId:n,index:a,strokes:r,penalties:l}=t;if(!["campaign","daily","weekly"].includes(s.kind)||!ut.includes(s.mode)||!Number.isInteger(a)||!Number.isInteger(s.holes[a]?.par)||!mn(t)||!pn(e,t))return;const i=fn(e,n);i.holes[a]||(i.key=ze(s),i.holes[a]={strokes:r,penalties:l},gn(e,s,a,t))}function dr(e,t,s){switch(e){case"par":return t.delta<=0;case"birdie":return s.some(n=>n<0);case"clean":return t.penalties===0;case"under":return t.delta<0;case"bogeyFree":return s.every(n=>n<=0);default:return!1}}function hr(e,t,s,n,a){const{id:r,kind:l,rotation:i,startsAt:o,endsAt:c,bonus:h,name:d}=t,u=os[l],p=dr(t.objectiveId,s,n),y=s.time<o||s.time>=c||o<(e.stats[l+"Start"]??0);if(y)return{expired:y,objectiveMet:p};e.stats[l+"Start"]=o,!e.challenges[r]&&re(e,{id:"finish:"+r,reason:d+" completion",cash:h.cash,gems:h.gems})&&(e.challenges[r]={time:s.time,objective:!1});const v=e.challenges[r];return p&&v&&!v.objective&&re(e,{id:"objective:"+r,reason:d+" objective",cash:u.objective})&&(v.objective=!0),a.every(f=>e.challenges[f.id])&&re(e,{id:`set:${l}:${i}`,reason:`Full ${l} set`,cash:u.cash,gems:u.gems})&&(e.stats[l+"Set"]=!0),{expired:y,objectiveMet:p}}function ur(e,t,s){if(!t)return;const{kind:n,mode:a,preset:r,startsAt:l,id:i,holes:o}=t;if(!ut.includes(a)||!Number.isInteger(r)||!O[r]||!Array.isArray(s)||s.length!==O[r].holes||o?.length!==s.length)return;let c;if(n==="campaign")c=_;else if((n==="daily"||n==="weekly")&&Number.isSafeInteger(l)&&Number.isFinite(new Date(l).getTime()))c=He(l)[n];else return;const h=c.find(u=>u.id===i);if(!h||n==="campaign"&&!ye(e,h.world))return;const d=qt(h,r,a);if(!(d.seed!==t.seed||t.par!==d.par||!d.holes.every((u,p)=>mn(s[p])&&u.seed===o[p]?.seed&&u.par===o[p].par)))return{course:d,set:c}}function Vi(e,{id:t,round:s,scores:n,duration:a}){const r={cash:0,gems:0,stars:0,best:!1,bonusCash:0,bonusGems:0};if(typeof t!="string"||!t.trim()||un(e,t))return r;const l=ur(e,s,n);if(!l)return r;const{course:i,set:o}=l,{name:c,kind:h,mode:d,preset:u,par:p,holes:y}=i,v=ze(i),f=e.stats.active,$=f&&(f.id===t||!f.id&&f.key===v)?f:null,m=n.map((q,U)=>q.strokes-y[U].par);if($&&n.some(({strokes:q,penalties:U},ya)=>{const Nt=$.holes[ya];return Nt&&(Nt.strokes!==q||Nt.penalties!==U)}))return r;const g=m.reduce((q,U)=>q+U,0),b=n.reduce((q,U)=>q+U.penalties,0);if(!Number.isSafeInteger(p+g))return r;const w=g<=0?3:g<=n.length?2:1,k={id:i.id,name:c,kind:h,mode:d,preset:u,stars:w,par:p,delta:g,penalties:b,strokes:p+g,birdies:m.filter(q=>q===-1).length,eagles:m.filter(q=>q===-2).length,time:Date.now()},E=!e.records[v]||dn(k,e.records[v])<0,A=h==="campaign",P=!(A?e.completed[i.id]:e.challenges[i.id]),G=e.cash,R=e.gems,z=Math.round(i.reward*O[u].multiplier*(1+.1*(w-1)));if(!re(e,{id:"round:"+t,reason:`${c} · ${O[u].name}`,cash:z}))return r;let M;if(A){P&&re(e,{id:"finish:"+i.id,reason:c+" first clear",gems:1}),e.completed[i.id]=!0;const q=(e.familiarity[i.id]??0)+y.length;e.familiarity[i.id]=Math.min(q,Pe.at(-1).xp)}else M=hr(e,i,k,m,o);E&&(e.records[v]=k),n.forEach((q,U)=>{$?.holes[U]||gn(e,i,U,q)});const j=e.stats[d];j.rounds++,A||j[h]++,Number.isFinite(a)&&a>0&&(j.seconds+=Math.round(a)),j.bestStreak=Math.max(j.bestStreak,cr(m));const S=e.stats.feats??={};b===0&&(S.clean=!0),b>0&&g<=0&&(S.recovery=!0),m.every(q=>q<=0)&&(S.bogeyFree=!0),u===3&&g<0&&(S.champion=!0),g<0&&y.some(({weather:{wind:q}})=>Math.hypot(q.x,q.z)>=6)&&(S.wind=!0),$?.puttersOnly&&$.throws===k.strokes-b&&(S.putter=!0),$&&delete e.stats.active;const N=e.cash-G,ae=e.gems-R;return{cash:N,gems:ae,stars:w,best:E,first:P,delta:g,bonusCash:N-z,bonusGems:ae,...M}}const pr=[["clean","Safe hands","Finish a round without a penalty.",25,0,"flag"],["bogeyFree","Smooth sailing","Finish every hole at par or better in a round.",40,1,"star"],["recovery","Back in play","Finish at par or better despite a penalty.",50,1,"target"],["putter","One tool","Complete a round using only putters.",75,1,"disc"],["wind","Against the wind","Beat par with at least one hole in winds of 6 m/s or more.",100,2,"wind"],["champion","Below the line","Finish a Championship round under par.",150,3,"trophy"]];function Ft(e){const t=[],s=Ne(e),n=te.filter(o=>!o.starter&&e.inventory[o.id]),a=Math.max(0,...Object.values(e.inventory).map(o=>o.level)),r=Math.max(...Object.values(ve(e))),l=e.settings.units==="m";function i(o,c,h,d,u,p,y,v,f,$="both"){const{completedAt:m=null,claimedAt:g=null}=e.achievements[c]??{},b=m!==null?p:Math.min(p,Number(u)||0);t.push({id:c,name:h,category:o,description:d,icon:f,mode:$,target:p,progress:b,cash:y,gems:v,completedAt:m,claimedAt:g})}for(const[o,c,h,d,u,p]of pr)i("Achievements",o,c,h,e.stats.feats?.[o],1,d,u,p);i("Achievements","throwIn","Long shot",`Score from at least ${l?"15.24 m":"50 ft"} away.`,s.longestMake>=15.24,1,60,1,"target"),i("Achievements","parked","Parked",`Land within ${l?"2 m":"6.56 ft"} of the basket without scoring.`,s.parked,1,25,0,"target"),i("Achievements","streak","Hat trick","Make three consecutive birdies in a round.",s.bestStreak,3,75,1,"star"),i("Achievements","drill","Warm-up","Finish a strength drill.",e.training?.sessions,1,10,0,"medal"),i("Achievements","perfectDrill","Perfect form","Score 100% on a strength drill.",e.training?.best,100,75,1,"star");for(const[o,c,h,d]of[["holes","Complete","hole","holes"],["birdies","Score","birdie","birdies"],["aces","Score","ace","aces"],["throws","Make","throw","throws"]])for(const[u,p,y]of gt[o]){const v=u===1?h:d;i(o==="aces"&&u===1?"Achievements":"Milestones",o+u,u===1?`First ${h}`:`${u} ${d}`,`${c} ${u} ${v} outside practice.`,s[o],u,p,y,"medal")}for(const[o,c]of O.entries()){const h=Object.values(e.records).filter(d=>d.preset===o).length;i("Milestones","preset"+o,c.name+" finish",`Complete a ${c.holes}-hole round.`,h,1,15*(o+1),o,"flag")}for(const[o,c]of F.entries()){const h=_.filter(d=>d.world===o&&e.completed[d.id]).length;i("Milestones","arrive"+o,"Hello, "+c.name,"Complete your first campaign course here.",h,1,20+10*o,1,"flag"),i("Milestones","clear"+o,c.name+" champion","Complete all five campaign courses here.",h,5,500+o*100,10,"crown"),i("Collections","set"+o,c.name+" set","Collect all ten non-starter discs from this world.",n.filter(d=>d.world===o).length,10,250,3,"disc")}i("Milestones","campaign","World tour","Complete all 25 campaign courses.",_.filter(o=>e.completed[o.id]).length,_.length,2500,25,"trophy");for(const[o,c,h]of gt.discs)i("Collections","discs"+o,o===1?"New plastic":`${o} models`,`Collect ${o} distinct non-starter disc${o===1?"":"s"}.`,n.length,o,c,h,"disc");i("Collections","rarities","All colors","Own one disc of each rarity.",new Set(te.filter(o=>e.inventory[o.id]).map(o=>o.rarity)).size,8,300,5,"gem");for(const[o,c,h]of gt.discLevel)i("Milestones","discLevel"+o,`Disc level ${o}`,`Raise a disc to level ${o}.`,a,o,c,h,"disc");i("Milestones","skill","Specialist","Reach level 50 in any skill.",r,50,250,5,"medal");for(const o of ut){const c=e.stats[o]?.longest??0,h=o==="realistic"?"Realistic":"Frenzy";for(const[d,u,p]of gt.distance){if(o==="realistic"&&d>500)break;const y=l?Number((d*Ds).toFixed(2)):d,v=l?"m":"ft",f=l?Math.floor(c*100+1e-9)/100:Math.floor(c/Ds+1e-9);i("Milestones",`${o}-distance-${d}`,`${h} · ${y} ${v}`,"Reach this distance before first contact, without a penalty.",f,y,u,p,"wind",o)}}return i("Challenges","dailySet","Triple play","Finish all three courses in a single daily set.",e.stats.dailySet,1,75,1,"flag"),i("Challenges","weeklySet","All five","Finish all five courses in a single weekly set.",e.stats.weeklySet,1,150,2,"crown"),i("Challenges","fiveWeekly","Weekender","Complete five weekly rounds.",s.weekly,5,100,1,"trophy"),t}function fr(e){const t=Date.now(),s=[];for(const n of Ft(e))n.completedAt!==null||n.progress<n.target||(e.achievements[n.id]={completedAt:t,claimedAt:null},s.push({...n,completedAt:t}));return s}function mr(e,t="all"){const s={cash:0,gems:0,count:0};for(const n of Ft(e)){if(t!=="all"&&t!==n.id||n.completedAt===null||n.claimedAt!==null)continue;const{cash:a,gems:r}=n;re(e,{id:"award:"+n.id,reason:n.name,cash:a,gems:r})&&(e.achievements[n.id].claimedAt=e.ledger.at(-1).time,s.cash+=a,s.gems+=r,s.count++)}return s}const is={speed:{min:1,max:14,text:"How much launch speed the disc needs. Lower speeds suit newer arms."},glide:{min:1,max:7,text:"How readily the disc stays airborne."},turn:{min:-5,max:1,text:"More negative numbers drift farther right early on a right-handed backhand."},fade:{min:0,max:5,text:"Higher numbers finish harder left on a right-handed backhand."}},gr=[[[0,"Daisy",3,4,-1,1,168,"#ffba39"],[0,"Pollen",5,5,-2,1,166,"#d8e935"],[1,"Bumble",6,5,-2,2,170,"#f88427"],[1,"Clover",4,4,0,1,174,"#52de98"],[2,"Kestrel",7,6,-2,1,168,"#3fb9ff"],[3,"Sunbeam",8,6,-1,2,171,"#ffdc46"],[4,"Skylark",9,6,-2,2,172,"#fc7886"],[5,"Solar Byte",6,5,-1,1,170,"#33f3f0",!0],[6,"June Bug",2,5,0,0,171,"#cef76f"],[7,"Daybreak",10,6,-3,1,166,"#ff8371"]],[[0,"Moss",2,3,-1,0,174,"#95cb55"],[0,"Fern",4,5,-1,0,175,"#13cb91"],[1,"Juniper",6,4,-1,1,172,"#699fff"],[1,"Thicket",5,3,0,3,178,"#ff9933"],[2,"Woodsmoke",7,5,-2,0,169,"#aa82f9"],[3,"Red Fox",8,5,-1,1,173,"#ff5a39"],[4,"Heartwood",5,6,0,1,177,"#fdcd63"],[5,"Lumen",7,6,-1,1,172,"#73ff72",!0],[6,"Night Owl",9,4,-1,2,174,"#695cfb"],[7,"Wisp",3,5,-2,0,166,"#4bf0dc"]],[[0,"Sandstone",5,4,0,2,176,"#ec9557"],[0,"Gecko",7,5,-3,1,167,"#bbee5a"],[1,"Rimrock",8,4,0,3,174,"#fa6c4e"],[1,"Coyote",9,5,-2,2,170,"#faa530"],[2,"Mesa",10,6,-2,2,171,"#fb627b"],[3,"Afterburn",11,6,-3,2,168,"#ed4745"],[4,"Condor",12,6,-1,3,175,"#ffcf36"],[5,"Jetstream",10,5,0,2,174,"#ff44ba",!0],[6,"Gold Rush",4,3,1,4,178,"#eede61"],[7,"Mirage",13,6,-4,2,164,"#63dfed"]],[[0,"Powder",3,2,0,1,175,"#eaf9ff"],[0,"Flurry",6,6,-3,1,167,"#90c7ff"],[1,"Drift",8,6,-3,1,166,"#6ce1f1"],[1,"Icefall",4,2,0,3,177,"#4965f4"],[2,"Alpine",9,5,-3,2,169,"#8b91fa"],[3,"Polar Jet",11,6,-2,1,172,"#7b5bed"],[4,"Avalanche",12,5,-1,4,175,"#2fbdff"],[5,"Cryo Core",5,5,-2,0,173,"#59fff5",!0],[6,"Snowshoe",1,3,0,0,173,"#fe89b8"],[7,"Whiteout",14,6,-3,3,165,"#b2eaff"]],[[0,"Squall",6,3,0,3,176,"#598fff"],[0,"Gust",8,4,-1,3,174,"#9f9cf5"],[1,"Gale",9,4,0,4,175,"#ca7cff"],[1,"Monsoon",10,5,-1,3,174,"#569bee"],[2,"Thunder",11,4,0,4,175,"#f6d03e"],[3,"Surge",12,5,-2,3,173,"#f65495"],[4,"Typhoon",13,6,-1,3,175,"#9742ed"],[5,"Arc Flash",11,5,-1,2,174,"#ffe735",!0],[6,"Storm Eye",3,2,1,3,175,"#fa8c49"],[7,"Supercell",14,6,-2,4,175,"#cb64ff",!0]]],ee=["Common","Uncommon","Rare","Epic","Legendary","Mythic","Limited","Secret"],Be={strength:{name:"Strength",text:"Raise launch speed. Every six levels handle one faster speed class, up to 14."},accuracy:{name:"Accuracy",text:"Reduce aim errors. Hit your release and stay in bounds."},timing:{name:"Timing",text:"Tame early and late releases by practicing the timing meter."},backhand:{name:"Backhand",text:"Improve backhand drives by throwing backhand."},forehand:{name:"Forehand",text:"Improve forehand drives by throwing forehand."},putting:{name:"Putting",text:"Tighten short releases by putting into the chains."},approach:{name:"Approach",text:"Improve controlled approach shots by playing approaches."},wind:{name:"Wind reading",text:"Play in a breeze to limit crosswind drift."},control:{name:"Control",text:"Throw in Frenzy to spend less influence on steering."}};function Gt(e,[t,s,n,a,r,l,i,o,c=!1],h=!1){const d=n<=3?"putter":n<=5?"midrange":n<=9?"fairway":"distance",u=r+l<0?"Understable":r+l>=2?"Overstable":"Stable";return Object.freeze({id:s.toLowerCase().replaceAll(" ","-"),name:s,type:d,world:e,rarity:ee[t],speed:n,glide:a,turn:r,fade:l,weight:i,color:o,stability:u,cyborg:c,starter:h})}const te=[Gt(0,[0,"Skip",5,4,-1,1,172,"#ff6339"],!0),Gt(0,[0,"Pip",2,3,0,1,173,"#38cece"],!0),...gr.flatMap((e,t)=>e.map(s=>Gt(t,s)))],Ge=new Map(te.map(e=>[e.id,e])),ls=e=>({level:1,xp:0,throws:0,starter:e.starter});function br(e=Math.floor(Math.random()*2**32)){return{inventory:Object.fromEntries(te.filter(t=>t.starter).map(t=>[t.id,ls(t)])),equipped:"skip",skills:Object.fromEntries(Object.keys(Be).map(t=>[t,0])),shards:0,pity:[0,0,0],eggSeed:e>>>0,practiceStreak:0}}function cs(e,t){const s=Ge.get(t);return!s||!e.inventory[t]||s.cyborg&&e.mode!=="frenzy"?!1:(e.equipped=t,!0)}function bn(e,t){const s=Ge.get(t);if(!s)return null;const n=!!e.inventory[t],a=n?ee.indexOf(s.rarity)+1:0;return n?e.shards=(e.shards??0)+a:e.inventory[t]=ls(s),{disc:s,duplicate:n,shards:a}}const et=[[50,200,600],[75,250,750],[100,325,950],[125,425,1200],[150,500,1500]],yn=[{name:"Basic",odds:[56,30,10,3,1,0,0,0],guarantee:2},{name:"Advanced",odds:[10,38,31,14,6,1,0,0],guarantee:3},{name:"Elite",odds:[0,8,32,36,16,6,1.75,.25],guarantee:4}];function ds(e,t){return!Number.isInteger(t)||!et[t]?[]:yn.map(({name:s,odds:n,guarantee:a},r)=>{const l=e.pity[r],i=[...n];if(l>=9)for(let c=0;c<a;c++)i[a]+=i[c],i[c]=0;const o=te.filter(c=>c.world===t&&!c.starter&&i[ee.indexOf(c.rarity)]>0);return{name:s,tier:r,price:et[t][r],pity:l,pityRarity:ee[a],odds:i,items:o}})}function yr(e,t,s,n){if(!Number.isInteger(s))return null;const a=ds(e,t)[s];if(!a||!ye(e,t)||!re(e,{id:n,cash:-a.price,reason:a.name+" egg · World "+(t+1)}))return null;const r=Ce(e.eggSeed);let l=r()*100;const i=a.odds.findIndex(h=>(l-=h)<0),o=a.items.filter(h=>h.rarity===ee[i]),c=o[Math.floor(r()*o.length)];return e.eggSeed=Math.floor(r()*2**32),e.pity[s]=i>=yn[s].guarantee?0:a.pity+1,bn(e,c.id)}function vn(e,t,s=Date.now()){if(!Number.isInteger(t)||!et[t]||!Number.isFinite(s)||s<0)return null;const n=Math.floor(s/864e5),a=te.filter(h=>h.world===t&&!h.starter&&ee.indexOf(h.rarity)<=5),r=Math.floor(n/a.length),l=Ce(Math.imul(r*et.length+t,2654435761)),i=it(a,l)[n%a.length],o=et[t][0]*[2,3,5,8,12,18][ee.indexOf(i.rarity)],c="offer:"+n+":"+t;return{disc:i,price:o,id:c,purchased:e.ledger.some(h=>h.id===c)}}function vr(e,t,s=Date.now()){if(typeof t!="string")return null;const n=Number(t.split(":")[2]),a=vn(e,n,s);return!a||a.id!==t||!ye(e,n)||!re(e,{id:a.id,cash:-a.price,reason:"Daily disc · "+a.disc.name})?null:bn(e,a.disc.id)}const xe=50,$r=[5,10,25,40,50],fe=e=>e<xe?32+(e-1)*4:0,$n=Array.from({length:xe},(e,t)=>fe(t+1)).reduce((e,t)=>e+t),Re=e=>Number.isFinite(e)?Math.min(1,Math.max(0,e)):0;function se(e,t=e.equipped){const s=Ge.get(t)??Ge.get("skip"),{level:n,xp:a,throws:r=0}=e.inventory[s.id]??ls(s),l=s.glide+$r.filter(i=>n>=i).length/10;return{...s,base:s,level:n,xp:a,throws:r,glide:l,next:fe(n),design:e.cosmetics?.[s.id]}}function wr(e,t){const s=e.inventory[t];return!s||!Ge.has(t)||s.level>=xe||!(e.shards>=3)?!1:(e.shards-=3,s.level++,s.level===xe&&(s.xp=0),!0)}function wn(e,t){let s=Math.min($n,e.skills[t]??0),n=1;for(;n<xe&&s>=fe(n);)s-=fe(n),n++;return{level:n,xp:s,next:fe(n)}}function ve(e){return Object.fromEntries(Object.keys(Be).map(t=>[t,wn(e,t).level]))}function kn(e,t,s){const n=Math.min(s,Math.max(0,$n-e.skills[t]));return e.skills[t]+=n,n}function kr(e,t){if(!Re(t))return 0;const s=6+24*Re(t);return kn(e,"strength",Math.round(s*(e.trainingGear?1.1:1)))}function Mr(e,{discId:t=e.equipped,type:s="backhand",mode:n=e.mode,practice:a=!1,timing:r=0,power:l=1,scored:i=!1,distance:o=0,wind:c=0,penalty:h=0}){const d=e.inventory[t],u=Ge.get(t),p={discXP:0,skillXP:{},level:d?.level??0};if(!d||!u||u.cyborg&&n!=="frenzy"||!["putt","backhand","forehand","approach"].includes(s))return p;d.throws=(d.throws??0)+1;const y=s==="backhand"||s==="forehand",v=!i&&(o<1||y&&Re(l)<.2);e.practiceStreak=a&&v?Math.min(4,(e.practiceStreak??0)+1):0;const f=v?Math.max(0,4-e.practiceStreak)/8:h?.5:1,$=1-Re(Math.abs(r)),m=i?3:0,g=w=>Math.round(w*f),b=(w,k)=>{p.skillXP[w]=kn(e,w,g(k))};return b(s==="putt"?"putting":s,3+3*$+m),b("accuracy",1+2*$+m),b("timing",1+3*$),y&&Re(l)>=.6&&b("strength",3*Re(l)),c>=1&&b("wind",2+Math.min(3,c/3)+m),n==="frenzy"&&b("control",2+$+m),d.level===xe||(p.discXP=g(3+4*$+2*m),d.level===xe-1&&(p.discXP=Math.min(p.discXP,fe(d.level)-d.xp)),d.xp+=p.discXP,d.xp>=fe(d.level)&&(d.xp-=fe(d.level),d.level++),p.level=d.level),p}const St="disc-golf-frenzy.save",Mn=St+".backup",Ht=1,At=100,Ct=new WeakMap,Sr=Symbol("read-only"),me=e=>e!==null&&typeof e=="object"&&!Array.isArray(e),oe=e=>Number.isSafeInteger(e)&&e>=0,We=e=>typeof e=="string"&&e.trim().length>0,Sn=e=>e==="realistic"||e==="frenzy",Wt=e=>me(e)&&[e.x,e.y,e.z].every(Number.isFinite);function zt(){return{version:Ht,...br(),cash:At,gems:0,ledger:[],mode:"realistic",settings:{music:.35,sfx:.65,siren:.4,muted:!1,reduced:!1,units:"ft",camera:1,quality:"high",familiarity:!0,scale:1},round:null,seenIntro:!1,tutorial:0,completed:{},records:{},familiarity:{},achievements:{},challenges:{},stats:{},favorites:[],loadout:[],cosmetics:{},owned:[],pins:[],training:{sessions:0,best:0},trainingGear:!1,practice:{world:0,distance:61,weather:"clear"}}}function re(e,t){if(!me(t))return!1;const{id:s,reason:n,cash:a=0,gems:r=0}=t;if(!We(s)||!We(n)||!Number.isSafeInteger(a)||!Number.isSafeInteger(r)||!oe(e.cash)||!oe(e.gems)||e.ledger.some(o=>o.id===s))return!1;const l=e.cash+a,i=e.gems+r;return!oe(l)||!oe(i)?!1:(e.ledger.push(Object.freeze({id:s,reason:n,cash:a,gems:r,balance:l,gemBalance:i,time:Date.now()})),e.cash=l,e.gems=i,!0)}function Ar(e){if(!Array.isArray(e.ledger))return!1;const t=new Set;let s=At,n=0;for(const a of e.ledger)if(!me(a)||!We(a.id)||!We(a.reason)||t.has(a.id)||!Number.isSafeInteger(a.cash)||!Number.isSafeInteger(a.gems)||!oe(a.time)||(t.add(a.id),s+=a.cash,n+=a.gems,!oe(s)||!oe(n)||a.balance!==s||a.gemBalance!==n))return!1;return e.cash===s&&e.gems===n}function Cr(e){if(e===null)return!0;if(!me(e)||!me(e.round)||!Wt(e.lie)||!We(e.id))return!1;const{round:t,index:s,scores:n}=e;return Sn(t.mode)&&Number.isInteger(t.preset)&&t.preset>=0&&t.preset<=3&&Array.isArray(t.holes)&&Number.isInteger(s)&&s>=0&&s<t.holes.length&&Array.isArray(n)&&n.length===s&&t.holes.every(a=>Wt(a?.tee)&&Wt(a.basket)&&me(a.weather?.wind)&&Array.isArray(a.trees)&&Array.isArray(a.hazards))}function An(e){return e.version===Ht&&Ar(e)&&Sn(e.mode)&&Cr(e.round)&&[e.inventory,e.skills,e.settings,e.completed,e.records,e.familiarity,e.stats,e.achievements,e.challenges,e.cosmetics].every(me)&&We(e.equipped)&&Object.hasOwn(e.inventory,e.equipped)&&Object.entries(e.inventory).every(([t,s])=>te.some(n=>n.id===t)&&Number.isInteger(s?.level)&&s.level>=1&&s.level<=50&&Number.isFinite(s.xp))&&Object.keys(Be).every(t=>Number.isFinite(e.skills[t]))&&Array.isArray(e.pity)&&e.pity.length===3&&e.pity.every(oe)&&[e.owned,e.favorites,e.pins].every(Array.isArray)}function zr(e){const t=zt(),s={...t,...e,version:Ht,settings:{...t.settings,...e.settings},skills:{...t.skills,...e.skills}};if(!e.ledger&&(s.cash!==At||s.gems!==0)){if(!oe(s.cash)||!oe(s.gems))return null;s.ledger.push({id:"migration:0",reason:"Opening balance",cash:s.cash-At,gems:s.gems,balance:s.cash,gemBalance:s.gems,time:0})}return s}function Is(e){if(!e)return null;let t;try{t=JSON.parse(e)}catch{return null}if(!me(t))return null;if(t.version>Ht)throw new Error("Newer save format");return t.version===0&&(t=zr(t)),!t||!An(t)?null:(t.ledger.forEach(Object.freeze),t)}function xr(e){try{e??=globalThis.localStorage;const t=e.getItem(St),s=Is(t)??Is(e.getItem(Mn))??zt();return Ct.set(s,t),s}catch{const t=zt();return Ct.set(t,Sr),t}}function Lr(e,t){try{if(t??=globalThis.localStorage,!An(e)||t.getItem(St)!==(Ct.get(e)??null))return!1;const n=JSON.stringify(e);t.setItem(St,n),Ct.set(e,n);try{t.setItem(Mn,n)}catch{}return!0}catch{return!1}}const Ns={click:[[.05,.41,1,.24]],error:[[.05,.41,.53,.33]],throw:[[.55,2.49,1.13,.61]],chains:[[2.55,4.39,.83,1],[4.55,5,1.27,.32]],land:[[4.55,5,.97,.55]],penalty:[[4.55,5,.68,.58],[8.05,9.6,.57,.29]],egg:[[5.05,7.95,1,.83]],xp:[[6.31,7.95,1.54,.77]],coin:[[12.55,14.95,1.3,.53]],win:[[12.55,14.95,1,.71],[5.05,7.95,1.23,.44]],gate:[[8.05,9.6,1.58,.49],[6.31,7.95,1.22,.55]],speed:[[.96,2.49,1.83,.85],[8.05,9.6,1.47,.35]],glide:[[6.31,7.95,.88,.72],[.94,2.49,.63,.25]],turn:[[8.05,9.6,1.12,.45]],wind:[[.94,2.49,.55,.81],[6.31,7.95,.58,.51]],weather:[[.94,2.49,.47,.39]],thunder:[[57.05,62.4,1,.64]],siren:[[10.05,12.45,1.7,.91]]};let X={},Ee="home",ge,Cn,B,vt,Xt,lt,hs,je,Qt,Se,Xe,ke,tt,st;const $t=e=>Math.max(0,Math.min(1,Number(e)||0));function zn(e){if(us(e),tt||typeof document>"u")return;const t=async s=>{try{const n=await fetch(new URL("audio/"+s+".mp3",document.baseURI));if(n.ok)return await n.arrayBuffer()}catch{}};tt={bank:t("fairway"),music:t("green")},document.addEventListener("visibilitychange",()=>{B&&(document.hidden?(Ot(),B.suspend().catch(()=>{})):B.resume().catch(()=>{}))})}function qe(e,t=0){const s=B.createGain();return s.gain.value=t,s.connect(e),s}function ce(e,t,s=.018){e.setTargetAtTime(t,B.currentTime,s)}function us(e){X=e||{},B&&(ce(vt.gain,X.muted?0:$t(X.master??1)),ce(lt.gain,$t(X.sfx??.65)),ce(hs.gain,$t(X.siren??.4)*(X.reduced?.46:1)),(X.muted||X.siren===0||X.sfx===0)&&Ot(),fs())}function xn(){if(!(typeof window>"u")){if(!B){const e=window.AudioContext||window.webkitAudioContext;if(!e)return;tt||zn(X);try{B=new e}catch{return}const t=B.createDynamicsCompressor();t.threshold.value=-6,t.knee.value=6,t.ratio.value=12,t.connect(B.destination),vt=qe(t),Xt=qe(vt),lt=qe(vt),hs=qe(lt),je=B.createBiquadFilter(),je.type="lowpass",je.Q.value=.5,je.connect(Xt),us(X);const s=async n=>{const a=await n;if(a)return B.decodeAudioData(a)};s(tt.bank).then(n=>{n&&(Se=n,Ln(),st&&performance.now()<st&&De("siren"),st=null)}).catch(()=>{}),s(tt.music).then(n=>{n&&(Qt=ps(n,je,0,32,1,!0),fs())}).catch(()=>{})}B.state!=="running"&&B.resume().catch(()=>{})}}function ps(e,t,s,n,a,r=!1){const l=B.createBufferSource(),i=e.duration>(e===Se?63:32)+.02?1105/48e3:0;return l.buffer=e,l.playbackRate.value=a,l.connect(t),r?(l.loop=!0,l.loopStart=s+i,l.loopEnd=Math.min(e.duration,n+i),l.start(0,l.loopStart)):l.start(0,s+i,n-s),l}function Ot(){st=null,ke&&(ce(ke.volume.gain,0,.006),ke.node.stop(B.currentTime+.03),ke=null)}function De(e){if(X.muted||X.sfx===0||typeof document>"u"||document.hidden)return;const t=e==="siren";if(t){if(Ot(),X.siren===0)return;Se||(st=performance.now()+1100)}if(!Se)return;const s=e==="ability"?Ns.speed:Ns[e];if(Array.isArray(s))for(const[n,a,r,l]of s){const i=qe(t?hs:lt,l),o=ps(Se,i,n,a,r);t&&(ke={volume:i,node:o}),o.onended=()=>{ke?.node===o&&(ke=null),i.disconnect()}}}function Yt(){return["hurricane","blizzard","tornado"].includes(ge)}function fs(){const e=Ee==="daily"||Ee==="weekly"||Ee==="challenges",t=Ee==="pause",s=t?.14:Ee==="story"?.39:ge?.51:.74;ce(Xt.gain,s*$t(X.music??.35),.12),ce(je.frequency,t?720:ge&&!Yt()&&!e?3700:17e3,.24),Qt&&ce(Qt.playbackRate,Yt()?1.14:e?1.06:1,.55)}const Bs=[[15,23,1,.16,8500],[30,39,1,.22,14500],[39,48,.8,.14,1800],[48,57,.93,.24,2900],[39,48,1.2,.2,5100]],Tr={rain:[23,30,.94,.26,15e3],snow:[48,57,.74,.23,2100],blizzard:[48,57,1.23,.41,5300],hurricane:[23,30,1.11,.41,9900],tornado:[39,48,1.41,.35,6200]};function Ln(){if(Xe&&(ce(Xe.volume.gain,0,.12),Xe.node.stop(B.currentTime+.6),Xe=null),!ge||!Se)return;const[e,t,s,n,a]=Tr[ge]||Bs[Cn]||Bs[0],r=qe(lt),l=B.createBiquadFilter();l.type="lowpass",l.frequency.value=a,l.connect(r);const i=ps(Se,l,e,t,s,!0);ce(r.gain,n,.25),Xe={node:i,volume:r}}function Pr(e,t,s,n=!1){Ot(),Ee=e,ge=t,Cn=s,B&&(fs(),Ln()),!n&&ge==="tornado"?De("siren"):!n&&ge==="hurricane"?De("thunder"):!n&&Yt()&&De("weather")}const Ut=(e,t)=>t.map(([s,n,a=0,r=0])=>({id:e+":"+s,key:e,value:s,name:n,cash:a,gems:r})),ms=[...Ut("face",[["original","Signature"],["blank","Porcelain"],["wave","Rip tide"],["rings","Bullseye",20],["splatter","Paint riot",30],["marble","Liquid marble",45],["burst","Sunburst",40],["spiral","Tie-dye",75],["mist","Sea glass",60],["peaks","First light",0,2],["lattice","Kaleidoscope",0,3]]),...Ut("finish",[["satin","Satin"],["pearl","Pearlescent",25],["jewel","Jewel",35],["flake","Metal flake",45],["iris","Iridescent",0,2],["halo","Halo rim",80],["phosphor","Afterglow",0,3],["circuitry","Circuit",0,4]]),...Ut("trail",[["wake","Air wake"],["comet","Comet",25],["fire","Embers",60],["neon","Neon ribbon",55],["echo","Echo",45],["rings","Halo rings",40],["sparks","Sparks",50],["ice","Frost mist",65],["bolt","Lightning",0,2],["stars","Stardust",0,3],["prism","Prism",0,4]])],bt=(e,t,s,n)=>Number.isFinite(e)?Math.max(t,Math.min(e,s)):n,Qe=(e,t)=>/^#[a-f0-9]{6}$/i.test(e)?e:t,Er=["#ff5228","#49ef99","#ffce47","#83eaff","#ff5fdc"],Tn=["halo","phosphor","circuitry"];function xt(e,t=e.design){const s=t||{},n=Qe(s.color,Qe(e.color,"#52de98")),a=l=>ms.find(i=>i.key===l&&i.value===s[l])?.value,r=a("finish")||"satin";return{face:a("face")||"original",finish:r,trail:a("trail")||"wake",color:n,accent:Qe(s.accent,e.starter?"#ffcb34":Er[e.world]||"#ff5727"),rim:Qe(s.rim,n),glow:Qe(s.glow,e.cyborg?n:"#52ffec"),intensity:bt(s.intensity,0,1,e.cyborg?.6:Tn.includes(r)?.5:0),length:bt(s.length,.5,2,1),scale:bt(s.scale,.65,1.7,1),rotation:bt(s.rotation,0,360,0),stencil:["stars","flight","lightning"].includes(s.stencil)?s.stencil:"none",stamp:s.stamp===!0}}function Jt(e,t){const s=ms.filter(n=>(n.cash||n.gems)&&t[n.key]===n.value&&!e.owned.includes(n.id));return{unlocks:s,cash:s.reduce((n,a)=>n+a.cash,0),gems:s.reduce((n,a)=>n+a.gems,0)}}function jr(e,t,s,n=[]){if(!Object.hasOwn(e.inventory,t))return!1;const a=xt(se(e,t),s),{unlocks:r,cash:l,gems:i}=Jt(e,a);if(r.length!==n.length||r.some(o=>!n.includes(o.id)))return!1;if(r.length){if(!re(e,{id:"paint:"+n.join("+"),cash:-l,gems:-i,reason:"Disc studio · "+r.map(o=>o.name).join(", ")}))return!1;e.owned.push(...r.map(o=>o.id))}return e.cosmetics[t]=a,!0}const ne=Math.PI*2,T="#0a2344",L="#fffced";function Pn(e){let t=17;for(const s of e)t=Math.imul(t,31)+s.charCodeAt(0);return()=>(t=Math.imul(t,1664525)+1013904223>>>0)/2**32}function de(e,t,s){const n=r=>[1,3,5].map(l=>parseInt(r.slice(l,l+2),16)),a=n(t);return"#"+n(e).map((r,l)=>Math.round(r+(a[l]-r)*s).toString(16).padStart(2,"0")).join("")}function nt(e,t){return t.forEach((s,n)=>e.addColorStop(n/(t.length-1),s)),e}function x(e,t,s,n,a){e.fillStyle=a,e.beginPath(),e.arc(t,s,n,0,ne),e.fill()}function V(e,t,s,n,a=0,r=ne){e.strokeStyle=n,e.lineWidth=s,e.beginPath(),e.arc(0,0,t,a,r),e.stroke()}function C(e,t,s){e.fillStyle=t,e.beginPath();for(let n=0;n<s.length;n+=2)e.lineTo(s[n],s[n+1]);e.closePath(),e.fill()}function ie(e,t,s){e.save();for(let n=0;n<t;n++)s(n),e.rotate(ne/t);e.restore()}function ue(e,t,s,n,a){const r=n*.24;C(e,a,[t,s-n,t+r,s-r,t+n,s,t+r,s+r,t,s+n,t-r,s+r,t-n,s,t-r,s-r])}function Vt(e,t,s,n,a,r){e.save(),e.translate(t,s),e.scale(n,n),C(e,a,[-84,80,-32,27,-26,29,0,0,30,32,39,31,87,85]),C(e,r,[0,0,30,32,39,31,87,85,7,84,14,62,-3,35,11,42]),C(e,L,[-33,33,0,0,25,27,8,16,13,31,-2,15,-14,31,-13,19]),e.restore()}function Rr(e,t,s,n,a){e.save(),e.translate(t,s),e.scale(n,n),C(e,a,[0,-40,6,-27,3,-28,9,-20,4,-20,11,-12,6,-13,13,-3,2,-6,2,0,-2,0,-2,-7,-14,-3,-7,-14,-12,-11,-5,-22,-9,-20,-3,-29,-6,-26]),e.restore()}function En(e,t,s,n){const{color:a,accent:r}=t,l=s===4,i=de(a,T,.52),o=nt(e.createLinearGradient(0,-76,0,40),l?[T,i,a]:[a,de(a,L,.46),"#ffdf87"]),c=n()*72-36;x(e,0,0,150,o),x(e,c,-29,28,"#fffae04c"),x(e,c,-29,21,L);for(let h=0;h<12;h++){const d=n()*140-70,u=n()*38-56;h%4?C(e,"#ffffffaa",[d,u,d+10,u-2,d+32,u,d+8,u+1]):ue(e,d,u,n()*3+1,L)}if(s===2)for(const h of[-1,1])e.save(),e.scale(h,1),e.translate(n()*18-9,n()*15-8),C(e,r,[0,26,18,1,21,-19,32,-20,34,-32,58,-30,65,-11,105,-6,133,64]),C(e,i,[12,57,50,7,49,-25,58,-30,65,-11,105,-6,133,64]),C(e,T,[20,38,60,12,66,-4,90,-12,114,75]),e.restore();else Vt(e,-53,-18,1,de(a,L,.25),i),Vt(e,55,-31,1.1,a,i),Vt(e,n()*30-15,-38,1.3,r,i);if(l&&(C(e,L,[36,-64,8,-32,20,-34,-9,-2,31,-32,21,-32]),C(e,r,[-17,-47,-42,-18,-31,-21,-59,9,-22,-23,-34,-20])),C(e,T,[-140,-7,-47,4,-5,23,20,22,105,-4,140,140,-140,140]),C(e,a,[-55,30,40,29,3,37,37,41,2,46,58,57,-23,52,16,43,-20,36]),s!==2)for(const h of[-1,1])for(let d=0;d<10;d++){const u=27+d*5;Rr(e,h*u,28-u*.25,(n()+.4)*u/(s===1?39:77),T)}}function qr(e,t,s){x(e,0,0,120,nt(e.createLinearGradient(0,-80,0,20),[t.color,L])),x(e,13,-21,34,t.accent);for(let n=0;n<5;n++){const a=-33+n*9;C(e,L,[0,a,60,a-1,52,a+2])}for(let n=0;n<4;n++){e.fillStyle=[L,t.color,de(T,t.color,.55),T][n];const a=n*11;e.beginPath(),e.moveTo(-94,6+a),e.bezierCurveTo(-68,14+a,-42,-55+a,-5,-26+a),e.bezierCurveTo(-32,-25+a,-23,21+a,19,4+a),e.bezierCurveTo(45,-11+a,68,-9+a,94,-19+a),e.lineTo(94,96),e.lineTo(-94,96),e.fill()}for(let n=0;n<20;n++)x(e,-12-s()*44,-44+s()*34,s()*3,L);for(let n=0;n<3;n++){const a=8+n*18,r=-56+s()*16;C(e,T,[a-9,r,a,r+3,a+9,r-2,a,r+7])}}const Gs={insect:["Bumble","June Bug"],raptor:["Kestrel","Skylark","Night Owl","Condor"],fox:["Red Fox","Coyote"],frost:["Flurry","Powder","Cryo Core","Whiteout"],bolt:["Thunder","Storm Eye","Supercell","Arc Flash","Afterburn"],leaf:["Fern","Heartwood","Juniper"]};function Fr(e,t,s){const n=de(T,t.color,.23);switch(x(e,0,0,134,n),e.save(),e.translate(0,-12),ie(e,18,a=>C(e,a%2?t.color+"3b":"#ffffff1b",[0,0,-15,-105,15,-105])),V(e,54,2,t.color),V(e,49,.7,L),s){case"insect":e.rotate(.34),x(e,0,-30,16,T);for(const a of[-1,1])e.save(),e.scale(a,1),x(e,34,-14,21,L),x(e,34,-14,15,"#9ddffa"),x(e,34,11,14,L),C(e,T,[2,-33,26,-54,22,-47,13,-30]),x(e,23,-52,5,t.accent),e.restore();x(e,0,0,34,T),x(e,0,0,30,t.color),C(e,T,[-28,-15,30,-15,34,-6,-31,-6]),C(e,T,[-31,4,32,4,30,15,-30,15]);break;case"fox":case"raptor":{const a=s==="fox",r=a?-58:-40;for(const l of[-1,1])e.save(),e.scale(l,1),C(e,T,[0,-38,17,-33,61,r,46,-4,55,9,0,49]),C(e,t.color,[0,-32,16,-28,54,r+6,39,-3,48,7,0,44]),C(e,L,[0,3,21,-5,48,7,0,44]),C(e,T,[4,-9,46,-24,32,-8,25,6,10,1]),x(e,19,-6,7,t.accent),x(e,19,-6,4,T),x(e,21,-8,1.5,L),e.restore();C(e,T,a?[-11,19,11,19,0,31]:[0,-2,12,10,0,33,-12,10]),a||C(e,"#ffbd22",[0,3,8,11,0,26,-8,11]);break}case"frost":ie(e,6,()=>{C(e,t.color,[-6,0,-6,-47,0,-61,6,-47,6,0]),C(e,L,[-3,0,-3,-24,-16,-34,-16,-42,0,-30,16,-42,16,-34,3,-24,3,0]),ue(e,0,-46,7,L)}),x(e,0,0,14,t.accent),ue(e,0,0,14,L);break;case"leaf":e.rotate(.46);for(const a of[-1,1])e.save(),e.scale(a,1),C(e,t.accent,[0,-63,25,-26,35,6,22,26,0,38]),C(e,a>0?L:t.color,[0,-49,20,-16,30,6,0,36]),C(e,T,[0,14,20,0,1,21,0,56,-2,49,0,-30,4,0,15,-12,0,7]),e.restore();break;case"bolt":C(e,t.accent,[-6,-55,45,-59,16,-16,50,-17,-32,52,-13,5,-45,12]),C(e,L,[-1,-50,32,-53,2,-10,31,-10,-18,31,-4,0,-32,3]);break}e.restore()}function Hr(e,t,s,n){const a=Object.keys(Gs).find(i=>Gs[i].includes(t.name));if(a)Fr(e,s,a);else if(["Pip","Wisp","Drift","Monsoon","Surge","Typhoon","Mirage"].includes(t.name))qr(e,s,n);else if(t.world===0&&["Daisy","Clover","Pollen"].includes(t.name)){const i=t.name==="Clover",o=t.name==="Pollen",c=de(T,s.color,.28);x(e,0,0,94,s.color),ie(e,28,d=>C(e,d%2?"#ffffff4a":"#ff5f2617",[0,0,-6,-90,6,-90])),e.save(),e.translate(0,-13),e.rotate(-.36),ie(e,i?4:o?6:10,()=>{e.fillStyle=i?"#177c56":o?"#ffda32":L,e.strokeStyle=T,e.lineWidth=2.5,e.beginPath(),i?(e.moveTo(0,0),e.bezierCurveTo(-55,-35,-19,-64,0,-40),e.bezierCurveTo(24,-66,51,-35,0,0)):e.ellipse(0,-31,o?16:10,22,0,0,ne),e.fill(),e.stroke(),C(e,i?"#65ffc4":"#ff873466",[-4,-15,0,-42,4,-15])}),x(e,0,0,i?8:22,T),x(e,0,0,i?5:19,i?"#caff68":"#ff9f19"),i||(x(e,-2,-3,15,"#ffdc30"),x(e,-7,-4,2.6,T),x(e,7,-4,2.6,T),V(e,9,2.4,T,.49,2.62)),e.restore();for(const d of[-1,1])ue(e,d*59,5,10,c),ue(e,d*57,-31,6,L)}else En(e,s,t.world,n);e.save(),e.rotate(-.1),e.transform(1,0,-.19,1,8,0),e.font='1000 24px "Arial Black",Arial,sans-serif',e.textAlign="center",e.lineJoin="round";const r=t.name.toUpperCase(),l=Math.min(t.cyborg||s.finish==="circuitry"?96:109,e.measureText(r).width)/2;C(e,s.accent,[-l-6,32,l+10,30,l,50,-l-12,54]),C(e,T,[-l-9,23,l+11,25,l+2,46,-l-7,49]),e.lineWidth=6,e.strokeStyle=T,e.strokeText(r,0,43,l*2),e.lineWidth=.85,e.fillStyle=e.strokeStyle=L,e.strokeText(r,0,41,l*2),e.fillText(r,0,41,l*2),e.restore()}function Or(e,t,s,n){const{face:a,color:r,accent:l}=s,i=de(r,T,.62),o=de(r,L,.53),c=[r,l,L,i,l,o];if(a==="blank")x(e,0,0,150,de(r,L,.88));else if(a==="original")Hr(e,t,s,n);else if(a==="peaks")En(e,s,3,n);else if(a==="rings")for(let h=15;h>0;h--)x(e,0,0,h*9,c[h%c.length]);else if(a==="marble"||a==="wave"){const h=a==="marble";let d=0;const u=n()*ne;for(let p=-180;p<180;p+=h?1+n()*12:21){const y=[-150,180];for(let v=-150;v<=150;v+=2){const f=Math.sin(v/28+p/37)*24+Math.cos(u+v/49)*10,$=Math.cos((v+p)/8)*3+Math.cos(v/13-p/19)*9;y.push(v,p+f+(h?$:0))}C(e,c[d++%c.length],[...y,150,180]),h&&(e.lineWidth=n()*1.9,e.strokeStyle="#ffffffaa",e.stroke())}}else if(a==="spiral")e.translate(-13,7),c.push("#863bff","#ff3f96","#ffb931","#75ffbd","#21d6ff",i),ie(e,12,h=>{for(let d=0;d<9;d++){const u=[];for(let p=0;p<2;p++)for(let y=0;y<=80;y++){const v=(p?80-y:y)*2.1,f=.042*v+p*(d?n()*.09:.66)+(d?d*.07+n()*.06:0);u.push(Math.cos(f)*v,Math.sin(f)*v)}C(e,d?d%2?"#ffffff48":"#0f265224":c[h],u)}});else if(a==="burst")ie(e,24,h=>{C(e,c[h%4],[0,0,-19,-149,20,-149]),C(e,L,[0,-10,-3,-77,0,-104,4,-71])});else if(a==="lattice")ie(e,12,()=>{for(let h=5;h>0;h--){const d=h*27;C(e,c[h],[0,-d-20,.255*d,-d+1,0,-d+19,-.255*d,-d+1]),C(e,i,[0,-d-20,.255*d,-d+1,0,-d+19]),ue(e,0,-d,7,L)}});else{const h=a==="mist";for(let d=0;d<(h?25:12);d++){const u=n()*230-115,p=n()*230-115,y=c[d%c.length];if(h){x(e,u,p,n()*52+17,y+"70");continue}x(e,u,p,7+n()*20,y);for(let v=0;v<90;v++){const f=n()**2*80,$=n()*ne;x(e,u+f*Math.cos($),p+f*Math.sin($),n()**3*5+.15,y)}}}}function Ws(e,t,s){e.save(),e.globalAlpha=.75,V(e,41,2,T),V(e,37,.8,T),e.fillStyle=T,e.font="bold 9px Arial, sans-serif",e.textAlign="center",e.fillText(t.name.toUpperCase(),0,-14,51),e.fillText(t.type.toUpperCase(),0,21,45),e.font="italic 1000 16px Arial, sans-serif",e.fillText([t.speed,t.glide,t.turn,t.fade].join("  "),0,6,64),e.restore()}function Dr(e,t,s,n){const{finish:a}=s,r=nt(e.createLinearGradient(-60,-80,65,79),["#ffffff9f","#ffffff09","#ffffff00","#15284825","#15184568"]);if(x(e,0,0,97,r),a==="iris"||a==="pearl"){e.save(),e.globalCompositeOperation=a==="pearl"?"screen":"source-over";const i=["#d67cff","#f8e3ff","#d5feff","#4af5ff","#f3fc62","#ff94ad","#d67cff"];x(e,0,0,97,nt(e.createConicGradient(0,0,0),i.map(o=>o+"91"))),e.restore()}else if(a==="flake")for(let i=0;i<3200;i++){const o=n()*ne,c=Math.sqrt(n())*98;x(e,Math.cos(o)*c,Math.sin(o)*c,n()*.62,i%3?"#ffffffac":"#07133750")}else a==="halo"?(V(e,86,11,s.glow),V(e,86,3,L)):a==="phosphor"&&x(e,0,0,96,nt(e.createRadialGradient(0,0,0,0,0,96),[s.glow+"2f",s.glow+"52",s.glow+"d0"]));(t.cyborg||a==="circuitry")&&(V(e,81,11,T),ie(e,12,()=>{C(e,T,[-13,-94,14,-94,10,-72,0,-65,-10,-72]),C(e,s.glow,[-12,-90,12,-90,6,-79,-5,-79]),V(e,75,1.5,s.glow,-1.75,-1.4),x(e,0,-70,2.2,s.glow)}));const l=e.createRadialGradient(0,0,0,0,0,100);for(const[i,o]of[[0,"#01072100"],[.74,"#01072100"],[.82,"#07154333"],[.86,"#0a17302f"],[.9,"#fffef336"],[.94,"#07112203"],[.974,"#0b19359a"],[1,"#050e2f"]])l.addColorStop(i,o);x(e,0,0,100,l),e.lineCap="round",V(e,94.5,2.2,"#ffffffbb",3.42,5.23),V(e,95,1.6,"#ffffffe0",5.29,5.39),V(e,91.7,.9,"#ffffffd0",3.92,4.66),V(e,89,1.3,"#ffffff50",.14,1.28),V(e,83,1,"#ffffff8c",1.8,2.9)}function es(e,t=256,s=e.design,n=!1){const a=xt(e,s),r=Pn(e.id||e.name),l=document.createElement("canvas");l.width=l.height=t;const i=l.getContext("2d");i.translate(t/2,t/2),i.scale(t/200,t/200),i.beginPath(),i.arc(0,0,99.8,0,ne),i.clip(),x(i,0,0,100,a.rim);const o={putter:87,midrange:84,fairway:82,distance:79}[e.type]||84;i.save(),x(i,0,0,o,a.color),i.clip(),n?a.stamp&&Ws(i,e):(i.rotate(ne*a.rotation/360),i.scale(a.scale,a.scale),Or(i,e,a,r),a.stencil==="stars"?ie(i,12,h=>ue(i,0,-67,h%2?3.5:8,L)):a.stencil==="flight"?Ws(i,e):a.stencil==="lightning"&&(C(i,L,[-1,-60,26,-60,4,-12,27,-12,-26,60,-5,1,-26,1]),i.lineWidth=2,i.strokeStyle=T,i.stroke())),i.restore(),V(i,o,1.1,"#07112252"),V(i,o-2,.95,"#fffffea8");const c=["Common","Uncommon","Rare","Epic","Legendary","Mythic","Limited","Secret"].indexOf(e.rarity);if(c>0){const h=c>3?"#ffdc49":L;V(i,88,1.3,h),ie(i,3+c,()=>ue(i,0,-88,3.9,h))}return Dr(i,e,a,r),a.finish==="jewel"&&(i.globalCompositeOperation="destination-out",x(i,0,0,o,"#00000036")),l}const Te=new Map;function pt(e,t=192,s=e.design){const n=JSON.stringify([e.id,t,s]);return Te.has(n)||(Te.size>=96&&Te.delete(Te.keys().next().value),Te.set(n,es(e,t,s).toDataURL())),Te.get(n)}function Us(e,t,s){const n=e.getContext("2d"),a=s?"wake":t.trail,r={wake:t.rim,fire:"#ff662b",ice:"#93eaff",stars:"#ffc033"}[a]||t.glow,l=e.width,i=e.height,o=l*(s?.31:.34+t.length*.25),c=l*.87,h=Pn(a);n.clearRect(0,0,l,i),n.save(),n.translate(0,i/2),n.lineCap="round";let d=0;for(let u=1;u<=64;u++){const p=u/64,y=c-o*p,v=a==="bolt"?12*Math.sin(u*1.86):0,f=a==="prism"?"hsl("+p*360+",95%,62%)":r,$=a==="bolt"||a==="sparks"?7:19;for(let m=0;m<3;m++)n.beginPath(),n.moveTo(y+o/64,d),n.lineTo(y,v),n.lineWidth=$*(1-p)*[2,1,.25][m]+.2,n.globalAlpha=(1-p)*[.2,.7,1][m]*(a==="wake"?.55:1),n.strokeStyle=m===2?L:f,n.stroke();if(d=v,["fire","ice","stars","sparks","comet"].includes(a)){const m=(h()-.5)*i*.7-(a==="fire"?10:0),g=(a==="ice"?9:4)*h()+1,b=u%2?f:L;a==="stars"?ue(n,y,m,g*1.8,b):x(n,y,m,g,b)}else(a==="echo"||a==="rings")&&u%9===0&&(n.beginPath(),n.ellipse(y,0,a==="echo"?32:10,a==="echo"?6:17+p*24,0,0,ne),n.strokeStyle=f,n.lineWidth=3,n.stroke())}n.globalAlpha=1,n.beginPath(),n.ellipse(c,0,l*.095,i*.11,-.08,0,ne),n.fillStyle=t.rim,n.fill(),n.strokeStyle=L,n.lineWidth=3,n.stroke(),n.restore()}const Ir=[["face","Artwork","Palette"],["finish","Plastic","Layers"],["trail","Trail","Wind"],["edit","Details","SlidersHorizontal"]],Vs={Sunset:["#ff6a35","#ffcf38","#df4926","#fc9869"],Lagoon:["#29d7ce","#085797","#152656","#82f7fe"],Aurora:["#7659ee","#ff5696","#5e33b1","#fface6"],Jungle:["#23ad78","#d3e944","#006756","#55f6b6"],Arctic:["#f5f8f8","#78b1fe","#bed6ff","#cce8fe"]};function Nr(e,{id:t,from:s}={}){const{save:n,icon:a}=e,r=se(n,n.inventory[t]?t:n.equipped),l=s==="shop"?"shop":"bag";let i=xt(r),o="face",c=!1;const h=({cash:m,gems:g})=>[m?e.money(m):"",g?g+(g===1?" Gem":" Gems"):""].filter(Boolean).join(" + "),d=m=>n.owned.includes(m.id)?"Owned":h(m)||"Free";e.screen("Disc studio",`
    <div class="ds-studio">
      <section class="panel ds-view">
        <div class="ds-head">
          <div><h2>${r.name}</h2><p>${r.rarity} · Level ${r.level}</p></div>
          <button class="btn light small" data-flip>${a("FlipVertical2",18)} Flip</button>
        </div>
        <div class="ds-surface"></div>
        <canvas class="ds-ribbon" width="610" height="86" aria-label="Trail sample"></canvas>
        <div class="ds-checkout">
          <p aria-live="polite" class="ds-summary"></p>
          <div class="ds-actions">
            <button class="btn light" data-reset title="Reset preview to factory colors">${a("RotateCcw",18)} Reset</button>
            <button class="btn gold" data-apply></button>
          </div>
        </div>
      </section>
      <section class="panel ds-options">
        <div class="tabs ds-tabs">
          ${Ir.map(([m,g,b])=>`<button data-tab="${m}">${a(b,18)}${g}</button>`).join("")}
        </div>
        <div class="ds-picker"></div>
        <p class="ds-note muted">${a("Info",18)} Unlocks work on every disc. Your design only changes how ${r.name} looks.</p>
      </section>
    </div>`,l);const u=e.root.querySelector(".ds-studio"),p=m=>u.querySelector(m);function y(m,g,b,w,k){return`<label class="ds-slider">${g}
      <input type="range" min="${b}" max="${w}" step="${k}" data-field="${m}" value="${i[m]}">
      <output></output>
    </label>`}function v(){u.querySelectorAll("[data-tab]").forEach(b=>{const w=b.dataset.tab===o;b.classList.toggle("active",w),b.setAttribute("aria-pressed",String(w))});const g=ms.filter(b=>b.key===o).map(b=>`
      <button class="ds-tile" data-choice="${b.value}">
        <span class="ds-art"></span>
        <strong>${b.name}</strong>
        <small>${d(b)}</small>
        <span class="ds-tick">${a("Check",16)}</span>
      </button>`).join("");p(".ds-picker").innerHTML=o==="edit"?`
      <div class="ds-fields">
        <h3>Palettes</h3>
        <div class="ds-swatches">
          ${Object.entries(Vs).map(([b,w])=>`
            <button data-palette="${b}"><span>${w.map(k=>`<i style="background:${k}"></i>`).join("")}</span>${b}</button>
          `).join("")}
        </div>
        <div class="ds-swatches">
          ${[["color","Base"],["accent","Accent"],["rim","Rim"],["glow","Glow"]].map(([b,w])=>`
            <label><input type="color" data-field="${b}" value="${i[b]}">${w}</label>`).join("")}
        </div>
        <h3>Layers</h3>
        ${y("rotation","Rotate",0,360,1)}
        ${y("scale","Scale",.65,1.7,.05)}
        ${y("intensity","Body glow",0,1,.05)}
        <label class="ds-stencil">Stencil
          <select data-field="stencil">
            ${[["none","None"],["stars","Starlight"],["flight","Flight numbers"],["lightning","Lightning"]].map(([b,w])=>`<option value="${b}" ${i.stencil===b?"selected":""}>${w}</option>`).join("")}
          </select>
        </label>
        <label class="ds-stamp"><input type="checkbox" data-field="stamp" ${i.stamp?"checked":""}> Stamp flight numbers on the underside</label>
      </div>
    `:`
      <div class="ds-grid ${o==="trail"?"ds-trails":""}">${g}</div>
      ${o==="trail"?y("length","Length",.5,2,.05):""}
      ${o==="trail"&&n.settings.reduced?'<p class="muted">Reduced effects replace every trail with a subtle wake during play.</p>':""}
      ${o==="finish"?y("intensity","Body glow",0,1,.05):""}
    `,u.querySelectorAll("[data-choice]").forEach(b=>{const w={...i,[o]:b.dataset.choice},k=o==="trail"?document.createElement("canvas"):es(r,152,w);o==="trail"&&(k.width=330,k.height=86,Us(k,w,!1)),b.querySelector(".ds-art").append(k)}),f()}function f(){p("[data-flip]").setAttribute("aria-pressed",String(c)),p("[data-flip]").title=c?"Show face":"Show underside";const m=p(".ds-surface"),g=es(r,592,i,c);g.style.filter="drop-shadow(0 6px 1px #07182e77)"+(i.intensity?` drop-shadow(0 0 ${i.intensity*36}px ${i.glow})`:""),g.setAttribute("aria-label",r.name+(c?" underside":" face")),m.replaceChildren(g),Us(p(".ds-ribbon"),i,n.settings.reduced),u.querySelectorAll("[data-choice]").forEach(k=>{k.setAttribute("aria-pressed",String(k.dataset.choice===i[o]))}),u.querySelectorAll(".ds-slider").forEach(k=>{const E=k.querySelector("input").dataset.field;k.querySelector("output").textContent=E==="rotation"?i[E]+"°":Math.round(i[E]*100)+"%"});const b=Jt(n,i),w=n.cash>=b.cash&&n.gems>=b.gems;p(".ds-summary").textContent=w?b.unlocks.map(k=>k.name).join(" + "):"You need "+h({cash:Math.max(0,b.cash-n.cash),gems:Math.max(0,b.gems-n.gems)})+" more",p("[data-apply]").disabled=!w,p("[data-apply]").textContent=b.unlocks.length?"Unlock · "+h(b):"Apply design"}function $(){const m={...i},g=Jt(n,m),b=()=>{if(!jr(n,r.id,m,g.unlocks.map(k=>k.id))){e.toast("Design not saved. Check your balance and try again.");return}const w=e.commit();e.sound(g.unlocks.length?"coin":"xp"),e.go(l),w!==!1&&e.toast("Design saved on "+r.name)};if(!g.unlocks.length)return b();e.confirm("Unlock design?",`
      <div class="stack">
        <p>Apply to ${r.name} and unlock for your entire bag.</p>
        <div>${g.unlocks.map(w=>`<p>${w.name} · ${h(w)}</p>`).join("")}</div>
        <p>Balance after purchase · ${e.money(n.cash-g.cash)} and ${n.gems-g.gems} Gems</p>
        ${n.tutorial===0&&n.cash>=50&&n.cash-g.cash<50?"<p>You’ll need to earn more Dollars before you can buy the $50 tutorial egg.</p>":""}
      </div>`,b,"Buy · "+h(g))}u.addEventListener("click",m=>{const g=m.target.closest("button");if(!g)return;const b=g.dataset;if("apply"in b)return $();if("flip"in b)return c=!c,f();if(c=!1,"reset"in b&&(i=xt(r,{})),b.tab&&(o=b.tab),b.palette){const[w,k,E,A]=Vs[b.palette];Object.assign(i,{color:w,accent:k,rim:E,glow:A})}if(b.choice)return i[o]=b.choice,o==="finish"&&Tn.includes(b.choice)&&!i.intensity&&(i.intensity=.5,p('[data-field="intensity"]').value="0.5"),f();v()}),u.addEventListener("input",m=>{const g=m.target,b=g.dataset.field;b&&(i[b]=g.type==="range"?g.valueAsNumber:g.type==="checkbox"?g.checked:g.value,c=b==="stamp",f())}),v()}const jn=e=>_.find(t=>!e.completed[t.id])||_.at(-1),Br=(e,t)=>_.filter(s=>s.world===t&&e.completed[s.id]).length,Gr={clear:"Sun",rain:"CloudRain",overcast:"Cloud",snow:"Snowflake",breezy:"Wind",blizzard:"CloudSnow",hurricane:"CloudLightning",tornado:"Tornado"},Rn=e=>[...new Set(e.holes.map(t=>t.weather.type))].map(t=>`<span>${H(Gr[t],19)} ${t}</span>`).join(" ");function qn(e){return`<div class="mode-switch" aria-label="Game mode">
  ${["realistic","frenzy"].map((t,s)=>`<button data-mode="${t}" aria-pressed="${e.mode===t}">${H(s?"Zap":"Leaf")} ${t}</button>`).join("")}</div>`}const Wr=e=>e==="realistic"?"Read the wind and shape each throw before release.":"Steer in flight, spend influence on boosts and brave extreme weather.";function Fn(e,t){e.root.querySelectorAll("[data-mode]").forEach(s=>s.onclick=()=>{const n=s.dataset.mode;n!==e.save.mode&&(e.changeMode(n),t(),n==="frenzy"&&!e.save.seenFrenzy&&(e.modal("Frenzy mode",`<div class="stack"><p>Each throw gives you 100 influence. Hold left or right to steer in flight. Fly through a glowing gate to recharge.</p>
      <p>Use the on-screen powers or keys 1–4 for speed, glide, turn and wind change. Watch for storm warnings.</p>
      <button class="btn gold" data-close>Got it</button></div>`),e.save.seenFrenzy=!0,e.commit()))})}const Ur=[["Your first egg","Spend $50 of your starting $100 on a Basic egg.","shop","Visit shop"],["Pack your disc","Equip your new disc in the bag.","bag","Open bag"],["Find the chains","Aim with the arrows. Tap Throw, then release when the marker reaches the center.","first","Play a hole"],["Build strength","Try a three-rep drill to raise your launch speed.","training","Train"],["Try the range","Pick a target distance and throw a practice shot.","practice","Practice"]];function Vr(e){const t=Ur[e.tutorial];if(!t)return"";const[s,n,a,r]=t;return`<section class="lesson panel"><div class="lesson-num">${e.tutorial+1}/5</div>
    <div><h3>${s}</h3><p>${n}</p></div>
    <button class="btn gold" data-action="${a}">${r}</button><button class="muted" data-action="skip">Skip tutorial</button>
  </section>`}function Hn(e){const{save:t,root:s,go:n}=e,a=t.round,r=jn(t),l=a?.round||qt(r,0,t.mode),i=se(t),o=Ft(t).filter(d=>d.completedAt&&!d.claimedAt).length,c=ve(t),h=()=>{const d=s.querySelector(".app-scroll").scrollTop;Hn(e),s.querySelector(".app-scroll").scrollTop=d};e.screen("Clubhouse",`<section class="club stack">
    ${Vr(t)}
    <div class="club-grid">
      <div class="club-left stack">
        <article class="club-course panel">
          ${Rt(l.world)}
          <div class="club-over">
            <div class="row"><span class="tag">${a?"Saved round":t.completed[r.id]?"Finale":"Up next"}</span>
            <span>${F[l.world].name} · ${a?"Hole "+(a.index+1)+" of "+l.holes.length:"Course "+l.number}</span></div>
            <h2>${l.name}</h2>
            <div class="club-conditions">${Rn(l)}<span>${O[l.preset].name} · ${l.holes.length} holes · Par ${l.par}</span></div>
            <div class="row"><button class="btn gold" data-action="first">${H("Play")}${a?"Resume "+l.mode:"Tee off"}</button>
            <button class="btn light" data-nav="worlds">${H("Map")}Worlds & courses</button></div>
          </div>
        </article>
        <div class="panel club-mode">${qn(t)}<p>${Wr(t.mode)}</p></div>
      </div>
      <aside class="stack club-right">
        <button class="panel club-disc bounce" data-nav="bag">
          <img alt="" src="${pt(i)}">
          <span><span class="muted">Equipped · Lv ${i.level}</span><strong class="display">${i.name}</strong>
          <span class="club-flight">${["Speed","Glide","Turn","Fade"].map(d=>`<span>${d}<b>${i[d.toLowerCase()]}</b></span>`).join("")}</span></span>
          ${H("ChevronRight")}
        </button>
        <div class="club-links">
          ${[["shop","egg","Shop","Eggs & cosmetics"],["profile","Medal","Profile",o?o+" to claim":"Stats & awards"],["training","Dumbbell","Training","Strength "+c.strength],["practice","Crosshair","Practice","Free throws"]].map(([d,u,p,y])=>`<button class="panel bounce" data-nav="${d}">${u==="egg"?le(u):H(u,32)}<h3>${p}</h3><span>${y}</span></button>`).join("")}
        </div>
        <button class="panel club-event bounce" data-nav="challenges">${le("cup")}<span><h3>Challenges</h3>3 daily · 5 weekly</span>${H("ChevronRight")}</button>
      </aside>
    </div>
  </section>`,"home"),Fn(e,h),s.querySelectorAll("[data-action]").forEach(d=>d.onclick=()=>{const u=d.dataset.action;if(u==="first")return n("play",{round:l,resume:!!a});if(u==="skip")return t.tutorial=99,e.commit(),h();n(u)})}function On(e,t={}){const{save:s,root:n,go:a}=e,r=_.find(m=>m.id===t.id)||jn(s),{world:l}=r,i=t.preset||0,o=ye(s,l),c=qt(r,i,s.mode),h=s.records[ze(c)],d=hn(s,r.id),u=_.filter(m=>m.world===l),p=(m=r.id,g=i)=>{const b=n.querySelector(".app-scroll").scrollTop;On(e,{id:m,preset:g}),n.querySelector(".app-scroll").scrollTop=b},y=c.holes.map(m=>m.distance),v=[...new Set(c.holes.flatMap(m=>m.hazards.map(g=>g.type)))];e.screen("Worlds & courses",`<div class="tour stack">
    <nav class="world-options">${F.map((m,g)=>`
      <button class="bounce" data-world="${g}" aria-pressed="${g===l}">
        ${Rt(g)}
        <span class="world-count">${ye(s,g)?Br(s,g)+"/5":H("Lock",15)}</span>
        <strong>${m.name}</strong>
      </button>`).join("")}</nav>
    <div class="tour-grid">
      <section class="panel stack">
        <div><span class="muted">World ${l+1}</span><h2>${F[l].name}</h2><p>${F[l].description}</p></div>
        <div class="course-path">${u.map(m=>{const g=s.records[ze({id:m.id,preset:i,mode:s.mode})];return`<button data-course="${m.id}" aria-pressed="${m.id===r.id}">
          <span>${m.number}</span><b>${m.name}</b>${g?"★".repeat(g.stars):s.completed[m.id]?H("CircleCheck"):H(o?"ChevronRight":"Lock",18)}
          </button>`}).join("")}</div>
        <span class="muted">${o?l===4?"Finish all five courses to complete the campaign.":"Finish all five courses on any preset to unlock "+F[l+1].name+".":"Complete "+F[l-1].name+" to unlock this world."}</span>
      </section>
      <section class="panel stack tour-setup">
        <div class="row"><h2>${r.name}</h2>${qn(s)}</div>
        <div class="tour-presets">${O.map((m,g)=>`<button aria-pressed="${i===g}" data-preset="${g}">${m.name}<b>${m.holes} holes</b>${m.multiplier}×</button>`).join("")}</div>
        <div class="tour-info stack">
          <div class="club-conditions">${Rn(c)}<span>Par ${c.par} · ~${O[i].minutes} min</span></div>
          <div>${e.distance(Math.min(...y))} to ${e.distance(Math.max(...y))} · ${["Trees",...v].join(", ")} · Any eligible disc</div>
          <div>Best score · ${h?h.strokes+" strokes":"Unplayed"}<br>Familiarity · ${d.name} (${d.benefit*100}% less release error)</div>
        </div>
        <div>★ Finish &nbsp; ★★ ${c.par+c.holes.length} or fewer &nbsp; ★★★ Par or better</div>
        <button class="btn gold" data-tee ${o?"":"disabled"}>${H(o?"Play":"Lock")}${o?"Tee off · Earn "+as(Math.round(r.reward*O[i].multiplier))+"+":"World locked"}</button>
      </section>
    </div>
  </div>`),Fn(e,()=>p());const f=n.querySelector(".world-options"),$=f.querySelector("[aria-pressed=true]");f.scrollLeft=$.offsetLeft-f.offsetLeft-(f.clientWidth-$.clientWidth)/2,n.querySelectorAll("[data-world]").forEach(m=>m.onclick=()=>p(_[+m.dataset.world*5].id)),n.querySelectorAll("[data-course]").forEach(m=>m.onclick=()=>p(m.dataset.course)),n.querySelectorAll("[data-preset]").forEach(m=>m.onclick=()=>p(r.id,+m.dataset.preset)),n.querySelector("[data-tee]").onclick=()=>a("play",{round:c})}const Zs={Space:"Throw and release",KeyR:"Replay",KeyA:"Aim left",KeyD:"Aim right",KeyW:"Raise power",KeyS:"Lower power",KeyQ:"Lower angle",KeyE:"Raise angle",Digit1:"Speed boost",Digit2:"Glide boost",Digit3:"Turn boost",Digit4:"Wind change"},Zr=["Space",...Array.from("ABCDEFGHIJKLMNOPQRSTUVWXYZ",e=>"Key"+e),...Array.from("1234567890",e=>"Digit"+e)],Dn=e=>e.replace(/^(Key|Digit)/,"");function In(e){const t=e.save.settings,s=t.keys??={},n=e.modal("Keyboard controls",`<p>Choose a key to change it. If it’s in use, the two actions swap keys. Arrow keys, Enter and Escape stay available.</p>
    <div class="binding-grid">
    ${Object.entries(Zs).map(([l,i])=>`<label>${i}
      <select data-bind="${l}">${Zr.map(o=>`<option value="${o}">${Dn(o)}</option>`).join("")}</select>
    </label>`).join("")}
    </div><div class="dialog-footer"><button class="btn light" data-defaults>Reset keys</button><button class="btn gold" data-close>Done</button></div>`),a=[...n.querySelectorAll("[data-bind]")],r=()=>a.forEach(l=>{l.value=s[l.dataset.bind]||l.dataset.bind});r();for(const l of a)l.onchange=()=>{const i=l.dataset.bind,o=Object.keys(Zs).find(c=>(s[c]||c)===l.value);o&&(s[o]=s[i]||i),s[i]=l.value,r(),e.commit()};n.querySelector("[data-defaults]").onclick=()=>{t.keys={},e.commit(),In(e)}}function Nn(e){const t=e.save.settings.keys||{},s=n=>Dn(t[n]||n);e.modal("How to play",`<section class="stack">
    <div><h3>Reach the basket</h3>Take as few throws as possible. Every stroke counts, including a penalty for water, ravines and out of bounds. Any completed round advances the campaign.</div>
    <div><h3>Aim and shape</h3>Drag the view or use ← and →. Adjust power with ↑ and ↓. Tap your throw style to change the release. The dotted line estimates the start of the flight. The wind arrow points downwind.</div>
    <div><h3>Throw</h3>Tap Throw or hit ${s("Space")} to start the meter. Tap again in the center for a clean release. Choose a putt near the basket. Press ${s("KeyR")} for replay or Esc to pause.</div>
    <div><h3>Frenzy</h3>In flight, steer with the arrows and use ${[1,2,3,4].map(n=>s("Digit"+n)).join(" / ")} for speed, glide, turn or wind. Collect gates to replenish influence. Realistic mode locks the flight on release.</div>
    <button class="btn gold" data-close>Got it</button></section>`)}function Kr(e,t){const{save:s,root:n}=e,a=s.settings,r=(o,c,h=0,d=100,u=5,p=a[o])=>`
   <label><span>${c} <output>${Math.round(p*100)}%</output></span>
   <input type="range" data-key="${o}" min="${h}" max="${d}" step="${u}" value="${Math.round(p*100)}"></label>`,l=(o,c)=>`<label>${c}<input data-key="${o}" type="checkbox" ${a[o]?"checked":""}></label>`,i=(o,c,h)=>`<label>${c}<select data-key="${o}">${h.map(([d,u])=>`<option value="${d}" ${a[o]===d?"selected":""}>${u}</option>`).join("")}</select></label>`;e.screen("Settings",`<section class="preferences stack">
    <div class="panel stack">
      <h2>${H("Volume2")} Sound</h2>
      ${l("muted","Mute all")}
      ${r("music","Music")}${r("sfx","Sound effects")}${r("siren","Tornado siren")}
      <p class="muted">Weather warnings and story captions are always visible.</p>
    </div>
    <div class="panel stack">
      <h2>${H("Monitor")} Display</h2>
      ${i("units","Distance",[["ft","Feet"],["m","Meters"]])}
      ${i("quality","Graphics",[["high","High"],["medium","Medium"],["low","Low"]])}
      ${r("scale","UI size",85,125)}
      ${r("particles","Weather effects",0,100,10,a.particles??1)}
      ${l("reduced","Reduce motion")}
    </div>
    <div class="panel stack">
      <h2>${H("Flag")} On the course</h2>
      ${r("camera","Follow distance",65,160)}
      ${l("familiarity","Course familiarity")}
      <label>Estimated flight path<input data-key="preview" type="checkbox" ${a.preview===!1?"":"checked"}></label>
      <p class="muted">Familiarity reduces release errors by up to 10% on courses you finish often.</p>
    </div>
    <div class="panel stack">
      <h2>${H("BookOpen")} Player guide</h2>
      <button class="btn light" data-keys>Keyboard controls</button>
      <button class="btn light" data-help>How to play</button>
      <button class="btn light" data-nav="intro">Watch intro</button>
      <button class="btn" data-lessons>Restart tutorial</button>
      <p class="muted">Progress saves automatically in this browser. Restarting the tutorial keeps your discs, records and wallet.</p>
    </div>
  </section>`,t.back||"hub"),n.querySelectorAll("[data-key]").forEach(o=>{o.oninput=()=>{a[o.dataset.key]=o.type==="checkbox"?o.checked:o.type==="range"?+o.value/100:o.value,o.type==="range"&&(o.closest("label").querySelector("output").textContent=o.value+"%"),e.applySettings()},o.onchange=()=>e.commit()}),n.querySelector("[data-help]").onclick=()=>Nn(e),n.querySelector("[data-keys]").onclick=()=>In(e),n.querySelector("[data-lessons]").onclick=()=>{s.tutorial=0,e.commit(),e.go("story")}}const K=1/120,ct={speed:{name:"Speed Boost",cost:35,duration:.65,cooldown:2.6},glide:{name:"Glide Boost",cost:30,duration:1.8,cooldown:3.4},turn:{name:"Turn Boost",cost:20,duration:1.3,cooldown:2},wind:{name:"Wind Change",cost:25,duration:2.2,cooldown:3.5}},_r=Object.keys(ct),Me=Math.PI/180,Z=(e,t,s)=>Math.max(t,Math.min(s,e)),Fe=e=>Z(e,0,1),W=e=>e*e,ft=(e,t)=>Math.hypot(e.x-t.x,e.z-t.z),we=e=>Fe(((e??1)-1)/49),Ks=()=>({speed:0,glide:0,turn:0,wind:0}),Bn=new Set(["tornado","blizzard","hurricane"]);function Ue(e={}){return Z(8+Math.floor(((e.strength??1)-1)/6),8,14)}function Xr(e,t,s,n){const{type:a,wind:r,gust:l=0}=e.weather,i=e.seed%997*.017,o=i+2.9*s+.071*t.z-.04*t.x,c=Bn.has(a),h=c?s<1.5?"warning":s<5.5?"active":"recovery":"calm",d=c?.2+.8*Fe(Math.min((s-1.1)/.8,6.5-s)):0;let u=r.x+l*Math.sin(o),p=r.z+l*Math.cos(o*.61),y=null;if(a==="tornado"){const v=Math.sin(i+s*.72)*Math.min(e.width*.33,13),f=e.distance*(.5+Math.sin(i-s*.4)*.13);y={x:v,y:Ie(e,v,f),z:f};const $=t.x-v,m=t.z-f,g=200*d/(64+W($)+W(m));u+=(m-.22*$)*g,p-=($+.22*m)*g}else a==="hurricane"?(u+=6*d*Math.cos(i+s*1.65),p+=6*d*Math.sin(i+s*1.65)):a==="blizzard"&&(u+=4*d*Math.sin(o*1.9),p-=3*d);if(n?.active?.wind>0){const v=Math.max(.01,Math.hypot(n.vel.x,n.vel.z));u=8*n.vel.x/v,p=8*n.vel.z/v}return{x:u,z:p,phase:h,intensity:d,tornado:y}}function Gn(e,t){if(!Object.hasOwn(ct,t))return 1/0;const s=e.disc.cyborg&&(e.disc.level??1)>={speed:1,glide:5,turn:10}[t];return ct[t].cost*(s?.95:1)}function Qr(e,t){return e.mode==="frenzy"&&!e.done&&!e.landed&&e.time>=.1&&e.time<9&&e.cooldowns[t]===0&&e.influence>=Gn(e,t)}function he(e,t){e.events.push({type:t,time:e.time})}function Yr(e,t){if(e.mode!=="frenzy"||e.landed)return 0;const s=t.ability;if(Qr(e,s)&&(e.influence-=Gn(e,s),e.active[s]=ct[s].duration,e.cooldowns[s]=ct[s].cooldown,he(e,s)),e.time<.1||e.time>=9||!t.steer)return 0;const n=K*17*(1-we(e.skills.control)*.2),a=Z(t.steer,-1,1)*Math.min(e.influence/n,1);return e.influence=Math.max(0,e.influence-Math.abs(a)*n),a}function gs({hole:e,mode:t="realistic",disc:s,skills:n={},lie:a=e.tee,aim:r=0,power:l=1,angle:i=10,nose:o=0,hyzer:c=0,timing:h=0,type:d="backhand",familiarity:u=0,seed:p=e.seed}){if(t!=="frenzy"&&s.cyborg)throw new Error("Cyborg discs require Frenzy mode");if(t!=="frenzy"&&Bn.has(e.weather.type))throw new Error("Storms require Frenzy mode");const y=d==="putt",v=d==="approach",f=d==="forehand"?-1:1,$=we(n[y?"putting":d]),m=Math.max(0,s.speed-Ue(n)),g=we(n.strength),b=Math.min(s.speed,Ue(n)),w=["rain","hurricane"].includes(e.weather.type),k=(1-.3*we(n.accuracy))*(1-.2*we(n.timing))*(1-.15*$)*(1-.1*we(s.level))*(1-Z(u,0,.1)),E=(w?1.14:1)*(1+m*.06),A=Z(h,-1,1)*k*E,P=Math.sin(p%65521*2.39)*.2,G=(r+A*(y?5.5:9)*(1+P))*Me,R=(Z(i,-5,36)-Math.abs(A)*(1.7-P))*Me,z=Z(s.weight??175,150,180),M=21.4+b*.42+6.86*g-.41*m,S=(y?15+1.5*g:v?20+3*g:M)*Z(l,.05,1)*(1-Math.min(.22,Math.abs(A)*.074))*(1+(175-z)*.0015)*(d==="forehand"?.97:1),N=S*Math.cos(R),ae=(y?3.5:6.5)+S*(d==="forehand"?.22:.31),q=Z(c,-45,45)*Me*f,U=Z(o,-10,10)*Me;return{mode:t,hole:e,disc:s,skills:n,type:d,hand:f,deficit:m,start:{...a},lie:{...a},safe:{...a},pos:{x:a.x,y:a.y+1.15,z:a.z},vel:{x:N*Math.sin(G),y:S*Math.sin(R),z:N*Math.cos(G)},spin:0,spinRate:ae*2*Math.PI*f*(1+.05*$),roll:q,pitch:U+R,slope:q,nose:U,time:0,tick:0,grounded:!1,landed:!1,gate:!1,done:!1,contacted:!1,scored:!1,penalty:0,distance:0,outcome:"",events:[],influence:t==="frenzy"?100:0,cooldowns:Ks(),active:Ks(),drag:(.0062-b*18e-5+7e-5*m+.011*Math.abs(U))*(175/z),lift:(.99+.03*(s.glide-4)+U*.5)*(175/z)*(1+Z(20-(e.weather.temp??20),-20,30)*8e-4)}}function Wn(e,t){const{pos:s,vel:n,hole:a,disc:r,active:l,hand:i}=e,o=Xr(a,s,e.time,e),c=Math.max(Math.hypot(n.x,n.z),.01),h=n.x/c,d=n.z/c,u=e.type==="putt",p=Z(o.x*h+o.z*d,-15,15),y=Z(o.x*d-o.z*h,-15,15),v=Math.max(0,c-p*.23),f=Math.min(1.04,(v/22)**1.75),$=Fe((v-12-.5*r.speed)/8),m=Math.max(.6,Math.abs(e.spinRate)/90),g=-r.turn*$-(r.fade+.36*e.deficit)*(1-$),b=u?.025:e.type==="approach"?.42:1,w=l.turn>0?1.85:1,E=(b*i*g*.86*w/Math.sqrt(m)-6.4*Math.sin(e.slope))*Fe(c/19)+y*(u?.074:.17)*(1-.12*we(e.skills.wind))+t*5.6*w,A=e.drag*(c-.72*p)*Math.abs(c-.72*p),P=(l.speed>0?14.5:0)-A+p*.055,G=1-.18*Fe((e.time-5)/7),R=f*e.lift*Math.cos(e.roll)*(e.landed?.1:G),z=o.tornado&&!l.wind?o.intensity*3.5*Fe(1-ft(o.tornado,s)/14):0,M=l.glide>0?3.65:0;n.y+=K*(9.81*(R-1)-.43*n.y+M+z),n.x+=K*(h*P+d*E),n.z+=K*(d*P-h*E),e.roll+=K*3*(e.slope-.055*E-e.roll),e.pitch=e.nose+.65*Math.atan2(n.y,c),e.spinRate*=1-K*.068}function _s(e,t,s=0){if(Math.abs(t.x)+s>e.width/2||t.z<-15+s||t.z>e.distance+140-s)return"out";for(const n of e.hazards)if(W(t.x-n.x)+W(t.z-n.z)<W(n.r+s))return n.type;return e.weather.type==="blizzard"?"ice":"grass"}const ts={water:"Water",ravine:"Ravine",out:"Out of bounds"};function Lt(e){e.contacted||(e.contacted=!0,e.distance=ft(e.start,e.pos))}function Tt(e,t,s=e.pos){e.done=!0,e.outcome=t,e.lie={x:s.x,y:Ie(e.hole,s.x,s.z),z:s.z},e.vel.x=e.vel.y=e.vel.z=0}function Un(e,t){e.distance=0,e.penalty=1,he(e,"penalty"),Tt(e,t+" +1",e.safe)}function Jr(e){const{pos:t,hole:{basket:s}}=e,n=t.y-s.y,a=W(t.x-s.x)+W(t.z-s.z);return n>1.52||a>W(.65)?!1:n<.5?a<W(.17)?(Lt(e),he(e,"pole"),Tt(e,"Hit the pole"),!0):!1:(Lt(e),he(e,"chains"),e.scored=!0,Object.assign(t,s,{y:s.y+.83}),Tt(e,"Chains!",s),!0)}function ei(e,t){const{vel:s,pos:n,hole:a}=e;for(const r of a.trees){const l=n.x-r.x,i=n.z-r.z,o=r.r+.11;if(n.y>t+r.height||W(l)+W(i)>W(o))continue;const c=Math.max(1e-4,Math.hypot(l,i)),h=l/c,d=i/c,u=h*s.x+d*s.z;if(!(u>=0)){Lt(e),he(e,"tree"),n.x=r.x+h*(o+.02),n.z=r.z+d*(o+.02),s.x=.35*(s.x-1.68*u*h),s.z=.35*(s.z-1.68*u*d),s.y*=.42,e.spinRate*=.42,e.outcome="Tree hit";break}}}function ti(e,t,s){const{pos:n,vel:a,hole:r}=e;if(ts[s])return Un(e,ts[s]);n.y=t+.025;const l=Math.hypot(a.x,a.z),i=s==="ice",o=s==="sand",c=["rain","hurricane","snow"].includes(r.weather.type);if(!e.grounded){const u=!e.landed;e.landed=!0,Lt(e),u&&he(e,"land");const p=Math.abs(e.roll)>.49&&!o;if(u&&!o&&!p&&l>(c?16:11)&&-a.y<l*.43){a.y=Z(-a.y*(i?.45:.27),.55,2.6),a.x*=.57,a.z*=.57,he(e,"skip"),e.outcome||="Skipped";return}e.grounded=!0,e.rolling=p;const v=o?.13:p||i?.62:c?.25:.32;a.x*=v,a.z*=v,a.y=0,e.pitch=0,e.roll=p?Math.sign(e.roll)*1.26:0,p&&he(e,"roll"),e.outcome||=o?"Sand":p?"Rolled":i?"Ice slide":"Landed";return}const h=(o?22:i?3.6:e.rolling?4:c?12:9.5)*K,d=Math.max(0,1-h/Math.max(.01,l));a.x*=d,a.z*=d,e.spinRate*=.96,l<=h+.1&&Tt(e,e.outcome)}function Vn(e){e.pos.x+=K*e.vel.x,e.pos.y+=K*e.vel.y,e.pos.z+=K*e.vel.z,e.time=++e.tick*K,e.spin+=K*e.spinRate}function Zn(e,t={}){if(e.done)return e;const{pos:s,hole:n}=e;if(e.grounded||Wn(e,Yr(e,t)),Vn(e),e.mode==="frenzy"){for(const l of _r)e.active[l]=e.active[l]<=K+1e-9?0:e.active[l]-K,e.cooldowns[l]=e.cooldowns[l]<=K+1e-9?0:e.cooldowns[l]-K;const r=n.gate;!e.landed&&!e.gate&&r&&W(s.x-r.x)+W(s.z-r.z)+W(s.y-r.y)<9&&(e.gate=!0,e.influence=Math.min(100,e.influence+30),he(e,"gate"))}if(Jr(e))return e;const a=Ie(n,s.x,s.z);return ei(e,a),!ts[_s(n,s,.8)]&&!n.trees.some(r=>W(r.x-s.x)+W(r.z-s.z)<W(r.r+.65))&&(e.safe.x=s.x,e.safe.z=s.z),e.contacted||(e.distance=ft(e.start,s)),(e.grounded||s.y<=a+.025)&&ti(e,a,_s(n,s)),!e.done&&e.time>=22&&Un(e,"Recovery"),e}function Zi(e){const t=e.hole,s={...t,weather:{...t.weather,gust:0}},n=gs({...e,hole:s,timing:0}),a=[{...n.pos}],r=ft(n.start,s.basket),l=r<15?4:9;for(;!n.done&&!n.landed&&n.time<3.25&&n.distance<r*.84;)Zn(n),n.tick%l===0&&a.push({...n.pos});return a}function Ki(e){const{hole:t,lie:s=t.tee,type:n="backhand"}=e,a=t.basket,r=ft(s,a),l=n==="putt",i=n==="approach",o=Math.atan2(a.x-s.x,a.z-s.z),c=Math.atan2(a.y-s.y,Math.max(r,1))/Me,h=l?Z(5+.95*r,6,18):i?13:10,d=Math.round(Z(h+c,1,28)),u=o/Me,p=Math.sin(o),y=Math.cos(o),v=l?r:Math.max(1,r-(i?3:7)),f=s.y+(a.y-s.y)*v/Math.max(.01,r)+(l?1:0),$={...t,weather:{...t.weather,type:"clear",gust:0,wind:{x:0,z:0}}},m={...e,hole:l?t:$,aim:u,angle:d,nose:0,hyzer:0,timing:0};let g=.05,b=1,w=0;for(let G=0;G<9;G++){const R=(g+b)/2,z=gs({...m,power:R});let M=0;for(;M<v&&z.time<12&&(z.pos.y>f||z.vel.y>0);)Wn(z,0),Vn(z),M=(z.pos.x-s.x)*p+(z.pos.z-s.z)*y;w=(z.pos.x-s.x)*y-(z.pos.z-s.z)*p,M<v?g=R:b=R}const k=l?.6*Z(Math.atan2(w,Math.max(r,1))/Me,-7,7):0,E=l?100:[i?100:20,20,10,10][t.preset??0],A=!l&&t.preset===3?Math.floor:Math.round,P=Math.max(.05,A(b*E)/E);return{aim:u-k,angle:d,power:P,nose:0,hyzer:0}}const at=e=>"$"+e.toLocaleString("en-US"),dt=e=>e[0].toUpperCase()+e.slice(1),bs=["speed","glide","turn","fade"],si=["#c9e2ed","#80efba","#71d9ff","#bdaaff","#ffd562","#ff98cc","#ffae77","#f8fcff"],Kn=e=>si[ee.indexOf(e)],_n=(e,t)=>!t.cyborg||e.mode==="frenzy",Xn=[["#fffce0","#f6f8f0","#7dbad2","#4cfbd4","#15b6a4","#125571"],["#c3ffff","#55c3ff","#4b47df","#bc93ff","#7251df","#3a157d"],["#ffffab","#ffc631","#e46615","#ff8fa1","#f12754","#832544"]],ni=['<circle r="6"/>'+Array.from({length:8},(e,t)=>`<path d="M0 -10v-3" transform="rotate(${t*45})" stroke-width="3" stroke="currentColor" stroke-linecap="round"/>`).join(""),'<path d="M0-14l9 13H5l6 9H2v5h-4V8h-9l6-9h-4z"/>','<path d="M-14 8l9-19 6 12 4-8 9 15z"/>',[0,60,120].map(e=>`<path transform="rotate(${e})" d="M0-13V13 M-4-10L0-6L4-10 M-4 10L0 6L4 10" stroke-width="2.5" stroke-linecap="round" fill="none" stroke="currentColor"/>`).join(""),'<path d="M1-13h8L3-3h7L-5 14l3-12h-8z"/>'];function Qn(e,t,s="tile"){const n=`egg-${s}-${e}-${t}`,[a,r,l,i,o,c]=Xn[t],h=t===2?"#ffe46f":t?"#ebfaff":"#fffbcd",d="M110 15C78 15 52 73 52 111a58 56 0 0 0 116 0c0-38-26-96-58-96Z",u="M0-10Q1-1 8 0Q1 1 0 10Q-1 1-8 0Q-1-1 0-10";return`<svg viewBox="0 0 220 194" aria-hidden="true" class="dg-egg-art">
    <defs>
      <radialGradient id="${n}-shell" cx=".3" cy=".22" r=".8">
        <stop stop-color="${a}"/><stop offset=".52" stop-color="${r}"/>
        <stop offset=".91" stop-color="${l}"/><stop offset="1" stop-color="${i}"/>
      </radialGradient>
      <linearGradient id="${n}-trim">
        <stop stop-color="${c}"/><stop offset=".25" stop-color="${i}"/>
        <stop offset=".6" stop-color="${o}"/><stop offset="1" stop-color="${c}"/>
      </linearGradient>
      <clipPath id="${n}-clip"><path d="${d}"/></clipPath>
    </defs>
    <ellipse cx="110" cy="173" rx="50" ry="7" fill="#031331" opacity=".37"/>
    <ellipse cx="110" cy="172" rx="36" ry="3" fill="${r}" opacity=".38"/>
    <g class="dg-egg-shell">
      <path d="${d}" fill="url(#${n}-shell)" stroke="#0b2443" stroke-width="5"/>
      <g clip-path="url(#${n}-clip)">
        <path d="M45 68Q110 109 175 68V174H45Z" fill="url(#${n}-trim)"/>
        <path d="M44 63Q110 105 176 63M42 107Q110 152 178 107" fill="none" stroke="${h}" stroke-width="4"/>
        <path d="M43 112L63 147 72 139 92 158 110 148 128 158 148 139 157 147 177 112V170H43Z" fill="${l}" opacity=".8"/>
        <path d="M43 123Q110 177 177 123" fill="none" stroke="${i}" stroke-width="3"/>
        ${t?`<path d="M66 32L84 58 91 47 110 66 129 47 136 58 154 32" stroke="${h}" fill="none" stroke-width="4"/>`:""}
        ${t===2?`<path d="M81 8L96 31 110 20 124 31 139 8" fill="${i}" stroke="${h}" stroke-width="5"/>`:""}
        <path d="M129 18C178 96 142 158 64 145C134 211 208 132 129 18" fill="${c}" opacity=".3"/>
        <path d="M88 35Q77 45 70 65M67 76l-1 4" stroke="white" stroke-linecap="round" stroke-width="7" fill="none" opacity=".8"/>
        <path d="${d}" fill="none" stroke="#fff" opacity=".4" stroke-width="6"/>
      </g>
      ${[1,-1].map(p=>`<g transform="translate(110 101) scale(${p} 1)">
        <path d="M29 2L37-4 43 2 37 9Z" fill="${h}"/>
        ${t?`<path d="M51-4Q65-3 85-15Q83 4 56 8Q62 11 75 7Q72 21 52 20L47 13Z" fill="${h}" stroke="${c}" stroke-width="2.5"/>`:""}
      </g>`).join("")}
      <g transform="translate(110 105)">
        <circle cy="3" r="25" fill="${c}"/>
        <circle r="24" fill="url(#${n}-shell)" stroke="${h}" stroke-width="3"/>
        <circle r="18" fill="url(#${n}-trim)" stroke="${c}" stroke-width="2"/>
        <g color="${h}" fill="currentColor">${ni[e]}</g>
      </g>
      ${[[166,43,1.1],[180,60,.53],[40,124,.85],[60,44,.56],[147,133,.45]].map(([p,y,v])=>`<path transform="translate(${p} ${y}) scale(${v})" d="${u}" fill="${h}"/>`).join("")}
    </g>
  </svg>`}function ys(e,t,s=256){return`<img alt="" class="kit-disc" width="${s}" height="${s}"
    src="${pt(t,s,e.cosmetics[t.id])}">`}function vs(e){return`<span class="kit-stats">${bs.map(t=>`<span title="${is[t].text}">
      ${dt(t)}
      <strong>${e[t]}</strong>
    </span>`).join("")}</span>`}function $s(e){return`<span class="kit-type">
    <span class="kit-rarity" style="--rarity:${Kn(e.rarity)}">${e.rarity}</span>
    ${dt(e.type)}${e.cyborg?" · Frenzy only":""}
  </span>`}function Yn(e){return`<p>${e.weight} g · ${e.stability} · ${F[e.world].name}</p>
    ${e.cyborg?"<p>Cyborg · Frenzy only. Influence costs drop 5% for Speed at level 1, Glide at 5 and Turn at 10.</p>":""}`}function ai(e){e.modal("Flight numbers",`<div class="kit-dialog">
    ${bs.map(t=>{const{min:s,max:n,text:a}=is[t];return`<div><h3>${dt(t)} · ${s} to ${n}</h3><p>${a}</p></div>`}).join("")}
    <p>Forehand throws reverse the left and right directions. Practice with a disc to gain XP and improve consistency.</p>
    <button class="btn gold" data-close>Got it</button>
  </div>`)}function ws(e,t,s=!1){return`<div class="kit-hero ${s&&!e.settings.reduced?"kit-reveal":""}" style="--accent:${t.color}">
    ${ys(e,t,384)}
  </div>
  <div class="kit-title"><h2>${t.name}</h2>${$s(t)}</div>
  ${vs(t)}`}function ks(e,t,s){const{save:n}=e;if(!cs(n,t.id))return e.toast("Switch to Frenzy in the hub to equip a cyborg disc.");const a=n.tutorial===1&&!t.starter;a&&(n.tutorial=2);const r=e.commit();e.close(),a?e.go("hub"):s(),r!==!1&&e.toast(`${t.name} equipped`)}function Ms(e,t){return _n(e,t)?e.equipped===t.id&&(e.tutorial!==1||t.starter)?'<button class="btn green" disabled>Equipped</button>':`<button class="btn gold" data-equip="${t.id}">Equip disc</button>`:'<button class="btn" disabled>Frenzy only</button>'}function Jn(e,t,s,n){if(!t){e.close(),n(),e.toast("Purchase canceled. Check the current offer and your balance.");return}const{save:a}=e;a.tutorial===0&&s?.tier===0&&(a.tutorial=1);const r=e.commit();n(),e.sound(s?"egg":"coin");const l=se(a,t.disc.id);e.modal(t.duplicate?"Duplicate disc":"New disc!",`
    <div class="kit-dialog kit-center">
      ${ws(a,l,!0)}
      ${t.duplicate?`<p>+${t.shards} ${t.shards===1?"shard":"shards"} · Spend 3 in your bag to level up a disc.</p>`:`<p>${l.name} is in your bag. ${_n(a,l)?a.tutorial===1?"Equip it to start your first round.":"":"Switch to Frenzy in the hub to equip it."}</p>`}
      ${r===!1?'<p class="kit-warning">This purchase only applies to this tab. Check browser storage or reload the latest save.</p>':""}
      <div class="row">
        <button class="btn light" data-close>Keep browsing</button>
        ${Ms(a,l)}
      </div>
    </div>`).querySelector("[data-equip]")?.addEventListener("click",()=>ks(e,l,n))}function ea(e,t,s,n){let a="";return ye(e,t)?s>e.cash&&(a=`Earn ${at(s-e.cash)} more to buy this.`):a=`Finish all 5 courses in ${F[t-1].name} to shop here.`,`<p class="kit-total">${a||`Balance after purchase · ${at(e.cash-s)}`}</p>
    <div class="row">
      <button class="btn light" data-close>${a?"Close":"Cancel"}</button>
      <button class="btn gold" data-buy ${a?"disabled":""}>${n} · ${at(s)}</button>
    </div>`}function oi(e,t,s,n){const{save:a}=e,{tier:r,name:l,price:i,pity:o,pityRarity:c,odds:h,items:d}=s,u=ee.map((v,f)=>{const $=d.filter(m=>m.rarity===v).map(m=>m.name+(m.cyborg?" *":"")+(a.inventory[m.id]?" ✓":""));return`<tr>
      <th scope="row"><span class="kit-rarity" style="--rarity:${Kn(v)}">${v}</span></th>
      <td>${$.join(", ")||"—"}</td><td>${h[f]}%</td><td>${$.length?f+1:"—"}</td>
    </tr>`}).join(""),p=e.modal(`${l} egg`,`
    <div class="kit-dialog">
      <div class="kit-shelf">
        ${Qn(t,r,"detail")}
        <div><h3>${F[t].name}</h3><p>Get one disc. Discs of the same rarity are equally likely.</p></div>
      </div>
      <table class="kit-pool">
        <thead><tr><th>Rarity</th><th>Disc</th><th>Odds</th><th>Shards</th></tr></thead>
        <tbody>${u}</tbody>
      </table>
      <p class="kit-fine">✓ Owned · Duplicates give shards.${d.some(v=>v.cyborg)?" * Frenzy only.":""}${r===2?" Limited and Secret discs come only from Elite eggs.":""}</p>
      <p class="kit-fine"><b>${o===9?"Guarantee active":o+"/9 misses"}</b> · After 9 ${l} eggs below ${c} across all worlds, the next one gives ${c} or better. Odds above include this guarantee.</p>
      ${ea(a,t,i,"Buy & open")}
    </div>`),y=`egg:${a.ledger.length+1}:${t}:${r}`;p.querySelector("[data-buy]").addEventListener("click",()=>{Jn(e,yr(a,t,r,y),s,n)},{once:!0})}function ri(e,t,s,n){const{save:a}=e,{disc:r,price:l,id:i}=s,o=ee.indexOf(r.rarity)+1;e.modal("Daily disc",`
    <div class="kit-dialog kit-center">
      ${ws(a,r)}
      ${Yn(r)}
      <p>${a.inventory[r.id]?`You own this disc. Buying it again gives ${o} ${o===1?"shard":"shards"}.`:"Level 1 · No upgrades"}</p>
      <p class="muted kit-fine">One purchase per world. Changes at 00:00 UTC.</p>
      ${ea(a,t,l,"Buy")}
    </div>`).querySelector("[data-buy]").addEventListener("click",()=>{Jn(e,vr(a,i),null,n)},{once:!0})}function ta(e,t){const{save:s}=e;if(s.tutorial>1)return"";const n=s.tutorial===0,a=n?s.cash<ds(s,0)[0].price?"Finish a round to earn more cash for your first Basic egg.":"Pick a Basic egg to view its odds, then buy and open it.":"Equip a new disc from your bag to start your first round.";return`<div class="kit-tip row">
    ${e.icon("Sparkles",22)}<p>${a}</p>
    ${n!==t?`<button class="btn small gold" data-kit-route="${n?"shop":"bag"}">${n?"Shop":"Disc bag"}</button>`:""}
  </div>`}function sa(e,t){const s=t.dataset.kitRoute;s==="designer"?e.go("designer",{id:e.save.equipped,from:"shop"}):e.go(s)}function ii(e,t={}){const{save:s}=e;let n=F[t.world]?Number(t.world):0;e.screen("Shop",`<section class="kit stack">
    <div class="panel kit-tools">
      <label class="row">${e.icon("MapPin",22)}
        <select aria-label="Egg world" data-world>
          ${F.map((i,o)=>`<option value="${o}" ${o===n?"selected":""}>
            ${o+1}. ${i.name}${ye(s,o)?"":" · Locked"}</option>`).join("")}
        </select>
      </label>
      <div class="row">
        <button class="btn small light" data-kit-route="designer">${e.icon("Paintbrush",18)} Cosmetics</button>
        <button class="btn small" data-kit-route="bag">${e.icon("Backpack",18)} Disc bag</button>
      </div>
    </div>
    <div class="stack" data-stock></div>
  </section>`);const a=e.root.querySelector(".kit"),r=a.querySelector("[data-stock]");function l(){const i=!ye(s,n),o=vn(s,n),c=ds(s,n),{disc:h}=o;r.innerHTML=`
      ${i?`<div class="kit-tip row">${e.icon("Lock",21)}<p>Preview only. Complete all five ${F[n-1].name} courses to unlock.</p></div>`:ta(e,!0)}
      <div class="kit-eggs">${c.map(d=>`
        <button class="panel kit-egg" data-tier="${d.tier}" style="--accent:${Xn[d.tier][3]}">
          ${Qn(n,d.tier)}
          <span class="kit-egg-info">
            <span class="display">${d.name} egg</span>
            <span>${d.pity===9?d.pityRarity+"+ guaranteed":d.items.length+" possible discs"}</span>
          </span>
          <span class="btn ${!i&&s.cash>=d.price?"gold":"light"}">${i?e.icon("Lock",18):""}${at(d.price)} · View odds</span>
        </button>`).join("")}
      </div>
      <section class="panel kit-offer">
        ${ys(s,h)}
        <div><span class="kit-eyebrow">Daily disc</span><h2>${h.name}</h2>${$s(h)}</div>
        ${vs(h)}
        <div class="kit-buy">
          <button class="btn" data-offer ${o.purchased?"disabled":""}>
            ${o.purchased?"Purchased":"View offer · "+at(o.price)}
          </button>
          <small>Changes at 00:00 UTC</small>
        </div>
      </section>`,r.querySelectorAll("[data-tier]").forEach(d=>{d.onclick=()=>oi(e,n,c[d.dataset.tier],l)}),r.querySelector("[data-offer]").onclick=()=>ri(e,n,o,l)}a.querySelector("[data-world]").onchange=i=>{n=Number(i.target.value),l()},a.onclick=i=>{const o=i.target.closest("[data-kit-route]");o&&sa(e,o)},l()}function li(e,t,s){const{save:n}=e,a=Ue(ve(n)),{id:r,xp:l,next:i,level:o,base:c}=t,h=i>0&&n.shards>=3,d=e.modal("Disc details",`
    <div class="kit-dialog kit-center">
      ${ws(n,t)}
      ${Yn(t)}
      <div class="kit-xp">
        <div class="row">
          <strong>Level ${o}</strong>
          <span>${i?l+" / "+i+" XP":"Max level"}</span>
        </div>
        <div class="bar"><i style="width:${i?l/i*100:100}%"></i></div>
      </div>
      <p class="kit-fine">Base Glide ${c.glide} · Current ${t.glide}. Levels improve consistency and add 0.1 Glide at levels 5, 10, 25, 40 and 50.</p>
      ${t.speed>a?`<p class="kit-warning">Above your Speed ${a} range. Train Strength to get the full flight.</p>`:""}
      <p class="kit-fine">You have ${n.shards} shards. Earn more from duplicates.</p>
      <div class="row">
        <button class="btn light" data-level ${h?"":"disabled"}>+1 level · 3 shards</button>
        <button class="btn" data-art>${e.icon("Paintbrush",19)} Customize</button>
        ${Ms(n,t)}
      </div>
    </div>`);d.querySelector("[data-equip]")?.addEventListener("click",()=>ks(e,t,s)),d.querySelector("[data-art]").onclick=()=>{e.close(),e.go("designer",{id:r})},d.querySelector("[data-level]").onclick=()=>{e.confirm("Level up?",`<p>Spend 3 of your ${n.shards} shards to raise ${t.name} to level ${o+1}?</p>`,()=>{if(!wr(n,r))return;const u=e.commit();e.sound("xp"),s(),u!==!1&&e.toast(`${t.name} reached level ${o+1}`)},"Spend 3 shards")}}function ci(e,t){const{save:s}=e,{id:n,name:a}=t,r=s.favorites.includes(n),l=s.loadout.indexOf(n);return`<article class="panel kit-tile ${s.equipped===n?"kit-equipped":""}">
    <div class="kit-item" style="--accent:${t.color}">
      <button class="kit-picture" data-details="${n}" aria-label="View ${a} details">
        ${ys(s,t)}
      </button>
      <button class="kit-mark" title="Favorite ${a}" aria-label="Favorite ${a}" aria-pressed="${r}" data-favorite="${n}">
        ${e.icon("Heart",21)}
      </button>
      <button class="kit-mark" title="Pin ${a} in disc picker" aria-label="Pin ${a} in disc picker" aria-pressed="${l>=0}" data-pin="${n}">
        ${e.icon("Pin",19)}${l>=0?l+1:""}
      </button>
    </div>
    <div class="kit-title">
      <h2>${a} <small>Lv. ${t.level}</small></h2>
      ${$s(t)}
    </div>
    ${vs(t)}
    <div class="row">
      <button class="btn light" data-details="${n}">Details</button>
      ${Ms(s,t)}
    </div>
  </article>`}function Xs(e){return[["world","World",F.map((s,n)=>[n,s.name])],["rarity","Rarity",ee.map(s=>[s,s])],["type","Type",["putter","midrange","fairway","distance"].map(s=>[s,dt(s)])],...["level",...bs].map(s=>{const n=[...new Set(e.map(a=>a[s]))].sort((a,r)=>a-r);return[s,dt(s),n.map(a=>[a,a])]})].map(([s,n,a])=>`<label>${n}<select name="${s}">
      <option value="">All</option>
      ${a.map(([r,l])=>`<option value="${r}">${l}</option>`).join("")}
    </select></label>`).join("")}function di(e){const{save:t}=e;t.loadout??=[];const s=Object.keys(t.inventory).reverse(),n=()=>s.map(v=>se(t,v));e.screen("Disc bag",`<section class="kit stack">
    <div class="panel kit-bag-head">
      <div class="kit-tools">
        <div class="row">
          <h2>${s.length} / ${te.length} discs</h2>
          <span class="kit-shards">${e.icon("Layers",18)} <span data-shards></span></span>
        </div>
        <div class="row">
          <button class="btn small light" data-guide>${e.icon("CircleHelp",18)} Flight guide</button>
          <button class="btn small" data-kit-route="shop">${e.icon("ShoppingBag",18)} Shop</button>
        </div>
      </div>
      <p class="muted">Pin up to three discs to reach them first during a round. Open Details to customize or level up.</p>
      <div class="row">
        <button class="btn small light" data-filter aria-expanded="false" aria-controls="kit-filters">
          ${e.icon("SlidersHorizontal",18)} Filters
        </button>
        <button class="btn small light" data-favorites aria-pressed="false">${e.icon("Heart",18)} Favorites</button>
        <button class="btn small light" data-reset hidden>Clear filters</button>
      </div>
      <form class="kit-filters" id="kit-filters" hidden></form>
      <nav class="kit-pages row" aria-label="Collection pages" hidden></nav>
    </div>
    ${ta(e,!1)}
    <div class="kit-tiles" aria-live="polite"></div>
    <nav class="kit-pages row panel" aria-label="More discs" hidden></nav>
  </section>`);const a=e.root.querySelector(".kit"),r=a.querySelector(".kit-tiles"),l=a.querySelector(".kit-filters"),i=a.querySelector("[data-filter]"),o=a.querySelector("[data-favorites]"),c=a.querySelector("[data-reset]"),h=12;let d=0;l.innerHTML=Xs(n());const u=v=>se(t,v);function p(v=!1){if(v){const b=new FormData(l);l.innerHTML=Xs(n());for(const[w,k]of b){const E=l.elements.namedItem(w);[...E.options].some(A=>A.value===k)&&(E.value=k)}}const f=[...new FormData(l)].filter(([,b])=>b!==""),$=o.getAttribute("aria-pressed")==="true";c.hidden=!f.length&&!$,a.querySelector("[data-shards]").textContent=`${t.shards} ${t.shards===1?"shard":"shards"}`;const m=n().filter(b=>(!$||t.favorites.includes(b.id))&&f.every(([w,k])=>String(b[w])===k)),g=Math.ceil(m.length/h);d=Math.max(0,Math.min(d,g-1));for(const b of a.querySelectorAll(".kit-pages"))b.hidden=g<=1,g>1&&(b.innerHTML=`
        <button class="btn small" data-page="${d-1}" ${d===0?"disabled":""}>Previous</button>
        <span>${d+1} / ${g}</span>
        <button class="btn small" data-page="${d+1}" ${d===g-1?"disabled":""}>Next</button>`);r.innerHTML=m.slice(d*h,(d+1)*h).map(b=>ci(e,b)).join("")||'<div class="panel kit-empty"><h2>No matches</h2><p>Try a different filter or clear the current ones.</p></div>'}function y(v,f){const $=f.indexOf(v);if($>=0)f.splice($,1);else{if(f===t.loadout&&f.length>=3)return e.toast("Unpin a disc to make room.");f.push(v)}e.commit(),p();const m=f===t.loadout?"pin":"favorite";r.querySelector(`[data-${m}="${v}"]`)?.focus({preventScroll:!0})}l.onchange=()=>{d=0,p()},i.onclick=()=>{l.hidden=!l.hidden,i.setAttribute("aria-expanded",String(!l.hidden))},o.onclick=()=>{o.setAttribute("aria-pressed",String(o.getAttribute("aria-pressed")!=="true")),p()},c.onclick=()=>{l.reset(),o.setAttribute("aria-pressed","false"),p()},a.onclick=v=>{const f=v.target.closest("button");if(!f)return;const{favorite:$,pin:m,details:g,equip:b,kitRoute:w,guide:k}=f.dataset;w&&sa(e,f),k!==void 0&&ai(e),f.dataset.page&&(d=Number(f.dataset.page),p(),a.querySelector(".kit-pages").scrollIntoView({block:"start"})),$&&y($,t.favorites),m&&y(m,t.loadout),g&&li(e,u(g),()=>p(!0)),b&&ks(e,u(b),p)},p()}const hi={strength:"Dumbbell",accuracy:"Crosshair",timing:"Timer",backhand:"CornerUpLeft",forehand:"CornerUpRight",putting:"Flag",approach:"Goal",wind:"Wind",control:"Gauge"},$e=150,yt=[64,79,48],Qs=7;function Ys({save:e,icon:t}){const s=Ue(ve(e)),n=s===14?"All speed classes mastered":`Speed ${s+1} at Strength Lv. ${(s-7)*6+1}`;return`
    <div class="tr-between">
      <h2>Player skills</h2>
      <span class="tag">Max level 50</span>
    </div>
    <p class="tr-speed">${t("Gauge",20)} <b>Ideal speed ≤ ${s}</b> ${n}</p>
    ${Object.entries(Be).map(([a,r])=>{const{level:l,xp:i,next:o}=wn(e,a);return`
        <div class="tr-skill">
          ${t(hi[a],23)}
          <b>${r.name} <span>Lv. ${l}</span></b>
          <span class="tr-xp">${l===50?"MAX":`${i} / ${o} XP`}</span>
          <div class="bar"><i style="width:${l===50?100:i/o*100}%"></i></div>
          <small class="muted">${r.text}</small>
        </div>`}).join("")}`}function ui(e){const{root:t,save:s,icon:n}=e,a=s.training??={sessions:0,best:0},r=s.trainingGear,l=s.settings.reduced||window.matchMedia("(prefers-reduced-motion: reduce)").matches;e.screen("Training",`
    <div class="tr-layout">
      <div class="stack">
        <section class="panel stack tr-drill">
          <div class="tr-between">
            <h2>Strength drill</h2>
            <span class="tag">${n("Trophy",16)} <span id="tr-best">Best ${a.best}/100</span></span>
          </div>
          <div class="tabs">
            <button class="active" aria-pressed="true">Power pull</button>
            <button aria-pressed="false">Moving target</button>
          </div>
          <p>Start the pull, then stop the disc inside the striped zone. Finish three reps to gain Strength XP.</p>
          <div class="tr-meter">
            <div class="tr-between">
              <span id="tr-rep">Rep 1 of 3</span>
              <span id="tr-aim"></span>
            </div>
            <div class="tr-rig" aria-hidden="true">
              <div class="tr-cord"></div>
              <div class="tr-target"></div>
              <img class="tr-grip" src="${pt(se(s))}" alt="" draggable="false">
            </div>
            <div class="tr-feedback" role="status">Ready to pull</div>
          </div>
          <div class="tr-marks">${yt.map((M,j)=>`
            <div>Rep ${j+1}<strong>–</strong></div>`).join("")}</div>
          <button class="btn gold tr-action" aria-keyshortcuts="Space"></button>
          <p class="muted tr-hint">Tap or press Space to start and stop.</p>
        </section>
        <section class="panel tr-between">
          <div><h3>Resistance bands</h3><p>+10% Strength XP per set</p></div>
          ${r?`<span class="tag">${n("Check",18)} Equipped</span>`:`<button class="btn small light" id="tr-buy" ${s.cash<$e?"disabled":""}>Buy · ${e.money($e)}</button>`}
        </section>
        <button id="tr-practice" class="btn ${s.tutorial===4?"gold":"dark"}">
          Practice range ${n("ArrowRight",20)}
        </button>
      </div>
      <section class="panel tr-skills">${Ys(e)}</section>
    </div>`);const i=M=>t.querySelector(M),o=i(".tr-action"),c=i(".tr-meter"),h=i(".tr-feedback"),d=i("#tr-aim"),u=[...t.querySelectorAll(".tr-drill .tabs button")],p=[...t.querySelectorAll(".tr-marks strong")],y=i("#tr-buy"),v=i("#tr-practice"),f=[];let $=!1,m,g,b,w;const k=M=>{o.innerHTML=`${n("Dumbbell",22)} ${M}`};function E(M){const j=M/((1650-f.length*120)*(l?1.5:1));b=100*(1-Math.abs(j%2-1)),w=yt[f.length]+($?10*Math.sin(j*Math.PI*2):0),c.style.setProperty("--pull",b+"%"),c.style.setProperty("--goal",w+"%"),c.classList.toggle("tr-on-target",Math.abs(w-b)<=Qs),d.textContent=`${Math.round(b)}% · Target ${Math.round(w)}%`}function A(){E(performance.now()-g),m=requestAnimationFrame(A)}function P(){f.length=0,p.forEach(M=>{M.textContent="–"}),i("#tr-rep").textContent="Rep 1 of 3",h.textContent=$?"Watch the target shift":"Ready to pull",k("Start pull"),E(0)}function G(){const M=Math.round(f.reduce((ae,q)=>ae+q,0)/f.length);if(i("#tr-rep").textContent="Set complete",k("Train again"),!M){h.textContent="Pull closer to the target for XP";return}const j=ve(s).strength,S=kr(s,M/100),N=ve(s).strength;a.sessions++,a.best=Math.max(a.best,M),s.tutorial===3&&(s.tutorial=4),e.commit(),e.sound(N>j||M===100?"win":"xp"),i("#tr-best").textContent=`Best ${a.best}/100`,h.textContent=`${M}/100 · ${S?"+"+S+" Strength XP":"Max strength"}`,N>j&&e.toast(`Strength reached level ${N}!`),i(".tr-skills").innerHTML=Ys(e),s.tutorial===4&&(v.classList.replace("dark","gold"),v.innerHTML=`Next · Practice range ${n("ArrowRight",20)}`)}function R(){if(g===void 0){f.length===yt.length&&P(),g=performance.now(),u.forEach(S=>{S.disabled=!0}),y&&(y.disabled=!0),k("Stop"),i("#tr-rep").textContent=`Rep ${f.length+1} of 3`,h.textContent="Stop in the striped zone",A();return}cancelAnimationFrame(m),g=void 0;const M=Math.max(0,Math.abs(b-w)-Qs),j=Math.max(0,Math.round(100-3*M));p[f.length].textContent=j,f.push(j),h.textContent=j===100?"Perfect!":b<w?"Short of target":"Past target",e.sound(j===100?"xp":"throw"),f.length<yt.length?k(`Start rep ${f.length+1}`):(u.forEach(S=>{S.disabled=!1}),y&&(y.disabled=s.cash<$e),G())}function z(M){M.code!=="Space"||M.defaultPrevented||M.altKey||M.ctrlKey||M.metaKey||M.target!==document.body&&M.target!==o||(M.preventDefault(),M.repeat||R())}return u.forEach((M,j)=>{M.onclick=()=>{$=j===1,u.forEach(S=>{S.setAttribute("aria-pressed",String(S===M)),S.classList.toggle("active",S===M)}),P(),o.focus({preventScroll:!0})}}),y&&(y.onclick=()=>e.confirm("Buy resistance bands?",`<p>Spend ${e.money($e)} for 10% extra Strength XP from every drill. You’ll have ${e.money(s.cash-$e)} left.</p>`,()=>{s.trainingGear||!re(s,{id:"gear:bands",reason:"Resistance bands",cash:-$e})||(s.trainingGear=!0,e.commit(),e.sound("coin"),e.go("training"))},`Buy · ${e.money($e)}`)),o.onclick=R,v.onclick=()=>e.go("practice"),P(),document.addEventListener("keydown",z),()=>{cancelAnimationFrame(m),document.removeEventListener("keydown",z)}}const Js=["clear","breezy","overcast","rain","snow"],en=["tornado","hurricane","blizzard"],Pt=e=>e.charAt(0).toUpperCase()+e.slice(1),na=["#ffdc3d","#fff"];function pi(e,t,s,n){const a=gs({hole:e,mode:t,disc:s,skills:n,angle:10,type:"backhand",power:1}),r=[e.tee];for(let o=0;o<25/K;o++){Zn(a);const c=a.done||a.contacted||a.landed;if((c||o%10===0)&&r.push({...a.pos}),c)break}const{x:l,z:i}=r.at(-1);return{points:r,distance:Math.hypot(l,i)}}function fi(e,t){const s=t.flatMap(i=>i.points),n=Math.min(424/Math.max(e.distance,...s.map(i=>i.z)),72/Math.max(1,...s.map(i=>Math.abs(i.x)))),a=i=>+(26+i*n).toFixed(1),r=i=>+(92+i*n).toFixed(1),l=t.map(({points:i},o)=>{const c=i.at(-1),h=i.map(d=>a(d.z)+","+r(d.x)).join(" ");return`<g stroke="${na[o]}" stroke-width="3.5" stroke-linecap="round" fill="none">
      <polyline points="${h}" ${o?'stroke-dasharray="6 7"':""}/>
      <circle cx="${a(c.z)}" cy="${r(c.x)}" r="4" fill="var(--ink)"/>
    </g>`});return`<svg class="tr-map" viewBox="0 0 480 184" aria-hidden="true">
    <defs>
      <pattern id="tr-turf" width="40" height="40" patternUnits="userSpaceOnUse" patternTransform="rotate(22)">
        <rect width="20" height="40" fill="#fff" opacity=".04"/>
      </pattern>
    </defs>
    <rect width="480" height="184" fill="url(#tr-turf)"/>
    <g fill="none" stroke="#ffffff40" stroke-width="1.4">
      <path d="M0 92H480M26 0V184" stroke-dasharray="4 5"/>
      ${[1,2,3].map(i=>`<path d="M${26+106*i} 0v184" stroke-dasharray="4 5"/>`).join("")}
    </g>
    <g transform="translate(${a(e.distance)} 92)">
      <circle r="26" fill="#fff2" stroke="#fff8"/>
      <circle r="15" fill="#fff3" stroke="#fffa"/>
      <circle r="5" fill="white"/>
      <path d="M0 0V-38" stroke="#0d2f49" stroke-width="4"/>
      <path d="M0-38l18 7-18 7Z" fill="#ff6347" stroke="#0d2f49" stroke-width="1.6"/>
    </g>
    ${l.join("")}
    <rect x="11" y="85" width="16" height="14" rx="2" stroke="#fff" fill="#123f57" stroke-width="2"/>
  </svg>`}function mi(e,t,s){return`
    <div class="tr-disc">
      <img width="56" height="56" src="${pt(e)}" alt="">
      <div>
        <b>${e.name}</b>
        <div class="muted">Lv. ${e.level} · ${Pt(e.type)}</div>
      </div>
      <span class="tr-length" style="--line:${na[t]}">${s}</span>
    </div>
    <div class="tr-stats">
      ${Object.entries(is).map(([n,a])=>`<div title="${a.text}">${Pt(n)} <b>${e[n]}</b></div>`).join("")}
    </div>`}function gi(e){const{root:t,save:s,icon:n}=e,a=s.settings.units==="ft",r=a?"ft":"m",l=a?.3048:1,i=`min="${Math.ceil(3/l)}" max="${Math.floor(360/l)}" step="1"`,o=s.practice??{world:0,distance:61,weather:"clear"},c=ve(s),h=["realistic","frenzy"];let d=s.mode,u;e.screen("Practice range",`
    <div class="tr-layout tr-range">
      <section class="panel stack">
        <div class="tr-between"><h2>Free flight</h2><span class="tag">${n("Infinity",17)} Unlimited throws</span></div>
        <div class="tabs">${h.map(A=>`<button>${Pt(A)}</button>`).join("")}</div>
        <div class="tr-world-choice">
          <div class="tr-scenery"></div>
          <label>World
            <select id="tr-world">${F.map((A,P)=>`<option value="${P}">${A.name}</option>`).join("")}</select>
          </label>
        </div>
        <div class="tr-choices">
          <label>Weather<select id="tr-weather"></select></label>
          <label>Distance (${r})<input type="number" id="tr-distance" ${i}></label>
        </div>
        <input type="range" aria-label="Basket distance in ${a?"feet":"meters"}" id="tr-slider" ${i}>
        <div class="tr-choices">
          ${["Putt","Approach","Drive"].map((A,P)=>`<button class="btn small light" data-length="${(a?[25,100,275]:[8,30,85])[P]}">${A}</button>`).join("")}
        </div>
        <div class="tr-choices">
          <label>Throw with<select id="tr-main"></select></label>
          <label>Compare with<select id="tr-other"></select></label>
        </div>
        <p class="muted tr-hint" id="tr-note"></p>
        <button class="btn gold" id="tr-play">${n("Target",20)} Start practice</button>
      </section>
      <section class="panel stack">
        <div class="tr-between"><h2>Flight comparison</h2><span class="tag" id="tr-wind"></span></div>
        <div id="tr-preview" class="stack"></div>
        <p class="muted tr-hint">Estimated carry at full power with a 10° backhand. Your release and gusts can change the line.</p>
      </section>
    </div>`);const p=A=>t.querySelector(A),y=p("#tr-weather"),v=p("#tr-slider"),f=p("#tr-distance"),$=p("#tr-world"),m=p("#tr-main"),g=p("#tr-other"),b=[...t.querySelectorAll(".tr-range .tabs button")];$.value=String(F[o.world]?o.world:0),f.value=v.value=String(Math.round(o.distance/l));const w=()=>{p(".tr-scenery").innerHTML=Rt(Number($.value))};w();function k(){const A=Number(v.value)*l;u=or(Number($.value),A,y.value,d);const{x:P,z:G}=u.weather.wind,R=Math.hypot(P,G),z=a?(R*2.23694).toFixed(1)+" mph":R.toFixed(1)+" m/s";p("#tr-wind").innerHTML=`${n("Wind",16)} ${R?z:"Calm"}`;const M=[m,g].filter(S=>!S.disabled).map(S=>(S.dataset.selected=S.value,se(s,S.value))),j=M.map(S=>pi(u,d,S,c));p("#tr-preview").innerHTML=fi(u,j)+M.map((S,N)=>mi(S,N,e.distance(j[N].distance))).join(""),p("#tr-note").textContent=M[0].speed>Ue(c)?`Your ideal speed is ${Ue(c)}. ${M[0].name} may fade early until you train Strength.`:en.includes(y.value)?"Extreme weather ahead. Use Wind Change in flight to counter gusts.":"Aim for the rings to build skill and disc XP. Practice won’t change your course record."}function E(A){d=A,b.forEach((S,N)=>{S.classList.toggle("active",d===h[N]),S.setAttribute("aria-pressed",String(d===h[N]))});const P=d==="frenzy"?[...Js,...en]:Js,G=y.value||o.weather;y.innerHTML=P.map(S=>`<option value="${S}">${Pt(S)}</option>`).join(""),y.value=P.includes(G)?G:"clear";const R=te.filter(S=>s.inventory[S.id]&&(!S.cyborg||d==="frenzy")),z=S=>R.some(N=>N.id===S),M=m.value||s.equipped,j=g.value;m.innerHTML=g.innerHTML=R.map(S=>`<option value="${S.id}">${S.name}</option>`).join(""),m.value=z(M)?M:R[0].id,g.disabled=R.length<2,g.value=z(j)&&j!==m.value?j:R.find(S=>S.id!==m.value)?.id??"",k()}b.forEach((A,P)=>{A.onclick=()=>E(h[P])}),E(d),y.onchange=k,$.onchange=()=>{w(),k()};for(const[A,P]of[[m,g],[g,m]])A.onchange=()=>{P.value===A.value&&(P.value=A.dataset.selected),k()};v.oninput=()=>{f.value=v.value,k()},f.onchange=()=>{f.value&&(v.value=f.value),v.oninput()},t.querySelectorAll(".tr-range [data-length]").forEach(A=>{A.onclick=()=>{v.value=A.dataset.length,v.oninput()}}),p("#tr-play").onclick=()=>{s.practice={world:u.world,weather:u.weather.type,distance:u.distance},s.mode=d,cs(s,m.value),e.commit(),e.go("play",{round:{id:"practice",name:"Practice range",kind:"practice",mode:d,world:u.world,preset:0,holes:[u],par:u.par,seed:u.seed},resume:!1})}}const tn={career:"Career",records:"Records",awards:"Awards",wallet:"Wallet"},Ve={realistic:"Realistic",frenzy:"Frenzy"},aa={campaign:"Campaign",daily:"Daily",weekly:"Weekly"},bi=["Achievements","Milestones","Collections","Challenges"],ss=16,I=e=>Number(e).toLocaleString("en-US"),wt=e=>I(e)+(e===1?" Gem":" Gems"),Dt=new Intl.DateTimeFormat(void 0,{dateStyle:"medium",timeStyle:"short"}),oa="Distance runs horizontally from release to first contact with the ground, a tree, the pole or the basket. Penalty throws don’t count.",Ze=e=>e.completedAt!==null&&e.claimedAt===null,Ss=e=>e>0?"+"+e:e<0?"−"+Math.abs(e):"E",yi={trophy:"Trophy",medal:"Medal",star:"Star",target:"Target",flag:"Flag",disc:"Disc3",wind:"Wind",crown:"Crown",gem:"Gem"},ra=(e,t)=>t.filter(s=>e.completed[s.id]).length,vi=e=>"record:"+e,Q=e=>String(e).replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]);function As(e,t){return`<span class="bar pf-meter" aria-hidden="true"><i style="width:${Math.min(100,Math.max(0,100*e/t))}%"></i></span>`}function ot(e,t,s,n){return`<label class="pf-filter">${e}<select data-pf-filter="${t}">
    ${Object.entries(n).map(([a,r])=>`<option value="${a}" ${s===a?"selected":""}>${r}</option>`).join("")}
  </select></label>`}function Cs(e,t){const s=Math.ceil(t/ss);return s<2?"":`<div class="pf-pager">
    <button class="btn light small" data-pf="page" value="${e-1}" ${e?"":"disabled"}>Previous</button>
    <span>${e+1} / ${s}</span>
    <button class="btn light small" data-pf="page" value="${e+1}" ${e+1>=s?"disabled":""}>Next</button>
  </div>`}function zs(e,t){return e.slice(t*ss,(t+1)*ss)}function It({save:e,icon:t},s,n){const a=e.pins.includes(s),r=a?"Unpin":"Pin";return`<button class="pf-pin" data-pf="pin" value="${Q(s)}" aria-pressed="${a}"
    aria-label="${r} ${Q(n)}" title="${r} ${Q(n)}">
    ${t("Pin",18)} ${a?"Pinned":"Pin"}
  </button>`}function xs({icon:e},t){return`<span class="pf-medal ${t.completedAt?"is-won":""}" aria-hidden="true">
    ${e(yi[t.icon]||"Trophy",23)}</span>`}function ia({money:e,icon:t},s){return`<span class="pf-rewards">
    ${s.cash?`<span>${e(s.cash)}</span>`:""}
    ${s.gems?`<span>${t("Gem",16)} ${I(s.gems)}<span class="sr-only"> Gems</span></span>`:""}
  </span>`}function $i(e,t){const{save:s,icon:n}=e,a=s.pins.map(o=>{if(typeof o!="string")return"";const c=t.find(u=>u.id===o),h=o.startsWith("record:")&&s.records[o.slice(7)];if(!c&&!h)return"";const d=c?c.name:h.name;return`<div class="pf-line">
      ${c?xs(e,c):`<span class="pf-score">${Ss(h.delta)}</span>`}
      <div><strong>${Q(d)}</strong><small>${c?c.category:`${Ve[h.mode]} · ${O[h.preset].name}`}</small></div>
      ${It(e,o,d)}
    </div>`}).join(""),r=se(s),l=s.pins.map(o=>t.find(c=>c.id===o)).find(Boolean)??t.reduce((o,c)=>!o||c.gems>o.gems?c:o,null),i=ra(s,_);return`<section class="panel pf-showcase">
    <div class="pf-banner">
      <div class="pf-portrait"><img alt="" src="${pt(r)}" />
        ${n("Sparkle",22)}${n("Sparkle",14)}${n("Sparkle",10)}</div>
      <div><small>Local player</small><h2>${Q(l?.name||"Rookie")}</h2>
        <span>${Q(r.name)} · Lv. ${I(r.level)}</span></div>
    </div>
    <div class="pf-inset">
      <div class="pf-between"><h3>Campaign</h3><b>${i} / ${_.length} courses</b></div>
      ${As(i,_.length)}
      <div class="pf-between pf-showtitle"><h3>Showcase</h3>
        <button class="pf-link" data-pf="tab" value="awards">${n("Trophy",18)} ${t.length} ${t.length===1?"award":"awards"}</button>
      </div>
      ${a||'<p class="muted">Pin awards and personal records here. Your first pinned award sets your title.</p>'}
    </div>
  </section>`}function wi(e,t){const{save:s,icon:n}=e,a=Ne(s,t||void 0),r=a.holes?Ss(Number(((a.strokes-a.par)/a.holes).toFixed(2))):"—",l=[["Rounds",I(a.rounds)],["Holes",I(a.holes)],["Throws",I(a.throws)],["Aces",I(a.aces)],["Birdies",I(a.birdies)],["Eagles",I(a.eagles)],["Per hole vs par",r],["On time",a.throws?Math.round(100*a.accurate/a.throws)+"%":"—"],["Parked",I(a.parked)],["Strokes",I(a.strokes)],["Penalties",I(a.penalties)],["Best birdie streak",I(a.bestStreak)]];return`<section class="panel">
    <div class="pf-between">
      <h2>Lifetime</h2>${ot("Mode","mode",t,{"":"Both modes",...Ve})}
    </div>
    <dl class="pf-stat-grid">
      ${l.map(([i,o])=>`<div><dt>${i}</dt><dd>${o}</dd></div>`).join("")}
    </dl>
    <details class="pf-info"><summary>Scoring rules</summary>
      <p>Practice is excluded. Hole scores count at the basket. Only full rounds set course records.
      E means even par. On-time releases land within the center 20% of the timing meter.
      Parked throws finish within ${s.settings.units==="m"?"2 m":"6.56 ft"} of the basket without scoring or taking a penalty.</p>
    </details>
    <div class="pf-between pf-showtitle"><h3>Longest throw</h3>
      <button class="pf-link" data-pf="tab" value="records">All records ${n("ChevronRight",16)}</button>
    </div>
    <div class="pf-longest">
      ${Object.entries(Ve).map(([i,o])=>{const c=Ne(s,i).longest;return`<div>${n(i==="frenzy"?"Zap":"Wind",20)} ${o}
          <b>${c>0?e.distance(c):"—"}</b></div>`}).join("")}
    </div>
  </section>`}function ki(e){return`<section class="panel">
    <h2>Course familiarity</h2>
    <p class="muted">Each hole in a finished campaign round earns 1 XP. Familiarity reduces release error by up to 10%.
      ${e.settings.familiarity?"":"Assistance is off."}</p>
    ${F.map((t,s)=>{const n=_.filter(r=>r.world===s),a=ra(e,n);return`<details class="pf-world"><summary>
        <span style="--world:${t.color}">${t.name}</span><b>${a} / ${n.length}</b></summary>
        ${n.map(r=>{const l=hn(e,r.id);return`<div class="pf-course">
            <div class="pf-between"><b>${r.number}. ${r.name}</b><span>${l.name} · ${I(100*l.benefit)}%</span></div>
            <div class="pf-between">${As(l.xp,l.next||l.xp)}
              <small>${l.xp}${l.next?" / "+l.next:""} XP</small>
            </div>
          </div>`}).join("")}</details>`}).join("")}
  </section>`}function Mi(e){const{save:t,icon:s}=e,n=Ne(t).usage,a=te.filter(r=>t.inventory[r.id]).sort((r,l)=>(n[l.id]||0)-(n[r.id]||0));return`<section class="panel">
    <div class="pf-between"><h2>Discs</h2>
      <button class="pf-link" data-pf="go" value="bag">My bag ${s("ChevronRight",16)}</button>
    </div>
    <p class="muted">${a.length} collected · ${t.favorites.length} ${t.favorites.length===1?"favorite":"favorites"} · Practice excluded</p>
    <div class="pf-usage">
      ${a.map(r=>`<div class="pf-line">
        <i style="--disc:${r.color}"></i><strong>${r.name} ${t.favorites.includes(r.id)?`<span class="pf-star" aria-label="Favorite">${s("Star",16)}</span>`:""}</strong>
        <small>Lv. ${I(t.inventory[r.id].level)}</small><b>${I(n[r.id]||0)} ${n[r.id]===1?"throw":"throws"}</b>
      </div>`).join("")}
    </div>
  </section>`}function Si(e,t,s){const{save:n,icon:a}=e,r=s.filter(c=>c.completedAt).sort((c,h)=>h.completedAt-c.completedAt),l=r.slice(0,3),i=s.filter(c=>!c.completedAt).sort((c,h)=>h.progress/h.target-c.progress/c.target),o=ve(n);return`<div class="pf-cols">
    <div class="stack">
      ${$i(e,r)}
      <section class="panel">
        <div class="pf-between"><h2>${l.length?"Recent unlocks":"Next awards"}</h2>
          <button class="pf-link" data-pf="tab" value="awards">View all ${a("ChevronRight",16)}</button>
        </div>
        ${(l.length?l:i.slice(0,2)).map(c=>`<div class="pf-line">
          ${xs(e,c)}<div><strong>${Q(c.name)}</strong>
            <small>${c.completedAt?Dt.format(c.completedAt):Q(c.description)}</small></div>
          ${Ze(c)?la(c.id):c.completedAt?It(e,c.id,c.name):ia(e,c)}
        </div>`).join("")}
      </section>
      ${ki(n)}
    </div>
    <div class="stack">
      ${wi(e,t.mode)}
      <section class="panel">
        <div class="pf-between"><h2>Skills</h2>
          <button class="pf-link" data-pf="go" value="training">Training ${a("ChevronRight",16)}</button>
        </div>
        <div class="pf-skills">
          ${Object.entries(o).map(([c,h])=>`<div title="${Q(Be[c].text)}">
            ${Be[c].name}<b>${h}</b></div>`).join("")}
        </div>
      </section>
      ${Mi(e)}
    </div>
  </div>`}function Ai(e,[t,s]){const{preset:n,strokes:a,par:r,mode:l,delta:i,time:o,name:c,kind:h}=s;return`<div class="pf-line pf-record">
    <span class="pf-score">${Ss(i)}</span>
    <div><strong>${Q(c)}</strong>
      <small>${Ve[l]} · ${O[n].name} · ${aa[h]}</small></div>
    <div><b>${I(a)} strokes · Par ${I(r)}</b><small>${Dt.format(o)}</small></div>
    ${It(e,vi(t),c)}
  </div>`}function Ci(e,t){const{save:s}=e,a=Object.entries(s.records).filter(([,o])=>(!t.kind||o.kind===t.kind)&&(!t.mode||o.mode===t.mode)&&(!t.preset||String(o.preset)===t.preset)).sort((o,c)=>dn(o[1],c[1])),r=He(),l=Ne(s),i=o=>r[o].filter(c=>s.challenges[c.id]).length;return`<section class="panel">
    <div class="pf-between"><h2>Personal bests</h2>
      <div class="row">
        ${ot("Mode","mode",t.mode,{"":"Both modes",...Ve})}
        ${ot("Courses","kind",t.kind,{"":"All",...aa})}
        ${ot("Preset","preset",t.preset,{"":"All",...O.map(o=>o.name)})}
      </div>
    </div>
    <p class="muted">Best score by course, mode and preset. E means even par.</p>
    ${zs(a,t.page).map(o=>Ai(e,o)).join("")||'<div class="pf-empty">Finish a full round to record a score here.</div>'}
    ${Cs(t.page,a.length)}
  </section>
  <div class="pf-cols">
    <section class="panel"><h2>Distance records</h2>
      <p class="muted">${oa}</p>
      ${Object.entries(Ve).map(([o,c])=>{const h=Ne(s,o);return`<div class="pf-between pf-rule"><b>${c}</b>
          <span>Throw ${h.longest?e.distance(h.longest):"—"}</span>
          <span>Throw-in ${h.longestMake?e.distance(h.longestMake):"—"}</span>
        </div>`}).join("")}
    </section>
    <section class="panel"><div class="pf-between"><h2>Challenges</h2>
      <button class="pf-link" data-pf="go" value="challenges">Play ${e.icon("ChevronRight",16)}</button></div>
      <p class="muted">Unranked rounds · UTC resets</p>
      ${["daily","weekly"].map(o=>`<div class="pf-between pf-rule">
        <b>${o==="daily"?"Today":"This week"}</b>
        <span>${i(o)} / ${r[o].length} courses</span><span>${I(l[o])} lifetime rounds</span>
      </div>`).join("")}
    </section>
  </div>`}function la(e){return`<button class="btn gold small" data-pf="claim" value="${Q(e)}">Claim</button>`}function zi(e,t){const s=t.claimedAt?"Claimed":t.completedAt?"Ready":t.progress?"In progress":"Locked",n=t.claimedAt||t.completedAt;return`<article class="pf-award ${Ze(t)?"pf-ready":""}">
    <div class="pf-line">
      ${xs(e,t)}<div><h3>${Q(t.name)}</h3><small>${t.category} · ${s}</small></div>
      ${ia(e,t)}
    </div>
    <p>${Q(t.description)}</p>
    <div class="pf-between">
      ${As(t.progress,t.target)}<b>${I(t.progress)} / ${I(t.target)}</b>
    </div>
    ${n?`<div class="pf-between">
      <small>${Dt.format(n)}</small>
      <div class="row">${It(e,t.id,t.name)}${Ze(t)?la(t.id):""}</div>
    </div>`:""}
  </article>`}function xi(e,t,s){const n=s.filter(Ze),a=s.filter(o=>o.completedAt),r={"":"All awards"};for(const o of bi)r[o]=o;const l=s.filter(o=>!t.category||o.category===t.category),i=o=>Ze(o)?0:o.claimedAt?3:o.progress?1:2;return l.sort((o,c)=>i(o)-i(c)||c.completedAt-o.completedAt||c.progress/c.target-o.progress/o.target),`<section class="panel">
    <div class="pf-between">
      <h2>${a.length} / ${s.length} unlocked</h2>
      <div class="row">
        ${ot("Category","category",t.category,r)}
        <button class="btn gold" data-pf="claim" value="all" ${n.length?"":"disabled"}>
          ${e.icon("Gift",20)} Claim all (${n.length})
        </button>
      </div>
    </div>
    <p class="muted">Each award pays once. Daily and weekly course bonuses reset separately.</p>
    <details class="pf-info">
      <summary>Distance rules</summary><p>${oa} Realistic and Frenzy have separate awards.
        Only Frenzy allows powers and cyborg discs.</p>
    </details>
    <div class="pf-awards">${zs(l,t.page).map(o=>zi(e,o)).join("")}</div>
    ${Cs(t.page,l.length)}
  </section>`}function Li(e,t){const{save:s,money:n,icon:a}=e,r={cash:0,gems:0},l={cash:0,gems:0},i=s.ledger.slice().reverse();for(const c of i)if(c.id!=="migration:0")for(const h of["cash","gems"]){const d=c[h]>0?r:l;d[h]+=Math.abs(c[h])}const o=(c,h)=>c?`<span class="${c>0?"pf-gain":"pf-loss"}">${c>0?"+":"−"}${h(Math.abs(c))}</span>`:"";return`<section class="panel">
    <div class="pf-balances">
      ${[["Balance",s],["Earned",r],["Spent",l]].map(([c,h])=>`<div>
        <h3>${c}</h3><b>${n(h.cash)}</b><span>${a("Gem",18)} ${wt(h.gems)}</span>
      </div>`).join("")}
    </div>
    <p class="muted">Earnings exclude your $100 starting balance.</p>
    <div class="pf-between pf-showtitle">
      <h2>Transactions</h2>
      <button class="pf-link" data-pf="go" value="shop">Shop ${a("ChevronRight",16)}</button>
    </div>
    ${zs(i,t.page).map(c=>`<details class="pf-entry">
      <summary>
        <span><strong>${Q(c.reason)}</strong><small>${Dt.format(c.time)}</small></span>
        <span>${o(c.cash,n)} ${o(c.gems,wt)}</span>
      </summary>
      <div>Balance after transaction · ${n(c.balance)} · ${wt(c.gemBalance)}
        <small>Transaction ID · ${Q(c.id)}</small>
      </div></details>`).join("")||'<div class="pf-empty">Your first purchase or reward will appear here.</div>'}
    ${Cs(t.page,i.length)}
  </section>`}function Ti(e,t={}){const{save:s}=e,n={career:Si,records:Ci,awards:xi,wallet:Li},a=t.tab==="achievements"?"awards":t.tab,r={tab:Object.hasOwn(tn,a)?a:"career",page:0,kind:"",category:"",mode:"",preset:""};e.screen("Player profile",'<div class="dg-profile stack"></div>',t.back||"hub");const l=e.root.querySelector(".dg-profile");function i(o,c=!1){const h=Ft(s),d=h.filter(Ze).length;if(l.innerHTML=`<div class="tabs" role="group" aria-label="Profile sections">
      ${Object.entries(tn).map(([u,p])=>`<button class="${r.tab===u?"active":""}"
        aria-pressed="${r.tab===u}" data-pf="tab" value="${u}">${p}
        ${u==="awards"&&d?`<span class="pf-count">${d}</span>`:""}</button>`).join("")}
    </div>${n[r.tab](e,r,h)}`,c&&l.closest(".app-scroll")?.scrollTo(0,0),o){const u=Array.from(l.querySelectorAll("[data-pf], [data-pf-filter]")).find(v=>v.dataset.pf===o.dataset.pf&&v.dataset.pfFilter===o.dataset.pfFilter&&v.value===o.value),p=l.querySelector("button.active");(u&&!u.disabled?u:p).focus({preventScroll:!0})}}l.addEventListener("change",o=>{const c=o.target.dataset.pfFilter;c&&(r[c]=o.target.value,r.page=0,i(o.target))}),l.addEventListener("click",o=>{const c=o.target.closest("[data-pf]");if(!c)return;const{value:h,dataset:{pf:d}}=c;if(d==="go")return e.go(h);if(d==="tab"&&(r.tab=h,r.page=0),d==="page"&&(r.page=Number(h)),d==="pin"){const u=s.pins.indexOf(h);u!==-1?s.pins.splice(u,1):s.pins.push(h),e.commit()!==!1&&e.toast(u===-1?"Pinned to your showcase":"Removed from your showcase")}if(d==="claim"){const u=mr(s,h);if(!u.count)return;e.commit()!==!1&&(e.sound("coin"),e.toast(`Collected ${e.money(u.cash)}${u.gems?" and "+wt(u.gems):""}`))}i(c,d==="page"||d==="tab")}),i()}const Pi=[["#47985d","#85c947","#a7db54","#236543","#388443","#86c638"],["#1a695a","#44976a","#56aa68","#0c453f","#197650","#63b750"],["#b3513b","#e99859","#f4ad67","#804235","#53743d","#9db044"],["#6e9fc6","#b8daed","#d1eafa","#366397","#38878b","#f1ffff"],["#455586","#547f98","#6595a7","#24396b","#266579","#6bbeb0"]],Ei={water:["#1684bc","#4ad1f0"],ravine:["#472345","#823c37"],sand:["#f3b860","#ffe7a4"],ice:["#6fbcf3","#9be9ff"]};function ji(e){const[t,s,n,a,r,l]=Pi[e.world],{tee:i,basket:o}=e,c=o.x-i.x,h=o.z-i.z,d=Math.hypot(c,h),u=({x:g,z:b})=>[Math.round(54+412*((b-i.z)*h+(g-i.x)*c)/d**2),Math.round(60+98*((g-i.x)*h-(b-i.z)*c)/d/e.width)],p=g=>`translate(${u(g)})`,y=e.hazards.map(g=>{const[b,w]=Ei[g.type];return`<g transform="${p(g)} scale(${Math.max(3,g.r*412/d)} ${Math.max(3,g.r*98/e.width)})">
      <circle r="1" fill="${b}"/><circle r=".86" cy=".05" fill="${w}"/>
      <path d="M-.46 -.02h.5m-.16 .26h.44" fill="none" stroke="#ffffff80" stroke-width=".09" stroke-linecap="round"/>
    </g>`}).join(""),v=e.trees.map(g=>{const[b,w]=u(g);return b<-14||b>534||w<-16||w>136?"":`<use href="#ch-tree" transform="translate(${b} ${w}) scale(${Math.min(1.5,.65+g.r)})"/>`}).join(""),f=e.weather.wind,$=Math.atan2(f.x,f.z)*180/Math.PI,m=Math.abs(f.x)>Math.abs(f.z)?f.x>0?"Left to right crosswind":"Right to left crosswind":f.z>0?"Tailwind":"Headwind";return`<svg class="ch-map" viewBox="0 0 520 120" role="img" aria-label="Map with ${e.trees.length} trees. Tee on the left and basket on the right. ${m}.">
    <defs>
      <pattern id="ch-mow" width="56" height="56" patternUnits="userSpaceOnUse" patternTransform="rotate(25)">
        <path fill="${s}" d="M0 0h56v56H0z"/><path fill="${n}" d="M0 0h28v56H0z"/>
      </pattern>
      <g id="ch-tree">
        <ellipse rx="6" ry="4" cx="3" cy="2" fill="${a}" opacity=".56"/>
        <path d="M0-9 7 3 0 6-7 3Z" fill="${a}"/>
        <path d="M0-10 6 1 0 4-6 1Z" fill="${r}"/>
        <path d="M0-10V4L-6 1Z" fill="${l}"/>
        <path d="M0-12 4-4 0-2-4-4Z" fill="${a}"/>
        <path d="M0-13 4-5 0-3-4-5Z" fill="${r}"/>
        <path d="M0-13V-3L-4-5Z" fill="${l}"/>
      </g>
    </defs>
    <path fill="${t}" d="M0 0h520v120H0z"/>
    <rect x="5" y="11" width="510" height="98" rx="49" fill="url(#ch-mow)" stroke="#ffffff50" stroke-width="2"/>
    <circle cx="466" cy="60" r="36" fill="#ffffff29" stroke="#ffffff8c"/>
    ${y}
    ${v}
    <path d="M54 60H466" stroke="#123b4e" opacity=".5" stroke-width="3" stroke-dasharray="5 5"/>
    <path d="M54 59H466" stroke="white" stroke-width="2" stroke-dasharray="5 5"/>
    ${e.gate?`<circle transform="${p(e.gate)}" r="9" stroke="#fef453" stroke-width="5" fill="none"/>`:""}
    <circle cx="54" cy="60" r="10" fill="#0a2946" stroke="white" stroke-width="3"/>
    <path d="M51 55l8 5-8 5z" fill="white"/>
    <ellipse cx="466" cy="60" rx="10" ry="5" fill="#0a2946" stroke="white" stroke-width="2"/>
    <path d="M466 60V24" stroke="#0a2946" stroke-width="5"/>
    <path d="M466 60V24" stroke="white" stroke-width="2"/>
    <path d="M466 24l25 8-25 8z" fill="#ff523f" stroke="white" stroke-width="2" stroke-linejoin="round"/>
    <g transform="translate(24 24) rotate(${$})">
      <title>${m}</title>
      <circle r="17" fill="#0a2946" stroke="white" stroke-width="2"/>
      <path d="M11 0-9-8-5 0-9 8Z" fill="white"/>
    </g>
  </svg>`}const Ri={clear:"Sun",breezy:"Wind",overcast:"Cloud",rain:"CloudRain",snow:"Snowflake",blizzard:"CloudSnow",tornado:"Tornado",hurricane:"Waves"},be=e=>e[0].toUpperCase()+e.slice(1),ca=e=>String(e).padStart(2,"0"),ns=e=>e===0?"E":e>0?"+"+e:String(Number(e)),sn=e=>new Date(e).toISOString().slice(0,10),nn=e=>new Date(e).toLocaleDateString("en-US",{month:"short",day:"numeric",timeZone:"UTC"});function da(e){const t=Math.ceil(e/1e3),s=Math.floor(t/86400),n=[Math.floor(t/3600)%24,Math.floor(t/60)%60,t%60];return(s?s+"d ":"")+n.map(ca).join(":")}function Ls(e,{cash:t,gems:s}){return`<span class="ch-prize">${e.money(t)}
    <span aria-label="${s} gems">${le("gem")} ${s}</span></span>`}function qi(e,t,s,n){const{save:a,icon:r}=e,l=t.filter(o=>a.challenges[o.id]).length,i=t.map((o,c)=>{const h=F[o.world],d=!!a.challenges[o.id];return`<button class="ch-course" style="--ch-color:${h.color}" data-ch="course-${c}" aria-pressed="${s===c}">
      <span class="ch-thumbnail">
        ${Rt(o.world)}
        <span class="ch-bib">${d?r("Check",17):ca(c+1)}</span>
      </span>
      <span>
        <span class="ch-label">${o.finale?"Championship finale":h.name}</span>
        <strong>${o.name}</strong>
        ${o.finale?`<span class="ch-label">${h.name}</span>`:""}
        ${d?'<span class="sr-only">Completed</span>':""}
      </span>${r("ChevronRight",20)}
    </button>`}).join("");return`<aside class="panel ch-rotation">
    <div class="tabs ch-period" role="group" aria-label="Rotation">
      ${["daily","weekly"].map(o=>`<button data-ch="kind-${o}" aria-pressed="${o===n}" class="${o===n?"active":""}">${be(o)}</button>`).join("")}
    </div>
    <div class="ch-reset">
      <span>${r("Timer",20)} Resets in <time data-clock>${da(t[0].endsAt-Date.now())}</time></span>
      <small>${nn(t[0].startsAt)} – ${nn(t[0].endsAt)} · 00:00 UTC</small>
    </div>
    <div class="ch-list" role="group" aria-label="${be(n)} courses">${i}</div>
    <div class="ch-goal">
      <span>${r("Gift",20)} ${l===t.length?"Set claimed":"Finish the set"} · ${l}/${t.length}</span>
      ${Ls(e,os[n])}
    </div>
    <div class="bar"><i style="width:${100*l/t.length}%"></i></div>
    <p class="muted">Play any world here. Clear campaign courses to unlock worlds and their shops.</p>
  </aside>`}function Fi(e,t,s){const{distance:n,icon:a}=e,r=t.holes[s],{wind:l,type:i}=r.weather,o=[...new Set(r.hazards.map(u=>be(u.type)))],c=new Set(["blizzard","hurricane","tornado"]),h=[...new Set(t.holes.map(u=>u.weather.type).filter(u=>c.has(u)))];return`<div class="ch-guide">
    <div class="ch-holes" role="group" aria-label="Hole previews">
      <span class="ch-label">Hole</span>${t.holes.map((u,p)=>`<button data-ch="hole-${p}" aria-pressed="${s===p}" aria-label="Preview hole ${p+1}, par ${u.par}, ${u.weather.type}">
      ${p+1}${c.has(u.weather.type)?'<span class="ch-storm">!</span>':""}
    </button>`).join("")}
    </div>
    ${ji(r)}
    <div class="ch-terrain" aria-live="polite">
      <span>Par ${r.par} · ${n(r.distance)}</span>
      <span>${a(Ri[i],19)} ${be(i)} · ${Math.hypot(l.x,l.z).toFixed(1)} m/s</span>
      <span>${o.join(" & ")||"Clear lane"}${r.gate?" · Gate":""}</span>
    </div>
    ${h.length?`<p class="ch-warning">${a("TriangleAlert",17)} Storm forecast · ${h.map(be).join(", ")}</p>`:""}
  </div>`}function Hi(e,t){const{icon:s,save:n,money:a}=e,r=n.records[ze(t)],l=n.challenges[t.id],i=t.reward*O[t.preset].multiplier,o=(c,h)=>c?`${s("CircleCheck",19)}<span class="sr-only">Claimed</span>`:s(h,19);return`<div class="ch-payout">
    <div><span>${s("Repeat2",19)} Every round</span>
      <strong>${a(Math.round(i))}–${a(Math.round(i*1.2))}</strong>
    </div>
    <div class="${l?"ch-claimed":""}"><span>${o(l,"Flag")} First finish</span>${Ls(e,t.bonus)}</div>
    <div class="${l?.objective?"ch-claimed":""}"><span>${o(l?.objective,"Crosshair")} ${t.objective}</span>
      <strong>${a(os[t.kind].objective)}</strong>
    </div>
  </div>
  <p class="muted">Earn each bonus once per rotation across all modes and presets. Finish before reset. Starter discs qualify.</p>
  ${r?`<p class="ch-pb">${s("Medal",18)} Personal best · ${Number(r.strokes)} strokes (${ns(r.delta)})</p>`:""}`}function Oi(e,t){const{icon:s,save:n}=e,a=n.records[ze(t)],r=ir(t.kind).map(o=>`
    <div class="ch-goal"><span>${o.from===o.to?"#1":"#"+o.from+"–"+o.to}</span>${Ls(e,o)}</div>
  `).join(""),l=O.map((o,c)=>{const h=n.records[ze({...t,preset:c})];return`<tr class="${t.preset===c?"ch-picked":""}">
      <th scope="row">${o.name}</th><td>${o.holes}</td>
      <td>${h?Number(h.strokes):"—"}</td>
      <td>${h?ns(h.delta):"—"}</td>
    </tr>`}).join(""),i=Object.values(n.records).filter(o=>o.kind===t.kind&&o.time<t.startsAt&&o.mode===t.mode&&o.preset===t.preset).sort((o,c)=>c.time-o.time).slice(0,10).map(o=>{const c=He(o.time)[o.kind].find(h=>h.id===o.id);return`<div class="ch-goal"><span>${sn(o.time)} · ${c?.name||"Past course"}</span>
        <strong>${Number(o.strokes)} (${ns(o.delta)})</strong></div>`}).join("");return`<div class="ch-board">
    <p class="ch-offline">${s("CloudOff",24)}
      <span><b>Local play · Unranked</b><br>Earn course bonuses here. Global rankings and placement prizes require a tournament server and are unavailable in this edition.</span>
    </p>
    <h3>${be(t.mode)} · Personal bests</h3>
    <table>
      <thead><tr><th>Bracket</th><th>Holes</th><th>Shots</th><th>+/−</th></tr></thead>
      <tbody>${l}</tbody>
    </table>
    <p class="muted">${a?`Best on ${sn(a.time)} · Par ${Number(a.par)} · ${Number(a.penalties)} penalties · ${Number(a.birdies)} birdies · ${Number(a.eagles)} eagles`:"Finish all holes to record your first score in this bracket."}</p>
    <details>
      <summary>Ranked rules &amp; prize preview</summary>
      <p>Lowest score relative to par wins. Ties go to fewer strokes, fewer penalties, more birdies and eagles combined, then earlier finish.</p>
      <p>Example with 400 entrants. At least eight players are required. The top quarter, up to 100, qualify. Only the highest prize per course pays across all brackets after validation.</p>
      ${r}
    </details>
    <details>
      <summary>Previous ${t.kind} bests · ${O[t.preset].name}</summary>
      ${i||"<p>No past rotations recorded for this bracket.</p>"}
    </details>
  </div>`}function Di(e,t,s,n){const{icon:a,save:r}=e,{mode:l,preset:i,holes:o}=t,c=O.map((h,d)=>`
    <button data-ch="preset-${d}" aria-pressed="${i===d}">
      <b>${h.name}</b><span>${h.holes} holes · ${h.multiplier}×</span>
    </button>`).join("");return`<article class="panel ch-preview">
    <div class="ch-split">
      <div class="tabs" role="group" aria-label="Challenge view">
        <button data-ch="view-course" class="${s?"":"active"}" aria-pressed="${!s}">${a("Map",18)} Course</button>
        <button data-ch="view-board" class="${s?"active":""}" aria-pressed="${s}">${a("Trophy",18)} Tournament</button>
      </div>
      <span class="ch-label">Seed ${t.seed}</span>
    </div>
    <div class="ch-split">
      <div><h2>${t.name}</h2>
        <p class="muted">${F[t.world].name} · Par ${t.par} · ~${O[i].minutes} min</p>
      </div>
      <div class="ch-modes" role="group" aria-label="Mode">
        ${["realistic","frenzy"].map(h=>`
          <button data-ch="mode-${h}" aria-pressed="${l===h}">${a(h==="realistic"?"Disc":"Zap",17)}${be(h)}</button>
        `).join("")}
      </div>
    </div>
    <div class="ch-presets" role="group" aria-label="Difficulty">${c}</div>
    ${s?Oi(e,t):Fi(e,t,n)+Hi(e,t)}
    ${t.startsAt<(r.stats[t.kind+"Start"]??0)?'<p class="ch-warning">A later rotation was played on this save. Only ordinary round pay is available.</p>':""}
    <button data-ch="play" class="btn gold">${a("Play",21)}
      ${s?"Play unranked":"Play challenge"} · ${o.length} holes
    </button>
  </article>`}function Ii(e,t={}){let s=t.kind==="weekly"?"weekly":"daily",n=He()[s],a=Number.isInteger(t.index)&&n[t.index]?t.index:0,r=Number.isInteger(t.preset)&&O[t.preset]?t.preset:n[a].finale?3:0,l=["realistic","frenzy"].includes(t.mode)?t.mode:e.save.mode,i=Number.isInteger(t.hole)&&t.hole>=0&&t.hole<O[r].holes?t.hole:0,o=!!t.tournament,c;e.screen("Challenges",'<div class="dg-challenges"></div>',t.back??"hub");const h=e.root.querySelector(".dg-challenges");function d(y){Object.assign(t,{kind:s,index:a,preset:r,mode:l,hole:i,tournament:o}),c=qt(n[a],r,l),h.innerHTML=qi(e,n,a,s)+Di(e,c,o,i),y&&h.querySelector(`[data-ch="${y}"]`)?.focus({preventScroll:!0})}function u(){const y=Date.now();return y>=c.startsAt&&y<c.endsAt?(h.querySelector("[data-clock]").textContent=da(c.endsAt-y),!1):(n=He(y)[s],i=0,d(),e.toast(`${be(s)} challenges refreshed`),!0)}h.addEventListener("click",y=>{const v=y.target.closest("[data-ch]")?.dataset.ch;if(!v||u())return;const[f,$]=v.split("-");if(f==="play"){e.go("play",{round:c});return}f==="kind"&&s!==$&&(s=$,n=He()[s],a=0),f==="course"&&a!==Number($)&&(a=Number($),n[a].finale&&(r=3)),f==="view"&&(o=$==="board"),f==="mode"&&(l=$),f==="preset"&&(r=Number($)),(f==="course"||f==="kind"||f==="preset")&&(i=0),f==="hole"&&(i=Number($)),d(v);const m=h.querySelector(".ch-preview");f==="course"&&m.offsetTop>h.querySelector(".ch-rotation").offsetTop&&m.scrollIntoView({block:"start"})}),d();const p=setInterval(u,1e3);return()=>clearInterval(p)}const Ye=[{title:"Yesterday afternoon",line:"My longest drive all summer! It made it halfway up the hill.",alt:"A player in a red cap sends a disc soaring above the grass.",sound:"throw"},{title:"The next group",line:"Then these two stepped up. One flick of the wrist and I heard chains.",alt:"She watches a pair of experienced players throw at the basket.",sound:"chains"},{title:"The walk home",line:"I practiced that flick all the way home. Even in the driveway.",alt:"She walks home with her disc at sunset."},{title:"The morning paper",line:"“Disc Golf Frenzy. Get stronger, try new discs and have fun at Sunny Meadows!”",alt:"She spots an ad for Disc Golf Frenzy in the morning paper."},{title:"The ride to the park",line:"I grabbed my bag, the $100 I’d saved up, and my bike.",alt:"She pedals along a mountain lake with her backpack."},{title:"Sunny Meadows",line:"There it was. A whole valley of baskets. Where do I start?",alt:"She arrives at the lush green disc golf park overlooking the lake.",sound:"xp"}];function Ni(e,t={}){const{root:s,save:n,icon:a}=e,r=n.settings.reduced||matchMedia("(prefers-reduced-motion: reduce)").matches,l=new AbortController,{signal:i}=l;let o=0,c=!1,h=!1,d;s.innerHTML=`
    <section class="story-film${r?" story-still":""}" aria-label="Opening story">
      <div class="story-screen" aria-hidden="true"></div>
      <div class="story-controls">
        <div class="story-steps" aria-hidden="true">${Ye.map(()=>"<i></i>").join("")}</div>
        <button type="button" class="btn icon dark story-pause"></button>
        <button type="button" class="btn dark story-skip">Skip ${a("SkipForward",18)}</button>
      </div>
      <div class="story-caption panel">
        <div class="story-copy" aria-live="polite" aria-atomic="true"></div>
        <div class="story-actions">
          <button type="button" class="btn light icon story-previous" aria-label="Previous scene">${a("ChevronLeft",24)}</button>
          <button type="button" class="btn gold story-next"></button>
        </div>
      </div>
    </section>`;const u=z=>s.querySelector(".story-"+z),p=u("screen"),y=u("steps").children,v=u("pause"),f=u("previous"),$=u("next");function m(){clearTimeout(d),l.abort()}function g(){m(),n.seenIntro=!0,e.commit(),e.go(t.back||"hub")}function b(){clearTimeout(d),h&&!c&&!document.hidden&&!i.aborted&&(d=setTimeout(A,o===3?5700:4600))}function w(){c=!c,k(),b()}function k(){v.innerHTML=a(c?"Play":"Pause",20),v.title=c?"Resume story":"Pause story",v.setAttribute("aria-label",v.title)}function E(z){o=z;const{title:M,line:j,alt:S,sound:N}=Ye[o],ae=document.createElement("div");ae.className="story-shot story-shot-"+o,ae.innerHTML="<div></div>",p.childElementCount>1&&p.firstElementChild.remove(),p.append(ae),u("copy").innerHTML=`
      <h2><span class="sr-only">Scene ${o+1} of ${Ye.length}. </span>${M}</h2>
      <p><span class="sr-only">${S} </span>${j}</p>`,Array.from(y).forEach((q,U)=>q.classList.toggle("active",U<=z)),f.disabled=!o,$.innerHTML=`${o===Ye.length-1?"Let’s go":"Next"} ${a("ArrowRight",22)}`,N&&h&&e.sound(N),b()}function A(){o===Ye.length-1?g():E(o+1)}function P(){o&&E(o-1)}function G(z){if(!(z.altKey||z.ctrlKey||z.metaKey||z.repeat||z.defaultPrevented)){switch(z.key){case"Escape":g();break;case"ArrowLeft":P();break;case"ArrowRight":A();break;case" ":case"Enter":if(z.target.closest?.("button"))return;A();break;default:return}z.preventDefault(),z.stopPropagation()}}u("skip").addEventListener("click",g,{signal:i}),v.addEventListener("click",w,{signal:i}),f.addEventListener("click",P,{signal:i}),$.addEventListener("click",A,{signal:i}),p.addEventListener("click",A,{signal:i}),document.addEventListener("keydown",G,{capture:!0,signal:i}),document.addEventListener("visibilitychange",b,{signal:i}),k(),E(0);const R=new Image;return R.onload=R.onerror=()=>{i.aborted||(h=!0,o===0&&!c&&!document.hidden&&e.sound("throw"),b())},R.src="./story.webp",m}const Ts=new URLSearchParams(location.search).get("debug")==="1",D=Ts?zt():xr(),Le=document.querySelector("#app"),J=document.querySelector("#dialog"),Zt=document.querySelector("#toast");let Je,pe,rt,an,Kt=0,ht;const Bi={home:ga,hub:Hn,worlds:On,settings:Kr,shop:ii,bag:di,designer:Nr,training:ui,practice:gi,profile:Ti,challenges:Ii,story:Ni};function Ke(e){clearTimeout(an),Zt.textContent=e,Zt.classList.add("show"),an=setTimeout(()=>Zt.classList.remove("show"),3200)}function Ps(){document.documentElement.style.fontSize=16*D.settings.scale+"px",document.documentElement.classList.toggle("reduce",D.settings.reduced),us(D.settings)}function Es(){const e=fr(D);e.length&&Ke("Achievement unlocked · "+e[0].name+(e.length>1?" +"+(e.length-1):""));for(const t of Le.querySelectorAll(".wallet"))t.innerHTML=pa();return!Ts&&!Lr(D)?(Ke("Couldn’t save. Check browser storage or reload the latest save."),!1):!0}function _e(){J.close(),J.replaceChildren()}function ha(e,t){return _e(),J.innerHTML=`<div class="dialog-header"><h2 id="dialog-heading"></h2><button aria-label="Close" class="btn small icon light" data-close>${H("X")}</button></div>${t}`,J.querySelector("h2").textContent=e,J.showModal(),J.scrollTop=0,J}function ua(e,t,s,n="Confirm"){ha(e,t+`<div class="dialog-footer"><button class="btn light" data-close>Cancel</button><button class="btn gold" data-approve>${n}</button></div>`),J.querySelector("[data-approve]").onclick=()=>{_e(),s()}}J.addEventListener("click",e=>{if(e.target.closest("[data-close]"))_e();else if(e.target===J){const{left:t,right:s,top:n,bottom:a}=J.getBoundingClientRect();(e.clientX<t||e.clientX>s||e.clientY<n||e.clientY>a)&&_e()}});function pa(){return`<span>${le("coin")}${as(D.cash)}</span><span>${le("gem")}${D.gems}</span>`}const fa=()=>`<button title="Open wallet" aria-label="Open wallet" class="wallet bounce" data-nav="wallet">${pa()}</button>`,Et=(e,t,s)=>`<button aria-label="${s}" title="${s}" class="round-btn bounce" data-nav="${e}">${H(t,26)}</button>`;function Gi(e,t,s=rt.back||"hub"){ht=typeof s=="function"?s:()=>Y(s),Le.innerHTML=`<section class="app-view"><header class="app-header">
    ${Et("back",s==="home"?"House":"ArrowLeft",s==="home"?"Home":"Back")}
    <h1>${e}</h1>
    ${fa()}${pe==="settings"?"":Et("settings","Settings","Settings")}
  </header><div class="app-scroll"><div class="content">${t}</div></div></section>`}function ma(e){D.mode=e,e==="realistic"&&se(D).cyborg&&(cs(D,"skip"),Ke("Switched to Skip. Cyborg discs are for Frenzy only.")),Es()}async function Y(e,t={}){if(e==="play"){const{round:n,resume:a}=t;if(!a&&D.round&&n.kind!=="practice"&&!t.replace)return ua("Replace saved round?",`<p>You have a round in progress at <strong>${D.round.round.name}</strong>. Starting this round will replace it.</p>`,()=>Y("play",{...t,replace:!0}),"Start round");(D.mode!==n.mode||n.mode==="realistic"&&se(D).cyborg)&&ma(n.mode)}const s=++Kt;if(_e(),typeof Je=="function"&&Je(),Je=ht=null,pe=e,rt=t,Le.dataset.page=e,Pr(e),e==="play"){Le.innerHTML='<div class="home loading"><span>Walking to the tee…</span></div>';let n;try{n=await _t(()=>import("./play-rsRGRITX.js"),[],import.meta.url)}catch(a){s===Kt&&(Y("hub"),Ke("Couldn’t load the course. Check your connection and try again.")),console.error(a);return}s===Kt&&(Je=n.play(jt,t.round,t.resume,t.retry))}else Je=Bi[e](jt,t)}const jt={root:Le,save:D,go:Y,commit:Es,toast:Ke,icon:H,money:as,sound:De,screen:Gi,modal:ha,close:_e,confirm:ua,changeMode:ma,applySettings:Ps,distance:e=>D.settings.units==="m"?Math.round(e)+" m":Math.round(e/.3048)+" ft"};function ga(){const e=D.settings.muted;Le.innerHTML=`<section class="home">
    <div class="home-tools top-actions">${fa()}${Et("mute",e?"VolumeX":"Volume2",e?"Unmute":"Mute")}${Et("settings","Settings","Settings")}</div>
    <div class="home-main">
      <h1><img src="./logo.webp" alt="Disc Golf Frenzy" draggable="false" fetchpriority="high"></h1>
      <nav class="home-menu" aria-label="Main menu">
        <button class="home-choice primary" data-nav="start">${le("play")}<span>${D.round?"Continue":"Play"}</span>${H("ChevronsRight")}</button>
        <button class="home-choice" data-nav="bag">${le("bag")}<span>Disc bag</span>${H("ChevronRight")}</button>
        <button class="home-choice" data-nav="challenges">${le("cup")}<span>Challenges</span>${H("ChevronRight")}</button>
        <button class="home-choice" data-nav="shop">${le("egg")}<span>Shop</span>${H("ChevronRight")}</button>
      </nav>
    </div>
    <div class="home-footer">
      <button class="text-btn bounce" data-nav="intro">${H("Clapperboard")} Watch intro</button>
      <button class="text-btn bounce" data-nav="guide">${H("CircleHelp")} How to play</button>
    </div>
  </section>`}function ba(e){if(e==="back")return ht?.();if(e==="mute")return D.settings.muted=!D.settings.muted,Ps(),Es(),ga();if(e==="start")return Y(D.seenIntro?"hub":"story");if(e==="intro")return Y("story",{back:"home"});if(e==="guide")return Nn(jt);if(e==="wallet"){if(pe==="profile")return Y("profile",{...rt,tab:"wallet"});const t=pe,s=rt;return Y("profile",{tab:"wallet",back:()=>Y(t,s)})}if(e==="settings"){const t=pe,s=rt;return Y("settings",{back:()=>Y(t,s)})}Y(e,pe==="home"?{back:"home"}:{})}document.addEventListener("pointerdown",xn,{passive:!0});document.addEventListener("keydown",e=>{xn(),!(J.open||e.repeat||e.defaultPrevented||e.altKey||e.metaKey||e.ctrlKey)&&(e.key==="Escape"&&ht&&(e.preventDefault(),ht()),pe==="home"&&["Enter"," "].includes(e.key)&&document.activeElement===document.body&&(e.preventDefault(),ba("start")))});document.addEventListener("click",e=>{e.target.closest("button:enabled")&&pe!=="play"&&De("click")},!0);Le.addEventListener("click",e=>{const t=e.target.closest("[data-nav]");t&&ba(t.dataset.nav)});zn(D.settings);Ps();Y("home");"serviceWorker"in navigator&&navigator.serviceWorker.register("./sw.js").catch(()=>Ke("Offline play is unavailable in this browser."));Ts&&Promise.all([_t(()=>import("./debug-BZf17YuQ.js"),[],import.meta.url),_t(()=>Promise.resolve({}),__vite__mapDeps([0]),import.meta.url)]).then(([e])=>e.initDebug(jt));export{ct as A,qt as B,_ as C,K as D,or as E,te as F,O as P,F as W,ve as a,se as b,Zn as c,es as d,De as e,hn as f,Qr as g,Gn as h,Ki as i,Ue as j,gs as k,xt as l,Ui as m,Vi as n,Wi as o,pt as p,Zi as q,Ce as r,Pr as s,Ie as t,us as u,cs as v,Xr as w,He as x,re as y,bn as z};
