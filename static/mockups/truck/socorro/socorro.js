/* socorro mockup: one chamado moving between driver, control tower, rescue provider, rescuer, manager, finance, shipper and the stock base */
(function(){
const ICONS=new URL('icons/',document.currentScript.src).href;
const I=(n,c='s16')=>`<span class="ic ${c}" style="--i:url(${ICONS}${n}.svg)"></span>`;
const ST={wait:['hourglass-medium','Aguardando socorro'],go:['navigation-arrow','A caminho'],on:['wrench','Em reparo'],ok:['check-circle','Voltou a rodar'],tow:['truck-trailer','Guinchado'],bad:['x-circle','Cancelado'],new:['bell-ringing','Pedido novo'],off:['moon','Fora do turno']};
const st=(k,label)=>`<span class="sx ${k}">${I(ST[k][0])}${label||ST[k][1]}</span>`;
const tg=(on)=>`<span class="tg"><span class="${on?'on':''}">Usei</span><span class="${on?'':'on'}">Não usei</span></span>`;
const plt=p=>`<span class="plt">${p}</span>`;
const empty=o=>FX.empty(o);
const sk=(w,h,r)=>`<span class="skl" style="width:${typeof w==='number'?w+'px':w};height:${h}px;${r?`border-radius:${r}px`:''}"></span>`;
const brl=v=>'R$ '+v.toLocaleString('pt-BR',{minimumFractionDigits:2,maximumFractionDigits:2});
const brl0=v=>'R$ '+v.toLocaleString('pt-BR');

/* ---------- data ---------- */
const CALLS=[
  {id:142,plate:'QRT1Z99',fr:'Frota 2041',sym:'Pneu furado',where:'MS‑395, km 82',st:'wait',stop:'38 min',sub:'ninguém despachado',x:28,y:58},
  {id:141,plate:'SUZ4E21',fr:'Frota 1187',sym:'Perda de força',where:'Fazenda Santa Rita, talhão 14',st:'go',stop:'1h 12min',sub:'chega 10:52',late:'atrasado 17 min',x:62,y:34},
  {id:140,plate:'RTA2B33',fr:'Frota 2010',sym:'Vazamento de ar',where:'BR‑262, km 10',st:'go',stop:'26 min',sub:'chega 11:05',x:78,y:70},
  {id:139,plate:'MSK7H40',fr:'Frota 1990',sym:'Freio travado',where:'Pátio Água Clara',st:'on',stop:'2h 05min',sub:'em reparo desde 10:01',x:44,y:22},
];
const DONE=[
  {id:138,plate:'QTB8F02',fr:'Frota 2066',sym:'Pneu furado',where:'MS‑395, km 40',st:'ok',stop:'1h 04min',sub:'encerrado 09:12'},
  {id:137,plate:'RTA9C51',fr:'Frota 2003',sym:'Superaquecimento',where:'BR‑262, km 31',st:'tow',stop:'3h 40min',sub:'na Vale das Carretas'},
];

/* ---------- map ---------- */
const map=(pins,o={})=>`<div class="map" style="height:${o.h||'100%'}">
  <svg class="rd" viewBox="0 0 100 100" preserveAspectRatio="none">
    <path class="f" d="M8 8 L30 6 L34 30 L12 34Z"/><path class="f" d="M60 62 L86 58 L90 86 L66 90Z"/><path class="f" d="M40 70 L54 66 L56 84 L42 86Z"/>
    <path d="M-5 60 C 20 56, 35 62, 50 50 S 80 30, 105 34" stroke-width="2.2"/>
    <path d="M30 -5 C 34 20, 40 40, 46 60 S 60 95, 64 105" stroke-width="1.6"/>
    <path d="M50 50 C 62 58, 74 66, 105 72" stroke-width="1.2"/>
    <path d="M46 24 C 52 30, 58 32, 64 34" stroke-width=".9"/>
  </svg>
  ${pins.map(p=>p.truck?`<span class="truckdot" style="left:${p.x}%;top:${p.y}%">${I('truck','s16')}</span>`:`<span class="pin ${p.st} ${p.sel?'sel':''}" style="left:${p.x}%;top:${p.y}%"><span class="h">${I(ST[p.st][0])}</span>${p.label!==false?`<span class="lb">${p.plate}</span>`:''}</span>`).join('')}
  ${o.tools===false?'':`<div class="mtools"><span>${I('plus')}</span><span>${I('minus')}</span><span>${I('crosshair')}</span></div>`}
</div>`;

/* ---------- web pieces ---------- */
const row=(c,sel)=>`<div class="row ${sel?'sel':''}"><div class="who">${plt(c.plate)}<span class="frota">${c.fr}</span></div>
  <div class="what">${st(c.st)}<span class="d" title="${c.sym} · ${c.where}">${c.sym} · ${c.where}</span></div>
  <div class="when"><b>${c.stop}</b><span>${c.late?`<span class="late">${c.late}</span>`:c.sub}</span></div></div>`;
const summary=(o={})=>`<div class="sum"><div class="big"><b>${o.n??4}</b><span>parados agora</span></div>
  <div class="m"><span class="l">Esperando socorro</span><span class="v">${o.w??'1'}</span></div>
  <div class="m"><span class="l">Atrasados</span><span class="v ${o.l===0?'':'late'}">${o.l??1}</span></div>
  <div class="m"><span class="l">Tempo médio até chegar, hoje</span><span class="v">${o.t??'52 min'}</span></div>
  <div class="tools"><span class="btn">${I('plus')}Abrir chamado</span></div></div>`;
const filters=on=>`<div class="bar"><div class="chips">${[['Abertos',4],['Aguardando socorro',1],['A caminho',2],['Em reparo',1],['Encerrados hoje',3]].map(([l,n])=>`<span class="chip ${l===on?'on':''}">${l} <b>${n}</b></span>`).join('')}</div><span class="srch">${I('magnifying-glass')}Placa, frota ou chamado</span></div>`;
const queue=(selId)=>`<div class="isl list"><div class="lh"><h3>Abertos</h3><span class="c">mais tempo parado primeiro</span></div>${[139,141,142,140].map(i=>CALLS.find(c=>c.id===i)).map(c=>row(c,c.id===selId)).join('')}
  <div class="grp-l">Encerrados hoje</div>${DONE.map(c=>row(c)).join('')}</div>`;
const dlg=(o)=>`<div class="ovl"><div class="dlg" style="${o.w?`width:min(${o.w}px,100%)`:''}"><div class="h"><h3>${o.t}</h3>${o.p?`<p>${o.p}</p>`:''}<span class="x">${I('x')}</span></div><div class="b">${o.b}</div><div class="f">${o.cons?`<span class="cons">${I('info')}${o.cons}</span>`:''}${o.f}</div></div></div>`;
const sheet=(o)=>`<div class="ovl bot"><div class="sht"><i class="g"></i><div class="h"><h3>${o.t}</h3>${o.p?`<p>${o.p}</p>`:''}</div><div class="b">${o.b}</div><div class="f ${o.one?'one':''}">${o.f}</div></div></div>`;
const ws=(inner,o={})=>`<div class="ws" style="${o.h?'height:100%':''}">${inner}</div>`;

const timeline=(items)=>`<ol class="tl">${items.map(i=>`<li class="${i.c||'done'}"><span class="dt">${I(i.i,'s14')}</span><div><b>${i.t}</b>${i.s?`<span class="s">${i.s}</span>`:''}</div><span class="t">${i.h||''}</span></li>`).join('')}</ol>`;
const TL141=[
  {i:'warning',t:'Parou',s:'Relatado pelo motorista, Josué Ferreira',h:'09:22'},
  {i:'phone',t:'Pedido pelo celular do motorista',s:'Recebido pela torre às 09:31, quando o sinal voltou',h:'09:24'},
  {i:'paper-plane-tilt',t:'Pedido à Rota Sul Socorro 24h',s:'Aceito por Bruno Alves às 09:40',h:'09:36'},
  {i:'navigation-arrow',t:'Anderson saiu com o kit de perda de força',s:'Previsão de chegada 10:35',h:'09:44'},
  {i:'clock-counter-clockwise',t:'Nova previsão: 10:52',s:'Anderson: estrada interditada na MS‑395',h:'10:31',c:'lt'},
  {i:'map-pin',t:'Chegada',s:'Previsão 10:52',c:'next'},
];
const kitList=(items,o={})=>`<div class="lst">${items.map(k=>`<div class="li">${o.check?`<span class="sw ${k.off?'':'on'}"></span>`:`<span class="ib m">${I(k.i||'package')}</span>`}<div class="tx"><b>${k.n}</b><span class="s">${k.s}</span></div><span class="r">${k.q}${k.add?'<small>acrescentada</small>':''}</span></div>`).join('')}</div>`;

function detail141(){
  return `<div class="isl det"><div class="dh"><div class="t"><h2>${plt('SUZ4E21')}<span>Chamado 141</span></h2><p>Frota 1187 · Bitrem · Fazenda Santa Rita, talhão 14</p></div><span class="x">${I('x')}</span></div>
  <div class="db">
    <div class="hero w"><span class="ib w lg">${I('clock-countdown','s20')}</span><div class="tx"><b>Atrasado 17 min</b><span>Anderson avisou às 10:31: estrada interditada na MS‑395</span></div><span class="big">10:52</span></div>
    <div class="who2"><span class="av photo">AB</span><div class="tx"><b>Anderson Brito</b><span>Rota Sul Socorro 24h · caminhão ${plt('QTA4C12')}</span></div><span class="call">${I('phone','s20')}</span></div>
    <div class="nt p">${I('arrows-clockwise')}<span><b>2ª perda de força deste cavalo em 45 dias.</b> A anterior foi a OS 1033, troca do filtro de combustível.</span><span class="a">Ver OS 1033</span></div>
    <div><div class="sh">Linha do tempo</div>${timeline(TL141)}</div>
    <div><div class="sh">O que o motorista disse</div><div class="kv"><div><span class="l">O que aconteceu</span><span class="v">Perda de força</span></div><div><span class="l">Qual parou</span><span class="v">Cavalo</span></div><div><span class="l">Luz no painel</span><span class="v">Sim, amarela</span></div><div><span class="l">Km</span><span class="v tnum">412.880 km</span></div></div></div>
    <div><div class="sh">Custo <span class="r mut" style="font-weight:500">limite sem aprovação R$ 1.500</span></div><div class="costs"><div class="cr h"><span>Item</span><span>Combinado</span><span>Até agora</span></div>
      <div class="cr"><span>Saída</span><span>R$ 350,00</span><span>R$ 350,00</span></div>
      <div class="cr"><span>Km rodado<span class="sub">46 km a R$ 6,50</span></span><span>R$ 6,50/km</span><span>R$ 299,00</span></div>
      <div class="cr tot"><span>Total</span><span></span><span>R$ 649,00</span></div></div></div>
  </div>
  <div class="df"><span class="btn grey">${I('clock')}Mudar previsão</span><span class="btn grey">${I('dots-three')}</span><span class="sp"></span><span class="btn">Encerrar chamado</span></div></div>`;
}
function dispatch142(){
  const tiles=[
    {on:1,i:'users-three',t:'Equipe 2 · Marcos Vieira',s:'Própria · SOC-02 · 18 km, cerca de 25 min'},
    {i:'handshake',t:'Rota Sul Socorro 24h',s:'Prestador · 34 km · até R$ 1.500 sem aprovação'},
    {i:'handshake',t:'Socorro Cerrado',s:'Prestador · 61 km'},
    {i:'users-three',t:'Equipe 1 · Lucas Prado',s:'Em outro chamado até 11:30',dis:1},
  ];
  return `<div class="isl det"><div class="dh"><div class="t"><h2>${plt('QRT1Z99')}<span>Chamado 142</span></h2><p>Frota 2041 · Rodotrem · MS‑395, km 82, sentido Três Lagoas</p></div><span class="x">${I('x')}</span></div>
  <div class="db">
    <div class="hero"><span class="ib lg">${I('hourglass-medium','s20')}</span><div class="tx"><b>Ninguém despachado ainda</b><span>Pneu furado na 1ª carreta, eixo 2</span></div><span class="big">38 min</span></div>
    <div><div class="sh">Quem vai</div><div class="tiles one">${tiles.map(t=>`<div class="tile ${t.on?'on':''}" style="${t.dis?'opacity:.5':''}"><span class="ib ${t.dis?'m':''}">${I(t.i)}</span><div class="tx"><b>${t.t}</b><span>${t.s}</span></div>${t.dis?'':'<span class="rad"></span>'}</div>`).join('')}</div></div>
    <div><div class="sh">Kit sugerido para pneu furado <span class="r">${I('plus','s14')} Acrescentar peça</span></div>
      ${kitList([{n:'Pneu 295/80 R22.5 recapado',s:'Base Três Lagoas · sobram 6',q:'1 un',i:'tire'},{n:'Válvula para pneu sem câmara',s:'Base Três Lagoas · sobram 40',q:'2 un'},{n:'Bico de enchimento',s:'Base Três Lagoas · sobram 12',q:'1 un'},{n:'Porca de roda M22',s:'Base Três Lagoas · sobram 80',q:'4 un',add:1}])}
      <p class="sm mut" style="margin-top:8px">Saem da base em nome de Marcos Vieira, presas a este chamado. O que não for usado volta para a base.</p></div>
  </div>
  <div class="df"><span class="btn grey">${I('phone')}Ligar para o motorista</span><span class="sp"></span><span class="btn">Despachar Equipe 2 com o kit</span></div></div>`;
}
function openCall(dup){
  const syms=[['tire','Pneu'],['gauge','Perda de força'],['disc','Freio'],['wind','Vazamento de ar'],['lightning','Elétrica'],['thermometer-hot','Esquentando'],['engine','Não liga'],['question','Não sei']];
  const on=dup?'Perda de força':'Pneu';
  const veh=dup?['SUZ4E21','Frota 1187 · Bitrem']:['QRT1Z99','Frota 2041 · Rodotrem'];
  const b=`${dup?`<div class="nt w">${I('copy')}<span><b>O SUZ4E21 já tem um chamado aberto há 1h 12min</b>, de perda de força, com Anderson a caminho. Este contato entra nele.</span></div>`:''}
    <div class="fld"><label>Veículo</label><div class="inp">${I('truck')}${plt(veh[0])}<span class="mut">${veh[1]}</span></div></div>
    ${dup?`<div class="fld"><label>O que mudou</label><div class="inp ta focus">O motorista diz que agora o motor apagou e não liga mais</div></div>`:`
    <div class="fld"><label>O que aconteceu</label><div class="sym">${syms.map(([i,l])=>`<span class="${l===on?'on':''}">${I(i)}${l}</span>`).join('')}</div></div>
    <div class="fld"><label>Qual parou</label><div class="chips">${['Cavalo','1ª carreta','Dolly','2ª carreta'].map(x=>`<span class="chip ${x==='1ª carreta'?'on':''}">${x}</span>`).join('')}</div></div>
    <div class="g2"><div class="fld"><label>Onde está</label><div class="inp">${I('map-pin')}MS‑395, km 82</div><span class="sm mut">Pelo rastreador, há 3 min</span></div>
    <div class="fld"><label>Quem ligou</label><div class="inp">${I('phone')}Josué Ferreira · (67) 99812-4410</div></div></div>`}`;
  return dlg({t:dup?'Registrar no chamado 141':'Abrir chamado',b,w:600,cons:dup?'':'O motorista acompanha pelo celular.',f:`<span class="btn grey">Cancelar</span><span class="btn">${dup?'Registrar no chamado 141':'Abrir chamado'}</span>`});
}
function closeDlg(cancel){
  const opts=[['check-circle','Voltou a rodar no local'],['truck-trailer','Guinchado para uma oficina'],['package','Transbordo da carga'],['x-circle','Cancelado']];
  const on=cancel?'Cancelado':'Guinchado para uma oficina';
  const extra=cancel?`<div class="fld"><label>Por que cancelar</label><div class="chips">${['O motorista resolveu sozinho','Pedido em dobro','Foi acidente','Foi roubo','Outro'].map(x=>`<span class="chip ${x==='O motorista resolveu sozinho'?'on':''}">${x}</span>`).join('')}</div></div>`
    :`<div class="g2"><div class="fld"><label>Para onde</label><div class="inp">${I('garage')}Vale das Carretas, Três Lagoas</div></div><div class="fld"><label>Guincho</label><div class="inp">${I('truck-trailer')}Rota Sul · prancha ${plt('QTD2E88')}</div></div></div>
    <div class="nt p">${I('wrench')}<span>A Vale das Carretas recebe o veículo com o que Anderson viu: bomba alimentadora sem pressão.</span></div>`;
  return dlg({t:'Como terminou o chamado 141?',w:620,b:`<div class="tiles">${opts.map(([i,l])=>`<div class="tile ${l===on?'on':''}"><span class="ib ${l===on?'':'m'}">${I(i)}</span><div class="tx"><b>${l}</b></div><span class="rad"></span></div>`).join('')}</div>${extra}`,f:`<span class="btn grey">Voltar</span><span class="btn">${cancel?'Cancelar chamado':'Encerrar chamado'}</span>`});
}

function torre(s){
  if(s==='loading') return ws(`<div class="sum">${sk(120,40)}${sk(140,36)}${sk(140,36)}${sk(180,36)}</div><div class="two"><div class="isl list" style="padding:16px;gap:14px;display:flex;flex-direction:column">${[1,2,3,4,5].map(()=>`<div style="display:flex;gap:16px;align-items:center">${sk(110,40)}${sk('100%',40)}${sk(90,40)}</div>`).join('')}</div><div class="map" style="height:100%"></div></div>`,{h:1});
  if(s==='vazio') return ws(`${summary({n:0,w:0,l:0,t:'48 min'})}<div class="isl" style="flex:1;display:flex">${empty({icon:'check-circle',title:'Nenhum veículo parado',hint:'Quando alguém pedir socorro, o chamado aparece aqui.',canvas:1})}</div>`,{h:1});
  if(s==='erro') return ws(`<div class="isl" style="flex:1;display:flex">${empty({icon:'wifi-slash',title:'Não deu para carregar os chamados',hint:'Confira a conexão e tente de novo.',action:'<span class="btn soft">Tentar de novo</span>',canvas:1})}</div>`,{h:1});
  if(s==='semperm') return ws(`<div class="isl" style="flex:1;display:flex">${empty({icon:'lock-simple',title:'Você não vê os chamados desta base',hint:'Peça acesso a quem cuida das permissões da Transportadora Demo.',canvas:1})}</div>`,{h:1});
  const pins=CALLS.map(c=>({...c,sel:(s==='sel'||s==='encerrar'||s==='dup')?c.id===141:(s==='despachar'||s==='recusado')?c.id===142:0}));
  let right;
  if(s==='sel'||s==='encerrar'||s==='dup') right=detail141();
  else if(s==='despachar') right=dispatch142();
  else if(s==='recusado') right=`<div class="isl det"><div class="dh"><div class="t"><h2>${plt('QRT1Z99')}<span>Chamado 142</span></h2><p>Frota 2041 · Rodotrem · MS‑395, km 82</p></div><span class="x">${I('x')}</span></div><div class="db">
    <div class="hero w"><span class="ib w lg">${I('arrow-u-up-left','s20')}</span><div class="tx"><b>A Rota Sul recusou o pedido</b><span>Bruno Alves, às 10:12: sem equipe livre até 13:00</span></div><span class="big">44 min</span></div>
    <div><div class="sh">Escolha outro</div><div class="tiles one"><div class="tile on"><span class="ib">${I('users-three')}</span><div class="tx"><b>Equipe 2 · Marcos Vieira</b><span>Própria · 18 km, cerca de 25 min</span></div><span class="rad"></span></div><div class="tile"><span class="ib">${I('handshake')}</span><div class="tx"><b>Socorro Cerrado</b><span>Prestador · 61 km</span></div><span class="rad"></span></div></div></div>
    ${timeline([{i:'warning',t:'Parou',h:'09:34'},{i:'phone',t:'Pedido pelo telefone',s:'Aberto por Rafael Lima',h:'09:36'},{i:'paper-plane-tilt',t:'Pedido à Rota Sul Socorro 24h',h:'09:58'},{i:'arrow-u-up-left',t:'Recusado: sem equipe livre',s:'Bruno Alves',h:'10:12',c:'lt'}])}
  </div><div class="df"><span class="sp"></span><span class="btn">Despachar Equipe 2 com o kit</span></div></div>`;
  else right=`<div class="isl" style="padding:8px;display:flex">${map(pins)}</div>`;
  let over='';
  if(s==='abrir') over=openCall(0);
  if(s==='dup') over=openCall(1);
  if(s==='encerrar') over=closeDlg(0);
  if(s==='cancelar'){ over=closeDlg(1); }
  const selId=(s==='sel'||s==='encerrar'||s==='dup'||s==='cancelar')?141:(s==='despachar'||s==='recusado')?142:null;
  if(s==='cancelar') right=detail141();
  return ws(`${summary()}${filters('Abertos')}<div class="two ${right.includes('det')?'wide':''}">${queue(selId)}${right}</div>`,{h:1})+over;
}

/* ---------- driver phone ---------- */
const ptop=(o)=>`<div class="pt">${o.e?`<div class="e">${o.e}</div>`:''}<h2>${o.h}</h2>${o.p?`<p>${o.p}</p>`:''}${o.steps?`<div class="stp">${[1,2,3].map(i=>`<i class="${i<=o.steps?'on':''}"></i>`).join('')}</div>`:''}${o.x||''}</div>`;
const safety=`<div class="nt">${I('warning-circle')}<span><b>Primeiro a segurança:</b> pisca-alerta, triângulo a 30 metros e fique fora da pista.</span></div>`;
const whoComes=(late)=>`<div class="card"><div class="who2"><span class="av lg photo">AB</span><div class="tx"><b>Anderson Brito</b><span>Rota Sul Socorro 24h</span></div><span class="call">${I('phone','s20')}</span></div>
  <div style="display:flex;align-items:center;gap:10px;margin-top:14px"><span class="ib m">${I('truck')}</span><div style="flex:1;min-width:0"><b style="display:block;font-size:14px">Caminhão</b><span class="sm mut">branco, faixa laranja</span></div>${plt('QTA4C12')}</div></div>
  <div class="card"><div class="eta"><b>${late?'21':'22'} min</b><span>chega por volta de ${late?'<span class="late">10:52</span>':'10:35'}</span></div>${late?`<p class="sm" style="margin-top:8px">Anderson avisou às 10:31: <b>estrada interditada na MS‑395.</b> A torre já sabe.</p>`:''}</div>`;
function mot(s){
  if(s==='p1'){const syms=[['tire','Pneu'],['gauge','Perdeu força'],['disc','Freio'],['wind','Vazando ar'],['lightning','Elétrica'],['thermometer-hot','Esquentando'],['engine','Não liga'],['question','Não sei']];
    return `<div class="ph">${ptop({e:'Frota 2041 · QRT1Z99',h:'O que aconteceu?',steps:1})}<div class="pb">${safety}<div class="pgrid">${syms.map(([i,l])=>`<div class="opt ${l==='Pneu'?'on':''}"><span class="ib ${l==='Pneu'?'':'m'}">${I(i,'s20')}</span><b>${l}</b></div>`).join('')}</div></div><div class="pf"><span class="btn lg full">Continuar</span></div></div>`;}
  if(s==='p2') return `<div class="ph">${ptop({e:'Frota 2041 · QRT1Z99',h:'Qual parte parou?',steps:2})}<div class="pb"><div class="set">${[['Cavalo','QRT1Z99'],['1ª carreta','QRT2A10'],['Dolly','sem placa'],['2ª carreta','QRT3B21']].map(([l,p])=>`<div class="v ${l==='1ª carreta'?'on':''}">${I(l==='Cavalo'?'truck':'truck-trailer')}<b>${l}</b><span>${p}</span></div>`).join('')}</div><div class="opt"><span class="ib m">${I('question','s20')}</span><div class="tx"><b>Não sei dizer</b></div><span class="chk"></span></div></div><div class="pf"><span class="btn lg full">Continuar</span></div></div>`;
  if(s==='p3') return `<div class="ph">${ptop({e:'Frota 2041 · QRT1Z99',h:'Onde você está?',steps:3})}<div class="pb"><div class="card" style="padding:8px">${map([{truck:1,x:50,y:52}],{h:'180px',tools:false})}<div style="padding:10px 6px 4px"><b style="display:block">MS‑395, km 82</b><span class="sm mut">sentido Três Lagoas · pelo GPS do celular</span></div></div>
    <div class="fld"><label>Algo que ajude a achar <span class="mut" style="font-weight:400">(se quiser)</span></label><div class="inp">Depois do posto Bandeirantes</div></div></div><div class="pf"><span class="btn lg full">${I('lifebuoy','s20')}Pedir socorro</span></div></div>`;
  if(s==='offline') return `<div class="ph"><div class="offl">${I('wifi-slash')}Sem sinal agora</div>${ptop({e:'Frota 2041 · QRT1Z99',h:'Seu pedido está guardado',p:'Ele sai sozinho quando o sinal voltar, com a hora em que você pediu: 09:58.'})}<div class="pb"><div class="card"><div class="lst"><div class="li"><span class="ib w">${I('clock')}</span><div class="tx"><b>Pneu · 1ª carreta</b><span class="s">MS‑395, km 82 · na fila para enviar</span></div></div></div></div>
    <div class="card"><h4>Se conseguir ligar</h4><div class="who2"><span class="ib">${I('headset','s20')}</span><div class="tx"><b>Torre de controle</b><span>(67) 3500-1200, 24 horas</span></div><span class="call">${I('phone','s20')}</span></div></div>${safety}</div><div class="pf"><span class="btn soft lg full">Tentar enviar agora</span></div></div>`;
  if(s==='erro') return `<div class="ph">${ptop({e:'Frota 2041 · QRT1Z99',h:'O pedido não saiu',p:'O sinal voltou, mas o envio falhou. Nada se perdeu.'})}<div class="pb"><div class="card"><div class="lst"><div class="li"><span class="ib d">${I('warning')}</span><div class="tx"><b>Pneu · 1ª carreta</b><span class="s">MS‑395, km 82 · pedido às 09:58</span></div></div></div></div><div class="card"><div class="who2"><span class="ib">${I('headset','s20')}</span><div class="tx"><b>Torre de controle</b><span>(67) 3500-1200</span></div><span class="call">${I('phone','s20')}</span></div></div></div><div class="pf"><span class="btn lg full">Tentar de novo</span></div></div>`;
  if(s==='recebido') return `<div class="ph">${ptop({e:'Chamado 142 · QRT1Z99',h:'A torre recebeu seu pedido',p:'Aqui aparece quem vem e quando chega.'})}<div class="pb"><div class="card">${timeline([{i:'paper-plane-tilt',t:'Você pediu socorro',h:'09:58'},{i:'headset',t:'A torre recebeu',s:'Rafael Lima está chamando o socorro',h:'10:01',c:'now'},{i:'navigation-arrow',t:'Socorro a caminho',c:'next'},{i:'map-pin',t:'Chegada',c:'next'}])}</div>${safety}</div></div>`;
  if(s==='vindo'||s==='atraso') return `<div class="ph">${ptop({e:'Chamado 142 · QRT1Z99',h:'Anderson está a caminho'})}<div class="pb">${whoComes(s==='atraso')}<div class="nt s">${I('shield-check')}<span><b>Confira a placa</b> antes de abrir a cabine. A Rota Sul não pede pagamento no local.</span></div></div></div>`;
  if(s==='local') return `<div class="ph">${ptop({e:'Chamado 142 · QRT1Z99',h:'Anderson chegou',p:'Chegou às 10:49 e está trocando o pneu.'})}<div class="pb"><div class="card">${timeline([{i:'paper-plane-tilt',t:'Você pediu socorro',h:'09:58'},{i:'navigation-arrow',t:'Anderson saiu',h:'10:13'},{i:'map-pin',t:'Chegou',h:'10:49'},{i:'wrench',t:'Trocando o pneu da 1ª carreta',c:'now'}])}</div></div></div>`;
  if(s==='fim') return `<div class="ph">${ptop({e:'Chamado 142 · QRT1Z99',h:'Tudo certo para seguir?',p:'Anderson marcou o reparo como feito às 11:24.'})}<div class="pb"><div class="card"><div class="kv"><div><span class="l">O que foi feito</span><span class="v">Troca de pneu</span></div><div><span class="l">Tempo parado</span><span class="v">1h 26min</span></div></div></div></div><div class="pf"><span class="btn lg full">Sim, voltei a rodar</span><span class="btn grey lg full">Ainda tem problema</span></div></div>`;
  if(s==='guincho') return `<div class="ph">${ptop({e:'Chamado 141 · SUZ4E21',h:'O conjunto vai ser guinchado',p:'Para a Vale das Carretas, em Três Lagoas.'})}<div class="pb"><div class="card"><div class="who2"><span class="av lg photo">RS</span><div class="tx"><b>Renato Silva</b><span>Prancha da Rota Sul</span></div><span class="call">${I('phone','s20')}</span></div><div style="display:flex;align-items:center;gap:10px;margin-top:14px"><span class="ib m">${I('truck-trailer')}</span><b style="flex:1;font-size:14px">Prancha</b>${plt('QTD2E88')}</div></div><div class="card"><div class="eta"><b>40 min</b><span>chega por volta de 12:10</span></div></div><div class="nt">${I('folder-simple')}<span>Leve os documentos do veículo e da carga.</span></div></div></div>`;
}

/* ---------- provider dispatcher ---------- */
const NEWREQ=[{c:'Transportadora Demo',p:'QRT1Z99',sym:'Pneu furado',w:'MS‑395, km 82',d:'34 km',h:'há 3 min'},{c:'Suzano Florestal',p:'SUZ7K18',sym:'Não liga',w:'Fazenda Boa Vista, talhão 3',d:'52 km',h:'há 9 min'}];
function desp(s){
  if(s==='loading') return ws(`<div class="sum">${sk(140,40)}${sk(140,36)}${sk(160,36)}</div><div class="two"><div class="isl" style="padding:16px;display:flex;flex-direction:column;gap:14px">${[1,2,3,4].map(()=>sk('100%',56)).join('')}</div><div class="isl" style="padding:16px;display:flex;flex-direction:column;gap:14px">${[1,2,3].map(()=>sk('100%',48)).join('')}</div></div>`,{h:1});
  const crews=`<div class="isl list"><div class="lh"><h3>Equipes</h3><span class="c">3 livres de 5</span></div><div class="crew">${[
    ['AB','Equipe 1 · Anderson Brito','Caminhão QTA4C12 · no chamado 141, Transportadora Demo',st('go')],
    ['JM','Equipe 2 · Jonas Melo','Caminhão QTA5D20 · na base Três Lagoas',st('ok','Livre')],
    ['CS','Equipe 3 · Cícero Santos','Caminhão QTA6E31 · Água Clara',st('ok','Livre')],
    ['RS','Prancha · Renato Silva','QTD2E88 · na base Três Lagoas',st('ok','Livre')],
    ['PL','Equipe 4 · Paulo Lins','Fora do turno até 18:00',st('off','Fora do turno')]].map(([a,b,c,d])=>`<div class="ci"><span class="av">${a}</span><div><b>${b}</b><span class="s">${c}</span></div>${d}</div>`).join('')}</div></div>`;
  const reqs=s==='vazio'?`<div class="isl" style="display:flex">${empty({icon:'tray',title:'Nenhum pedido novo',hint:'Os pedidos dos clientes chegam aqui e no celular de quem está de plantão.'})}</div>`
   :`<div class="isl list"><div class="lh"><h3>Pedidos novos</h3><span class="c">${NEWREQ.length}</span></div>${NEWREQ.map(r=>`<div class="row" style="grid-template-columns:170px minmax(0,1fr) auto"><div class="who">${plt(r.p)}<span class="frota">${r.c}</span></div><div class="what">${st('new',r.sym)}<span class="d">${r.w} · ${r.d}</span></div><div class="when" style="flex-direction:row;align-items:center;gap:8px"><span class="mut sm nw">${r.h}</span><span class="btn sm grey">Recusar</span><span class="btn sm">Aceitar</span></div></div>`).join('')}
    <div class="grp-l">Em atendimento</div>${[{p:'SUZ4E21',c:'Transportadora Demo',st:'go',sym:'Perda de força',w:'Anderson · chega 10:52'},{p:'MSK7H40',c:'Expresso Cerrado',st:'on',sym:'Freio travado',w:'Cícero · desde 10:01'}].map(r=>`<div class="row" style="grid-template-columns:170px minmax(0,1fr) auto"><div class="who">${plt(r.p)}<span class="frota">${r.c}</span></div><div class="what">${st(r.st)}<span class="d">${r.sym} · ${r.w}</span></div><div class="when"></div></div>`).join('')}</div>`;
  let over='';
  if(s==='aceitar') over=dlg({t:'Quem vai para o QRT1Z99?',p:'Transportadora Demo · pneu furado na 1ª carreta · MS‑395, km 82',w:620,b:`<div class="tiles one"><div class="tile on"><span class="av">JM</span><div class="tx"><b>Equipe 2 · Jonas Melo</b><span>QTA5D20 · 34 km, cerca de 40 min</span></div><span class="rad"></span></div><div class="tile"><span class="av">CS</span><div class="tx"><b>Equipe 3 · Cícero Santos</b><span>QTA6E31 · 58 km</span></div><span class="rad"></span></div></div>
    <div class="fld"><label>Chega por volta de</label><div class="inp">${I('clock')}10:50</div></div>
    <div><div class="sh">Kit sugerido para pneu furado <span class="r">${I('plus','s14')} Acrescentar peça</span></div>${kitList([{n:'Pneu 295/80 R22.5 recapado',s:'Base Três Lagoas · sobram 3',q:'1 un',i:'tire'},{n:'Válvula para pneu sem câmara',s:'Base Três Lagoas · sobram 18',q:'2 un'},{n:'Bico de enchimento',s:'Base Três Lagoas · sobram 5',q:'1 un'}])}</div>
    <div class="nt">${I('handshake')}<span>Contrato com a Transportadora Demo: até R$ 1.500 sem aprovação.</span></div>`,f:`<span class="btn grey">Voltar</span><span class="btn">Aceitar e despachar</span>`});
  if(s==='recusar') over=dlg({t:'Recusar o pedido do QRT1Z99?',w:560,b:`<div class="fld"><label>Por quê</label><div class="chips">${['Sem equipe livre','Fora da nossa área','Sem o equipamento','Outro'].map(x=>`<span class="chip ${x==='Sem equipe livre'?'on':''}">${x}</span>`).join('')}</div></div><div class="fld"><label>Livre a partir de</label><div class="inp">${I('clock')}13:00</div></div>`,cons:'A torre da Transportadora Demo recebe na hora e chama outro socorro.',f:`<span class="btn grey">Voltar</span><span class="btn dng">Recusar pedido</span>`});
  return ws(`<div class="sum"><div class="big"><b>${s==='vazio'?0:2}</b><span>pedidos novos</span></div><div class="m"><span class="l">Equipes livres</span><span class="v">3 de 5</span></div><div class="m"><span class="l">Em atendimento</span><span class="v">2</span></div><div class="m"><span class="l">Tempo médio até chegar, mês</span><span class="v">41 min</span></div></div><div class="two wide">${reqs}${crews}</div>`,{h:1})+over;
}
function despPh(s){
  const list=`<div class="ph">${ptop({e:'Rota Sul Socorro 24h',h:'2 pedidos novos'})}<div class="pb"><div class="pcards">${NEWREQ.map(r=>`<div class="pc"><div class="l1">${plt(r.p)}<span class="frota">${r.c}</span><span class="r sm mut">${r.h}</span></div><div class="l2"><b style="color:hsl(var(--foreground))">${r.sym}</b> · ${r.w} · ${r.d}</div><div class="l3"><span class="btn grey">Recusar</span><span class="btn">Aceitar</span></div></div>`).join('')}</div></div></div>`;
  if(s==='aceitar') return list+sheet({t:'Quem vai para o QRT1Z99?',p:'Pneu furado · MS‑395, km 82',b:`<div class="opt on"><span class="av">JM</span><div class="tx"><b>Equipe 2 · Jonas Melo</b><span class="s">34 km, cerca de 40 min</span></div><span class="chk"></span></div><div class="opt"><span class="av">CS</span><div class="tx"><b>Equipe 3 · Cícero Santos</b><span class="s">58 km</span></div><span class="chk"></span></div><div class="fld"><label>Kit sugerido</label><div class="inp">${I('package')}Pneu, 2 válvulas, bico</div></div>`,f:`<span class="btn grey lg">Voltar</span><span class="btn lg">Aceitar</span>`});
  return list;
}

/* ---------- rescuer phone ---------- */
const KIT=[{n:'Filtro de combustível',s:'R$ 186,00',q:'1 un'},{n:'Mangueira de combustível 1 m',s:'R$ 64,00',q:'1 un',off:1},{n:'Bomba manual de escorva',s:'R$ 210,00',q:'1 un',off:1}];
function soc(s){
  if(s==='vazio') return `<div class="ph">${ptop({e:'Rota Sul Socorro 24h',h:'Meus chamados'})}<div class="pb"><div class="card">${empty({icon:'lifebuoy',title:'Nenhum chamado com você',hint:'Quando o despachante passar um chamado, ele aparece aqui e o celular avisa.'})}</div></div></div>`;
  if(s==='lista') return `<div class="ph">${ptop({e:'Rota Sul Socorro 24h',h:'Meus chamados'})}<div class="pb"><div class="pcards">
    <div class="pc"><div class="l1">${plt('SUZ4E21')}<span class="frota">Transportadora Demo</span><span class="r">${st('go')}</span></div><div class="l2"><b style="color:hsl(var(--foreground))">Perda de força</b> · Fazenda Santa Rita, talhão 14</div><div class="l3"><span class="btn grey">Ficha</span><span class="btn">Cheguei</span></div></div>
    <div class="pc"><div class="l1">${plt('RTA2B33')}<span class="frota">Expresso Cerrado</span><span class="r sm mut">depois deste</span></div><div class="l2"><b style="color:hsl(var(--foreground))">Vazamento de ar</b> · BR‑262, km 10</div></div></div>
    <div class="card"><h4>Com você agora</h4><div class="lst"><div class="li"><span class="ib">${I('package')}</span><div class="tx"><b>Kit do chamado 141</b><span class="s">3 peças · saiu da base às 09:44</span></div></div><div class="li"><span class="ib w">${I('arrow-u-down-left')}</span><div class="tx"><b>Para devolver</b><span class="s">2 peças do chamado 136 · há 1 dia</span></div></div></div></div></div></div>`;
  if(s==='ficha') return `<div class="ph">${ptop({e:'Chamado 141 · Transportadora Demo',h:'SUZ4E21 · Bitrem',p:'Perda de força, luz amarela no painel'})}<div class="pb">
    <div class="card" style="padding:8px">${map([{truck:1,x:50,y:50}],{h:'130px',tools:false})}<div style="display:flex;gap:8px;padding:10px 4px 4px"><span class="btn soft sm" style="flex:1">${I('map-trifold')}Abrir no mapa</span><span class="btn soft sm" style="flex:1">${I('phone')}Ligar para Josué</span></div></div>
    <div class="card"><h4>Ficha do veículo</h4><div class="lst">
      <div class="li"><span class="ib m">${I('wrench')}</span><div class="tx"><b>OS 1033 · 28/10</b><span class="s">Troca do filtro de combustível</span></div></div>
      <div class="li"><span class="ib w">${I('calendar-x')}</span><div class="tx"><b>Revisão de 60 mil km</b><span class="s">Venceu há 12 dias</span></div></div>
      <div class="li"><span class="ib m">${I('gauge')}</span><div class="tx"><b>412.880 km</b><span class="s">Lido hoje às 09:22</span></div></div></div></div>
    <div class="card"><h4>Kit que você leva</h4>${kitList(KIT.map(k=>({...k,off:0,s:'Base Três Lagoas'})))}</div></div><div class="pf"><span class="btn lg full">Estou a caminho</span></div></div>`;
  if(s==='caminho') return `<div class="ph">${ptop({e:'Chamado 141 · SUZ4E21',h:'A caminho',p:'Fazenda Santa Rita, talhão 14 · 31 km'})}<div class="pb"><div class="card"><div class="eta"><b>10:35</b><span>previsão que o motorista vê</span></div><div style="margin-top:12px"><span class="btn grey sm">${I('clock')}Mudar previsão</span></div></div><div class="card" style="padding:8px">${map([{truck:1,x:38,y:60},{st:'wait',x:66,y:32,plate:'SUZ4E21'}],{h:'220px',tools:false})}</div></div><div class="pf"><span class="btn lg full">Cheguei</span></div></div>`;
  if(s==='local') return `<div class="ph">${ptop({e:'Chamado 141 · SUZ4E21',h:'Como ficou?',p:'Você chegou às 10:49.'})}<div class="pb">
    ${[['check-circle','Resolvido aqui','O veículo volta a rodar','s'],['package','Precisa de outra peça','Volto com ela',''],['truck-trailer','Precisa de guincho','Vai para uma oficina','']].map(([i,t,d,c])=>`<div class="opt"><span class="ib ${c}">${I(i,'s20')}</span><div class="tx"><b>${t}</b><span class="s">${d}</span></div>${I('caret-right','s16')}</div>`).join('')}
    <div class="card"><h4>Fotos</h4><div class="photos"><span class="img"></span><span class="img"></span><span class="add">${I('camera','s24')}</span></div></div></div></div>`;
  if(s==='kit') return `<div class="ph">${ptop({e:'Chamado 141 · SUZ4E21',h:'O que você usou do kit?',p:'O que usar vai para a OS. O resto volta para a base.'})}<div class="pb"><div class="card">${KIT.map((k,i)=>`<div class="opt" style="box-shadow:none;padding:10px 0;min-height:0;border-radius:0;${i?'box-shadow:inset 0 1px 0 hsl(var(--border)/.6)':''}"><div class="tx"><b>${k.n}</b><span class="s">${k.q} · ${k.s}</span></div>${tg(!k.off)}</div>`).join('')}</div>
    <div class="card"><h4>Do estoque do caminhão</h4><div class="lst"><div class="li"><span class="ib m">${I('truck')}</span><div class="tx"><b>Abraçadeira 1/2"</b><span class="s">QTA4C12 · sobram 7</span></div><span class="r">2 un</span></div></div><span class="btn soft sm" style="margin-top:10px">${I('plus')}Peça do caminhão</span></div></div><div class="pf"><span class="btn lg full">Continuar</span></div></div>`;
  if(s==='registrar'||s==='teto'){
    const over=s==='teto';
    const items=[['Saída','R$ 350,00'],['Km rodado · 46 km','R$ 299,00'],['Hora técnica · 1h 30min','R$ 270,00'],['Filtro de combustível','R$ 186,00'],['Abraçadeira 1/2" · 2 un','R$ 12,00']];
    if(over) items.push(['Bomba alimentadora','R$ 1.420,00']);
    return `<div class="ph">${ptop({e:'Chamado 141 · SUZ4E21',h:over?'Esperando a aprovação':'O que foi feito',p:over?'O total passou de R$ 1.500. Carla Mendes foi avisada às 11:02.':''})}<div class="pb">
    ${over?'':`<div class="card"><div class="fld"><label>O que falhou</label><div class="inp">${I('magnifying-glass')}Filtro de combustível</div></div><div class="fld" style="margin-top:12px"><label>Por quê</label><div class="chips">${['Desgaste','Sujeira no diesel','Montagem','Não sei'].map(x=>`<span class="chip ${x==='Sujeira no diesel'?'on':''}">${x}</span>`).join('')}</div></div></div>`}
    <div class="card"><h4>Custo</h4><div class="lst">${items.map(([a,b],i)=>`<div class="li"><div class="tx"><b style="font-weight:${over&&i===items.length-1?600:500}">${a}</b>${over&&i===items.length-1?'<span class="s late">espera aprovação</span>':''}</div><span class="r">${b}</span></div>`).join('')}<div class="li"><div class="tx"><b>Total</b><span class="s">${over?'limite sem aprovação R$ 1.500':'dentro do limite de R$ 1.500'}</span></div><span class="r" style="font-size:17px">${over?'R$ 2.537,00':'R$ 1.117,00'}</span></div></div></div>
    ${over?`<div class="nt w">${I('hand-palm')}<span>Siga só com o que já está aprovado até a resposta.</span></div>`:''}</div>
    <div class="pf">${over?`<span class="btn grey lg full">${I('phone')}Ligar para Carla</span>`:`<span class="btn lg full">Marcar como resolvido</span>`}</div></div>`;}
  if(s==='peca') return soc('local')+sheet({t:'Qual peça falta?',b:`<div class="fld"><label>Peça</label><div class="inp focus">Bomba alimentadora</div></div><div class="opt on"><span class="ib">${I('warehouse')}</span><div class="tx"><b>Base Três Lagoas</b><span class="s">tem 2 · 48 km</span></div><span class="chk"></span></div><div class="fld"><label>Volto por volta de</label><div class="inp">${I('clock')}12:40</div></div>`,f:`<span class="btn grey lg">Voltar</span><span class="btn lg">Avisar e buscar</span>`});
  if(s==='faltou') return `<div class="ph">${ptop({e:'Chamado 142 · QRT1Z99',h:'Faltou peça no kit',p:'A base separa e a segunda ida fica no chamado.'})}<div class="pb"><div class="card"><div class="lst"><div class="li"><span class="ib d">${I('package')}</span><div class="tx"><b>Cubo de roda</b><span class="s">não estava no kit de pneu furado</span></div><span class="r">1 un</span></div></div></div>
    <div class="card">${timeline([{i:'map-pin',t:'1ª ida',s:'Chegou 10:49 · pneu trocado, cubo com folga',h:'10:49'},{i:'warehouse',t:'Base separando o cubo',s:'Diego Ramos',h:'11:10',c:'now'},{i:'navigation-arrow',t:'2ª ida',s:'Previsão 12:20',c:'next'}])}</div>
    <div class="nt p">${I('lightbulb')}<span>Cubo de roda entra como sugestão no kit de pneu furado se faltar de novo.</span></div></div></div>`;
  if(s==='guincho') return soc('local')+sheet({t:'Por que precisa de guincho?',b:`<div class="chips">${['Peça só na oficina','Reparo longo','Sem segurança no local','Outro'].map(x=>`<span class="chip ${x==='Peça só na oficina'?'on':''}">${x}</span>`).join('')}</div><div class="opt on"><span class="ib">${I('truck-trailer')}</span><div class="tx"><b>Prancha da Rota Sul</b><span class="s">Livre na base · cerca de 40 min</span></div><span class="chk"></span></div><div class="opt"><span class="ib m">${I('headset')}</span><div class="tx"><b>A torre decide</b></div><span class="chk"></span></div>`,f:`<span class="btn grey lg">Voltar</span><span class="btn lg">Pedir guincho</span>`});
  if(s==='offline') return `<div class="ph"><div class="offl">${I('wifi-slash')}Sem sinal. Seus registros sobem quando o sinal voltar.</div>${ptop({e:'Chamado 141 · SUZ4E21',h:'No local'})}<div class="pb"><div class="card"><h4>Na fila para enviar</h4><div class="lst"><div class="li"><span class="ib w">${I('clock')}</span><div class="tx"><b>Cheguei</b><span class="s">10:49, hora do celular</span></div></div><div class="li"><span class="ib w">${I('camera')}</span><div class="tx"><b>2 fotos</b><span class="s">10:53</span></div></div></div></div></div></div>`;
  if(s==='fim') return `<div class="ph">${ptop({e:'Chamado 141 · SUZ4E21',h:'Chamado encerrado',p:'O motorista confirmou que voltou a rodar às 11:31.'})}<div class="pb"><div class="card"><div class="kv"><div><span class="l">Tempo no local</span><span class="v">42 min</span></div><div><span class="l">Custo</span><span class="v">R$ 1.117,00</span></div></div></div>
    <div class="card"><h4>Devolver na base</h4>${kitList([{n:'Mangueira de combustível 1 m',s:'não usada',q:'1 un'},{n:'Bomba manual de escorva',s:'não usada',q:'1 un'}])}<p class="sm mut" style="margin-top:8px">Ficam em seu nome até a base conferir.</p></div></div></div>`;
}

/* ---------- manager ---------- */
function gest(s){
  const bg=`<div class="ws" style="padding:14px">${CALLS.slice(0,2).map(c=>`<div class="pc"><div class="l1">${plt(c.plate)}<span class="r">${st(c.st)}</span></div><div class="l2">${c.sym} · ${c.where}</div></div>`).join('')}</div>`;
  if(s==='aprovado') return bg+sheet({t:'Aprovado',p:'Às 11:06. Anderson já pode seguir com a bomba.',b:`<div class="nt s">${I('check-circle')}<span><b>R$ 2.537,00</b> no chamado 141.</span></div>`,f:`<span class="btn lg">Ver o chamado</span>`,one:1});
  if(s==='recusar') return bg+sheet({t:'O que fazer no chamado 141?',b:`${[['truck-trailer','Guinchar para a Vale das Carretas','A oficina troca a bomba'],['check','Só o que já está aprovado','R$ 1.117,00'],['chat-circle','Outro','Escreva para Anderson']].map(([i,t,d],k)=>`<div class="opt ${k===0?'on':''}"><span class="ib ${k?'m':''}">${I(i,'s20')}</span><div class="tx"><b>${t}</b><span class="s">${d}</span></div><span class="chk"></span></div>`).join('')}`,f:`<span class="btn grey lg">Voltar</span><span class="btn lg">Enviar</span>`});
  return bg+sheet({t:'Aprovar R$ 2.537 no chamado 141?',p:'Passa R$ 1.037 do limite da Rota Sul.',b:`<div class="lst">${[['Saída, km e hora técnica','R$ 919,00'],['Filtro e abraçadeiras','R$ 198,00'],['Bomba alimentadora','R$ 1.420,00']].map(([a,b],i)=>`<div class="li"><div class="tx"><b style="font-weight:${i===2?600:500}">${a}</b>${i===2?'<span class="s">novo, pedido às 11:02</span>':''}</div><span class="r">${b}</span></div>`).join('')}</div><div class="nt p">${I('arrows-clockwise')}<span>2ª perda de força deste cavalo em 45 dias.</span></div>`,f:`<span class="btn grey lg">Recusar</span><span class="btn lg">Aprovar</span>`});
}
function gestW(s){
  const appr=`<div class="isl list"><div class="lh"><h3>Esperando sua aprovação</h3><span class="c">1</span></div><div class="row" style="grid-template-columns:150px minmax(0,1fr) auto"><div class="who">${plt('SUZ4E21')}<span class="frota">Chamado 141</span></div><div class="what"><b style="font-size:14.5px">Bomba alimentadora · R$ 1.420,00</b><span class="d">Total R$ 2.537,00 · Rota Sul · pedido às 11:02</span></div><div class="when" style="flex-direction:row;gap:8px"><span class="btn sm grey">Recusar</span><span class="btn sm">Aprovar</span></div></div></div>`;
  const rep=s==='vazio'?`<div class="isl" style="display:flex">${empty({icon:'check-circle',title:'Nenhuma pane repetida em 90 dias',hint:'Quando o mesmo sistema quebrar de novo no mesmo veículo, ele aparece aqui.'})}</div>`
  :`<div class="isl list"><div class="lh"><h3>Panes que se repetem</h3><span class="c">últimos 90 dias</span></div>${[
    ['SUZ4E21','Cavalo','Perda de força','2 vezes em 45 dias','Última: filtro de combustível, OS 1033'],
    ['MSK7H40','1ª carreta','Freio travado','3 vezes em 80 dias','Preventiva de freio vencida há 20 dias'],
    ['QRT1Z99','1ª carreta, eixo 2','Pneu furado','4 vezes em 90 dias','Mesmo eixo; alinhamento nunca feito']].map(r=>`<div class="row" style="grid-template-columns:150px minmax(0,1fr) 150px"><div class="who">${plt(r[0])}<span class="frota">${r[1]}</span></div><div class="what"><b style="font-size:14.5px">${r[2]}</b><span class="d">${r[4]}</span></div><div class="when"><b class="late">${r[3].split(' em ')[0]}</b><span>em ${r[3].split(' em ')[1]}</span></div></div>`).join('')}</div>`;
  const pend=`<div class="isl list"><div class="lh"><h3>Peças de kit para devolver</h3><span class="c">com quem estão</span></div>${[['DR','Marcos Vieira','Equipe própria','2 peças','há 3 dias','late'],['AB','Anderson Brito','Rota Sul','2 peças','há 1 dia','']].map(r=>`<div class="row" style="grid-template-columns:40px minmax(0,1fr) 110px"><span class="av">${r[0]}</span><div class="what"><b style="font-size:14.5px">${r[1]}</b><span class="d">${r[2]} · ${r[3]}</span></div><div class="when"><b class="${r[5]}">${r[4]}</b></div></div>`).join('')}</div>`;
  return ws(`<div class="two"><div style="display:flex;flex-direction:column;gap:18px">${appr}${pend}</div>${rep}</div>`,{h:1});
}

/* ---------- finance ---------- */
function fin(s){
  if(s==='semperm') return ws(`<div class="isl" style="flex:1;display:flex">${empty({icon:'lock-simple',title:'Você não vê valores do socorro',hint:'Peça a permissão de ver custos a quem cuida das permissões.',canvas:1})}</div>`,{h:1});
  if(s==='vazio') return ws(`<div class="isl" style="flex:1;display:flex">${empty({icon:'receipt',title:'Nenhuma fatura para conferir',hint:'Quando um prestador enviar a fatura do mês, ela aparece aqui.',canvas:1})}</div>`,{h:1});
  const left=`<div class="isl list"><div class="lh"><h3>Faturas</h3></div>${[['Rota Sul Socorro 24h','Novembro · 14 chamados','R$ 18.432,00',s==='conferida'?st('ok','Conferida'):st('wait','2 itens fora do aprovado'),1],['Socorro Cerrado','Novembro · 5 chamados','R$ 6.300,00',st('ok','Conferida')],['Rota Sul Socorro 24h','Outubro · 11 chamados','R$ 13.950,00',st('ok','Conferida')]].map(r=>`<div class="row ${r[4]?'sel':''}" style="grid-template-columns:minmax(0,1fr) 130px"><div class="what"><b style="font-size:14.5px">${r[0]}</b><span class="d">${r[1]}</span>${r[3]}</div><div class="when"><b>${r[2]}</b></div></div>`).join('')}</div>`;
  const rows=[['128','Saída',350,350],['128','Volta do guincho vazio',null,640],['133','Hora técnica',360,540],['133','Km rodado · 52 km',338,338],['141','Bomba alimentadora',1420,1420]];
  const right=`<div class="isl det"><div class="dh"><div class="t"><h2>Rota Sul Socorro 24h · novembro</h2><p>Recebida em 02/12 · vence em 16/12</p></div></div><div class="db">
    <div class="kv" style="grid-template-columns:repeat(3,minmax(0,1fr))"><div><span class="l">Cobrado</span><span class="v">R$ 18.432,00</span></div><div><span class="l">Aprovado nos chamados</span><span class="v">R$ 17.612,00</span></div><div><span class="l">Fora do aprovado</span><span class="v ${s==='conferida'?'':'late'}">R$ 820,00</span></div></div>
    <table class="tbl"><thead><tr><th>Chamado</th><th>Item</th><th class="r">Aprovado</th><th class="r">Cobrado</th><th class="r">Diferença</th></tr></thead><tbody>${rows.map(r=>{const d=(r[3]||0)-(r[2]||0);return `<tr class="${d&&s!=='conferida'?'flag':''}"><td>${r[0]}</td><td>${r[1]}</td><td class="r">${r[2]==null?'<span class="mut">Não aprovado</span>':brl(r[2])}</td><td class="r">${brl(r[3])}</td><td class="r">${d?`<span class="late">+ ${brl(d)}</span>`:'<span class="mut">igual</span>'}</td></tr>`;}).join('')}<tr><td colspan="5" class="mut sm">e mais 31 itens iguais ao aprovado</td></tr></tbody></table>
    ${s==='conferida'?`<div class="nt s">${I('check-circle')}<span><b>Conferida por Patrícia Souza em 13/12.</b> Aceitos R$ 17.612,00; contestados R$ 820,00.</span></div>`:''}
  </div>${s==='conferida'?'':`<div class="df"><span class="sp"></span><span class="btn grey">Contestar 2 itens</span><span class="btn">Aceitar R$ 17.612,00</span></div>`}</div>`;
  let over='';
  if(s==='contestar') over=dlg({t:'Contestar 2 itens da Rota Sul?',w:600,b:`<div class="lst">${[['Chamado 128 · Volta do guincho vazio','R$ 640,00','Não estava no aprovado'],['Chamado 133 · Hora técnica','+ R$ 180,00','Aprovadas 2h, cobradas 3h']].map(r=>`<div class="li"><div class="tx"><b>${r[0]}</b><span class="s">${r[2]}</span></div><span class="r">${r[1]}</span></div>`).join('')}</div><div class="fld"><label>Recado para a Rota Sul</label><div class="inp ta">A volta vazia não faz parte do contrato. A hora técnica segue o tempo registrado no chamado.</div></div>`,cons:'A Rota Sul recebe os itens e o recado.',f:`<span class="btn grey">Voltar</span><span class="btn">Enviar contestação</span>`});
  return ws(`<div class="two wide" style="grid-template-columns:420px minmax(0,1fr)">${left}${right}</div>`,{h:1})+over;
}

/* ---------- shipper ---------- */
function emb(s){
  if(s==='loading') return ws(`<div class="sum">${sk(140,40)}${sk(160,36)}${sk(160,36)}</div><div class="isl" style="padding:16px;display:flex;flex-direction:column;gap:14px">${[1,2,3,4,5].map(()=>sk('100%',48)).join('')}</div>`,{h:1});
  if(s==='vazio') return ws(`<div class="isl" style="flex:1;display:flex">${empty({icon:'check-circle',title:'Nenhum veículo parado agora',hint:'As transportadoras que compartilham o socorro aparecem aqui quando um veículo para.',canvas:1})}</div>`,{h:1});
  const groups=[['Transportadora Demo',[['SUZ4E21','Frota 1187','go','Perda de força','volta por volta de 11:40'],['QRT1Z99','Frota 2041','wait','Pneu furado','sem previsão ainda']]],['Expresso Cerrado',[['MSK7H40','Frota 1990','on','Freio travado','volta por volta de 11:15']]],['Frota própria',[['SZF0A11','Frota 301','tow','Superaquecimento','na oficina, sai amanhã']]]];
  return ws(`<div class="sum"><div class="big"><b>5</b><span>veículos parados</span></div><div class="m"><span class="l">Voltam até 12:00</span><span class="v">3</span></div><div class="m"><span class="l">Parados há mais de 2 horas</span><span class="v late">1</span></div><div class="m"><span class="l">Tempo médio parado, mês</span><span class="v">1h 48min</span></div></div>
  <div class="two wide"><div class="isl list">${groups.map(([g,rs])=>`<div class="lh"><h3>${g}</h3><span class="c">${rs.length}</span></div>${rs.map(r=>`<div class="row"><div class="who">${plt(r[0])}<span class="frota">${r[1]}</span></div><div class="what">${st(r[2])}<span class="d">${r[3]}</span></div><div class="when"><span style="font-size:13.5px;color:hsl(var(--foreground))">${r[4]}</span></div></div>`).join('')}`).join('')}
  <div class="lh"><h3>Rodoviária Albuquerque</h3><span class="c">1</span></div><div class="row" style="grid-template-columns:minmax(0,1fr)"><div class="what"><span class="sx off">${I('eye-slash')}1 veículo parado</span><span class="d">A Rodoviária Albuquerque não compartilha os detalhes do socorro</span></div></div></div>
  <div class="isl" style="padding:8px;display:flex">${map(CALLS.filter(c=>c.id!==140))}</div></div>`,{h:1});
}

/* ---------- indicators ---------- */
function ind(s){
  if(s==='loading') return ws(`<div class="kpis">${[1,2,3,4].map(()=>`<div class="kpi">${sk(120,14)}${sk(100,36)}${sk(160,14)}</div>`).join('')}</div><div class="two"><div class="isl" style="height:320px"></div><div class="isl" style="height:320px"></div></div>`);
  if(s==='poucos') return ws(`<div class="isl" style="flex:1;display:flex">${empty({icon:'chart-bar',title:'Ainda há poucos chamados para comparar',hint:'Os números aparecem a partir de 5 chamados encerrados no mês. Em dezembro, 2 até agora.',canvas:1})}</div>`,{h:1});
  const k=(l,v,u,h)=>`<div class="kpi"><span class="l">${l}</span><span class="v">${v}${u?`<small>${u}</small>`:''}</span><span class="h">${h}</span></div>`;
  return ws(`<div class="kpis">${k('Tempo até chegar','48','min','<b>6 de 31</b> passaram da previsão')}${k('Resolvido no local','71','%','22 de 31 chamados')}${k('Custo por chamado','R$ 1.240','','R$ 38.440 no mês')}${k('Panes a cada 100 mil km','3,2','','eram 3,9 em novembro')}</div>
  <div class="two"><div class="isl p"><div class="sh">O que mais quebra</div><div class="hb">${[['Pneu',12],['Freio',6],['Arrefecimento',4],['Elétrica',4],['Ar',3],['Outros',2]].map(([l,n])=>`<div class="r"><span>${l}</span><i style="width:${n/12*100}%"></i><span class="n">${n}</span></div>`).join('')}</div></div>
  <div class="isl p"><div class="sh">O kit acerta?</div><table class="tbl"><thead><tr><th>Sintoma</th><th class="r">Sugerido</th><th class="r">Levado</th><th class="r">Usado</th><th class="r">Devolvido</th><th class="r">Faltou</th></tr></thead><tbody>${[['Pneu furado',48,52,41,11,2],['Perda de força',18,18,6,12,1],['Vazamento de ar',15,14,12,2,3]].map(r=>`<tr><td>${r[0]}</td><td class="r">${r[1]}</td><td class="r">${r[2]}</td><td class="r">${r[3]}</td><td class="r">${r[4]}</td><td class="r">${r[5]?`<span class="${r[5]>2?'late':''}">${r[5]}</span>`:'0'}</td></tr>`).join('')}</tbody></table><p class="sm mut" style="margin-top:10px">Peças no mês. Perda de força leva o triplo do que usa; vazamento de ar falta peça em 3 chamados.</p></div></div>
  <div class="isl p"><div class="sh">Por prestador</div><table class="tbl"><thead><tr><th>Prestador</th><th class="r">Chamados</th><th class="r">Chegou na previsão</th><th class="r">Tempo até chegar</th><th class="r">Custo por chamado</th></tr></thead><tbody>${[['Equipes próprias',14,'13 de 14','39 min','R$ 610'],['Rota Sul Socorro 24h',12,'9 de 12','52 min','R$ 1.536'],['Socorro Cerrado',5,'3 de 5','1h 04min','R$ 1.260']].map(r=>`<tr><td>${r[0]}</td><td class="r">${r[1]}</td><td class="r">${r[2]}</td><td class="r">${r[3]}</td><td class="r">${r[4]}</td></tr>`).join('')}</tbody></table></div>`);
}

/* ---------- settings ---------- */
function cfg(s){
  const nav=`<div class="isl snav">${[['prest','handshake','Prestadores'],['limite','hand-coins','Limite e aprovação'],['sint','list-bullets','Sintomas e kits'],['equipes','users-three','Equipes próprias']].map(([k,i,l])=>`<span class="${k===s?'on':''}">${I(i)}${l}</span>`).join('')}</div>`;
  let body;
  if(s==='prest') body=`<div class="isl p"><div class="sh">Prestadores <span class="r">${I('plus','s14')} Adicionar prestador</span></div><table class="tbl"><thead><tr><th>Prestador</th><th>Atende</th><th class="r">Saída</th><th class="r">Km</th><th class="r">Hora técnica</th><th class="r">Sem aprovação até</th></tr></thead><tbody>${[['Rota Sul Socorro 24h','Três Lagoas, Água Clara','R$ 350','R$ 6,50','R$ 180','R$ 1.500'],['Socorro Cerrado','Campo Grande, Ribas','R$ 420','R$ 7,20','R$ 200','R$ 1.000']].map(r=>`<tr><td><b>${r[0]}</b></td><td class="mut">${r[1]}</td><td class="r">${r[2]}</td><td class="r">${r[3]}</td><td class="r">${r[4]}</td><td class="r">${r[5]}</td></tr>`).join('')}</tbody></table><p class="sm mut" style="margin-top:12px">Quem já usa o Truck recebe os pedidos no sistema dele; os outros a torre registra por telefone.</p></div>`;
  if(s==='limite') body=`<div class="isl p" style="display:flex;flex-direction:column;gap:16px"><div class="sh">Limite e aprovação</div><div class="g2"><div class="fld"><label>Equipe própria, sem aprovação até</label><div class="inp">R$ 1.000,00</div></div><div class="fld"><label>Quem aprova</label><div class="inp">${I('users')}Carla Mendes, Rafael Lima</div></div></div><div style="display:flex;align-items:center;gap:12px"><span class="sw on"></span><div><b style="display:block;font-size:14.5px">Aprovar pelo celular</b><span class="sm mut">O pedido chega como aviso no celular de quem aprova</span></div></div><div class="nt">${I('info')}<span>O limite de cada prestador fica no cadastro dele.</span></div></div>`;
  if(s==='sint') body=`<div class="isl p"><div class="sh">Sintomas e kits <span class="r">${I('plus','s14')} Adicionar sintoma</span></div><div class="lst">${[['tire','Pneu','Pneu recapado, 2 válvulas, bico'],['gauge','Perda de força','Filtro de combustível, mangueira, bomba de escorva'],['disc','Freio','Lona, mola de retorno, catraca'],['wind','Vazamento de ar','Conexão rápida, mangueira de ar, engate'],['lightning','Elétrica','Fusíveis, relé, lâmpadas'],['question','Não sei','Sem kit: quem despacha escolhe']].map(([i,l,k])=>`<div class="li"><span class="ib ${l==='Não sei'?'m':''}">${I(i)}</span><div class="tx"><b>${l}</b><span class="s">${k}</span></div>${l==='Não sei'?'<span class="mut sm">sempre aparece</span>':'<span class="sw on"></span>'}</div>`).join('')}</div></div>`;
  if(s==='equipes') body=`<div class="isl p"><div class="sh">Equipes próprias <span class="r">${I('plus','s14')} Adicionar equipe</span></div><div class="crew">${[['MV','Equipe 2 · Marcos Vieira','Carro de socorro SOC-02 · estoque com 18 itens','Base Três Lagoas'],['LP','Equipe 1 · Lucas Prado','Carro de socorro SOC-01 · estoque com 22 itens','Base Três Lagoas']].map(r=>`<div class="ci"><span class="av">${r[0]}</span><div><b>${r[1]}</b><span class="s">${r[2]}</span></div><span class="mut sm nw">${r[3]}</span></div>`).join('')}</div></div>`;
  return ws(`<div class="sett">${nav}${body}</div>`);
}

/* ---------- stock base: kit returns ---------- */
function alm(s){
  if(s==='vazio') return ws(`<div class="isl" style="flex:1;display:flex">${empty({icon:'check-circle',title:'Nenhuma peça de kit fora da base',hint:'Quando um kit sai num chamado, as peças aparecem aqui até voltarem ou entrarem na OS.',canvas:1})}</div>`,{h:1});
  const P=[['MV','Marcos Vieira','Equipe própria · chamado 136','2 peças','há 3 dias','late'],['AB','Anderson Brito','Rota Sul · chamado 141','2 peças','há 2 horas',''],['LP','Lucas Prado','Equipe própria · chamado 139','5 peças','na rua agora','']];
  const left=`<div class="isl list"><div class="lh"><h3>Fora da base</h3><span class="c">9 peças com 3 pessoas</span></div>${P.map((r,i)=>`<div class="row ${i===(s==='atrasada'?0:1)?'sel':''}" style="grid-template-columns:40px minmax(0,1fr) 120px"><span class="av">${r[0]}</span><div class="what"><b style="font-size:14.5px">${r[1]}</b><span class="d">${r[2]} · ${r[3]}</span></div><div class="when"><b class="${r[5]}">${r[4]}</b>${i===2?'':'<span>para devolver</span>'}</div></div>`).join('')}</div>`;
  let right;
  if(s==='atrasada') right=`<div class="isl det"><div class="dh"><div class="t"><h2>Marcos Vieira</h2><p>Chamado 136 · pneu furado · encerrado em 10/12</p></div></div><div class="db">
    <div class="hero w"><span class="ib w lg">${I('clock-countdown','s20')}</span><div class="tx"><b>Não voltou há 3 dias</b><span>Carla Mendes foi avisada ontem, depois de 2 dias</span></div></div>
    ${kitList([{n:'Pneu 295/80 R22.5 recapado',s:'saiu 10/12 às 14:05',q:'1 un',i:'tire'},{n:'Válvula para pneu sem câmara',s:'saiu 10/12 às 14:05',q:'1 un'}])}</div>
    <div class="df"><span class="btn grey">${I('phone')}Ligar para Marcos</span><span class="sp"></span><span class="btn grey">Registrar perda</span><span class="btn">Conferir devolução</span></div></div>`;
  else right=`<div class="isl det"><div class="dh"><div class="t"><h2>Anderson Brito</h2><p>Chamado 141 · perda de força · saiu às 09:44</p></div></div><div class="db">
    <div><div class="sh">O que aconteceu com o kit</div><div class="lst">
      <div class="li"><span class="ib s">${I('wrench')}</span><div class="tx"><b>Filtro de combustível</b><span class="s">Usado · entrou na OS 1058</span></div><span class="r">1 un</span></div>
      <div class="li"><span class="ib w">${I('arrow-u-down-left')}</span><div class="tx"><b>Mangueira de combustível 1 m</b><span class="s">${s==='ok'?'Devolvida às 13:10':'Para devolver'}</span></div><span class="r">2 un</span></div>
      <div class="li"><span class="ib w">${I('arrow-u-down-left')}</span><div class="tx"><b>Bomba manual de escorva</b><span class="s">${s==='ok'?'Perda: carcaça trincada, registrada por Diego Ramos':s==='perda'?'Para devolver':'Para devolver'}</span></div><span class="r">1 un</span></div></div></div>
    ${s==='ok'?`<div class="nt s">${I('check-circle')}<span><b>Conferido por Diego Ramos às 13:10.</b> 2 voltaram ao estoque e 1 saiu como perda.</span></div>`:''}
  </div>${s==='ok'?'':`<div class="df"><span class="sp"></span><span class="btn">Conferir devolução</span></div>`}</div>`;
  let over='';
  if(s==='conferir'||s==='perda'){
    const lost=s==='perda';
    const opt=(v)=>`<div class="chs">${[['Chegou','check-circle','s'],['Danificada','warning','w'],['Não voltou','x-circle','d']].map(([l,i,t])=>`<span class="${l===v?'on '+t:''}">${I(i,'s18')}${l}</span>`).join('')}</div>`;
    const part=(o)=>`<div class="rt"><div class="rt-h"><span class="ib m">${I('package')}</span><div class="tx"><b>${o.n}</b><span class="s">${o.q} · ${o.v}</span></div>${o.step?`<div class="stp"><span>${I('minus','s14')}</span><b>${o.step}</b><span>${I('plus','s14')}</span></div>`:''}</div>${opt(o.st)}${o.more||''}</div>`;
    const why=lost?`<div class="rt-why"><div class="rc">${['Trincada ou quebrada','Molhada ou suja','Faltando parte','Outro motivo'].map((x,i)=>`<span class="${i===0?'on':''}">${x}</span>`).join('')}</div><div class="inp ta focus">Caiu do caminhão na estrada de terra</div><div class="nt w">${I('warning')}<span>Sai do estoque como perda de <b>R$ 210,00</b>, registrada em seu nome.</span></div></div>`:'';
    over=dlg({t:'Conferir a devolução',p:'Anderson Brito · Rota Sul · chamado 141',w:620,b:`
      <div class="hero"><span class="ib lg">${I('warehouse','s20')}</span><div class="tx"><b>Voltam para o Almoxarifado Três Lagoas</b><span>Anderson usou o filtro de combustível. Confira o que sobrou.</span></div></div>
      <div class="rt-l"><span class="sh">Peças para conferir</span><span class="lk">${I('check','s14')}Tudo chegou</span></div>
      ${part({n:'Mangueira de combustível 1 m',q:'2 un',v:'R$ 32,00 cada',st:'Chegou',step:'2 de 2'})}
      ${part({n:'Bomba manual de escorva',q:'1 un',v:'R$ 210,00',st:lost?'Danificada':'Chegou',more:why})}`,
      cons:lost?'2 voltam ao estoque e 1 sai como perda':'As 3 unidades voltam ao estoque',
      f:`<span class="btn grey">Voltar</span><span class="btn">${lost?'Confirmar com a perda':'Confirmar devolução'}</span>`});
  }
  return ws(`<div class="sum"><div class="big"><b>9</b><span>peças de kit fora da base</span></div><div class="m"><span class="l">Para devolver</span><span class="v">4</span></div><div class="m"><span class="l">Há mais de 2 dias</span><span class="v late">2</span></div><div class="m"><span class="l">Perdas no mês</span><span class="v">R$ 210,00</span></div></div><div class="two wide" style="grid-template-columns:minmax(0,.9fr) minmax(0,1.1fr)">${left}${right}</div>`,{h:1})+over;
}

/* ---------- bind ---------- */
FX.bind({mot,motFix:(st_)=>mot(st_||'vindo'),torre,desp,despPh,soc,gest,gestW,fin,emb,ind,cfg,alm});
document.addEventListener('DOMContentLoaded',()=>{
/* overlays must cover the whole screen, not only the scroll area */
function lift(){document.querySelectorAll('.fx-screen').forEach(sc=>{sc.querySelectorAll(':scope>.ovl').forEach(o=>o.remove());sc.querySelectorAll('.fx-body .ovl').forEach(o=>sc.appendChild(o));});}
lift();
document.querySelectorAll('.states button').forEach(b=>b.addEventListener('click',()=>setTimeout(lift,0)));
document.querySelectorAll('.drvapp .fx-device').forEach(d=>d.classList.add('drv'));
/* org shown in the navbar per persona */
const ORG={despachante:['RS','Rota Sul Socorro 24h'],embarcador:['SF','Suzano Florestal']};
document.querySelectorAll('fx-app').forEach(a=>{const o=ORG[a.getAttribute('frame')];if(!o)return;const i=a.querySelector('.fx-orgi'),n=a.querySelector('.fx-orgn');if(i)i.textContent=o[0];if(n)n.textContent=o[1];});
/* theme per section */
document.querySelectorAll('.themebar').forEach(t=>t.querySelectorAll('button').forEach(b=>b.onclick=()=>{t.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b));t.closest('section').querySelectorAll('.fx-device').forEach(d=>d.classList.toggle('dark',b.dataset.t==='dark'));}));
function fit(){document.querySelectorAll('.devices .fx-device').forEach(d=>{d.style.zoom='';const box=d.closest('.devices');if(!box)return;const avail=box.clientWidth,w=d.offsetWidth;if(w>avail&&avail>0)d.style.zoom=(avail/w).toFixed(4);});}
fit();addEventListener('resize',fit);
});
})();
