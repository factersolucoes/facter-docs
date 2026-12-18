/* Chart builders shared by the pillar mockups, added to window.HUBX. Data comes from the pillar; drawing lives here.
   stackCols: monthly columns split in a base and a top part, a thin tick for the same month of the year before,
   and the monthly reference (budget) as a step line when the company has one. */
(()=>{
const H=window.HUBX,{labelW,annMark,annFO}=H;
const MES=['Jan','Fev','Mar','Abr','Mai','Jun','Jul','Ago','Set','Out','Nov','Dez'];
/* o: {base, top (totals), prev, prevLabel, prevOpen, open, openNote, ref, refLabel: [first line, second line] or text, sel, max, ticks, fmt(tick, phone), fmtV(total, reference): the label above the column, names,
   prevTitle(i, v), judge: the reference each month is judged against, pin: {i, t}, tip: {i, html}, w, h} */
const topPath=(x,y0,w,h,r)=>{r=Math.min(r,h,w/2);return `M${x} ${y0+h}V${y0+r}Q${x} ${y0} ${x+r} ${y0}H${x+w-r}Q${x+w} ${y0} ${x+w} ${y0+r}V${y0+h}Z`;};
const stackCols=o=>{const W=o.w||1120,Hh=o.h||240,ph=W<600,pl=ph?32:56,pt=o.pin&&!ph?30:20,pb=o.openNote&&!ph?40:26,pr=8,cw=(W-pl-pr)/12,bw=cw*.6,y=v=>pt+(Hh-pt-pb)*(1-v/o.max);
  let g='';o.ticks.forEach(t=>g+=`<line class="gr${t===0?' b0':''}" x1="${pl}" x2="${W-pr}" y1="${y(t)}" y2="${y(t)}"/><text class="ax tk" x="${ph?pl-6:0}" y="${y(t)+4}" text-anchor="${ph?'end':'start'}">${o.fmt(t,ph)}</text>`);
  if(o.sel!=null)g+=`<rect class="mband sel" x="${pl+cw*o.sel}" width="${cw}" y="${pt-18}" height="${Hh-pb-pt+18}" rx="8"/>`;
  let lab='';
  MES.forEach((m,i)=>{const x0=pl+cw*i+(cw-bw)/2,cx=x0+bw/2,open=i===o.open,dim=o.sel!=null&&o.sel!==i,b=o.base[i],t=o.top[i];
    g+=`<g class="cu-col ${open?'open':''} ${dim?'dim':''}" role="button" aria-label="${o.names?o.names[i]:m}"><rect class="cu-plan" x="${x0}" y="${y(b)}" width="${bw}" height="${y(0)-y(b)}"/><path class="cu-sur" d="${topPath(x0,y(t),bw,y(b)-y(t)-1,4)}"/>`;
    if(o.prev){const ly=open&&o.prevOpen!=null?o.prevOpen:o.prev[i];g+=`<line class="cu-ly" x1="${x0-6}" x2="${x0+bw+6}" y1="${y(ly)}" y2="${y(ly)}">${o.prevTitle?`<title>${o.prevTitle(i,ly)}</title>`:''}</line>`;}
    g+='</g>';
    if(o.fmtV&&!ph){const r=o.judge?o.judge[i]:null;const d=r?t/r-1:0;lab+=`<text class="cu-tv${r==null||Math.abs(d)<=.02?'':d>0?' bad':d<=-.05?' good strong':' good'}${dim?' dim':''}" x="${cx}" y="${y(Math.max(t,o.prev?(open&&o.prevOpen!=null?o.prevOpen:o.prev[i]):0))-7}" text-anchor="middle">${o.fmtV(t,r)}</text>`;}
    if(open&&o.openNote&&!ph)g+=`<text class="ax tk cu-note" x="${Math.min(cx,W-34)}" y="${Hh-8}" text-anchor="middle">${o.openNote}</text>`;
    if(!ph||i%3===0)g+=`<text class="ax tk" x="${cx}" y="${Hh-pb+18}" text-anchor="middle">${ph?m[0]:m}</text>`;});
  if(o.ref){const d=o.ref.map((v,i)=>`${i?'L':'M'}${(pl+cw*i).toFixed(1)} ${y(v).toFixed(1)} L${(pl+cw*(i+1)).toFixed(1)} ${y(v).toFixed(1)}`).join(' ');
    g+=`<path class="cu-ref" d="${d}"/>`;}
  if(o.pin&&!ph){const i=o.pin.i,px=pl+cw*(i+.5),lt=y(Math.max(o.top[i],o.prev?o.prev[i]:0))-7-12,cy=lt-8-14,t=o.pin.t,w=Math.ceil(labelW(t,6.9))+24;
    g+=annMark(t,`<line class="annl" pathLength="1" x1="${px}" y1="${cy+14}" x2="${px}" y2="${lt}"/>`,annFO(px-14-6-w,cy-14,w,t,''),px,cy);}
  g+=lab;
  if(o.ref&&o.refLabel){const L=[].concat(o.refLabel),ry=y(o.ref[0])-6;g+=ph?`<text class="gl cu-refl" x="${pl+4}" y="${ry}">${L.join(' ')}</text>`:L.map((l,k)=>`<text class="gl cu-refl${k?' v':''}" x="${pl+4}" y="${ry-(L.length-1-k)*14}">${l}</text>`).join('');}
  if(o.prev&&o.prevLabel){const x0=pl+(cw-bw)/2;g+=`<text class="gl cu-refl" x="${x0-9}" y="${y(o.prev[0])+4}" text-anchor="end">${o.prevLabel}</text>`;}
  const svgOut=`<svg class="chart" viewBox="0 0 ${W} ${Hh}" preserveAspectRatio="xMidYMid meet">${g}</svg>`;
  if(!o.tip)return svgOut;
  /* the tooltip is the Ativos one, beside the hovered column and never over it, on the side with room */
  const i=o.tip.i,cx=pl+cw*(i+.5),right=cx<W*.62,top=Math.min(Math.max(0,y(Math.max(o.top[i],o.prev?o.prev[i]:0))/Hh*100),40),side=right?`left:${((cx+bw/2+12)/W*100).toFixed(2)}%`:`right:${((W-(cx-bw/2-12))/W*100).toFixed(2)}%`;
  return `<div class="cu-cw">${svgOut}<div class="cu-tip" style="${side};top:${top.toFixed(2)}%">${o.tip.html}</div></div>`;};

/* shareLine: one series by month (no year before yet), the open month dashed and hollow, the end value labeled, an insight marker on a point.
   o: {v, open, min, max, ticks, fy, end(v), pin: {i, t}, w, h} */
const shareLine=o=>{const W=o.w||560,Hh=o.h||150,ph=W<420,pl=ph?30:40,pr=ph?40:48,pt=o.pin?34:12,pb=22,n=o.v.length,x=i=>pl+(W-pl-pr)*i/(n-1),y=v=>pt+(Hh-pt-pb)*(1-(v-o.min)/(o.max-o.min));
  let g=o.ticks.map(t=>`<line class="gr" x1="${pl}" x2="${W-pr}" y1="${y(t)}" y2="${y(t)}"/><text class="ax" x="${pl-6}" y="${y(t)+4}" text-anchor="end">${o.fy(t)}</text>`).join('');
  MES.slice(0,n).forEach((m,i)=>{if(!ph||i%2===0||i===n-1)g+=`<text class="ax" x="${x(i)}" y="${Hh-5}" text-anchor="middle">${ph?m[0]:m}</text>`;});
  const op=o.open??n-1,P=o.v.map((v,i)=>[x(i),y(v)]);
  g+=`<path class="shl" d="${P.slice(0,op+1).map((p,i)=>`${i?'L':'M'}${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(' ')}"/>`;
  if(op<n-1)g+=`<path class="shl open" d="M${P[op][0]} ${P[op][1]}L${P[n-1][0]} ${P[n-1][1]}"/>`;
  g+=`<circle class="shd ${op<n-1?'open':''}" cx="${P[n-1][0]}" cy="${P[n-1][1]}" r="4"/><text class="shv" x="${P[n-1][0]+8}" y="${P[n-1][1]+4}">${o.end(o.v[n-1])}</text>`;
  if(o.pin){const i=o.pin.i,px=x(i),py=y(o.v[i]),cy=Math.max(14,py-30),t=o.pin.t,w=Math.ceil(labelW(t,6.9))+24;
    g+=annMark(t,`<line class="annl" pathLength="1" x1="${px}" y1="${cy+14}" x2="${px}" y2="${py-6}"/>`,annFO(px-14-6-w,cy-14,w,t,''),px,cy);}
  return `<svg class="chart cu-shline" viewBox="0 0 ${W} ${Hh}">${g}</svg>`;};
/* stackBar: one wide bar of a whole split in parts, the parts that matter in primary shades and the rest in grey,
   a bracket over the parts that sum the highlighted total, one label per part under it (each clickable).
   o: {parts: [{k, n, v, sub, tone: 1|2|3|0}], total, bracket: text, sel, fmt(v), ph} */
const stackBar=o=>{const T=o.parts.reduce((a,p)=>a+p.v,0),hi=o.parts.filter(p=>p.tone).reduce((a,p)=>a+p.v,0);
  return `<div class="stb ${o.ph?'ph':''} ${o.sel?'has':''}">${o.bracket?`<div class="stbk" style="width:${(hi/T*100).toFixed(2)}%"><span>${o.bracket}</span></div>`:''}<div class="stbb">${o.parts.map(p=>`<i class="t${p.tone} ${o.sel===p.k?'on':''}" style="width:${(p.v/T*100).toFixed(2)}%" title="${p.n}: ${o.fmt(p.v)}" role="button"></i>`).join('')}</div><div class="stbl">${o.parts.map(p=>`<span class="stbi ${o.sel===p.k?'on':''}" role="button" aria-pressed="${o.sel===p.k}"><i class="t${p.tone}"></i><span><b>${o.fmt(p.v)}</b><span class="stbn">${p.n}</span>${p.sub?`<span class="mut">${p.sub}</span>`:''}</span></span>`).join('')}</div></div>`;};
/* dumbbell: one row per case, from the moment the sign opened to the breakdown (the right edge), the gap written on it,
   the cost at the end. o: {rows: [{l, s, d, gap, v, tone, sel}], max (days), ticks, fv(v), w, ph} */
const dumbbell=o=>{const ph=o.ph,W=o.w||1120,lw=ph?0:250,vw=ph?0:84,rh=ph?60:34,top=26,Hh=top+o.rows.length*rh+4,x0=lw+12,x1=W-vw-16,x=d=>x1-(x1-x0)*d/o.max,vmax=Math.max(...o.rows.map(r=>r.v));
  let g=o.ticks.map(t=>`<line class="gr" x1="${x(t)}" x2="${x(t)}" y1="${top-6}" y2="${Hh-2}"/><text class="ax" x="${x(t)}" y="${top-12}" text-anchor="${ph&&t===o.max?'start':ph&&t===0?'end':'middle'}">${t===0?(ph?'Quebra':'Quebra ou OS'):t+' dias'}</text>`).join('');
  o.rows.forEach((r,i)=>{const cy=top+i*rh+(ph?30:rh/2),xs=x(r.d),rr=4+6*Math.sqrt(r.v/vmax);
    if(ph)g+=`<text class="dbl" x="0" y="${cy-16}"><tspan class="dbp">${r.l}</tspan> ${r.s}</text><text class="dbv" x="${W}" y="${cy-16}" text-anchor="end">${o.fv(r.v)}</text>`;
    else g+=`<text class="dbl" x="0" y="${cy+4}"><tspan class="dbp">${r.l}</tspan> <tspan class="dbs">${r.s}</tspan></text><text class="dbv" x="${W}" y="${cy+4}" text-anchor="end">${o.fv(r.v)}</text>`;
    g+=`<g class="dbr t${r.tone} ${r.sel?'on':''}" role="link"><rect class="dbh" x="0" y="${cy-rh/2+(ph?-6:0)}" width="${W}" height="${rh}" rx="8"/><line class="dbg" x1="${xs}" x2="${x1}" y1="${cy}" y2="${cy}"/><circle class="dbs0" cx="${xs}" cy="${cy}" r="5"/><circle class="dbe" cx="${x1}" cy="${cy}" r="${rr.toFixed(1)}"/><text class="dbgap" x="${ph?xs:(xs+x1)/2}" y="${ph?cy+19:cy-7}" text-anchor="${ph?'start':'middle'}">${r.gap}</text></g>`;});
  return `<svg class="chart dumb" viewBox="0 0 ${W} ${Hh}">${g}</svg>`;};
/* dotRows: one row per group, a dot at its share on a common axis, the average as a vertical line, the dot sized by money.
   o: {rows: [[name, pct, money label, money]], avg, avgL, min, max, ticks, sel, w, ph} */
const dotRows=o=>{const ph=o.ph,W=o.w||640,lw=ph?118:150,vw=ph?0:110,rh=ph?34:32,top=24,Hh=top+o.rows.length*rh+6,x0=lw+10,x1=W-vw-12,x=p=>x0+(x1-x0)*(p-o.min)/(o.max-o.min),mm=Math.max(...o.rows.map(r=>r[3]));
  let g=o.ticks.map(t=>`<line class="gr" x1="${x(t)}" x2="${x(t)}" y1="${top-4}" y2="${Hh-2}"/><text class="ax" x="${x(t)}" y="${top-10}" text-anchor="middle">${t}%</text>`).join('');
  g+=`<line class="dravg" x1="${x(o.avg)}" x2="${x(o.avg)}" y1="${top-4}" y2="${Hh-2}"/>`;
  o.rows.forEach((r,i)=>{const cy=top+i*rh+rh/2,cx=x(r[1]),rr=4+7*Math.sqrt(r[3]/mm),on=o.sel===r[0];
    g+=`<g class="drr ${on?'on':''} ${o.sel&&!on?'dim':''}" role="button"><rect class="dbh" x="0" y="${cy-rh/2}" width="${W}" height="${rh}" rx="8"/><text class="dbl" x="0" y="${cy+4}">${r[0]}</text><line class="drs" x1="${x(o.avg)}" x2="${cx}" y1="${cy}" y2="${cy}"/><circle class="drd ${r[1]>o.avg?'hi':''}" cx="${cx}" cy="${cy}" r="${rr.toFixed(1)}"/>${ph?`<text class="drv" x="${Math.min(cx+rr+6,W-40)}" y="${cy+4}">${r[1]}%</text>`:`<text class="drv" x="${W}" y="${cy+4}" text-anchor="end"><tspan class="drp">${r[1]}%</tspan> · ${r[2]}</text>`}</g>`;});
  return `<svg class="chart dotr" viewBox="0 0 ${W} ${Hh}">${g}</svg>`;};
/* deadlines: a short timeline from today to the last deadline, a dot per item at its date, sized by money, the next first.
   o: {from, to, ticks: [[day, label]], items: [{d, l, v}], fv, w} (days counted from today) */
const deadlines=o=>{const W=o.w||420,Hh=74,pl=8,pr=8,x=d=>pl+(W-pl-pr)*d/o.to,mm=Math.max(...o.items.map(i=>i.v));
  let g=`<line class="dlax" x1="${pl}" x2="${W-pr}" y1="40" y2="40"/>`+o.ticks.map(t=>`<line class="dlt" x1="${x(t[0])}" x2="${x(t[0])}" y1="36" y2="44"/><text class="ax" x="${x(t[0])}" y="62" text-anchor="${t[0]===0?'start':t[0]===o.to?'end':'middle'}">${t[1]}</text>`).join('');
  o.items.forEach((it,i)=>{const cx=x(it.d),r=4+5*Math.sqrt(it.v/mm);g+=`<circle class="dld ${i===0?'next':''}" cx="${cx}" cy="40" r="${r.toFixed(1)}"/>`;if(i===0)g+=`<text class="dll" x="${cx}" y="${40-r-6}" text-anchor="middle">${it.l}</text>`;});
  return `<svg class="chart dline" viewBox="0 0 ${W} ${Hh}">${g}</svg>`;};
Object.assign(H,{stackCols,shareLine,stackBar,dumbbell,dotRows,deadlines});
})();
