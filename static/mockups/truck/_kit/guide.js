/* Guia da tela: proposed DS component ScreenGuide, shared by the mockups.
   "?" next to the avatar opens a spotlight tour on the real elements of the current view,
   one element at a time; a first-visit invitation shows once per user and screen;
   the last step offers "O que é cada coisa" and "Isso ajudou?".
   The guide is static teaching text (it goes to i18n): it never repeats values shown on screen.
   FXGuide.create({key, renders, primary, kindOf(app), steps:{kind:app=>[[selector('|' = union), title, line, fx, [actionLabel, state, icon], tip]]},
     gloss:()=>[[group,[[visualHtml,title,line]]]], nudge:{title,sub,highlights:[[icon,text]],preview:'board'|'plans'}})
   returns {boot, apply(renderKey,{act,kind,at}), close}. Needs window.FX (kit.js). */
(function(){
const F=window.FX, ic=F.ic, btn=F.btn;
const screenOf=app=>app.querySelector('.fx-screen');
const zoomOf=app=>parseFloat(getComputedStyle(app.querySelector('.fx-device')).zoom)||1;
const frameMode=()=>document.documentElement.classList.contains('fx-frame-mode');
function rectOf(app,el){const sc=screenOf(app),z=zoomOf(app),a=el.getBoundingClientRect(),b=sc.getBoundingClientRect();return {x:(a.left-b.left)/z,y:(a.top-b.top)/z,w:a.width/z,h:a.height/z,W:b.width/z,H:b.height/z};}
const find=(app,sel)=>sel.split('|').map(x=>{try{return app.querySelector(x);}catch(e){return null;}}).filter(Boolean);
const guides=[];
function create(cfg){
  const S={app:null,steps:[],i:0,last:null};
  const seen=()=>{try{return localStorage.getItem(cfg.key)==='1';}catch(e){return false;}};
  const markSeen=()=>{try{localStorage.setItem(cfg.key,'1');}catch(e){}};
  const reset=()=>{try{localStorage.removeItem(cfg.key);}catch(e){}};
  const mine=app=>{const r=app&&app.querySelector('[data-render]');return !!r&&cfg.renders.test(r.dataset.render);};
  function close(app){(app?[app]:[...document.querySelectorAll('fx-app')].filter(mine)).forEach(a=>{const sc=screenOf(a);sc&&sc.querySelectorAll(':scope>.sg-layer,:scope>.sg-nudge,:scope>.sg-gloss').forEach(x=>x.remove());});if(!app||S.app===app)S.app=null;}
  function layer(app){const sc=screenOf(app);let l=sc.querySelector(':scope>.sg-layer');if(!l){l=document.createElement('div');l.className='sg-layer';sc.appendChild(l);}return l;}
  function start(app,kind,at=0){close();markSeen();S.app=app;S.last=app;const k=kind||cfg.kindOf(app);const fn=cfg.steps[k]||cfg.steps[Object.keys(cfg.steps)[0]];
    S.steps=fn(app).filter(([sel])=>find(app,sel).length);if(!S.steps.length){S.app=null;return;}S.i=Math.max(0,Math.min(at,S.steps.length-1));show();}
  function show(){const app=S.app;if(!app||!S.steps[S.i])return;const [sel,title,line,fx,act,tip]=S.steps[S.i];const els=find(app,sel);if(!els.length){close(app);return;}
    try{els[0].scrollIntoView({block:'nearest',inline:'nearest'});}catch(e){}
    const rs=els.map(e=>rectOf(app,e));const x0=Math.min(...rs.map(q=>q.x)),y0=Math.min(...rs.map(q=>q.y)),x1=Math.max(...rs.map(q=>q.x+q.w)),y1=Math.max(...rs.map(q=>q.y+q.h));
    const r={...rs[0],x:x0,y:y0,w:x1-x0,h:y1-y0},pad=6,l=layer(app),last=S.i===S.steps.length-1,n=S.steps.length;
    const hole={x:Math.max(6,r.x-pad),y:Math.max(6,r.y-pad),w:Math.min(r.w+pad*2,r.W-12),h:Math.min(r.h+pad*2,r.H-12)};
    const cw=Math.min(312,r.W-24);
    let hEl=l.querySelector('.sg-hole'),cEl=l.querySelector('.sg-card');
    if(!hEl){l.innerHTML='<div class="sg-hole"></div><div class="sg-card" role="dialog" aria-label="Guia da tela"></div>';hEl=l.querySelector('.sg-hole');cEl=l.querySelector('.sg-card');}
    Object.assign(hEl.style,{left:hole.x+'px',top:hole.y+'px',width:hole.w+'px',height:hole.h+'px'});
    cEl.style.width=cw+'px';
    const dots=`<span class="sg-dots" aria-label="Passo ${S.i+1} de ${n}">${Array.from({length:n},(_,k)=>`<i class="${k===S.i?'on':''}"></i>`).join('')}</span>`;
    cEl.innerHTML=`<div class="sg-ch">${fx==='new'?'<b class="sg-new">Novo</b>':''}${dots}<span class="sg-x" role="button" tabindex="0" data-sg="close" aria-label="Fechar">${ic('x','s14')}</span></div>
      ${fx==='drag'?`<div class="sg-mini" aria-hidden="true"><div class="sg-mc"><span>A agendar</span></div><div class="sg-mc to"><span>Agendada</span></div><i class="sg-mm"><b></b><b></b></i></div>`:''}
      <b class="sg-tt">${title}</b><p class="sg-tx">${line}</p>${tip?`<p class="sg-tip"><span>${ic('sparkle','s12')}</span><span><b>Dica:</b> ${tip}</span></p>`:''}${act?`<span class="sg-act" data-sg="act" data-st="${act[1]}" role="button" tabindex="0">${ic(act[2]||'arrow-right','s14')}${act[0]}</span>`:''}
      ${last?`<div class="sg-more"><span class="lk sg-gl" data-sg="gloss" role="button" tabindex="0">${ic('info','s14')}O que é cada coisa</span><span class="sg-fb"><span>Isso ajudou?</span><span class="sg-yn" data-sg="yes" role="button" tabindex="0">Sim</span><span class="sg-yn" data-sg="no" role="button" tabindex="0">Não</span></span></div>`:''}
      <div class="sg-ac">${S.i?`<span data-sg="prev">${btn('Voltar',{variant:'ghost',size:'sm'})}</span>`:'<span></span>'}<span data-sg="${last?'close':'next'}">${btn(last?'Entendi':'Próximo',{action:1,size:'sm'})}</span></div>`;
    const ch=cEl.getBoundingClientRect().height/zoomOf(app)||200;
    /* the first placement that keeps the card off the lit element and on screen */
    const cx=x=>Math.max(12,Math.min(x,r.W-cw-12)),cy=y=>Math.max(12,Math.min(y,r.H-ch-12));
    const cands=[['b',cx(hole.x+hole.w/2-cw/2),hole.y+hole.h+14],['t',cx(hole.x+hole.w/2-cw/2),hole.y-14-ch],['r',hole.x+hole.w+14,cy(hole.y+Math.min(20,hole.h/2-ch/2))],['l',hole.x-14-cw,cy(hole.y+Math.min(20,hole.h/2-ch/2))]];
    const fits=([,x,y])=>x>=8&&y>=8&&x+cw<=r.W-8&&y+ch<=r.H-8, off=([,x,y])=>x+cw<=hole.x||x>=hole.x+hole.w||y+ch<=hole.y||y>=hole.y+hole.h;
    const [pl,left,top]=cands.find(c=>fits(c)&&off(c))||cands.find(fits)||['in',cx(hole.x+hole.w-cw-14),cy(hole.y+20)];
    const ax=pl==='b'||pl==='t'?Math.max(18,Math.min(hole.x+hole.w/2-left,cw-18)):Math.max(18,Math.min(hole.y+Math.min(hole.h/2,60)-top,ch-18));
    cEl.className=`sg-card p-${pl}`;Object.assign(cEl.style,{left:left+'px',top:top+'px'});cEl.style.setProperty('--ax',ax+'px');}
  const PREVIEW={
    board:()=>{const col=cards=>`<div class="sg-pc"><i class="sg-ph"></i>${cards.map(([st,on])=>`<div class="sg-pk ${on?'on':''}"><span class="sg-ps">${st.map(x=>`<i class="${x}"></i>`).join('')}</span><i class="sg-pl"></i><i class="sg-pl s"></i></div>`).join('')}</div>`;
      return col([[['','d',''],1],[['']]])+col([[['','','']],[['']]])+col([[['','','d','']],[['','']]]);},
    plans:()=>{const card=(on,st)=>`<div class="sg-pk ${on?'on':''}"><span class="sg-ps">${st.map(x=>`<i class="${x}"></i>`).join('')}</span><i class="sg-pl"></i><i class="sg-pl s"></i></div>`;
      return `<div class="sg-pc sg-pw"><i class="sg-ph"></i><div class="sg-pr">${card(1,['','',''])}${card(0,['','d'])}</div><div class="sg-pr">${card(0,[''])}${card(0,['',''])}</div></div>`;}};
  function nudge(app){if(!app)return;close(app);const q=app.querySelector('.sg-q');if(!q)return;const r=rectOf(app,q),sc=screenOf(app),phone=!!app.querySelector('.fx-device.phone');
    const w=phone?r.W-32:340,left=phone?16:Math.max(12,Math.min(r.x+r.w-w+24,r.W-w-12));const n=document.createElement('div');n.className='sg-nudge v2';n.setAttribute('role','dialog');n.setAttribute('aria-label',cfg.nudge.title);
    n.style.cssText=`left:${left}px;top:${r.y+r.h+12}px;width:${w}px;--ax:${r.x+r.w/2-left}px`;
    n.innerHTML=`<div class="sg-prev ${cfg.nudge.preview||'board'}" aria-hidden="true">${PREVIEW[cfg.nudge.preview||'board']()}</div>
      <b class="sg-nt">${cfg.nudge.title}</b><p class="sg-ns">${cfg.nudge.sub}</p>
      <ul class="sg-hl">${cfg.nudge.highlights.map(([i,t])=>`<li><span>${ic(i,'s12')}</span>${t}</li>`).join('')}</ul>
      <div class="sg-ac"><span data-sg="later">${btn('Agora não',{variant:'ghost',size:'sm'})}</span><span data-sg="go">${btn('Começar o guia',{action:1,size:'sm'})}</span></div><p class="sg-nf">Abra quando quiser no ?</p>`;
    sc.appendChild(n);clearTimeout(S.nt);
    if(!frameMode()){let rest=10000,t0=Date.now();const tick=()=>{S.nt=setTimeout(()=>{if(n.isConnected){n.remove();markSeen();}},rest);};tick();
      n.addEventListener('mouseenter',()=>{clearTimeout(S.nt);rest-=Date.now()-t0;});n.addEventListener('mouseleave',()=>{t0=Date.now();tick();});}}
  function gloss(app){const sc=screenOf(app);const l=sc.querySelector(':scope>.sg-layer');if(l)l.remove();
    const g=document.createElement('div');g.className='sg-gloss';g.setAttribute('role','dialog');g.setAttribute('aria-label','O que é cada coisa');
    g.innerHTML=`<div class="sg-gp"><div class="sg-gh"><b>O que é cada coisa</b><span class="sg-x" role="button" tabindex="0" data-sg="close" aria-label="Fechar">${ic('x','s14')}</span></div>${cfg.gloss().map(([grp,items])=>`<section class="sg-gg"><p class="sg-ggt">${grp}</p>${items.map(([v,t,d])=>`<div class="sg-gi"><span class="sg-vis">${v}</span><span class="sg-gtx"><b>${t}</b><small>${d}</small></span></div>`).join('')}</section>`).join('')}</div>`;sc.appendChild(g);S.app=app;}
  function inject(){document.querySelectorAll('fx-app').forEach(app=>{if(!mine(app))return;const right=app.querySelector('.fx-right');if(!right||right.querySelector('.sg-q'))return;
    right.insertAdjacentHTML('afterbegin',`<span class="sg-q" role="button" tabindex="0" aria-label="Guia da tela" data-tip="Guia da tela" data-sg="open">${ic('question','s16')}<i class="sg-dot" hidden></i></span>`);});}
  const dot=(app,on)=>{const d=app&&app.querySelector('.sg-q .sg-dot');if(d)d.hidden=!on;};
  /* a state of the page's bar opens the guide on the frame being shown (or the first one) */
  function apply(k,o){const els=[...document.querySelectorAll(`[data-render="${k}"]`)];const el=els.find(x=>x.closest('.fx-fm-target'))||els[0];const app=el&&el.closest('fx-app');if(!app)return;close(app);
    if(o.act==='nudge')nudge(app);else if(o.act==='gloss')gloss(app);else if(o.act==='news'){dot(app,true);app.dataset.sgNews='1';start(app,'news',0);}else start(app,o.kind,o.at||0);}
  function onClick(e){const t=e.target.closest('[data-sg]');const app=e.target.closest('fx-app');
    if(t&&t.dataset.sg==='reset'&&t.dataset.guide===cfg.key){e.preventDefault();reset();const ap=document.querySelector(`fx-app [data-render="${cfg.primary}"]`)?.closest('fx-app');if(ap){ap.scrollIntoView({block:'center'});setTimeout(()=>nudge(ap),500);}return true;}
    if(!app||!mine(app))return false;S.last=app;if(!t)return false;e.preventDefault();e.stopPropagation();const a=t.dataset.sg;
    if(a==='open'){dot(app,false);start(app,app.dataset.sgNews?'news':null);delete app.dataset.sgNews;}
    else if(a==='next'){S.i++;show();}else if(a==='prev'){S.i--;show();}else if(a==='close'){close(app);}else if(a==='gloss'){gloss(app);}
    else if(a==='act'){const k=app.querySelector('[data-render]').dataset.render;close(app);const b=document.querySelector(`.states[data-for="${k}"] button[data-s="${t.dataset.st}"]`);if(b)b.click();}
    else if(a==='later'){markSeen();close(app);}else if(a==='go'){start(app);}
    else if(a==='yes'||a==='no'){const fb=t.closest('.sg-fb');if(fb)fb.innerHTML=`<span>${a==='yes'?'Obrigado':'Obrigado. Vamos melhorar este guia'}</span>`;}
    return true;}
  function onKey(e){if(e.key==='?'){const app=S.last||document.querySelector(`fx-app [data-render="${cfg.primary}"]`)?.closest('fx-app');if(app&&mine(app)){e.preventDefault();start(app);return true;}return false;}
    if(!S.app)return false;if(e.key==='Escape'){close(S.app);e.stopImmediatePropagation();return true;}
    if(e.key==='ArrowRight'&&S.i<S.steps.length-1){S.i++;show();return true;}if(e.key==='ArrowLeft'&&S.i>0){S.i--;show();return true;}return false;}
  function boot(){inject();if(!seen()&&!frameMode()){const ap=document.querySelector(`fx-app [data-render="${cfg.primary}"]`)?.closest('fx-app');if(ap)setTimeout(()=>nudge(ap),900);}}
  const g={boot,apply,close,onClick,onKey,start,nudge,gloss};guides.push(g);return g;}
document.addEventListener('click',e=>{for(const g of guides)if(g.onClick(e))return;},true);
document.addEventListener('keydown',e=>{if(/INPUT|TEXTAREA/.test(document.activeElement&&document.activeElement.tagName))return;for(const g of guides)if(g.onKey(e))return;},true);
window.FXGuide={create};
})();
