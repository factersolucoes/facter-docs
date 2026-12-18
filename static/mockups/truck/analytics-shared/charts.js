/* Chart builders shared by the pillar mockups, added to window.HUBX. Data comes from the pillar; drawing lives here.
   gapChart: how far the year runs from a reference, cumulative, with what each month added and the forecast to the end.
   stackCols: monthly columns split in a base and a top part, with a thin tick for the same month of the year before. */
(()=>{
const H=window.HUBX,{labelW,annMark,annFO}=H;
const MES=['Jan','Fev','Mar','Abr','Mai','Jun','Jul','Ago','Set','Out','Nov','Dez'];
const svg=(W,Hh,g)=>`<svg class="chart" viewBox="0 0 ${W} ${Hh}" preserveAspectRatio="xMidYMid meet">${g}</svg>`;
/* o: {d: monthly gaps, cu: cumulative gaps, fc: [low, high] at the end, open: index of the running month, lo, hi, ticks,
   fmt(tick, phone), bands: [[from, to, label]], end: label at the end, pin: {i, t, tPh}, tip: {i, title, lines}, w, h} */
const gapChart=o=>{const W=o.w||1120,Hh=o.h||300,ph=W<600,pl=ph?40:64,pt=16,pb=26,n=o.d.length,open=o.open??n-1;
  const pr=ph||!o.end?14:Math.ceil(labelW(o.end,7))+26,x=t=>pl+(W-pl-pr)*t/12,y=v=>pt+(Hh-pt-pb)*(1-(v-o.lo)/(o.hi-o.lo));
  let g='';(o.bands||[]).forEach(b=>g+=`<rect class="tband" x="${x(b[0])}" y="${pt}" width="${x(b[1])-x(b[0])}" height="${Hh-pt-pb}"/>${ph?'':`<text class="tbl2" x="${x(b[0])+6}" y="${pt+13}">${b[2]}</text>`}`);
  o.ticks.forEach(t=>g+=`<line class="gr${t===0?' b0 cu-zero':''}" x1="${pl}" x2="${W-pr}" y1="${y(t)}" y2="${y(t)}"/><text class="ax tk" x="${ph?pl-6:0}" y="${y(t)+4}" text-anchor="${ph?'end':'start'}">${o.fmt(t,ph)}</text>`);
  MES.forEach((mm,i)=>{if(!ph||i%3===0)g+=`<text class="ax tk" x="${x(i+.5)}" y="${Hh-8}" text-anchor="middle">${ph?mm[0]:mm}</text>`;});
  const bw=Math.min(16,(W-pl-pr)/12*.22);
  o.d.forEach((v,i)=>{const cx=x(i+.5);g+=`<rect class="cu-gc ${v>0?'up':'dn'} ${i===open?'open':''}" x="${cx-bw/2}" y="${Math.min(y(0),y(v))}" width="${bw}" height="${Math.max(1.5,Math.abs(y(v)-y(0)))}" rx="2">${o.colTitle?`<title>${o.colTitle(i,v)}</title>`:''}</rect>`;});
  const pts=o.cu.slice(0,open).map((v,i)=>[i+.5,v]),now=[open+.5,o.cu[open]],P=p=>`${x(p[0]).toFixed(1)} ${y(p[1]).toFixed(1)}`;
  g+=`<path class="cu-cone" d="M${P(now)} L${P([12,o.fc[1]])} L${P([12,o.fc[0]])} Z"/><path class="ln ac part" d="M${P(now)} L${P([12,(o.fc[0]+o.fc[1])/2])}"/>`;
  g+=`<path class="ln ac" d="M${pts.map(P).join(' L')}"/><path class="ln ac part" d="M${P(pts[pts.length-1])} L${P(now)}"/><circle class="edot ac open" cx="${x(now[0])}" cy="${y(now[1])}" r="4">${o.nowTitle?`<title>${o.nowTitle}</title>`:''}</circle>`;
  if(!ph&&o.end)g+=`<text class="el ac bad" x="${x(12)+10}" y="${y((o.fc[0]+o.fc[1])/2)+4}">${o.end}</text>`;
  if(o.pin){const i=o.pin.i,px=x(i+.5),py=y(o.cu[i]),t=ph&&o.pin.tPh?o.pin.tPh:o.pin.t,w=Math.ceil(labelW(t,6.9))+44,lx=Math.max(pl+8,px-w-60),ly=pt+20;
    g+=annMark(t,`<line class="annl" pathLength="1" x1="${px}" y1="${py-6}" x2="${lx+w}" y2="${ly+14}"/><circle class="annp" cx="${px}" cy="${py}" r="5"/>`,annFO(lx,ly,w,t,'end'),lx+w,ly+14);}
  if(o.tip){const i=o.tip.i,cx=x(i+.5),cy=y(o.cu[i]);g+=`<line class="xh" x1="${cx}" x2="${cx}" y1="${pt}" y2="${Hh-pb}"/><circle class="dot s1" cx="${cx}" cy="${cy}" r="5"/><foreignObject x="${cx-262}" y="${cy+14}" width="248" height="${24+o.tip.lines.length*22}"><div class="ttip"><b>${o.tip.title}</b>${o.tip.lines.map(l=>`<span>${l}</span>`).join('')}</div></foreignObject>`;}
  return svg(W,Hh,g);};
/* o: {base, top (totals), prev, prevOpen, open, sel, max, ticks, fmt(tick, phone), names, prevTitle(i), w, h} */
const stackCols=o=>{const W=o.w||1120,Hh=o.h||240,ph=W<600,pl=ph?32:56,pt=12,pb=26,pr=8,cw=(W-pl-pr)/12,bw=Math.min(40,cw*.56),y=v=>pt+(Hh-pt-pb)*(1-v/o.max);
  let g='';o.ticks.forEach(t=>g+=`<line class="gr${t===0?' b0':''}" x1="${pl}" x2="${W-pr}" y1="${y(t)}" y2="${y(t)}"/><text class="ax tk" x="${ph?pl-6:0}" y="${y(t)+4}" text-anchor="${ph?'end':'start'}">${o.fmt(t,ph)}</text>`);
  if(o.sel!=null)g+=`<rect class="mband sel" x="${pl+cw*o.sel}" width="${cw}" y="${pt-8}" height="${Hh-pb-pt+8}" rx="8"/>`;
  MES.forEach((m,i)=>{const x0=pl+cw*i+(cw-bw)/2,open=i===o.open,dim=o.sel!=null&&o.sel!==i,b=o.base[i],t=o.top[i];
    g+=`<g class="cu-col ${open?'open':''} ${dim?'dim':''}" role="button" aria-label="${o.names?o.names[i]:m}"><rect class="cu-plan" x="${x0}" y="${y(b)}" width="${bw}" height="${y(0)-y(b)}"/><rect class="cu-sur" x="${x0}" y="${y(t)}" width="${bw}" height="${y(b)-y(t)-1}" rx="4"/>`;
    if(o.prev){const ly=open&&o.prevOpen!=null?o.prevOpen:o.prev[i];g+=`<line class="cu-ly" x1="${x0-4}" x2="${x0+bw+4}" y1="${y(ly)}" y2="${y(ly)}">${o.prevTitle?`<title>${o.prevTitle(i,ly)}</title>`:''}</line>`;}
    g+='</g>';if(!ph||i%3===0)g+=`<text class="ax tk" x="${x0+bw/2}" y="${Hh-8}" text-anchor="middle">${ph?m[0]:m}</text>`;});
  return svg(W,Hh,g);};
Object.assign(H,{gapChart,stackCols});
})();
