/* "Ativos com falha" from Confiabilidade > Freio: today's register-like table and two analytical directions. Numbers of the Truck demo company */
(function(){
const ICONS=new URL('../analytics-shared/icons/',document.currentScript.src).href;
const I=(n,c='s16')=>`<span class="ic ${c}" style="--i:url(${ICONS}${n}.svg)"></span>`;
const sk=(w,h,r)=>`<span class="skl" style="width:${typeof w==='number'?w+'px':w};height:${h}px;${r?`border-radius:${r}px`:''}"></span>`;
const MK=`<i class="hubon" hidden data-k="ativos" data-p="conf" data-e="Analytics" data-t="Ativos"></i>`;
const lk=(t,ic)=>`<span class="lk">${ic?I(ic,'s14'):''}${t}${I('caret-right','s12')}</span>`;
const fc=t=>`<span class="fc"><span class="fcl">${t}${I('caret-down','s12')}</span></span>`;
const chip=t=>`<span class="flfc"><span>${t}</span><span class="cx" title="Tirar este filtro">${I('x','s12')}</span></span>`;
const FB=(per,extra=[],own)=>`<div class="fbar"><div class="chips">${fc(per)}${fc(own||'Própria e parceiros')}${fc(extra.includes('base')?'Selvíria':'Todas as unidades')}${fc('Todos os tipos')}<i class="flsep"></i>${chip('Freio')}</div><div class="fr"><span class="upd">${I('clock','s14')}Atualizado às 14:32</span></div></div>`;
const head=(ph,o={})=>ph?`<div class="flb">${I('caret-left','s16')}<span>Confiabilidade</span></div><h1 class="flh1 ph">Ativos com falha</h1><div class="flfcs">${chip('Freio')}${o.own?chip(o.own):''}</div>`
  :`${FB(o.per||'Este mês',o.extra,o.own)}<div class="qcr pathcr"><span class="cb">Ativos</span>${I('caret-right','s12')}<span class="cb">Confiabilidade</span></div><h1 class="flh1">Ativos com falha</h1>`;
const ws=x=>`<div class="ws fd-ws">${x}</div>`;
const phw=x=>`<div class="ph fd-ph">${x}</div>`;
const card=(t,body,o={})=>`<div class="isl p ${o.cls||''}"><div class="ch"><div class="cht"><h3>${t}</h3>${o.sub?`<span class="sub">${o.sub}</span>`:''}</div><div class="cha">${o.right||''}</div></div>${body}</div>`;
const sx=(k,t,ic)=>`<span class="sx ${k}">${I(ic||{ok:'check-circle',w:'warning',d:'warning-octagon',m:'minus-circle'}[k],'s14')}${t}</span>`;

/* the month: 8 brake failures in 6 of the 22 assets; 3 in the same days of 2025 */
const D={multi:2,per:'Este mês',days:'1 a 17 de dezembro',n:8,ly:3,assets:6,fleet:22,
  comp:[['Lona de freio',5],['Tambor',2],['Sem componente na OS',1,'A OS registrou só o sistema Freio, sem o componente']],
  rep:'<b>2 ativos</b> têm 4 das 8 falhas · <b>2</b> voltaram em menos de 30 dias',
  by:[['Transportadora Rota Sul',4,4],['Agregado João Batista',2,2],['Frota própria',2,16]],
  rows:[
    {pl:'RKE7C31',m:'Cavalo 2016',t:'Transportadora Rota Sul',n:2,c:'Lona',rep:'A lona voltou em 12 dias',km:9200,now:['d','Parado, esperando lona','package'],faltas:1},
    {pl:'RTS2B40',m:'Cavalo 2017',t:'Transportadora Rota Sul',n:2,c:'Lona e tambor',rep:'O freio voltou em 9 dias',km:11000,now:['ok','Rodando']},
    {pl:'JBA1C23',m:'Cavalo 2015',t:'Agregado João Batista',n:1,c:'Lona',km:18000,now:['ok','Rodando']},
    {pl:'CVL3A11',m:'Cavalo 2015',t:'Frota própria',n:1,c:'Lona',km:22000,now:['ok','Rodando']},
    {pl:'JBA2D45',m:'Carreta 2014',t:'Agregado João Batista',n:1,c:'Tambor',km:26000,now:['ok','Rodando']},
    {pl:'CVL2B07',m:'Cavalo 2016',t:'Frota própria',n:1,c:'Sem componente',km:35000,now:['w','Em manutenção','wrench']}],
  fleetKm:41000,
  why:[{ic:'arrows-clockwise',t:'<b>2</b> das 8 voltaram em menos de 30 dias depois do conserto',lk:'Ver os 2 ativos'},{ic:'calendar-blank',t:'<b>3</b> das 8 quebraram com a preventiva de freio vencida',lk:'Ver os 3 ativos'},{ic:'road-horizon',t:'As 5 lonas trocadas no mês duraram <b>21 mil km</b> em média'}]};
/* 12 months: 31 failures, enough to compare groups; the list pages by cursor */
const Y={multi:10,per:'Últimos 12 meses',days:'nos últimos 12 meses',n:31,ly:19,assets:14,fleet:22,
  comp:[['Lona de freio',19],['Tambor',8],['Sem componente na OS',4,'A OS registrou só o sistema Freio, sem o componente']],
  rep:'<b>10 ativos</b> têm 27 das 31 falhas · <b>6</b> voltaram em menos de 30 dias',
  by:[['Transportadora Rota Sul',14,4],['Agregado João Batista',7,2],['Frota própria',10,16]],
  rows:[
    {pl:'RKE7C31',m:'Cavalo 2016',t:'Transportadora Rota Sul',n:5,c:'Lona 4 e tambor 1',rep:'A lona voltou 3 vezes',km:9200,now:['d','Parado, esperando lona','package'],faltas:1},
    {pl:'RTS2B40',m:'Cavalo 2017',t:'Transportadora Rota Sul',n:4,c:'Lona 2 e tambor 2',rep:'O freio voltou 2 vezes',km:11000,now:['ok','Rodando']},
    {pl:'RTS4C18',m:'Cavalo 2016',t:'Transportadora Rota Sul',n:3,c:'Lona',rep:'A lona voltou em 21 dias',km:12500,now:['ok','Rodando']},
    {pl:'JBA1C23',m:'Cavalo 2015',t:'Agregado João Batista',n:3,c:'Lona 2 e sem componente 1',km:18000,now:['ok','Rodando']},
    {pl:'RTS1A07',m:'Carreta 2015',t:'Transportadora Rota Sul',n:2,c:'Tambor',km:19500,now:['ok','Rodando']},
    {pl:'CVL3A11',m:'Cavalo 2015',t:'Frota própria',n:2,c:'Lona',km:22000,now:['ok','Rodando']},
    {pl:'JBA2D45',m:'Carreta 2014',t:'Agregado João Batista',n:2,c:'Tambor 1 e lona 1',km:26000,now:['ok','Rodando']},
    {pl:'CVL2B07',m:'Cavalo 2016',t:'Frota própria',n:2,c:'Sem componente',km:35000,now:['w','Em manutenção','wrench']}],
  fleetKm:41000,
  why:[{ic:'arrows-clockwise',t:'<b>6</b> das 31 voltaram em menos de 30 dias depois do conserto',lk:'Ver os 3 ativos'},{ic:'calendar-blank',t:'<b>11</b> das 31 quebraram com a preventiva de freio vencida',lk:'Ver os 7 ativos'},{ic:'road-horizon',t:'A lona Fras-le durou <b>18 mil km</b> entre trocas e a Fras-le Plus, <b>31 mil km</b>',s:'19 trocas: 12 Fras-le e 7 Fras-le Plus'}]};
/* the month seen for one owner: the rows, components and groups come from the same 8 failures */
const COMP={Lona:['Lona de freio'],Tambor:['Tambor'],'Sem componente':['Sem componente na OS','A OS registrou só o sistema Freio, sem o componente']};
const forOwner=(own,fleet,why)=>{const rows=D.rows.filter(r=>r.t===own),n=rows.reduce((a,r)=>a+r.n,0),cm={};rows.forEach(r=>{cm[r.c]=(cm[r.c]||0)+r.n;});
  return {...D,own,n,ly:1,assets:rows.length,fleet,multi:rows.filter(r=>r.n>1).length,rows,comp:Object.entries(cm).sort((a,b)=>b[1]-a[1]).map(([c,v])=>[COMP[c][0],v,COMP[c][1]]),rep:`<b>${rows.length} ativos</b>, uma falha cada`,by:[[own,n,fleet]],why};};
const OWN={um:forOwner('Frota própria',16,[{ic:'calendar-blank',t:'<b>1</b> das 2 quebrou com a preventiva de freio vencida',lk:'Ver o ativo'}]),sem:forOwner('Agregado João Batista',2,[])};
const fk=v=>v.toLocaleString('pt-BR')+' km';
const FEW=20;

const notice=(d)=>d.n<FEW?`<div class="nt p few sb">${I('warning','s14')}<span title="O número pode mudar com mais falhas"><b>Só ${d.n} ${d.n===1?'falha':'falhas'} até agora.</b> A comparação por grupo aparece a partir de ${FEW} falhas</span></div>`:'';
const vs=d=>{const diff=d.n-d.ly;return `${diff>0?diff+' a mais':diff<0?(-diff)+' a menos':'o mesmo número'} que no mesmo período de 2025`;};
const bigNum=(d,ph)=>ph?`<div class="pml"><div class="pbig"><span class="pbn">Falhas de freio, ${d.days}</span><div class="pbv"><b>${d.n}</b></div><span class="mcj d">${sx('d',vs(d),'trend-up')}</span></div><div class="pbx"><b>${d.assets}</b> dos ${d.fleet} ativos tiveram falha de freio</div></div>`
  :`<div class="mrow2 two"><div class="mc"><span class="mcn">Falhas de freio, ${d.days}</span><div class="mcv"><span class="mvn"><b>${d.n}</b></span></div><span class="mcj d"><span class="sx d" title="Mesmo período de 2025: ${d.ly}">${I('trend-up','s14')}<span><b>${d.n-d.ly} a mais</b> que no mesmo período de 2025</span></span></span></div><div class="mc"><span class="mcn">Ativos com falha de freio</span><div class="mcv"><span class="mvn"><b>${d.assets}</b><span class="u">de ${d.fleet}</span></span></div><span class="mcj m">${sx('m',d.multi?`${d.multi} com mais de uma falha`:'Nenhum com mais de uma falha')}</span></div></div>`;

/* where it concentrates: the components add up to the failures; repeat is the same asset and system again within 30 days */
const concBars=d=>{const mx=Math.max(...d.comp.map(c=>c[1]));return `<div class="fd-bars">${d.comp.map((c,i)=>`<div class="fd-br ${i===0?'on':''} ${c[2]?'nd':''}"><span class="l">${c[0]}${c[2]?`<span class="fd-i" data-tip="${c[2]}">${I('info','s14')}</span>`:''}</span><span class="t"><i style="width:${(c[1]/mx*100).toFixed(1)}%"></i></span><b class="v">${c[1]}</b></div>`).join('')}</div>`;};
const conc=(d,ph)=>card('Onde concentra',`${concBars(d)}<p class="fd-rep">${I('arrows-clockwise','s14')}<span>${d.rep.split(' · ')[0]}</span></p>`,{sub:`Falhas de freio por componente, somam ${d.n}`});
/* why it failed: up to three facts, each only when its data exists; the brand comparison waits for the first-signal threshold */
const why=(d,ph)=>!d.why.length?'':card('Por que o freio falhou',`<div class="fd-why ${ph?'ph':''}">${d.why.map(w=>`<div class="fd-wy"><span class="fd-wi">${I(w.ic,'s16')}</span><div class="fd-wt"><span>${w.t}</span>${w.s?`<span class="mut">${w.s}</span>`:''}</div>${w.lk?lk(w.lk):''}</div>`).join('')}</div>`,{});
/* who: share of the failures against share of the assets, one scale */
const byWho=(d,ph)=>{const tot=d.by.reduce((a,b)=>a+b[1],0),pct=v=>Math.round(v*100);
  const rows=d.by.map(b=>{const f=b[1]/tot,a=b[2]/d.fleet;return `<div class="fd-wr ${d.n>=FEW&&f>a*1.5?'hot':''}"><span class="l">${b[0]}</span><span class="t"><i style="width:${(f*100).toFixed(1)}%"></i><em style="left:${(a*100).toFixed(1)}%" title="${pct(a)}% dos ativos"></em></span><span class="v"><b>${b[1]} falhas</b><span>${pct(f)}% das falhas, ${pct(a)}% dos ativos</span></span></div>`;}).join('');
  const say=d.n<FEW?`<p class="fd-say mut">A comparação por grupo aparece a partir de ${FEW} falhas. Hoje são ${d.n}</p>`:`<p class="fd-say">A <b>Transportadora Rota Sul</b> tem 18% dos ativos e 45% das falhas de freio</p>`;
  return card(`Falhas por <span class="fd-ts">transportadora${I('caret-down','s12')}</span>`,`${say}<div class="fd-who ${ph?'ph':''}">${rows}</div><div class="fd-key"><span><i class="g"></i>Parte das falhas</span>${d.n>=FEW?'<span><i class="b"></i>Mais falhas que a parte dos ativos</span>':''}<span><i class="r"></i>Parte dos ativos</span></div>`,{});};

/* A · the lean list: plate and model, the failures with component and repeat, the state now */
const failCell=r=>`<span class="fd-f"><b>${r.n} ${r.n>1?'falhas':'falha'}</b><span class="mut"> · ${r.c}</span></span>${r.rep?`<span class="fd-rp">${I('arrows-clockwise','s12')}${r.rep}</span>`:''}`;
const nowCell=r=>`<span class="fd-now">${sx(r.now[0],r.now[1],r.now[2])}${r.faltas?`<span class="lk fd-fl">Ver nas Faltas${I('caret-right','s12')}</span>`:''}</span>`;
const listA=(d,ph,o={})=>{const rows=d.rows;
  const more=o.pag?`<div class="fd-more">${I('circle-notch','s14')}Carregando mais ativos…</div>`:'';
  if(ph) return `<div class="fd-sec">Os ${d.assets} ativos com falha de freio</div><div class="flpl flplp">${rows.map(r=>`<div class="flpr clk"><div class="flpt"><span class="plt">${r.pl}</span><b class="flpm">${r.n} ${r.n>1?'falhas':'falha'}</b></div><div class="flps"><span class="mut">${r.m} · ${r.c}</span>${r.rep?`<span class="fd-rp">${I('arrows-clockwise','s12')}${r.rep}</span>`:''}<span>${nowCell(r)}</span></div>${I('caret-right','s16')}</div>`).join('')}</div>${more}`;
  return card(`Os ${d.assets} ativos com falha de freio`,`<table class="tbl fltbl fd-tbl"><thead><tr><th>Ativo</th><th>Falhas de freio</th><th>Agora</th><th class="r flcar"></th></tr></thead><tbody>${rows.map(r=>`<tr class="clk"><td><span class="fd-at"><span class="plt">${r.pl}</span><span class="mut">${r.m} · ${r.t}</span></span></td><td>${failCell(r)}</td><td>${nowCell(r)}</td><td class="r flcar">${I('caret-right','s14')}</td></tr>`).join('')}</tbody></table>${more}`,{right:`<span class="tbl-l">${I('download-simple','s14')}Exportar planilha</span>`});};
const REL=[['Confiabilidade','Km entre falhas por sistema e por ano de fabricação'],['Peças e estoque','Lona de freio abaixo do mínimo em Três Lagoas'],['Idade e renovação','Cavalos acima de 8 anos e as falhas deles']];
const rel=ph=>ph?`<div class="pqsec"><b class="pgh">Análises relacionadas</b><div class="pqscroll">${REL.map(r=>`<div class="qcard rq"><span class="qn">${r[0]}</span><b>${r[1]}</b>${I('caret-right','s16')}</div>`).join('')}</div></div>`
  :`<div class="relsec"><div class="ath"><h3>Análises relacionadas</h3></div><div class="relc">${REL.map(r=>`<div class="rcard fd-rc"><span class="qn">${r[0]}</span><b>${r[1]}</b>${I('caret-right','s16')}</div>`).join('')}</div></div>`;
const pageA=(d,ph,o={})=>{const groups=d.by.length>1,body=`${notice(d)}${bigNum(d,ph)}${ph?conc(d,1)+(groups?byWho(d,1):''):groups?`<div class="flpair fd-pair">${conc(d)}${byWho(d)}</div>`:conc(d)}${why(d,ph)}${listA(d,ph,o)}${rel(ph)}`;
  return ph?phw(`${head(1,{own:d.own})}${body}`):ws(`${head(0,{per:d.per,own:d.own})}${body}`);};

/* B · one summary strip, then a richer sortable list */
const strip=(d,ph)=>`<div class="isl p fd-strip ${ph?'ph':''}"><div class="fd-sn"><span class="mcn">Falhas de freio, ${d.days}</span><b>${d.n}</b><span class="sx d">${I('trend-up','s14')}<span><b>${d.n-d.ly} a mais</b> que no mesmo período de 2025</span></span></div><div class="fd-ss"><p><b>Lona de freio</b> em ${d.comp[0][1]} das ${d.n} falhas</p><p class="mut">${d.rep.replace(/<\/?b>/g,'')}</p></div></div>`;
const kmBar=(r,d)=>{const mx=45000,p=v=>(v/mx*100).toFixed(1);return `<span class="fd-km"><span class="t"><i style="width:${p(r.km)}%"></i><em style="left:${p(d.fleetKm)}%"></em></span><b>${fk(r.km)}</b></span>`;};
const SORTS=[['Ativo'],['Transportadora'],['Falhas de freio',1],['Voltou'],['Km entre falhas de freio, 12 meses'],['Agora']];
const listB=(d,ph,o={})=>{const more=o.pag?`<div class="fd-more">${I('circle-notch','s14')}Carregando mais ativos…</div>`:'';
  if(ph) return `<div class="fd-sec fd-sorts"><span>Os ${d.assets} ativos</span><span class="fd-sort">Mais falhas primeiro${I('caret-down','s12')}</span></div><div class="fd-cards">${d.rows.map(r=>`<div class="fd-cd"><div class="a"><span class="plt">${r.pl}</span><b>${r.n} ${r.n>1?'falhas':'falha'}</b></div><span class="mut">${r.m} · ${r.t}</span><span>${r.c}</span>${r.rep?`<span class="fd-rp">${I('arrows-clockwise','s12')}${r.rep}</span>`:''}<div class="k"><span class="mut">Km entre falhas de freio</span>${kmBar(r,d)}</div>${nowCell(r)}</div>`).join('')}</div><p class="fd-kmk mut"><i></i>Frota: ${fk(d.fleetKm)} entre falhas de freio em 12 meses</p>${more}`;
  return card(`Os ${d.assets} ativos com falha de freio`,`<table class="tbl fltbl fd-tbl fd-tb"><thead><tr>${SORTS.map(s=>`<th class="srt ${s[1]?'on':''}">${s[0]}${s[1]?I('arrow-down','s12'):''}</th>`).join('')}<th class="flcar"></th></tr></thead><tbody>${d.rows.map(r=>`<tr class="clk"><td><span class="fd-at"><span class="plt">${r.pl}</span><span class="mut">${r.m}</span></span></td><td class="mut">${r.t}</td><td><span class="fd-f"><b>${r.n}</b><span class="mut"> · ${r.c}</span></span></td><td>${r.rep?`<span class="fd-rp">${I('arrows-clockwise','s12')}${r.rep}</span>`:'<span class="mut">Não</span>'}</td><td>${kmBar(r,d)}</td><td>${nowCell(r)}</td><td class="r flcar">${I('caret-right','s14')}</td></tr>`).join('')}</tbody></table><p class="fd-kmk mut"><i></i>Frota: ${fk(d.fleetKm)} entre falhas de freio em 12 meses</p>${more}`,{right:`<span class="tbl-l">${I('download-simple','s14')}Exportar planilha</span>`});};
const pageB=(d,ph,o={})=>{const body=`${notice(d)}${strip(d,ph)}${listB(d,ph,o)}${rel(ph)}`;return ph?phw(`${head(1)}${body}`):ws(`${head(0,{per:d.per})}${body}`);};

/* today: the register-like table of the product */
const hoje=(ph)=>{const R=[['RKE7C31','Cavalo 2016',2,'15/12','Parado','Transportadora Rota Sul · Três Lagoas'],['RTS2B40','Cavalo 2017',2,'11/12','Rodando','Transportadora Rota Sul · Três Lagoas'],['JBA1C23','Cavalo 2015',1,'09/12','Rodando','Agregado João Batista · Ribas do Rio Pardo'],['CVL3A11','Cavalo 2015',1,'06/12','Rodando','Frota própria · Três Lagoas'],['JBA2D45','Carreta 2014',1,'04/12','Rodando','Agregado João Batista · Ribas do Rio Pardo'],['CVL2B07','Cavalo 2016',1,'02/12','Em manutenção','Frota própria · Inocência']];
  if(ph) return phw(`${head(1)}<div class="flpl flplp">${R.map(r=>`<div class="flpr clk"><div class="flpt"><span class="plt">${r[0]}</span><b class="flpm">${r[2]} ${r[2]>1?'falhas':'falha'}</b></div><div class="flps"><span class="mut">${r[5]}</span></div>${I('caret-right','s16')}</div>`).join('')}</div>`);
  return ws(`${head(0)}<div class="isl p flrc"><table class="tbl fltbl"><thead><tr><th>Ativo</th><th>Falhas, 1 a 17 de dezembro</th><th>Última falha</th><th>Agora</th><th>Transportadora e unidade</th></tr></thead><tbody>${R.map(r=>`<tr class="clk"><td><span class="flat1"><span class="plt">${r[0]}</span><span class="mut">${r[1]}</span></span></td><td><div class="flbr"><span>${r[2]}</span><i><b style="width:${r[2]/2*100}%"></b></i></div></td><td>${r[3]}</td><td>${r[4]}</td><td class="mut">${r[5]}</td></tr>`).join('')}</tbody></table></div>`);};

/* every state of each direction */
const skel=(ph,dir)=>{const blk=`<div class="isl p">${sk('40%',16)}<div style="height:12px"></div>${sk('100%',22,6)}<div style="height:8px"></div>${sk('100%',22,6)}<div style="height:8px"></div>${sk('70%',22,6)}</div>`;
  const rows=`<div class="isl p">${[0,1,2,3,4].map(()=>`<div style="display:flex;gap:16px;align-items:center;padding:10px 0">${sk(90,24,7)}${sk('30%',14)}${sk('20%',14)}</div>`).join('')}</div>`;
  const top=dir==='a'?(ph?sk('100%',110,16)+blk+blk:`<div class="mrow2 two"><div class="mc">${sk(160,14)}${sk(80,34)}${sk(200,12)}</div><div class="mc">${sk(160,14)}${sk(80,34)}${sk(200,12)}</div></div><div class="flpair fd-pair">${blk}${blk}</div>`):`<div class="isl p">${sk(220,14)}<div style="height:8px"></div>${sk(60,34)}<div style="height:8px"></div>${sk('60%',14)}</div>`;
  return ph?phw(`${head(1)}${top}${rows}`):ws(`${head(0)}${top}${rows}`);};
const empty=(ph,k)=>{const E={vazio:['check-circle','Nenhuma falha de freio registrada no período','As falhas vêm das OS corretivas com o sistema Freio',''],
  semres:['magnifying-glass','Nenhuma falha de freio em Selvíria neste período','As 8 falhas de freio do período foram nas outras unidades','<span class="btn grey sm">Ver todas as unidades</span>'],
  erro:['cloud-x','Não deu para carregar as falhas agora','Tente de novo em instantes, com os mesmos filtros','<span class="btn sm">Tentar de novo</span>'],
  perm:['lock-simple','Você não vê os indicadores de Ativos','Peça a permissão Ver indicadores a quem administra a empresa','']}[k];
  const b=`<div class="isl tall fd-empty"><span class="fd-ei">${I(E[0],'s24')}</span><b>${E[1]}</b><span class="mut">${E[2]}</span>${E[3]}</div>`;
  return ph?phw(`${head(1)}${b}`):ws(`${head(0,{extra:k==='semres'?['base']:[]})}${b}`);};

FX.bind({fd:(st,dev)=>{const ph=dev==='phone';
  if(st==='hoje') return MK+hoje(ph);
  const [dir,k]=st.split('-');const page=dir==='b'?pageB:pageA;
  if(!k) return MK+page(D,ph);
  if(k==='pag') return MK+page(Y,ph,{pag:1});
  if(OWN[k]) return MK+page(OWN[k],ph);
  if(k==='load') return MK+skel(ph,dir);
  return MK+empty(ph,k);}});
})();
