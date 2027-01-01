import{x as I,C as O,W as R,P as q,y as M,z as L,B as N,E as G,v as W,F as j,w as U}from"./index-EY1yolTa.js";function H({flight:t,shot:n}){const s=o=>o.toFixed(2),h=o=>[o.x,o.y,o.z].map(s).join(" / "),{x:v,z:y,phase:l}=U(t.hole,t.pos,t.time),i=Math.round(t.spinRate*30/Math.PI),u=t.events.map(o=>`${s(o.time)} s · ${o.type}`);return[`${t.disc.name} · ${t.mode} · ${t.type}`,`Seed ${n.seed} · tick ${t.tick}`,`Power ${s(n.power*100)}% · timing ${s(n.timing)}`,`Aim ${s(n.aim)}° · release ${s(n.angle)}°`,`Nose ${s(n.nose)}° · hyzer ${s(n.hyzer)}°`,"",`Position (m)
${h(t.pos)}`,`Velocity (m/s)
${h(t.vel)}`,`Spin ${i} rpm · roll ${s(t.roll*180/Math.PI)}°`,`Drag ${t.drag.toFixed(5)} · lift ${s(t.lift)}`,`${t.hole.weather.type} · ${l}`,`Local wind X/Z (m/s) ${s(v)} / ${s(y)}`,t.active.wind>0&&"Wind Change · tailwind 8 m/s",t.mode==="frenzy"&&`Influence ${s(t.influence)}`,"",`${s(t.time)} s · ${t.done?t.outcome:"In play"}`,t.done&&`Qualified ${s(t.distance)} m · penalty ${t.penalty}`,...u].filter(o=>o!==!1).join(`
`)}function Q(t){if(new URLSearchParams(location.search).get("debug")!=="1")return;const{save:n}=t,{daily:s,weekly:h}=I(),v=[...O,...s,...h],y=new URL(location.href);y.searchParams.delete("debug");const l=document.createElement("aside");l.className="dg-debug",l.setAttribute("aria-label","Debug tools"),l.innerHTML=`
    <button class="btn gold small dd-toggle" aria-expanded="false" aria-controls="dd-panel" aria-keyshortcuts="F2">Debug</button>
    <div id="dd-panel" class="panel" hidden>
      <header><h3>Test session</h3><button class="btn small light" data-exit>Exit debug</button></header>
      <small>Progress resets on reload. Press F2 to toggle.</small>
      <div class="tabs">
        <button class="active" aria-pressed="true">Setup</button>
        <button aria-pressed="false">Flight</button>
      </div>
      <div class="dd-setup">
        <label>Course<select name="course"></select></label>
        <label>Preset<select name="preset"></select></label>
        <label>Mode<select name="mode">
          <option value="realistic">Realistic</option>
          <option value="frenzy">Frenzy</option>
        </select></label>
        <label>Weather<select name="weather"></select></label>
        <label>Disc<select name="disc"></select></label>
        <button class="btn small gold" data-launch></button>
        <div class="dd-grants">
          <button class="btn small" data-spawn>Add to bag</button>
          <button class="btn small" data-grant>+$5,000 · 50 Gems</button>
        </div>
        <small role="status"></small>
      </div>
      <pre hidden></pre>
    </div>`,document.body.append(l);const i=e=>l.querySelector(e),u=i("#dd-panel"),o=i(".dd-toggle"),E=i(".dd-setup"),f=i("pre"),z=[...l.querySelectorAll(".tabs button")],[C,P,m,p,r]=l.querySelectorAll("select"),x=i("[data-launch]"),A=i("[data-spawn]");let w,k;for(const e of v){const a=e.kind==="campaign"?R[e.world].name:e.kind;C.add(new Option(`${a} ${e.number} · ${e.name}`,e.id))}q.forEach((e,a)=>P.add(new Option(`${e.name} · ${e.holes} holes`,a))),m.value=n.mode;function S(){const e=m.value==="frenzy",a=p.value,c=r.value||n.equipped;p.replaceChildren(new Option("Course forecast",""));const g=["clear","breezy","overcast","rain","snow"];e&&g.push("tornado","hurricane","blizzard"),g.forEach(d=>p.add(new Option(d[0].toUpperCase()+d.slice(1),d))),g.includes(a)&&(p.value=a),r.replaceChildren();for(const d of j)d.cyborg&&!e||r.add(new Option(`${d.name} · ${d.cyborg?"Cyborg":d.rarity}`,d.id,!1,d.id===c));b()}function b(){A.disabled=!!n.inventory[r.value],x.textContent=n.round?"Equip & replace test round":"Equip & start test round",i("[role=status]").textContent=`${t.money(n.cash)} · ${n.gems} Gems · ${Object.keys(n.inventory).length} discs`}m.onchange=S,r.onchange=b,S();function F(){const e=w?H(w):"Release a disc to see flight data.";f.textContent!==e&&(f.textContent=e)}t.inspectFlight=(e,a)=>{w={flight:e,shot:a}};function $(e,a=E.hidden){if(clearInterval(k),o.setAttribute("aria-expanded",String(e)),u.hidden=!e,!e){l.contains(document.activeElement)&&document.activeElement.blur();return}b(),z.forEach((c,g)=>{c.classList.toggle("active",g===Number(a)),c.setAttribute("aria-pressed",String(g===Number(a)))}),E.hidden=a,f.hidden=!a,a&&(F(),k=setInterval(F,100))}z.forEach((e,a)=>{e.onclick=()=>$(!0,a===1)}),o.onclick=()=>$(u.hidden),i("[data-exit]").onclick=()=>location.assign(y),i("[data-grant]").onclick=()=>{M(n,{id:"debug-"+n.ledger.length,reason:"Debug grant",cash:5e3,gems:50}),t.commit(),b()},A.onclick=()=>{n.inventory[r.value]||L(n,r.value),t.commit(),b()},x.onclick=()=>{const e=v.find(c=>c.id===C.value),a=N(e,Number(P.value),m.value);if(p.value)for(const c of a.holes)c.weather=G(e.world,c.distance,p.value,m.value).weather;n.inventory[r.value]||L(n,r.value),n.mode=m.value,W(n,r.value),n.round=null,$(!1),t.go("play",{round:a})};function D(e){e.key==="F2"||!u.hidden&&e.key==="Escape"?(e.preventDefault(),e.stopPropagation(),e.repeat||$(u.hidden)):l.contains(e.target)&&e.stopPropagation()}return document.addEventListener("keydown",D,!0),()=>{clearInterval(k),document.removeEventListener("keydown",D,!0),delete t.inspectFlight,l.remove()}}export{Q as initDebug};
