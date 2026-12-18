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
Object.assign(H,{stackCols});
})();
