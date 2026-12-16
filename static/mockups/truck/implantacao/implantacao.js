/* implantacao mockup: onboarding a big operation. Dashboard, spreadsheet import, SAP integration levels and the gate completing missing data */
(function(){
const I=(n,c='s16')=>FX.ic(n,c);
const plt=p=>`<span class="plt">${p}</span>`;
const sk=(w,h,r)=>`<span class="skl" style="width:${typeof w==='number'?w+'px':w};height:${h}px;${r?`border-radius:${r}px`:''}"></span>`;
const ws=(inner,o={})=>`<div class="ws" style="${o.h?'height:100%':''}">${inner}</div>`;
const dlg=o=>`<div class="ovl"><div class="dlg" style="${o.w?`width:min(${o.w}px,100%)`:''}"><div class="h"><h3>${o.t}</h3>${o.p?`<p>${o.p}</p>`:''}<span class="x">${I('x')}</span></div><div class="b">${o.b}</div><div class="f">${o.cons?`<span class="cons">${I('info')}${o.cons}</span>`:''}${o.f}</div></div></div>`;
const btn=(t,c='',i)=>`<span class="btn ${c}">${i?I(i):''}${t}</span>`;
const ST={ok:['check-circle','Pronto'],go:['arrows-clockwise','Facter importando'],you:['hourglass-medium','Com a sua equipe'],off:['clock','Depois'],bad:['warning','Atrasada']};
const st=(k,label)=>`<span class="sx ${k==='you'?'wait':k==='bad'?'bad':k}">${I(ST[k][0])}${label||ST[k][1]}</span>`;

/* ---------- 1 · painel ---------- */
const AREAS={
  start:[
    ['truck-trailer','Frota','Equipamentos do SAP','go','Facter importando',['231','linhas recebidas'],35],
    ['users-three','Pessoas e turnos','Planilha do RH com matrícula','you','Falta a planilha',null,0],
    ['package','Peças e saldo','Materiais do SAP e último inventário','you','Falta a planilha',null,0],
    ['tire','Pneus','Planilha de pneus com número de fogo','off','Depois da frota',null,0],
    ['clipboard-text','Checklists','Questionários que usam hoje','off','Depois das pessoas',null,0],
    ['plugs-connected','Integração com o SAP','Escolher o nível com a TI','you','Conversa com a TI',null,0],
  ],
  mid:[
    ['truck-trailer','Frota','Equipamentos do SAP','ok','Pronto',['215 veículos','38 conjuntos'],100],
    ['users-three','Pessoas e turnos','Planilha do RH com matrícula','ok','Pronto',['86 pessoas','3 turnos'],100],
    ['package','Peças e saldo','Materiais do SAP e último inventário','go','Facter importando',['3.104 de 3.420','316 sem saldo'],91],
    ['tire','Pneus','Planilha de pneus com número de fogo','you','Decidir 41 pneus',['1.829 pneus','41 com fogo repetido'],96],
    ['clipboard-text','Checklists','Questionários que usam hoje','go','Facter montando',['8 de 12','modelos'],67],
    ['plugs-connected','Integração com o SAP','Nível por arquivo','ok','Ligada',['6h e 18h','troca diária'],100],
  ],
};
AREAS.late=AREAS.start.map(a=>a[1]==='Pessoas e turnos'?[a[0],a[1],a[2],'bad','Atrasada 4 dias',['Trava','crachás e checklists'],0]:a[1]==='Frota'?[a[0],a[1],a[2],'ok','Pronto',['215 veículos','38 conjuntos'],100]:a);
AREAS.pneus=AREAS.mid;
AREAS.done=AREAS.mid.map(a=>{const d={'Peças e saldo':['3.420 peças','R$ 1,84 mi em estoque'],'Pneus':['1.870 pneus','412 montados'],'Checklists':['12 modelos','4 aposentados']}[a[1]];return d?[a[0],a[1],a[2],'ok','Pronto',d,100]:a;});

function areaRow([icon,t,src,k,label,nums,pct]){
  const tone={ok:'s',go:'',you:'w',off:'m',bad:'d'}[k];
  return `<div class="ar"><span class="ib ${tone}">${I(icon,'s18')}</span><div class="tx"><b>${t}</b><span>${I('file-xls','s14')}${src}</span></div>
    <div style="display:flex;flex-direction:column;gap:6px">${st(k,label)}${k==='off'?'':`<span class="prog ${k==='ok'?'ok':k==='you'?'w':''}"><i style="width:${pct}%"></i></span>`}</div>
    <div class="nums">${nums?`<b>${nums[0]}</b><span>${nums[1]}</span>`:'<span>Nada ainda</span>'}</div>
</div>`;
}
function painel(s){
  if(s==='loading') return ws(`<div class="sum">${sk(150,40)}${sk(120,36)}${sk(120,36)}${sk(120,36)}</div><div class="two wide"><div class="isl list" style="padding:16px;gap:16px;display:flex;flex-direction:column">${[1,2,3,4,5,6].map(()=>`<div style="display:flex;gap:16px;align-items:center">${sk(44,44,12)}${sk('100%',44)}${sk(140,44)}</div>`).join('')}</div><div class="isl" style="padding:16px;display:flex;flex-direction:column;gap:14px">${sk('60%',22)}${sk('100%',60)}${sk('100%',60)}${sk('100%',60)}</div></div>`,{h:1});
  if(s==='erro') return ws(`<div class="isl" style="flex:1;display:flex">${FX.empty({icon:'wifi-slash',title:'Não deu para carregar a implantação',hint:'Confira a conexão e tente de novo.',action:'<span class="btn soft">Tentar de novo</span>',canvas:1})}</div>`,{h:1});
  const areas=AREAS[s==='soltou'?'start':s]||AREAS.mid, ready=areas.filter(a=>a[3]==='ok').length;
  const date={start:'18/01',mid:'18/01',late:'25/01',pneus:'18/01',done:'Segunda, 18/01'}[s]||'18/01';
  const withYou={start:3,soltou:3,mid:2,late:3,pneus:2,done:0}[s]??2;
  const sum=`<div class="sum"><div class="big"><b>${ready} de 6</b><span>áreas prontas</span></div>
    <div class="m"><span class="l">Começa a usar</span><span class="v ${s==='late'?'late':''}">${date}</span></div>
    <div class="m"><span class="l">Com a sua equipe</span><span class="v ${withYou?'late':''}">${withYou||'Nada'}</span></div>
    <div class="m"><span class="l">Itens importados</span><span class="v">${{start:'0',soltou:'0',mid:'5.338',late:'253',pneus:'5.338',done:'5.682'}[s]||'5.338'}</span></div>
    <div class="tools">${btn('Baixar o que ficou de fora','grey sm','download-simple')}</div></div>`;
  const late=s==='late'?`<div class="nt w">${I('warning')}<span><b>A planilha do RH devia ter chegado em 05/01.</b> Sem ela, os crachás e os checklists não começam, e o início passa de 18/01 para 25/01.</span><span class="a">Avisar o RH</span></div>`:'';
  const doneBanner=s==='done'?`<div class="nt s">${I('check-circle')}<span><b>Tudo pronto. A oficina começa a usar segunda, 18/01.</b> O que ficou de fora de cada área está na planilha de pendências. Nada se perdeu.</span><span class="a">Ver o plano da primeira semana</span></div>`:'';
  const todo={
    start:[['users-three','Importar a planilha do RH','Nome, matrícula, cargo e turno, do jeito que está. Até 05/01.','Importar'],['package','Importar materiais e o último inventário','A exportação de materiais do SAP e a contagem mais recente. Até 08/01.','Importar'],['plugs-connected','Marcar 1 hora com a TI','Para escolher o nível da integração com o SAP.','Marcar']],
    late:[['users-three','Importar a planilha do RH','Atrasada 4 dias. Trava os crachás e os checklists.','Importar'],['package','Importar materiais e o último inventário','Até 08/01.','Importar'],['plugs-connected','Marcar 1 hora com a TI','Para escolher o nível da integração.','Marcar']],
    mid:[['tire','Decidir 41 pneus com número de fogo repetido','O mesmo número em dois pneus. Escolha qual fica com ele.','Resolver'],['package','Olhar 316 peças sem saldo','Estão no SAP e não no inventário. Entram com saldo zero se ninguém decidir até 08/01.','Ver']],
  }[['pneus','area','inicio'].includes(s)?'mid':s==='soltou'?'start':s]||[];
  const plan=[
    {i:'truck-trailer',t:'Frota e conjuntos',s:'Planilha do SAP',h:'21/12',c:s==='start'?'now':'done'},
    {i:'users-three',t:'Pessoas, turnos e crachás',s:s==='late'?'Esperando a planilha do RH':'Crachás com QR impressos',h:s==='late'?'atrasada':'05/01',c:s==='start'?'next':s==='late'?'lt':'done'},
    {i:'package',t:'Peças, saldo e pneus',s:'Facter importando',h:'08/01',c:['start','late'].includes(s)?'next':s==='done'?'done':'now'},
    {i:'graduation-cap',t:'Treino de 30 min por turno',s:'No tablet da oficina',h:s==='late'?'18/01':'11/01',c:s==='done'?'done':'next'},
    {i:'flag-checkered',t:'A oficina começa a usar',s:'O sistema de hoje fica só para consulta',h:date.replace('Segunda, ',''),c:'next'},
  ];
  const right=`<div class="stk"><div class="isl"><div class="lh"><h3>Com a sua equipe</h3>${todo.length?`<span class="n">${todo.length}</span>`:''}</div><div class="pad">${todo.length?todo.map(([i,t,d,a])=>`<div class="todo"><span class="ib w">${I(i)}</span><div class="tx"><b>${t}</b><span>${d}</span></div>${a==='Importar'?'':btn(a,'soft sm')}</div>`).join(''):`<div class="todo"><span class="ib s">${I('check-circle')}</span><div class="tx"><b>Nada pendente com a sua equipe</b><span>Cada pendência foi resolvida ou decidida.</span></div></div>`}</div></div>
    <div class="isl p"><div class="sh">Até a oficina começar</div><ol class="tl">${plan.map(p=>`<li class="${p.c}"><span class="dt">${I(p.i,'s14')}</span><div><b>${p.t}</b><span class="s">${p.s}</span></div><span class="t">${p.h}</span></li>`).join('')}</ol></div></div>`;
  const AREA_STATES=[['you','Com a sua equipe','Manda a planilha'],['go','Com a Facter','Importa e confere'],['ok','Pronta','Tudo conferido'],['off','Depois','Entra depois do início']];
  const adjust=s==='area'?dlg({t:'Peças e saldo',w:560,
    b:`<div class="fld"><label>Com quem está</label><div class="tiles">${AREA_STATES.map(([k,t,d])=>`<div class="tile ${k==='go'?'on':''}"><span class="ib ${{ok:'s',go:'',you:'w',off:'m'}[k]}">${I(ST[k][0])}</span><div class="tx"><b>${t}</b><span>${d}</span></div><span class="rad"></span></div>`).join('')}</div></div>
      <div class="fld"><label>Até quando</label><span class="inp">${I('calendar','s16')}<span>08/01/2027</span></span></div>`,
    f:`${btn('Cancelar','grey')}${btn('Salvar')}`}):'';
  const start=s==='inicio'?dlg({t:'Quando a oficina começa a usar?',w:480,
    b:`<div class="fld"><label>Começa a usar</label><span class="inp focus">${I('calendar','s16')}<span>06/01/2027</span></span></div>
      <div class="nt w">${I('warning')}<span>Peças e saldo vai até 08/01, depois desta data.</span></div>`,
    f:`${btn('Cancelar','grey')}${btn('Salvar')}`}):'';
  const tires=s==='pneus'?dlg({t:'Qual pneu fica com o número 0418?',p:'Os dois vieram com o mesmo número de fogo. O outro entra sem número e a portaria pede na próxima passagem.',w:640,
    b:`<div class="cmp2">${[['Michelin X Multi Z 295/80','Eixo 2 · esquerdo','CJ-022 · 1º reboque','2ª vida','on'],['Michelin X Multi Z 295/80','Estoque · prateleira P-04','Sem veículo','Novo','']].map(([m,p,v,l,on])=>`<div class="tile ${on}"><div class="wf"><span class="ib ${on?'':'m'}">${I('tire')}</span><div class="tx"><b>${m}</b></div><span class="rad"></span></div><div class="kvl"><div><span>Onde está</span><b>${p}</b></div><div><span>Conjunto</span><b>${v}</b></div><div><span>Vida</span><b>${l}</b></div><div><span>Linha da planilha</span><b>${on?'214':'1.377'}</b></div></div></div>`).join('')}</div>
      <div class="nt p">${I('info')}<span>Faltam 40 pares. Escolher o que está montado resolve 33 de uma vez.</span><span class="a">Escolher os montados</span></div>`,
    f:`${btn('Pular','grey')}${btn('Confirmar e ir para o próximo')}`}):'';
  const FILES=[['equipamentos_frota_dez.xlsx','231 linhas','truck-trailer','Frota','ok'],['rh_turnos_dez.xlsx','86 linhas','users-three','Pessoas e turnos','ok'],['inventario_nov.xlsx','3.420 linhas','','','?']];
  const files=s==='soltou'?`<div class="isl list"><div class="lh"><h3>Planilhas soltas agora</h3><span class="n">3</span></div>${FILES.map(([n,l,i,a,k])=>`<div class="fr"><span class="ib s">${I('file-xls','s18')}</span><div class="tx"><b>${n}</b><span>${l}</span></div>${k==='ok'?`<span class="area">${I(i,'s14')}${a}</span>${btn('Conferir','','arrow-right')}`:`<span class="area unk">${I('warning','s14')}Não reconhecemos</span><span class="pick need"><span>Escolher a área</span>${I('caret-down','s14')}</span>`}</div>`).join('')}</div>`:'';
  const drop=s==='done'?'':`<div class="dropbar"><span class="ib s">${I('file-xls','s24')}</span><div class="tx"><b>Solte aqui as planilhas da implantação</b><span>Frota, RH, materiais, pneus: várias de uma vez. O Truck vê pelas colunas de que área é cada uma.</span></div>${btn('Escolher arquivos','soft','upload-simple')}</div>`;
  return ws(`${sum}${late}${doneBanner}${drop}${files}<div class="two wide"><div class="isl list"><div class="lh"><h3>Áreas</h3><span class="c">de onde vem cada dado</span></div>${areas.map(areaRow).join('')}</div>${right}</div>${tires}${adjust}${start}`,{h:1});
}

/* ---------- 1a · how one gets there: a strip on the home while the implantation is open ---------- */
function inicio(){return ws(`<div class="hstrip"><span class="ib">${I('flag-checkered')}</span><div class="tx"><b>Implantação: 3 de 6 áreas prontas</b><span>A oficina começa a usar em 18/01 · 2 com a sua equipe</span></div>${btn('Ver implantação','soft sm','arrow-right')}</div><div class="hrest">O resto do Início continua como hoje</div>`,{h:1});}

/* ---------- 2 · importar ---------- */
const steps=on=>`<div class="steps">${['Colunas','Prévia','Resultado'].map((t,i)=>`<span class="s ${i+1===on?'on':i+1<on?'done':''}"><i>${i+1<on?I('check','s12'):i+1}</i>${t}</span>`).join('<span class="ln"></span>')}</div>`;
const fileb=(on,name='equipamentos_frota_dez.xlsx',sub='231 linhas · 14 colunas · enviada por Marcos Prado hoje às 9:12')=>`<div class="fileb"><span class="ib s lg">${I('file-xls','s24')}</span><div class="tx"><b>${name}</b><span>${sub}</span></div>${steps(on)}</div>`;
const MAP=[
  ['Equipamento','10004512','Código no SAP','auto',1],
  ['Placa','QRT4B22','Placa','auto'],
  ['Nº identif. técnica','F-0812','Número de frota','auto'],
  ['Denominação','CAVALO SCANIA R450 6X4','Tipo, marca e modelo','auto'],
  ['Nº série fabricante','9BSR6X400N3912845','Chassi','auto'],
  ['Ano construção','2022','Ano de fabricação','auto'],
  ['Local instalação','IMP-FL-CJ-022','Conjunto','auto'],
  ['Centro de custo','4100-OFICINA','Centro de custo','auto'],
  ['Status sistema','ATIV','Não importar','off'],
];
const MAP_UNK=[
  ['FROTA','812','Número de frota','auto'],
  ['PLACA CAVALO','QRT4B22','Placa','auto'],
  ['CARRETA 1','PTJ0559','Escolha o campo','need'],
  ['CARRETA 2','PTJ0458','Escolha o campo','need'],
  ['MODELO','R450','Escolha o campo','need'],
  ['OBS','trocar lona sexta','Não importar','off'],
];
function mapRows(rows){return `<div class="mp h"><span>Coluna da planilha</span><span>Exemplo</span><span></span><span>Vai para</span></div>${rows.map(([c,ex,to,k,key])=>`<div class="mp"><span class="cn">${c}${key?`<span class="k">${I('key','s12')}chave da integração</span>`:''}</span><span class="ex">${ex}</span><span class="ar2">${I('arrow-right','s14')}</span><span class="pick ${k}"><span>${to}</span>${I('caret-down','s14')}</span></div>`).join('')}`;}
const vid=(p,n)=>{const m=/^(SAP|Frota) (.+)$/.exec(p);const v=m?m[2]:p;const k=m?(m[1]==='SAP'?'Código SAP · ':'Frota · '):'';return `<span class="vid">${v}<small>${k}linha ${n}</small></span>`;};
const LOOK=[
  ['42','QRT4B22','Placa repetida','Também na linha 118, com outro chassi','Comparar'],
  ['77','SAP 10004530','Sem placa e sem número de frota','Denominação: CARRETA FLORESTAL RANDON','Completar'],
  ['103','SRK9H46','Ano 1900','Provável campo vazio no SAP','Corrigir ano'],
  ['151','PTJ0559','Conjunto com 4 carretas','IMP-FL-CJ-031 tem o cavalo e 4 reboques','Ver conjunto'],
  ['188','Frota EMP-0034','Empilhadeira','Não é veículo de estrada. Fica de fora?','Decidir'],
];
function imp(s){
  if(s==='pick') return ws(`<div class="dropbig"><span class="ib s">${I('file-xls','s32')}</span><h3>Arraste aqui o Excel da frota</h3><p>Ou escolha o arquivo no computador. Serve .xlsx ou .csv, do jeito que sai do sistema.</p>${btn('Escolher arquivo','','upload-simple')}
    <div class="which">${I('info','s16')}<span><b>Qual planilha?</b> A lista de equipamentos exportada do SAP, com todas as colunas. Se a frota está numa planilha de vocês, serve também: na próxima tela você diz o que é cada coluna.</span></div></div>`,{h:1});
  if(s==='bad') return ws(`${fileb(1,'frota (1).xlsx','Enviada por Marcos Prado hoje às 9:40')}<div class="isl" style="flex:1;display:flex">${FX.empty({icon:'file-x',title:'Não deu para abrir este arquivo',hint:'Ele está protegido por senha. Salve sem senha, ou exporte de novo do SAP em Excel ou CSV.',action:'<span class="btn soft">Escolher outro arquivo</span>',canvas:1})}</div>`,{h:1});
  if(s==='map'||s==='unknown'){
    const unk=s==='unknown';
    const need=unk?[['ok','Placa ou número de frota','As 140 linhas têm os dois'],['w','Carretas na mesma linha','Ligue CARRETA 1 e CARRETA 2 a "Reboque do conjunto": o Truck monta o conjunto'],['w','Tipo do veículo','Sem a Denominação, escolha o padrão: Cavalo para a placa principal'],['m','Este arranjo fica salvo','Na próxima planilha igual, as colunas já vêm ligadas']]
      :[['ok','Placa ou número de frota','As 231 linhas têm um dos dois'],['ok','Tipo do veículo','Tirado da Denominação: cavalo, carreta, dolly'],['ok','Conjunto','O Local de instalação junta o cavalo e as carretas'],['w','Implemento','Não está na planilha. Entra o padrão da empresa: Florestal']];
    return ws(`${unk?fileb(1,'controle_frota_2026.xlsx','140 linhas · 6 colunas · enviada por Marcos Prado hoje às 9:30'):fileb(1)}
      ${unk?`<div class="nt w">${I('warning')}<span><b>Não reconhecemos esta planilha.</b> Ligamos o que deu pelo nome da coluna. Escolha o campo das outras três.</span></div>`:`<div class="nt p">${I('sparkle')}<span><b>É a exportação de equipamentos do SAP.</b> As colunas já vêm ligadas. Confira e troque o que não estiver certo.</span></div>`}
      <div class="two wide"><div class="isl list">${mapRows(unk?MAP_UNK:MAP)}</div>
      <div class="stk"><div class="isl"><div class="lh"><h3>O que o Truck precisa</h3></div><div class="pad">${need.map(([t,b,d])=>`<div class="todo"><span class="ib ${t==='ok'?'s':t==='w'?'w':'m'}">${I(t==='ok'?'check-circle':t==='w'?'warning':'bookmark-simple')}</span><div class="tx"><b>${b}</b><span>${d}</span></div></div>`).join('')}</div></div>
      ${unk?'':`<div class="isl p"><div class="sh">${I('lock-simple')}Placa e chassi ficam com o SAP</div><span class="sm mut">Com a integração ligada, mudam só no SAP e chegam sozinhos ao Truck.</span></div>`}
      <div class="isl p" style="display:flex;align-items:center;gap:10px"><span class="sm mut" style="flex:1">Nada é gravado antes da prévia.</span>${btn('Trocar arquivo','grey')}${btn(unk?'Ver prévia (3 colunas sem campo)':'Ver prévia','',unk?'':'arrow-right')}</div></div></div>`,{h:1});
  }
  if(s==='preview'||s==='fix'){
    const fix=s==='fix';
    const cnt=`<div class="cnt4"><div><span class="l">${I('check-circle','s14')}Prontos para entrar</span><span class="v">198</span><span class="h">veículos novos</span></div><div><span class="l">${I('arrows-clockwise','s14')}Já existem</span><span class="v">17</span><span class="h">atualizados pela chave do SAP</span></div><div class="on"><span class="l">${I('warning','s14')}Para decidir</span><span class="v late">9</span><span class="h">só entram depois</span></div><div><span class="l">${I('prohibit','s14')}Fora do escopo</span><span class="v mut">7</span><span class="h">equipamentos de oficina</span></div></div>`;
    const list=`<div class="isl list"><div class="lh"><h3>Para decidir</h3><span class="n">9</span><span class="lnk">${I('download-simple','s14')}Baixar planilha</span></div>
      ${LOOK.map((r,i)=>lr2(r,fix&&i===0)).join('')}
      <div class="more lnk">Ver as outras 4${I('caret-right','s12')}</div></div>`;
    const side=fix?`<div class="isl det"><div class="dh"><div class="t"><h2>${plt('QRT4B22')}<span>Placa repetida</span></h2><p>Linhas 42 e 118 da planilha</p></div><span class="x">${I('x')}</span></div><div class="db">
      <div class="cmp2">${[['Linha 42','10004512','9BSR6X400N3912845','Cavalo Scania R450','2022','IMP-FL-CJ-022','on'],['Linha 118','10007790','9BSR6X400N3988120','Cavalo Scania R450','2023','Sem local','']].map(([l,c,ch,m,y,loc,on])=>`<div class="tile ${on}"><div class="wf"><div class="tx"><b>${l}</b></div><span class="rad"></span></div><div class="kvl"><div><span>Código no SAP</span><b>${c}</b></div><div><span>Chassi</span><b class="${on?'':'dif'}">${ch}</b></div><div><span>Ano</span><b class="${on?'':'dif'}">${y}</b></div><div><span>Conjunto</span><b>${loc}</b></div></div></div>`).join('')}</div>
      <div class="nt p">${I('info')}<span>Chassis diferentes: são dois caminhões. Um dos dois está com a placa errada no SAP.</span></div>
      <div class="fld"><label>O que fazer com a linha 118</label><div class="tiles">${[['Entra sem placa, pelo chassi','A portaria pede a placa quando ele passar','on'],['Fica de fora','Vai para a planilha de pendências','']].map(([t,d,on])=>`<div class="tile ${on}"><div class="tx"><b>${t}</b><span>${d}</span></div><span class="rad"></span></div>`).join('')}</div></div>
      </div><div class="df"><span class="sp mut sm">Linha 42 entra como está</span>${btn('Decidir e ir para a próxima')}</div></div>`
      :`<div class="stk"><div class="isl"><div class="lh"><h3>Conjuntos montados</h3><span class="c">38 pelo Local de instalação, 1 para conferir</span></div><div class="setr">${[['CJ-022',['working','working','working']],['CJ-023',['working','working','working']],['CJ-024',['working','working']],['CJ-031',['working','working','working','working','working']],['CJ-035',['working','working','working']],['CJ-036',['working','working','working']]].map(([c,f])=>`<span class="${f.length>4?'chk':''}">${f.length>4?I('warning','s14'):''}<b>${c}</b>${FX.comp(f,16*f.length)}</span>`).join('')}<span class="mut">e mais 32</span></div></div>
        <div class="isl"><div class="lh"><h3>Corrigido sozinho</h3><span class="n">12</span></div><div class="pad"><div class="todo"><span class="ib s">${I('magic-wand')}</span><div class="tx"><b>Placa com traço e espaço</b><span>"QRT-4B22 " virou QRT4B22 em 9 linhas</span></div></div><div class="todo"><span class="ib s">${I('magic-wand')}</span><div class="tx"><b>Modelo em caixa alta</b><span>"CAVALO SCANIA R450 6X4" virou Cavalo · Scania R450 6x4 em 3 linhas</span></div></div></div></div>
        <div class="isl p" style="display:flex;align-items:center;gap:10px"><span class="sm mut" style="flex:1">As 9 ficam salvas para depois.</span>${btn('Voltar','grey')}${btn('Importar 215 veículos','','check')}</div></div>`;
    return ws(`${fileb(2)}${cnt}<div class="two wide">${list}${side}</div>`,{h:1});
  }
  if(s==='again') return ws(`${fileb(2,'pendencias_frota_corrigida.xlsx','9 linhas · a planilha de pendências que voltou corrigida')}
    <div class="cnt4 two"><div><span class="l">${I('check-circle','s14')}Prontos para entrar</span><span class="v">7</span><span class="h">eram pendências</span></div><div class="on"><span class="l">${I('warning','s14')}Para decidir</span><span class="v late">2</span><span class="h">continuam pendentes</span></div></div>
    <div class="nt s">${I('check-circle')}<span><b>Entra só o que faltava.</b> As linhas são conferidas pela chave do SAP e pelo chassi. O que já entrou da primeira vez não se repete.</span></div>
    <div class="isl list"><div class="lh"><h3>Continuam para decidir</h3><span class="n">2</span></div>${LOOK.slice(0,2).map(r=>lr2(r)).join('')}</div>
    <div class="isl p" style="display:flex;align-items:center;gap:10px"><span class="sm mut" style="flex:1">As 2 ficam salvas para depois.</span>${btn('Voltar','grey')}${btn('Importar 7 veículos','','check')}</div>`,{h:1});
  return ws(`${fileb(4)}
    <div class="nt s">${I('check-circle')}<span><b>215 veículos e 38 conjuntos importados.</b> Já estão em Veículos e Conjuntos, com o código do SAP guardado.</span><span class="a">Ver veículos</span></div>
    <div class="cnt4"><div><span class="l">Novos</span><span class="v">198</span></div><div><span class="l">Atualizados</span><span class="v">17</span></div><div><span class="l">Deixados de fora</span><span class="v late">9</span></div><div><span class="l">Fora do escopo</span><span class="v mut">7</span></div></div>
    <div class="isl"><div class="pad">
      <div class="todo"><span class="ib w">${I('file-xls')}</span><div class="tx"><b>Planilha com as 9 linhas deixadas de fora</b><span>Com o motivo em cada linha. Corrija e mande de novo: entra só o que faltava.</span></div>${btn('Baixar','soft sm','download-simple')}</div>
      <div class="todo"><span class="ib m">${I('arrow-counter-clockwise')}</span><div class="tx"><b>Desfazer esta importação</b><span>Até amanhã às 9:20, enquanto nenhum veículo tiver OS aberta.</span></div>${btn('Desfazer','grey sm')}</div>
      <div class="todo"><span class="ib">${I('scan')}</span><div class="tx"><b>O resto se completa na portaria</b><span>Quando um veículo sem implemento ou sem eixos passar, a portaria pede só o que falta.</span></div></div>
    </div></div>`,{h:1});
}

/* ---------- 2b · preview in two directions: A one column, B list and detail; the import action lives in a bar fixed at the bottom ---------- */
const PV={
  padrao:{cnt:[[198,'veículos novos'],[17,'atualizados pela chave do SAP'],[9,'só entram depois'],[7,'equipamentos de oficina']],rows:LOOK,more:4,sum:1,
    bar:{b:'Entram 215 veículos agora',s:'As 9 linhas para decidir ficam salvas para você resolver depois',p:'As 9 linhas para decidir ficam salvas',btns:[['Voltar','ol'],['Importar 215 veículos','','check']]}},
  zero:{cnt:[[207,'veículos novos'],[17,'atualizados pela chave do SAP'],[0,'nada travado'],[7,'equipamentos de oficina']],rows:[],more:0,sum:1,
    bar:{b:'Entram 224 veículos agora',s:'Todas as linhas da planilha entram como estão',btns:[['Voltar','ol'],['Importar 224 veículos','','check']]}},
  todas:{file:['controle_frota_2026.xlsx','140 linhas · 6 colunas · enviada por Marcos Prado hoje às 9:30'],cnt:[[0,'nenhum veículo novo'],[0,'nenhum encontrado'],[140,'todas as linhas'],[0,'nada de oficina']],
    rows:[['2','','Sem placa e sem número de frota','A coluna PLACA CAVALO ficou sem campo','Completar'],['3','','Sem placa e sem número de frota','A coluna PLACA CAVALO ficou sem campo','Completar'],['4','','Sem placa e sem número de frota','A coluna PLACA CAVALO ficou sem campo','Completar']],more:137,sum:0,
    note:`<div class="nt w">${I('warning')}<span><b>Nenhuma das 140 linhas tem placa ou número de frota.</b> Provavelmente a coluna da placa ficou sem campo.</span><span class="a">Voltar às colunas</span></div>`,
    bar:{b:'Nenhum veículo entra com estas colunas',s:'Ligue a coluna da placa e veja a prévia de novo',btns:[['Trocar arquivo','ol'],['Voltar às colunas','','arrow-left']]}},
  atualiza:{cnt:[[0,'nenhum veículo novo'],[231,'43 com alguma mudança'],[0,'nada travado'],[0,'nada de oficina']],rows:[],more:0,sum:0,upd:1,
    bar:{b:'Atualiza 43 veículos agora',s:'Os outros 188 já estão iguais no Truck',p:'Só mudam os campos que vieram diferentes',btns:[['Voltar','ol'],['Atualizar 43 veículos','','check']]}}};
const CNTL=[['check-circle','Prontos para entrar'],['arrows-clockwise','Já existem'],['warning','Para decidir'],['prohibit','Fora do escopo']];
const cnt2=v=>`<div class="cnt4">${v.cnt.map(([n,h],i)=>`<div class="${i===2&&n?'on':''}"><span class="l">${I(CNTL[i][0],'s14')}${CNTL[i][1]}</span><span class="v ${i===2&&n?'late':i===3||!n?'mut':''}">${n}</span><span class="h">${h}</span></div>`).join('')}</div>`;
const lr2=([n,p,w,d,a],sel)=>`<div class="lr2 ${sel?'sel':''}"><span>${vid(p,n)}</span><div class="tx"><b>${w}</b><span>${d}</span></div><span class="lnk">${a}</span></div>`;
const decide=(v,sel,max=5)=>`<div class="isl list dl"><div class="lh"><h3>Para decidir</h3><span class="n">${v.rows.length+v.more}</span><span class="lnk">${I('download-simple','s14')}Baixar planilha</span></div>
  ${v.rows.slice(0,max).map((r,i)=>lr2(r,sel&&i===0)).join('')}${v.rows.length+v.more>max?`<span class="lnk more">Ver as outras ${v.rows.length+v.more-Math.min(max,v.rows.length)}${I('caret-right','s12')}</span>`:''}</div>`;
const nothing=`<div class="isl p none">${I('check-circle')}<div class="tx"><b>Nenhuma linha para decidir</b><span>Nada trava a importação</span></div></div>`;
const CHG=[['c1','Centro de custo',40,'4100-OFICINA','4200-FROTA',['QRT4B22','SRK9H46','PTJ0559']],['c2','Ano de fabricação',3,'Sem ano','2019 a 2022',['RKD2E19','QSA8C44','PSX1J07']]];
const changes=`<div class="isl list dl chg"><div class="lh"><h3>O que muda nos veículos que já existem</h3></div>
  <div class="pad"><div class="sbar">${CHG.map(([k,,n])=>`<i class="${k}" style="flex:${n}"></i>`).join('')}<i class="c0" style="flex:188"></i></div></div>
  ${CHG.map(([k,t,n,a,b])=>`<div class="chr"><span class="cf"><i class="${k}"></i>${t}</span><div class="ba"><span class="was ${a.startsWith('Sem')?'none':''}">${a}</span>${I('arrow-right','s14')}<span class="now">${b}</span></div><span class="lnk">${n} veículos${I('caret-right','s12')}</span></div>`).join('')}
  <div class="chr mut"><span class="cf"><i class="c0"></i>Nada muda</span><span></span><span class="sn">188 veículos</span></div></div>`;
const SUM=[['magic-wand','12 linhas ajustadas pelo Truck','Placa com traço em 9 linhas e modelo em caixa alta em 3','Ver os ajustes'],['truck-trailer','38 conjuntos montados','Pelo Local de instalação do SAP','Ver os 38']];
const sumLines=`<div class="isl list"><div class="lh"><h3>Feito pelo Truck</h3></div>${SUM.map(([i,t,d,a])=>`<div class="sumr"><span class="ib s">${I(i)}</span><div class="tx"><b>${t}</b><span>${d}</span></div><span class="lnk">${a}${I('caret-right','s12')}</span></div>`).join('')}</div>`;
const SETS=[['CJ-022','QRT4B22',2],['CJ-023','RKT2E19',2],['CJ-024','SRK1A07',1]];
const sumPanel=`<div class="isl list sp2"><div class="lh"><h3>Ajustes feitos pelo Truck</h3><span class="n">12</span></div><div class="pad"><div class="todo"><span class="ib s">${I('magic-wand')}</span><div class="tx"><b>Placa com traço e espaço</b><span>"QRT-4B22 " virou QRT4B22 em 9 linhas</span></div></div><div class="todo"><span class="ib s">${I('magic-wand')}</span><div class="tx"><b>Modelo em caixa alta</b><span>"CAVALO SCANIA R450 6X4" virou Scania R450 6x4 em 3 linhas</span></div></div></div>
  <div class="lh"><h3>Conjuntos montados</h3><span class="c">38 pelo Local de instalação</span></div>${SETS.map(([c,p,n])=>`<div class="setw"><b>${c}</b><span>Cavalo ${plt(p)} + ${n} ${n>1?'carretas':'carreta'}</span></div>`).join('')}<span class="lnk more">Ver os 38 conjuntos${I('caret-right','s12')}</span></div>`;
const detail=`<div class="isl det"><div class="dh"><div class="t"><h2>${plt('QRT4B22')}<span>Placa repetida</span></h2><p>Linhas 42 e 118 da planilha</p></div><span class="x">${I('x')}</span></div><div class="db">
  <div class="cmp2">${[['Linha 42','10004512','9BSR6X400N3912845','2022','IMP-FL-CJ-022','on'],['Linha 118','10007790','9BSR6X400N3988120','2023','Sem local','']].map(([l,c,ch,y,loc,on])=>`<div class="tile ${on}"><div class="wf"><div class="tx"><b>${l}</b></div><span class="rad"></span></div><div class="kvl"><div><span>Chassi</span><b class="${on?'':'dif'}">${ch}</b></div><div><span>Ano</span><b class="${on?'':'dif'}">${y}</b></div><div><span>Conjunto</span><b>${loc}</b></div></div></div>`).join('')}</div>
  <div class="nt p">${I('info')}<span>Chassis diferentes: são dois caminhões. Um dos dois está com a placa errada no SAP.</span></div>
  <div class="fld"><label>O que fazer com a linha 118</label><div class="tiles one">${[['Entra sem placa, pelo chassi','A portaria pede a placa quando ele passar','on'],['Fica de fora','Vai para a planilha de pendências','']].map(([t,d,on])=>`<div class="tile ${on}"><div class="tx"><b>${t}</b><span>${d}</span></div><span class="rad"></span></div>`).join('')}</div></div>
  </div><div class="df"><span class="sp mut sm">Linha 42 entra como está</span>${btn('Decidir e ir para a próxima')}</div></div>`;
const ibar=v=>`<div class="ibar"><div class="tx"><span>${v.bar.s}</span></div>${v.bar.btns.map(([t,c,i])=>btn(t,c,i)).join('')}</div>`;
const pvHead=v=>`${v.file?fileb(2,...v.file):fileb(2)}${cnt2(v)}${v.note||''}`;
const pvMain=(v,max)=>v.upd?changes:v.rows.length?decide(v,0,max):nothing;
function impA(s){const v=PV[s]||PV.padrao;return ws(`${pvHead(v)}${pvMain(v,3)}${v.sum?sumLines:''}${ibar(v)}`,{h:1});}
function impB(s){const sel=s==='linha',v=PV[sel?'padrao':s]||PV.padrao;
  if(!v.rows.length||!v.sum) return ws(`${pvHead(v)}${pvMain(v)}${v.sum?sumLines:''}${ibar(v)}`,{h:1});
  return ws(`${pvHead(v)}<div class="two b2">${decide(v,sel)}${sel?detail:sumPanel}</div>${ibar(v)}`,{h:1});}
/* phone: the big number, the cases as cards, what the Truck did as rows, one action in the footer; a case opens as a sheet */
function impP(s){const sheet=s==='linha',v=PV[sheet?'padrao':s]||PV.padrao;const [nw,ex,dc,out]=v.cnt.map(c=>c[0]);
  const enter=v.upd?43:nw+ex;
  const hero=`<div class="isl p pbig"><span class="pl">${v.upd?'Mudam agora':'Entram agora'}</span><div class="pv"><b>${enter}</b><span>veículos</span></div>
    <div class="prs">${(v.upd?[['Linhas na planilha',231],['Já iguais no Truck',188]]:[['Novos',nw],['Atualizados pela chave do SAP',ex],['Fora do escopo',out]]).map(([l,n])=>`<div><span>${l}</span><b>${n}</b></div>`).join('')}</div></div>`;
  const cases=v.rows.length?`<div class="isl p pcs"><div class="pch"><b class="ph3">Para decidir</b><span class="n">${v.rows.length+v.more}</span></div>${v.rows.slice(0,3).map(([n,p,w,d,a])=>`<div class="pcard"><div class="pc1">${vid(p,n)}</div><b>${w}</b><span class="d">${d}</span>${btn(a,'soft full')}</div>`).join('')}<div class="prow2">Ver as outras ${v.rows.length+v.more-3}${I('caret-right','s16')}</div></div>`:v.upd?'':`<div class="isl p none">${I('check-circle')}<div class="tx"><b>Nenhuma linha para decidir</b><span>Nada trava a importação</span></div></div>`;
  const did=v.sum?`<div class="isl p pcs"><b class="ph3">Feito pelo Truck</b>${SUM.map(([i,t])=>`<div class="prow2">${t}${I('caret-right','s16')}</div>`).join('')}</div>`:'';
  const upd=v.upd?`<div class="isl p pcs"><b class="ph3">O que muda</b>${CHG.map(([k,t,n,a,b])=>`<div class="pchg"><div class="pct"><span class="cf"><i class="${k}"></i>${t}</span><span class="lnk">${n} veículos${I('caret-right','s12')}</span></div><div class="ba"><span class="was ${a.startsWith('Sem')?'none':''}">${a}</span>${I('arrow-right','s14')}<span class="now">${b}</span></div></div>`).join('')}</div>`:'';
  const note=v.note?`<div class="nt w">${I('warning')}<span>Nenhuma das 140 linhas tem placa ou número de frota</span></div>`:'';
  const foot=`<div class="pfoot"><span class="pf1">${v.bar.p||v.bar.s}</span><div class="pfb">${btn(v.bar.btns[0][0],'grey lg')}${btn(v.bar.btns[1][0],'lg')}</div></div>`;
  const sh=sheet?`<div class="ovl bot"><div class="psheet"><i class="g"></i><h3>O que fazer com a linha 118?</h3><p>QRT4B22 também está na linha 42, com outro chassi</p><div class="pch2">${[['Entra sem placa, pelo chassi','A portaria pede a placa quando ele passar','on'],['Fica de fora','Vai para a planilha de pendências',''],['Decidir depois','Continua na lista, sem travar o resto','']].map(([t,d,on])=>`<div class="pchc ${on}"><span class="rad"></span><div class="tx"><b>${t}</b><span>${d}</span></div></div>`).join('')}</div><div class="pfb">${btn('Voltar','grey lg')}${btn('Salvar a decisão','lg')}</div></div></div>`:'';
  return `<div class="pimp">${note}${hero}${cases}${upd}${did}</div>${foot}${sh}`;}

/* ---------- 5 · maintenance history: the SAP orders of the last months enter as history, apart from the OS of the Truck ---------- */
const HMAP=[
  ['Ordem','4001234','Número da ordem','auto',1],
  ['Tipo de ordem','PM01','Corretiva ou preventiva','auto'],
  ['Equipamento','10004512','Veículo','auto'],
  ['Texto breve','TROCA LONA FREIO EIXO 2','Descrição','auto'],
  ['Data de entrada','03/02/2025','Abertura','auto'],
  ['Fim real','05/02/2025','Fechamento','auto'],
  ['Custos reais totais','4.812,30','Custo total','auto'],
  ['Leitura km','412.380','Km na entrada','auto'],
  ['Centro de trabalho','MEC-OF1','Não importar','off'],
  ['Prioridade','2','Não importar','off'],
];
const HLOOK=[
  ['118','SAP 10009921','Ordem 4008812 · Troca de pneu','O equipamento não está entre os veículos importados','Ver o equipamento'],
  ['342','SAP 10009921','Ordem 4009340 · Revisão 30 mil km','O equipamento não está entre os veículos importados','Ver o equipamento'],
  ['907','SAP 10004588','Ordem 4010277 · Suspensão','Entrada 12/08/2025, fim real 02/08/2025','Corrigir datas'],
];
const MONTHS=['jan','fev','mar','abr','mai','jun','jul','ago','set','out','nov','dez'];
const HCOST=[318,342,296,355,371,402,388,344,331,367,352,379, 341,365,322,390,384,421,398,362,349,376,358,392];
function hbars(after){
  const all=after?HCOST.slice(12).concat([336,318,301]):HCOST, max=440;
  const lab=after?MONTHS.concat(['jan','fev','mar']):MONTHS.concat(MONTHS);
  return `<div class="hb2">${all.map((v,i)=>{const truck=after&&i>=12;return `<div class="c ${truck?'t':''}" title="${lab[i]}: R$ ${v} mil"><b>${v}</b><i style="height:${Math.round(v/max*170)}px"></i><span>${i%3===0?lab[i]:''}</span></div>`;}).join('')}${after?`<div class="mk" style="left:${(12/all.length)*100}%"><span>Começou a usar o Truck · 18/01</span></div>`:''}</div>`;
}
function histPanel(){
  const rows=AREAS.mid.concat([['clock-counter-clockwise','Histórico de manutenção','Ordens do SAP dos últimos 24 meses','you','Falta a planilha',null,0]]);
  const todo=[['tire','Decidir 41 pneus com número de fogo repetido','O mesmo número em dois pneus. Escolha qual fica com ele.','Resolver'],['package','Olhar 316 peças sem saldo','Estão no SAP e não no inventário. Entram com saldo zero se ninguém decidir até 08/01.','Ver'],['clock-counter-clockwise','Importar as ordens de manutenção do SAP','As encerradas nos últimos 24 meses, do jeito que saem do SAP. Até 15/01.','']];
  return ws(`<div class="two wide"><div class="isl list"><div class="lh"><h3>Áreas</h3><span class="c">de onde vem cada dado</span></div>${rows.map(areaRow).join('')}</div>
    <div class="stk"><div class="isl"><div class="lh"><h3>Com a sua equipe</h3><span class="n">3</span></div><div class="pad">${todo.map(([i,t,d,a])=>`<div class="todo"><span class="ib w">${I(i)}</span><div class="tx"><b>${t}</b><span>${d}</span></div>${a?btn(a,'soft sm'):''}</div>`).join('')}</div></div></div></div>`,{h:1});
}
function hist(s){
  const file=(on)=>fileb(on,'ordens_manutencao_2025_2026.xlsx','3.912 linhas · 16 colunas · enviada por Marcos Prado hoje às 10:05');
  if(s==='cols'){
    const need=[['ok','Veículo','3.885 ordens acham o veículo pelo código do SAP da frota'],['ok','Corretiva ou preventiva','Pelo tipo de ordem: PM01 corretiva, PM02 preventiva'],['ok','Abertura e fechamento','Dão o tempo parado de cada ordem'],['w','Km na entrada','Vem em 1.604 ordens. Nas outras, o custo por km começa no Truck']];
    return ws(`${file(1)}<div class="nt p">${I('sparkle')}<span><b>É a lista de ordens de manutenção do SAP.</b> As colunas já vêm ligadas. Confira e troque o que não estiver certo.</span></div>
      <div class="two wide"><div class="isl list">${mapRows(HMAP)}</div>
      <div class="stk"><div class="isl p hper"><div class="sh">Até quando voltar</div>${FX.seg(['12 meses','24 meses','Tudo'],'24 meses')}<span class="sm mut">Jan/2025 a dez/2026: 3.860 ordens. Antes disso ficam 52.</span></div>
      <div class="isl"><div class="lh"><h3>O que o Truck precisa</h3></div><div class="pad">${need.map(([t,b,d])=>`<div class="todo"><span class="ib ${t==='ok'?'s':'w'}">${I(t==='ok'?'check-circle':'warning')}</span><div class="tx"><b>${b}</b><span>${d}</span></div></div>`).join('')}</div></div>
      <div class="isl p" style="display:flex;align-items:center;gap:10px"><span class="sm mut" style="flex:1">Nada é gravado antes da prévia.</span>${btn('Trocar arquivo','grey')}${btn('Ver prévia','','arrow-right')}</div></div></div>`,{h:1});
  }
  if(s==='preview'){
    const cnt=`<div class="cnt4"><div><span class="l">${I('check-circle','s14')}Entram como histórico</span><span class="v">3.640</span><span class="h">ordens encerradas</span></div><div class="on"><span class="l">${I('warning','s14')}Para decidir</span><span class="v late">31</span><span class="h">só entram depois</span></div><div><span class="l">${I('hourglass-medium','s14')}Abertas no SAP</span><span class="v mut">189</span><span class="h">ficam no SAP até fechar</span></div><div><span class="l">${I('prohibit','s14')}Antes de jan/2025</span><span class="v mut">52</span><span class="h">fora do período</span></div></div>`;
    const list=`<div class="isl list dl"><div class="lh"><h3>Para decidir</h3><span class="n">31</span><span class="lnk">${I('download-simple','s14')}Baixar planilha</span></div>
      <div class="gh">Veículo fora da frota<span>27 linhas · 9 equipamentos</span></div>${HLOOK.slice(0,2).map(r=>lr2(r)).join('')}
      <div class="gh">Fechamento antes da abertura<span>4 linhas</span></div>${HLOOK.slice(2).map(r=>lr2(r)).join('')}
      <span class="lnk more">Ver as outras 28${I('caret-right','s12')}</span></div>`;
    const base=`<div class="stk"><div class="isl p hsee"><div class="sh">O que já dá para ver</div>
      <div class="hk"><span class="l">Custo de manutenção, jan/2025 a dez/2026</span><b>R$ 8,70 mi</b><span class="sm mut">Média de R$ 363 mil por mês, em 213 dos 215 veículos</span></div>
      <div class="hsplit"><span class="sm mut">Custo por tipo de ordem</span><div class="hbar2"><i class="c" style="flex:71"></i><i class="p" style="flex:29"></i></div><div class="hleg"><span><i class="c"></i>Corretiva <b>71%</b></span><span><i class="p"></i>Preventiva <b>29%</b></span></div></div>
      <span class="sm mut">Fica como base para comparar com os meses no Truck.</span></div>
      <div class="isl"><div class="lh"><h3>Corrigido sozinho</h3><span class="n">418</span></div><div class="pad"><div class="todo"><span class="ib s">${I('magic-wand')}</span><div class="tx"><b>Custo com vírgula e ponto</b><span>"4.812,30" virou R$ 4.812,30 em 418 linhas</span></div></div></div></div></div>`;
    const bar=`<div class="ibar"><div class="tx"><span>As 31 linhas para decidir ficam salvas para você resolver depois</span></div>${btn('Voltar','ol')}${btn('Importar 3.640 ordens','','check')}</div>`;
    return ws(`${file(2)}${cnt}<div class="two wide">${list}${base}</div>${bar}`,{h:1});
  }
  if(s==='result') return ws(`${file(4)}
    <div class="nt s">${I('check-circle')}<span><b>3.640 ordens importadas como histórico.</b> Já aparecem no histórico de cada veículo, marcadas como do SAP.</span><span class="a">Ver um veículo</span></div>
    <div class="cnt4"><div><span class="l">Importadas</span><span class="v">3.640</span></div><div><span class="l">Deixadas de fora</span><span class="v late">31</span></div><div><span class="l">Abertas no SAP</span><span class="v mut">189</span></div><div><span class="l">Antes de jan/2025</span><span class="v mut">52</span></div></div>
    <div class="isl"><div class="pad">
      <div class="todo"><span class="ib w">${I('file-xls')}</span><div class="tx"><b>Planilha com as 31 linhas deixadas de fora</b><span>Com o motivo em cada linha. Corrija e mande de novo: entra só o que faltava.</span></div>${btn('Baixar','soft sm','download-simple')}</div>
      <div class="todo"><span class="ib m">${I('arrow-counter-clockwise')}</span><div class="tx"><b>Desfazer esta importação</b><span>Até amanhã às 10:20. As OS do Truck não mudam.</span></div>${btn('Desfazer','grey sm')}</div>
      <div class="todo"><span class="ib">${I('chart-line-up')}</span><div class="tx"><b>Analytics com 24 meses de base</b><span>Custo e paradas de antes do Truck aparecem nos gráficos, separados dos meses de uso.</span></div>${btn('Ver o custo de manutenção','soft sm')}</div>
    </div></div>`,{h:1});
  return '';
}
function histVehicle(){
  {
    const truck=[['OS 1042','Preventiva 30 mil km','08/02/2027','R$ 2.310','done'],['OS 1015','Freio: troca de lona eixo 2','27/01/2027','R$ 4.120','done']];
    const sap=[['4012877','PM01','Corretiva','Suspensão: troca de mola mestra','14/12/2026','R$ 6.940','3 dias'],['4012103','PM02','Preventiva','Revisão 30 mil km','02/11/2026','R$ 2.180','1 dia'],['4011452','PM01','Corretiva','Freio: troca de lona eixo 2','19/09/2026','R$ 4.812','2 dias']];
    return ws(`<div class="isl list"><div class="lh"><h3>Manutenções</h3><span class="c">QRT4B22 · Cavalo Scania R450</span></div>
      ${truck.map(([o,d,dt,c])=>`<div class="hr"><span class="ib">${I('wrench','s16')}</span><div class="tx"><b>${o} · ${d}</b><span>Concluída em ${dt}</span></div><span class="hc">${c}</span>${I('caret-right','s14')}</div>`).join('')}
      <div class="hdiv"><span>Antes do Truck · histórico do SAP</span></div>
      ${sap.map(([o,t,k,d,dt,c,stop])=>`<div class="hr old"><span class="ib m">${I('clock-counter-clockwise','s16')}</span><div class="tx"><b>${d}</b><span>${k} · ordem ${o} · encerrada em ${dt} · ${stop} parado</span></div><span class="hc">${c}</span><span class="tg">SAP</span></div>`).join('')}
      <span class="lnk more">Ver as outras 14 do SAP${I('caret-right','s12')}</span></div>`,{h:1});
  }
}
function histChart(){
  return ws(`<div class="isl p hchart"><div class="hch"><div><div class="sh">Custo de manutenção</div><span class="sm mut">Todos os ativos · por mês, em R$ mil, jan/2026 a mar/2027</span></div><span class="pill">Custo de mar/2027 19% abaixo da média dos 12 meses antes</span></div>
    ${hbars(1)}
    <div class="hleg"><span><i class="s"></i>Histórico do SAP</span><span><i class="t"></i>No Truck</span><span class="mut">Média dos 12 meses antes: R$ 372 mil</span></div></div>`,{h:1});
}

/* ---------- 3 · SAP ---------- */
const LV=[
  ['none','Sem integração','file-arrow-down','O Truck gera, todo dia, o arquivo do que aconteceu na oficina no formato de carga do SAP. A sua equipe lança no SAP.',['Sem TI','Começa no dia 1']],
  ['file','Por arquivo','folder-simple','O SAP deixa um arquivo numa pasta e o Truck devolve outro. Ninguém digita, e nada muda na configuração do SAP.',['TI só cria a pasta','Cerca de 1 semana']],
  ['direct','Conexão direta','plugs-connected','O Truck fala com o SAP na hora, pelo caminho que a TI aprovar. Cada consumo entra no momento em que acontece.',['Projeto com a TI','4 a 8 semanas']],
];
const OWN=[
  ['Equipamentos','Placa, chassi e código do equipamento','sap','Ao chegar no Truck, ficam travados'],
  ['Materiais','Peças, código do material e unidade','sap',''],
  ['Centros de custo','Para onde vai o custo de cada OS','sap',''],
  ['Consumo de peças','Cada peça usada numa OS, no centro de custo','tk','Ao fechar o serviço'],
  ['Horas da oficina','Tempo de cada mecânico em cada OS','tk','Ao fechar a OS'],
  ['Hodômetro','Km lido na entrada da OS e na portaria','tk','Na leitura'],
  ['OS, serviços e tempo parado','O SAP recebe o resumo, se quiser','own',''],
];
function sap(s){
  const lvl=['error','fixdlg','late'].includes(s)?'file':s;
  const when=(dir)=>{
    if(dir==='own') return '<span class="mut">Fica no Truck</span>';
    if(lvl==='none') return dir==='sap'?'<span class="mut">Planilha quando mudar</span>':'<span class="mut">No arquivo do dia</span>';
    if(lvl==='file') return dir==='sap'?'Todo dia às 6h':'Todo dia às 18h';
    return 'Na hora';
  };
  const path=dir=>dir==='own'?'<span class="path"><span class="sys tk own">Truck</span></span>':dir==='sap'?`<span class="path"><span class="sys own">${I('lock-simple','s12')}SAP</span>${I('arrow-right','s14')}<span class="sys tk">Truck</span></span>`:`<span class="path"><span class="sys tk own">Truck</span>${I('arrow-right','s14')}<span class="sys">SAP</span></span>`;
  const lv=`<div class="lv3">${LV.map(([k,t,i,d,m])=>`<div class="lvc ${k===lvl?'on':''}"><div class="tp"><span class="ib ${k===lvl?'':'m'}">${I(i)}</span><b>${t}</b><span class="rad"></span></div><p>${d}</p><div class="mt">${m.map(x=>`<span>${x}</span>`).join('')}</div></div>`).join('')}</div>`;
  const sync={
    none:[['s','file-arrow-down','Arquivo de hoje pronto para lançar','34 consumos, 61 apontamentos de horas e 22 leituras de km',btn('Baixar','soft sm','download-simple')],['m','list-checks','Lançado ontem por Paula Nunes às 17:40','Ao marcar como lançado, o Truck guarda quem e quando','']],
    file:[['s','download-simple','Chegou do SAP hoje às 6:02','2 equipamentos novos, 14 materiais alterados, 1 centro de custo encerrado',st('ok','Em dia')],['s','upload-simple','Foi para o SAP ontem às 18:00','212 consumos, 344 horas e 58 leituras, todos aceitos',st('ok','Em dia')]],
    direct:[['s','plugs-connected','Conectado ao SAP','Última troca há 2 minutos. Hoje: 96 envios, todos aceitos',st('ok','Em dia')],['m','clock-counter-clockwise','Se o SAP cair, nada se perde','Os envios esperam na fila e vão na ordem quando ele voltar','']],
    error:[['s','download-simple','Chegou do SAP hoje às 6:02','2 equipamentos novos, 14 materiais alterados, 1 centro de custo encerrado',st('ok','Em dia')],['w','upload-simple','Foi para o SAP ontem às 18:00','209 de 212 consumos aceitos. 3 voltaram com o motivo',`<span class="sx wait">${I('warning')}3 voltaram</span>`]],
    late:[['d','download-simple','O arquivo de hoje não chegou','Esperado às 6:00. O Truck segue com o cadastro de ontem',`<span class="sx bad">${I('warning')}Atrasado</span>`],['s','upload-simple','Foi para o SAP ontem às 18:00','212 consumos, 344 horas e 58 leituras, todos aceitos',st('ok','Em dia')]],
  }[s==='fixdlg'?'error':s==='late'?'late':s==='error'?'error':lvl];
  const syncs=`<div class="two" style="flex:none">${sync.map(([t,i,b,d,r])=>`<div class="isl p" style="display:flex;gap:14px;align-items:center"><span class="ib ${t}">${I(i)}</span><div style="flex:1;min-width:0"><b style="display:block;font-weight:600">${b}</b><span class="sm mut">${d}</span></div>${r}</div>`).join('')}</div>`;
  const note=s==='error'||s==='fixdlg'?`<div class="nt w">${I('warning')}<span><b>3 consumos de peça não entraram no SAP.</b> O centro de custo 4100-OFICINA foi encerrado no SAP hoje de manhã.</span><span class="a">Resolver</span></div>`
    :s==='late'?`<div class="nt d">${I('warning')}<span><b>O arquivo do SAP não chegou às 6:00.</b> A TI foi avisada às 6:30. A oficina segue normal. O que for feito hoje vai junto no próximo envio.</span><span class="a">Ver a pasta</span></div>`:'';
  const own=`<div class="isl list"><div class="lh"><h3>Quem é dono de cada dado</h3><span class="c">digitado uma vez, no sistema dono</span></div><div class="ow h"><span>Dado</span><span>Dono → recebe</span><span>Quando</span></div>${OWN.map(([d,sub,dir,extra])=>`<div class="ow"><div class="tx"><b>${d}</b><span>${sub}</span></div>${path(dir)}<span class="sm">${when(dir)}${extra&&lvl!=='none'?`<span class="mut" style="display:block">${extra}</span>`:''}</span></div>`).join('')}</div>`;
  const lock=`<div class="isl"><div class="lh"><h3>No cadastro do veículo</h3><span class="c">o que vem do SAP fica travado</span></div><div class="lockf">${[['Placa','QRT4B22',1],['Chassi','9BSR6X400N3912845',1],['Código no SAP','10004512',1],['Implemento','Florestal',0],['Eixos','3 eixos · 10 pneus',0]].map(([l,v,lk])=>`<div class="${lk?'':'free'}"><label>${l}</label><div class="v"><span>${v}</span>${lk?`<span class="lk">${I('lock-simple','s12')}SAP</span>`:I('caret-down','s14')}</div></div>`).join('')}</div></div>`;
  const fix=s==='fixdlg'?dlg({t:'3 consumos voltaram do SAP',p:'Centro de custo 4100-OFICINA encerrado no SAP hoje às 6:02.',w:640,
    b:`<div class="tiles one">${[['OS-1042 · CJ-022','Lona de freio 4516 Fras-le · 4 un'],['OS-1042 · CJ-022','Rebite de lona 8x12 · 32 un'],['OS-1040 · DLY1J07','Filtro de ar primário · 1 un']].map(([o,p])=>`<div class="tile"><span class="ib m">${I('package')}</span><div class="tx"><b>${p}</b><span>${o}</span></div></div>`).join('')}</div>
      <div class="fld"><label>Lançar no centro de custo</label><div class="inp focus">${I('buildings')}4110-OFICINA-FLORESTAL<span class="sx ok" style="margin-left:auto">${I('check-circle')}Ativo no SAP</span></div></div>
      <div class="nt p">${I('info')}<span>As próximas OS desses conjuntos já saem com o centro novo.</span></div>`,
    cons:'Vai no envio das 18:00',f:`${btn('Cancelar','grey')}${btn('Trocar e reenviar 3')}`}):'';
  return ws(`${note}${lv}${syncs}${own}${lock}${fix}`);
}

/* ---------- 4 · portaria (tablet) ---------- */
function port(s){
  const head=(p,sub)=>`<div class="hd"><span class="plt lg">${p}</span><div class="tx"><b>${sub[0]}</b><span>${sub[1]}</span></div></div>`;
  if(s==='new') return `<div class="tb">${head('QSD7H21',['Esta placa não está no cadastro','Ela entra agora e fica marcada para o gestor conferir'])}
    <div class="fld"><label style="font-size:15px">O que é</label><div class="ask">${[['truck','Cavalo',''],['truck-trailer','Carreta','on'],['circles-three','Dolly','']].map(([i,t,on])=>`<span class="${on}">${I(i,'s24')}${t}</span>`).join('')}</div></div>
    <div class="fld"><label style="font-size:15px">Engatada em</label><div class="inp" style="height:52px;font-size:16px">${I('link-simple')}${plt('QRT4B22')}<span class="mut">CJ-022 · como 2º reboque</span></div></div>
    <div class="ft"><span class="sp">O resto (implemento, eixos e pneus) a portaria pede na próxima vez.</span>${btn('Registrar entrada','lg')}</div></div>`;
  if(s==='ok') return `<div class="tb">${head('PTJ0559',['Cadastro completo','2º reboque do CJ-031 · Florestal · 3 eixos'])}
    <div class="nt s" style="font-size:15px">${I('check-circle')}<span><b>Nada mais para perguntar deste veículo.</b> Na próxima passagem a portaria só registra a entrada.</span></div>
    <div class="axl">${[1,2,3].map(()=>`<span class="ax on"><i><b></b><b></b></i>eixo</span>`).join('')}<div style="flex:1"></div><div style="text-align:right"><b style="display:block;font:600 16px Sora">Frota completa</b><span class="mut">187 de 215 veículos com tudo</span></div></div>
    <div class="ft"><span class="sp"></span>${btn('Registrar entrada','lg')}</div></div>`;
  if(s==='axles') return `<div class="tb">${head('PTJ0559',['Falta 1 coisa: os eixos','Pergunta 2 de 2 · conte as rodas de um lado'])}
    <div class="fld"><label style="font-size:15px">Quantos eixos</label><div class="ask">${[['2 eixos',''],['3 eixos','on'],['4 eixos','']].map(([t,on])=>`<span class="${on}">${I('circles-three','s24')}${t}</span>`).join('')}</div></div>
    <div class="axl">${[1,2,3].map(()=>`<span class="ax on"><i><b></b><b></b></i>eixo</span>`).join('')}<div style="flex:1"></div><span class="mut" style="max-width:300px">Com os eixos, o Truck já sabe as posições dos pneus para a próxima troca.</span></div>
    <div class="ft"><span class="sp">Leva 10 segundos. A entrada é registrada do mesmo jeito.</span>${btn('Voltar','grey lg')}${btn('Salvar e registrar entrada','lg')}</div></div>`;
  return `<div class="tb">${head('PTJ0559',['Faltam 2 coisas deste veículo','Pergunta 1 de 2 · a planilha do SAP não tinha'])}
    <div class="fld"><label style="font-size:15px">Qual o implemento</label><div class="ask">${[['tree','Florestal','<small>Fueiros e cabeceira</small>','on'],['package','Baú','',''],['grains','Graneleiro','',''],['stack','Prancha','',''],['drop','Tanque','',''],['dots-three','Outro','','']].map(([i,t,sm,on])=>`<span class="${on}">${I(i,'s24')}${t}${sm}</span>`).join('')}</div></div>
    <div class="ft"><span class="sp">O padrão da empresa é Florestal. Toque em outro só se for diferente.</span>${btn('Agora não','grey lg')}${btn('Próxima','lg')}</div></div>`;
}

/* ---------- objeções ---------- */
const OBJ=[
  ['"Cadastrar tudo vai dar um trabalho enorme."','<b>A carga é da Facter.</b> Vocês mandam as planilhas do jeito que estão. A gente liga as colunas, corrige o óbvio e devolve só o que precisa de decisão. A implantação tem data, e o painel mostra quem está com a vez.','1 Painel · 2 Importar','Importar veículos, peças, pneus e pessoas (1.12 e 3.6)'],
  ['"Nossos dados estão bagunçados."','<b>Não precisa estar perfeito para começar.</b> A prévia mostra placa repetida, linha sem placa e ano 1900 antes de gravar. O que a planilha não tem, a portaria pede quando o veículo passa.','2 Prévia · 4 Portaria',''],
  ['"Já temos o SAP. Para que outro sistema?"','O SAP cuida de compras, material e custo. <b>Ele não vê o box, o mecânico, a espera por peça, o pneu na posição nem o tempo parado.</b> O Truck cuida da oficina e devolve ao SAP o consumo, as horas e o km.','3 Dono de cada dado',''],
  ['"Vai virar digitação dupla."','<b>Cada dado tem um dono e é digitado uma vez.</b> O que vem do SAP fica travado no Truck. O que nasce na oficina vai para o SAP sem ninguém redigitar. Até sem integração, o Truck entrega o arquivo no formato de carga.','3 Campos travados','Chave do SAP e dono do dado no banco (external_refs)'],
  ['"A TI não vai liberar integração agora."','<b>Não precisa para começar.</b> Sem integração funciona no primeiro dia. Por arquivo só pede uma pasta. A conexão direta vira projeto com a TI quando eles quiserem, sem parar nada.','3 Três níveis','Nível por arquivo (3.9)'],
  ['"E o questionário de hoje? E o histórico?"','Os questionários viram checklists, montados pela Facter. O histórico vem como consulta: os últimos 12 meses de OS, se a planilha tiver placa, data e serviço. <b>O sistema anterior fica aberto para leitura</b> até vocês decidirem desligar.','1 Área Checklists','Importar questionários (3.6)'],
  ['"Mecânico não vai usar."','O mecânico não cadastra nada: entra com o crachá e o PIN no tablet e toca no que está fazendo. <b>Os crachás saem impressos na implantação</b>, e o treino é de 30 minutos por turno.','1 Plano até começar','Tela do tablet e modo sem sinal (1.4 e 2.9)'],
  ['"Os dados ficam onde? E a LGPD?"','Dados no Brasil, login com a conta Microsoft da empresa, cada um vê só o que o papel permite e o contrato traz o acordo de tratamento de dados. Respondemos o questionário de segurança de vocês.','','Hospedagem no Brasil, login corporativo e DPA (ADR-012, 3.7)'],
  ['"Vocês são pequenos. E se sumirem?"','<b>Os dados são de vocês:</b> exportação completa, em formato aberto, a qualquer hora. O contrato traz assistência na saída e, se pedirem, o código guardado com terceiro.','','Exportação completa (4.2)'],
  ['"Como sabemos que funciona antes de comprar?"','Piloto de 90 dias numa oficina, com a régua combinada antes: tempo de OS, tempo parado e custo de pneu por km. <b>Se não melhorar, vocês saem com os dados.</b>','',''],
];
document.getElementById('objs').innerHTML=OBJ.map(([q,a,w,g])=>`<div class="box"><q>${q}</q><p>${a}</p>${w||g?`<div class="tg2">${w?`<span class="w">${I('cursor-click','s14')}${w}</span>`:''}${g?`<span class="g">${I('hammer','s14')}Falta: ${g}</span>`:''}</div>`:''}</div>`).join('');

/* ---------- bind ---------- */
FX.bind({painel,inicio,imp,impA,impB,impP,sap,port,hist,histPanel,histVehicle,histChart});
document.addEventListener('DOMContentLoaded',()=>{
function lift(){document.querySelectorAll('.fx-screen').forEach(sc=>{sc.querySelectorAll(':scope>.ovl').forEach(o=>o.remove());sc.querySelectorAll('.fx-body .ovl').forEach(o=>sc.appendChild(o));});}
lift();
document.querySelectorAll('.states button').forEach(b=>b.addEventListener('click',()=>setTimeout(lift,0)));
document.querySelectorAll('.themebar').forEach(t=>t.querySelectorAll('button').forEach(b=>b.onclick=()=>{t.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b));t.closest('section').querySelectorAll('.fx-device').forEach(d=>d.classList.toggle('dark',b.dataset.t==='dark'));}));
function fit(){document.querySelectorAll('.devices .fx-device').forEach(d=>{d.style.zoom='';const box=d.closest('.devices');if(!box)return;const avail=box.clientWidth,w=d.offsetWidth;if(w>avail&&avail>0)d.style.zoom=(avail/w).toFixed(4);});}
fit();addEventListener('resize',fit);
});
})();
