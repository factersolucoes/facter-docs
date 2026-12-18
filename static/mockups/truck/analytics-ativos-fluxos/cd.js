/* The "Precisa de atenção" card, approved: impact first. Numbers of the Truck demo company */
(function(){
const ICONS=new URL('../analytics-shared/icons/',document.currentScript.src).href;
const I=(n,c='s16')=>`<span class="ic ${c}" style="--i:url(${ICONS}${n}.svg)"></span>`;
const sk=(w,h,r)=>`<span class="skl" style="width:${typeof w==='number'?w+'px':w};height:${h}px;${r?`border-radius:${r}px`:''}"></span>`;
const MK=`<i class="hubon" hidden data-k="ativos" data-p="resumo" data-e="Analytics" data-t="Ativos"></i>`;
const fc=t=>`<span class="fc"><span class="fcl">${t}${I('caret-down','s12')}</span></span>`;
const FB=()=>`<div class="fbar"><div class="chips">${fc('Últimos 30 dias')}${fc('Própria e parceiros')}${fc('Todas as unidades')}${fc('Todos os tipos')}</div><div class="fr"><span class="upd">${I('clock','s14')}Atualizado às 14:32</span></div></div>`;
const PCH=()=>`<div class="pq-pchips">${fc('Últimos 30 dias')}${fc('Própria e parceiros')}${fc('Todas as unidades')}</div>`;

/* the three real items of the demo company; the renewal one appears only because it costs availability */
const C={
  jb:{i:'handshake',t:'Agregado João Batista em 50%, abaixo do contrato de 90%',n:'−1,8',u:'p.p.',s:'da disponibilidade em 30 dias',age:'há 9 dias'},
  rs:{i:'package',t:'Transportadora Rota Sul: cavalo esperando turbina há 7 dias',n:'−0,3',u:'p.p.',s:'da disponibilidade em 30 dias',x:'<b>R$ 24 mil</b> de custo da espera em 30 dias',xCost:1,age:'há 8 dias'},
  ren:{i:'calendar-blank',t:'4 cavalos acima da idade de renovação de 8 anos',n:'−0,2',u:'p.p.',s:'da disponibilidade em 30 dias',age:'há 2 meses'}};

const STATES={novo:{jb:'open',rs:'novo',ren:'open'},voltou:{jb:'open',rs:'voltou',ren:'open'},anda:{jb:'anda',rs:'open',ren:'open'},perm:{jb:'open',rs:'open',ren:'open'}};
const quietL=(xs,ph)=>`<div class="youl ${ph?'ph':''}">${xs.map(x=>`<span class="lk">${x}${I('caret-right','s12')}</span>`).join(ph?'':'<span class="dot">·</span>')}</div>`;
const QUIET=n=>[`${n} em andamento`,'Dentro da meta: km entre falhas dos cavalos e reserva'];
const skel=()=>`<div class="cd-card sk"><div class="cd-top">${sk('80%',16)}${sk('55%',16)}${sk(110,34)}${sk('60%',12)}</div><div class="cd-ft">${sk(90,12)}${sk(150,30,99)}</div></div>`;

const section=(st,ph)=>{
  if(st==='vazio') return `<div class="yous"><div class="ath"><h3>Precisa de atenção</h3></div><div class="youe">${I('check-circle','s18')}<div class="yet"><b>Nada novo precisa de atenção esta semana</b><span class="mut">Avisamos aqui quando algo sair da meta sem ninguém cuidando</span></div></div>${quietL(QUIET(2),ph)}</div>`;
  if(st==='erro') return `<div class="cd-sec"><h3>Precisa de atenção</h3><div class="cd-empty er">${I('cloud-x','s18')}<span><b>Não deu para carregar o que precisa de atenção</b><span class="mut">Os números acima continuam valendo</span></span><span class="cd-btn soft">${I('arrows-clockwise','s14')}Tentar de novo</span></div></div>`;
  if(st==='loading') return `<div class="cd-sec"><h3>Precisa de atenção</h3><div class="cd-grid">${skel()+skel()+skel()}</div></div>`;
  const s=STATES[st]||STATES.novo,o={perm:st==='perm'};
  return `<div class="cd-sec"><h3>Precisa de atenção</h3><div class="cd-grid">${ATTN(C.jb,{...o,st:s.jb})}${ATTN(C.rs,{...o,st:s.rs})}${ATTN(C.ren,{...o,st:s.ren})}</div>${quietL(QUIET(st==='anda'?3:2),ph)}</div>`;};

FX.bind({cda:(st,dev)=>{const ph=dev==='phone';
  return ph?`${MK}<div class="ph pq-p cd-ph">${PCH()}${section(st,1)}</div>`:`${MK}<div class="ws cd-ws">${FB()}${section(st,0)}</div>`;}});
})();
