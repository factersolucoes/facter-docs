/* The approved "Precisa de atenção" card (impact first), shared by every frame that shows it */
(function(){
const ICONS=new URL('icons/',document.currentScript.src).href;
const I=(n,c='s16')=>`<span class="ic ${c}" style="--i:url(${ICONS}${n}.svg)"></span>`;
const ST={
  open:c=>`<span class="cd-age">${c.age}</span>`,
  novo:()=>`<span class="cd-st p" title="Novo hoje, 06:00">${I('sparkle','s12')}Novo</span><span class="cd-age">hoje, 06:00</span>`,
  voltou:()=>`<span class="cd-st w" title="Voltou há 2 dias, resolvido em 02/12">${I('arrows-clockwise','s12')}Voltou</span><span class="cd-age">há 2 dias</span>`,
  anda:()=>`<span class="cd-st n" title="Carla Mendes cuida disto, prazo 20/12">${I('flag','s12')}Em andamento</span>`};
/* c: {i icon, t title, n impact number with sign, u unit, s what the number measures, up when the number grows the bad way, x secondary line, age}
   o: {st open|novo|voltou|anda, perm hides x when it is a cost, hl marks the card, whyhl marks "Ver por quê"} */
window.ATTN=(c,o={})=>{const st=o.st||'open',anda=st==='anda',x=c.x&&!(o.perm&&c.xCost);
  return `<div class="cd-card a ${anda?'is-anda':''} ${o.hl?'cd-hl':''}"><div class="cd-top"><div class="cd-h"><span class="cd-ic">${I(c.i,'s16')}</span><b class="cd-t">${c.t}</b></div>
    <div class="cd-imp"><div class="cd-n"><span class="cd-big">${I(c.up?'trend-up':'trend-down','s18')}${c.n}${c.u?`<small>${c.u}</small>`:''}</span><span class="cd-sub">${c.s}</span></div></div>${x?`<div class="cd-cost">${c.x}</div>`:''}</div>
    <div class="cd-ft"><span class="cd-stw">${(ST[st]||ST.open)(c)}</span><span class="cd-acts">${anda?`<span class="cd-btn soft cd-act">Ver a ação${I('caret-right','s12')}</span>`:`<span class="cd-why ${o.whyhl?'hl':''}">Ver por quê</span><span class="cd-btn soft cd-agir">${I('flag','s14')}Vamos agir</span>`}</span></div></div>`;};
})();
