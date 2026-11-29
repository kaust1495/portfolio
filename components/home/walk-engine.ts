/* eslint-disable */
// @ts-nocheck
export function initWorld(root: HTMLElement){
let dead=false;const cleanups: Array<()=>void>=[];
const $=s=>root.querySelector(s),NS='http://www.w3.org/2000/svg';
const q=new URLSearchParams(location.search);
const S=[
{id:'hub',n:'Kaustubh',k:'hub',x:1.5,y:1.5,s:2,h:70,tag:'Start here',d:"Three years at Bank of America shipping banking infrastructure, now at Masters' Union. Follow the road. Every stop is something I built, and it plays when you arrive."},
{id:'firststep',n:'FirstStep',k:'court',x:5.5,y:3,s:1.8,h:60,tag:'Shipped product',d:'A plain-language guide to Indian law and the next step to take: the Act and Section, the official source, and an honest line between information and advice.',l:'https://kaustubhjain.vercel.app/work/firststep'},
{id:'helix',n:'Helix',k:'tower',x:9.5,y:1.5,s:1.3,h:150,tag:'At Bank of America',d:'A governed agentic-AI framework for CI/CD, designed around scoped permissions, approval gates, an audit trail and rollback.'},
{id:'leadloop',n:'LeadLoop',k:'loop',x:13,y:5,s:1.8,h:56,tag:'Case competition',d:'Built for the SANKALP grand finale: a research-backed model, a finale deck and a two-minute film.'},
{id:'superr',n:'SupeRR Selector',k:'stadium',x:10,y:8.5,s:2.4,h:44,tag:'Hackathon',d:"Exploratory model for the Round 1 brief of Unstop's SupeRR Selector Season 2 (Rajasthan Royals, IPL 2027 auction): rank 10 batters and 10 bowlers on reliability under pressure."},
{id:'veritas',n:'Veritas',k:'vault',x:6,y:10,s:1.8,h:74,tag:'Case competition',d:'A model, deck and Colab notebook for the AsterPay case. Submitted on 22 Nov.'},
{id:'surplus',n:'Surplus Saver',k:'shop',x:2.5,y:13,s:2,h:50,tag:'Private preview',d:'A web app for surplus food in India. In private preview, so there is no public link yet.'},
{id:'feesathi',n:'FeeSathi',k:'house',x:6.5,y:15.5,s:1.8,h:62,tag:'Live product',d:'Fees tracked. Reminders ready. Awkward asks gone. A fee book for tuition teachers.'},
{id:'firmquote',n:'FirmQuote',k:'office',x:11,y:14,s:1.7,h:110,tag:'Live product',d:'Quotes freelancers send to clients, with client approval, built for India. www.firmquote.tech'}
];
const N=S.length-1,W=48,H=24;
const pt=(x,y,z)=>[(x-y)*W,(x+y)*H-z];
const mk=(t,a,p)=>{const e=document.createElementNS(NS,t);for(const k in a)e.setAttribute(k,a[k]);if(p)p.appendChild(e);return e};
const poly=(a,c,p)=>mk('polygon',{points:a.map(v=>v.map(n=>n.toFixed(1)).join(',')).join(' '),class:c},p);
const svg=$('#sc');
let VW=960,VH=600,SC=1,camT=[0,0];
const dem=[];function placeDemos(){const sc=VW>600?1.15:.82;dem.forEach(([i,g])=>g.setAttribute('transform',`translate(${VW/2-150*sc} ${VW>600?14:10}) scale(${sc})`))}
function layout(){const r=$('#stage').getBoundingClientRect();const port=r.width<700;VW=port?420:960;VH=port?420:540;SC=port?.8:1;svg.setAttribute('viewBox',`0 0 ${VW} ${VH}`);placeDemos()}
layout();
// sky layer
const defs=mk('defs',{},svg);
const gr=mk('linearGradient',{id:'sky',x1:0,y1:0,x2:0,y2:1},defs);const g1=mk('stop',{offset:0},gr),g2=mk('stop',{offset:1},gr);
const gf=mk('radialGradient',{id:'fog',cx:.5,cy:.62,r:.75},defs);mk('stop',{offset:.62,'stop-color':'#fff','stop-opacity':0},gf);const gfe=mk('stop',{offset:1},gf);
mk('rect',{x:0,y:0,width:2000,height:2000,fill:'url(#sky)'},svg);
const stars=mk('g',{},svg);for(let i=0;i<46;i++){const r=((i*9301+49297)%233280)/233280,r2=((i*7919+1237)%104729)/104729;mk('circle',{cx:r*960,cy:r2*260,r:1+(i%3)*.5,fill:'#fff3d6'},stars)}
const orb=mk('circle',{r:26,fill:'#ffd98a'},svg);
const clouds=mk('g',{},svg);[[40,70,1],[330,120,.8],[620,50,1.2],[820,140,.7]].forEach(([x,y,s],i)=>{const c=mk('g',{class:'cloud',style:`animation-delay:${-i*22}s`},clouds);const cc=mk('g',{transform:`translate(${x} ${y}) scale(${s})`,fill:'#fff','fill-opacity':.5},c);mk('ellipse',{cx:0,cy:0,rx:60,ry:14},cc);mk('ellipse',{cx:25,cy:-10,rx:34,ry:14},cc);mk('ellipse',{cx:-24,cy:-6,rx:28,ry:11},cc)});
const world=mk('g',{},svg);
// ground
const GX0=-6,GX1=20,GY0=-6,GY1=23;
mk('polygon',{points:[pt(GX0,GY0,0),pt(GX1,GY0,0),pt(GX1,GY1,0),pt(GX0,GY1,0)].map(p=>p.join(',')).join(' '),fill:'var(--ground)'},world);
let gl='';for(let x=GX0;x<=GX1;x++)gl+=`M${pt(x,GY0,0)}L${pt(x,GY1,0)}`;for(let y=GY0;y<=GY1;y++)gl+=`M${pt(GX0,y,0)}L${pt(GX1,y,0)}`;
mk('path',{d:gl,stroke:'var(--line)','stroke-width':1,fill:'none',opacity:.5},world);
// road
const C=S.map(s=>[s.x+s.s/2,s.y+s.s+1.25]);
const legs=[];for(let i=0;i<N;i++){const a=C[i],b=C[i+1];const mid=i%2?[a[0],b[1]]:[b[0],a[1]];legs.push([a,mid,b].map(p=>pt(p[0],p[1],0)))}
const rd='M'+legs.map(l=>l.map(p=>p.join(',')).join('L')).join('L');
mk('path',{d:legs.map(l=>'M'+l.map(p=>p.join(',')).join('L')).join(' '),class:'road'},world);
mk('path',{d:legs.map(l=>'M'+l.map(p=>p.join(',')).join('L')).join(' '),class:'roadc'},world);
// items
const items=[];
const draw={};
const box=(x,y,s,h,z0,g,c)=>{c=c||['Lf','Rf','T'];poly([pt(x,y+s,z0+h),pt(x+s,y+s,z0+h),pt(x+s,y+s,z0),pt(x,y+s,z0)],c[0],g);poly([pt(x+s,y,z0+h),pt(x+s,y+s,z0+h),pt(x+s,y+s,z0),pt(x+s,y,z0)],c[1],g);poly([pt(x,y,z0+h),pt(x+s,y,z0+h),pt(x+s,y+s,z0+h),pt(x,y+s,z0+h)],c[2],g)};
const ell=(cx,cy,z,r,c,g)=>{const p=pt(cx,cy,z);return mk('ellipse',{cx:p[0],cy:p[1],rx:r*67.9,ry:r*33.9,class:c},g)};
const Lp=(b,u,z)=>pt(b.x+u*b.s,b.y+b.s,z),Rp=(b,u,z)=>pt(b.x+b.s,b.y+u*b.s,z);
const wins=(b,g,rows,cols,face)=>{const P=face=='R'?Rp:Lp;for(let r=0;r<rows;r++)for(let c=0;c<cols;c++){const u0=(c+.2)/cols,u1=(c+.7)/cols,z0=12+r*22;poly([P(b,u0,z0+12),P(b,u1,z0+12),P(b,u1,z0),P(b,u0,z0)],'win',g)}};
draw.hub=(b,g)=>{box(b.x,b.y,b.s,b.h,0,g);box(b.x+.5,b.y+.5,b.s-1,38,b.h,g);wins(b,g,2,4);const c=pt(b.x+b.s/2,b.y+b.s/2,b.h+38);mk('line',{x1:c[0],y1:c[1],x2:c[0],y2:c[1]-40,stroke:'var(--acc)','stroke-width':3},g);poly([[c[0],c[1]-40],[c[0]+26,c[1]-32],[c[0],c[1]-24]],'A',g)};
draw.court=(b,g)=>{box(b.x,b.y,b.s,b.h,0,g);for(let i=0;i<6;i++){const u=.1+i*.16;mk('line',{x1:Lp(b,u,4)[0],y1:Lp(b,u,4)[1],x2:Lp(b,u,b.h-6)[0],y2:Lp(b,u,b.h-6)[1],stroke:'var(--acc)','stroke-width':4,opacity:.6},g)}box(b.x-.12,b.y-.12,b.s+.24,9,b.h,g);poly([Lp(b,-.08,b.h+9),Lp(b,1.08,b.h+9),Lp(b,.5,b.h+34)],'T',g);mk('circle',{cx:Lp(b,.5,b.h+18)[0],cy:Lp(b,.5,b.h+18)[1],r:4,class:'A'},g)};
draw.tower=(b,g)=>{box(b.x,b.y,b.s,82,0,g);box(b.x+.15,b.y+.15,b.s-.3,45,82,g);box(b.x+.3,b.y+.3,b.s-.6,23,127,g);wins(b,g,3,2);wins(b,g,3,2,'R');for(let z=16;z<82;z+=24){mk('line',{x1:Lp(b,0,z)[0],y1:Lp(b,0,z)[1],x2:Lp(b,1,z)[0],y2:Lp(b,1,z)[1],class:'ln'},g)}const c=pt(b.x+b.s/2,b.y+b.s/2,b.h);mk('line',{x1:c[0],y1:c[1],x2:c[0],y2:c[1]-34,stroke:'var(--acc)','stroke-width':3},g);mk('circle',{cx:c[0],cy:c[1]-36,r:5,class:'A pulse'},g)};
draw.loop=(b,g)=>{box(b.x,b.y,b.s,b.h,0,g);wins(b,g,1,4);const cx=b.x+b.s/2,cy=b.y+b.s/2;ell(cx,cy,b.h,.7,'A',g).style.opacity=.25;const e=ell(cx,cy,b.h,.7,'ln',g);e.setAttribute('fill','none');e.style.strokeWidth=8;e.style.opacity=1;ell(cx,cy,b.h,.3,'T',g)};
draw.stadium=(b,g)=>{const cx=b.x+b.s/2,cy=b.y+b.s/2,r=b.s/2,c0=pt(cx,cy,0),c1=pt(cx,cy,b.h),rx=r*67.9,ry=r*33.9;mk('path',{d:`M${c0[0]-rx},${c0[1]} A${rx},${ry} 0 0 0 ${c0[0]+rx},${c0[1]} L${c1[0]+rx},${c1[1]} L${c1[0]-rx},${c1[1]} Z`,class:'Lf'},g);ell(cx,cy,b.h,r,'T',g);ell(cx,cy,b.h,r*.72,'A',g).style.opacity=.9;ell(cx,cy,b.h,r*.48,'Rf',g);mk('line',{x1:c1[0]-rx*.3,y1:c1[1]-ry*.1,x2:c1[0]+rx*.3,y2:c1[1]+ry*.1,stroke:'var(--T)','stroke-width':3,opacity:.8},g);for(let i=0;i<14;i++){const t=i/14*Math.PI*2;if(Math.sin(t)>-0.1){const x=c0[0]+Math.cos(t)*rx*.98,y=c0[1]+Math.sin(t)*ry*.98+(-b.h*.45);mk('rect',{x:x-3,y:y-5,width:6,height:9,class:'win'},g)}}};
draw.vault=(b,g)=>{box(b.x,b.y,b.s,b.h,0,g);const cz=b.h*.5,pa=[],pb=[];for(let a=0;a<28;a++){const t=a/28*Math.PI*2;pa.push(Lp(b,.5+Math.cos(t)*.32,cz+Math.sin(t)*24));pb.push(Lp(b,.5+Math.cos(t)*.2,cz+Math.sin(t)*15))}poly(pa,'A',g);poly(pb,'T',g);box(b.x+.4,b.y+.4,b.s-.8,12,b.h,g)};
draw.shop=(b,g)=>{box(b.x,b.y,b.s,b.h,0,g);for(let k=0;k<8;k++)poly([Lp(b,k/8,b.h-4),Lp(b,(k+1)/8,b.h-4),Lp(b,(k+1)/8,b.h-20),Lp(b,k/8,b.h-20)],k%2?'T':'A',g);poly([Lp(b,.4,b.h-24),Lp(b,.7,b.h-24),Lp(b,.7,2),Lp(b,.4,2)],'win',g);const c=pt(b.x+b.s/2,b.y+b.s/2,b.h);mk('circle',{cx:c[0],cy:c[1]-10,r:10,class:'A'},g);box(b.x+b.s+.15,b.y+b.s-.7,.45,13,0,g,['A2','Rf','T']);box(b.x+b.s+.15,b.y+b.s-1.3,.45,9,0,g,['A2','Rf','T'])};
draw.house=(b,g)=>{box(b.x,b.y,b.s,b.h,0,g);wins(b,g,1,3);const m=b.y+b.s/2,t=b.h+34;poly([pt(b.x-.15,b.y+b.s+.15,b.h),pt(b.x+b.s+.15,b.y+b.s+.15,b.h),pt(b.x+b.s+.15,m,t),pt(b.x-.15,m,t)],'A',g);poly([pt(b.x+b.s,b.y,b.h),pt(b.x+b.s,b.y+b.s,b.h),pt(b.x+b.s,m,t)],'Rf',g);poly([pt(b.x-.15,m,t),pt(b.x+b.s+.15,m,t),pt(b.x+b.s+.15,b.y-.15,b.h),pt(b.x-.15,b.y-.15,b.h)],'A2',g)};
draw.office=(b,g)=>{box(b.x,b.y,b.s,b.h,0,g);poly([Lp(b,.18,b.h-12),Lp(b,.82,b.h-12),Lp(b,.82,18),Lp(b,.18,18)],'T',g);[0,1,2,3].forEach(i=>{const z=b.h-30-i*14;mk('line',{x1:Lp(b,.3,z)[0],y1:Lp(b,.3,z)[1],x2:Lp(b,.7,z)[0],y2:Lp(b,.7,z)[1],stroke:'var(--acc)','stroke-width':3},g)});wins(b,g,4,2,'R');box(b.x+.4,b.y+.4,b.s-.8,14,b.h,g)};
// demos (card 300x150)
const card=(inner)=>`<rect class="wcard" width="300" height="150" rx="14"/>${inner}`;
const chip=(x,y,w,t,d)=>`<g class="a" style="--d:${d}s"><rect class="chip" x="${x}" y="${y}" width="${w}" height="44" rx="10"/><text class="tx" x="${x+w/2}" y="${y+27}" text-anchor="middle">${t}</text></g>`;
const bar=(y,w,d,l)=>`<text class="tm" x="12" y="${y+9}">${l}</text><rect class="grow accf" style="--d:${d}s;opacity:.9" x="62" y="${y}" width="${w}" height="11" rx="5"/>`;
const demos={
firststep:card(`<text class="tm" x="14" y="26">Question, explanation, next step</text>${chip(12,48,84,'Question',.3)}<path class="acs a" style="--d:.9s" d="M98 70h8m-3-4l4 4-4 4"/>${chip(108,48,84,'The law',1.1)}<path class="acs a" style="--d:1.7s" d="M194 70h8m-3-4l4 4-4 4"/>${chip(204,48,84,'Next step',1.9)}<text class="ta a" style="--d:2.7s" x="14" y="124">Legal information, not legal advice.</text>`),
helix:card(`<text class="tm" x="14" y="26">Agent proposes. A person approves.</text>${chip(12,48,70,'Plan',.3)}<path class="acs" d="M84 70h22"/><g class="a" style="--d:.9s"><rect class="chip" x="106" y="40" width="60" height="60" rx="8"/><text class="tm" x="136" y="116" text-anchor="middle">approval gate</text></g><g transform="translate(106 40)"><g class="gate"><rect x="8" y="26" width="44" height="30" fill="var(--acc)" opacity=".85" rx="4"/></g></g><path class="acs" d="M168 70h22"/>${chip(190,48,98,'Deploy',2.2)}<path class="acs pulse" stroke-dasharray="5 5" d="M240 104c-30 22-120 22-150 0m6 -5l-6 5 8 3"/><text class="ta a" style="--d:2.8s" x="96" y="140">audit trail and rollback</text>`),
leadloop:card(`<g transform="translate(70 80)"><circle class="pulse" r="44" fill="none" stroke="var(--line)" stroke-width="2"/><g class="orbit"><circle cx="44" cy="0" r="6" class="accf"/><circle cx="-22" cy="38" r="5" class="accf"/><circle cx="-22" cy="-38" r="5" class="accf"/></g><text class="tx" y="5" text-anchor="middle">loop</text></g>${chip(140,22,150,'Research model',.4)}${chip(140,70,150,'Finale deck',1)}<g class="a" style="--d:1.6s"><rect class="chip" x="140" y="118" width="150" height="26" rx="8"/><text class="tx" x="215" y="136" text-anchor="middle">2-minute film</text></g>`),
superr:card(`<text class="tm" x="14" y="24">Reliability under pressure</text>${bar(36,200,.3,'Batters')}${bar(52,176,.5,'')}${bar(68,150,.7,'')}${bar(84,120,.9,'Bowlers')}${bar(100,92,1.1,'')}<text class="ta a" style="--d:1.8s" x="14" y="132">Top 10 of each. Exploratory model.</text>`),
veritas:card(`${chip(14,26,82,'Model',.3)}${chip(109,26,82,'Deck',.7)}${chip(204,26,82,'Notebook',1.1)}<g transform="translate(150 112)"><g class="pop" style="--d:1.8s"><rect x="-76" y="-18" width="152" height="36" rx="8" fill="none" stroke="var(--acc)" stroke-width="3"/><text class="ta" y="4" text-anchor="middle" style="font-size:12px">SUBMITTED 22 NOV</text></g></g>`),
surplus:card(`<text class="tm" x="14" y="26">Surplus food, matched to people nearby</text><rect class="chip" x="16" y="52" width="50" height="50" rx="8"/><text class="tx" x="41" y="82" text-anchor="middle">shop</text><g transform="translate(78 70)"><rect class="ship accf" width="14" height="14" rx="3"/></g><g transform="translate(78 70)"><rect class="ship accf" style="animation-delay:-1.1s" width="14" height="14" rx="3"/></g><g transform="translate(78 70)"><rect class="ship accf" style="animation-delay:-2.1s" width="14" height="14" rx="3"/></g><path d="M246 52a18 18 0 0 1 18 18c0 14-18 34-18 34s-18-20-18-34a18 18 0 0 1 18-18z" class="accf"/><circle cx="246" cy="70" r="6" fill="var(--card)"/><text class="ta a" style="--d:1s" x="14" y="132">Private preview. No public link yet.</text>`),
feesathi:card(`<text class="tm" x="14" y="26">The fee book</text>${[['Fees tracked',.4],['Reminders ready',1.1],['Awkward asks gone',1.8]].map((r,i)=>`<g class="a" style="--d:${r[1]}s"><rect class="chip" x="14" y="${40+i*34}" width="272" height="28" rx="8"/><text class="tx" x="30" y="${59+i*34}">${r[0]}</text><path class="acs" d="M258 ${54+i*34}l6 6 12-14"/></g>`).join('')}`),
firmquote:card(`<g class="a" style="--d:.3s"><rect class="chip" x="16" y="16" width="130" height="118" rx="8"/><path d="M30 40h70M30 58h100M30 76h84M30 94h60" stroke="var(--line)" stroke-width="4" stroke-linecap="round"/></g><text class="tm a" style="--d:.9s" x="160" y="48">Client reviews</text><g class="a" style="--d:1.2s"><rect class="chip" x="160" y="62" width="124" height="30" rx="8"/><text class="tx" x="222" y="82" text-anchor="middle">Approve quote</text></g><g transform="translate(222 120)"><g class="pop" style="--d:1.9s"><text class="ta" text-anchor="middle" style="font-size:15px">APPROVED</text></g></g>`)
};
// place buildings and trees
const rnd=i=>{const v=Math.sin(i*127.1+311.7)*43758.5453;return v-Math.floor(v)};
const segd=(p,a,b)=>{const dx=b[0]-a[0],dy=b[1]-a[1],l=dx*dx+dy*dy||1;let t=Math.max(0,Math.min(1,((p[0]-a[0])*dx+(p[1]-a[1])*dy)/l));return Math.hypot(p[0]-a[0]-t*dx,p[1]-a[1]-t*dy)};
const gl2=[];for(let i=0;i<N;i++){const a=C[i],b=C[i+1];const mid=i%2?[a[0],b[1]]:[b[0],a[1]];gl2.push([a,mid],[mid,b])}
const stg=[];const TINT={helix:'#7a5a48',superr:'#7f9a6c',veritas:'#8a5a5a',surplus:'#6f9a78',firmquote:'#7f8c97',leadloop:'#d58a4a'};
S.forEach((b,i)=>{const g=mk('g',{class:'st b','data-i':i,tabindex:-1},null);if(TINT[b.id]){const t=TINT[b.id];g.setAttribute('style',`--bL:color-mix(in srgb,var(--L) var(--lp),${t});--bR:color-mix(in srgb,var(--R) var(--lp),${t});--bT:color-mix(in srgb,var(--T) 82%,${t})`)}
 poly([pt(b.x+.3,b.y+.3,0),pt(b.x+b.s+.5,b.y+.3,0),pt(b.x+b.s+.5,b.y+b.s+.5,0),pt(b.x+.3,b.y+b.s+.5,0)],'',g).setAttribute('style','fill:#000;opacity:.22');
 const l=mk('g',{class:'lift'},g);draw[b.k](b,l);g.onclick=()=>go(i);items.push({d:b.x+b.y+b.s,g});stg.push(g)});
for(let i=0;i<150;i++){const x=GX0+1+rnd(i*2+1)*(GX1-GX0-2),y=GY0+1+rnd(i*2+2)*(GY1-GY0-2);let ok=true;S.forEach(b=>{if(x>b.x-1.4&&x<b.x+b.s+1.4&&y>b.y-1.4&&y<b.y+b.s+1.4)ok=false});gl2.forEach(([a,b])=>{if(segd([x,y],a,b)<1)ok=false});if(!ok)continue;
 const g=mk('g',{},null);const h=26+rnd(i+9)*30,r=.35+rnd(i+5)*.15;const p=pt(x,y,0);mk('ellipse',{cx:p[0]+8,cy:p[1]+2,rx:18,ry:8,style:'fill:#000;opacity:.12'},g);mk('rect',{x:p[0]-2.5,y:p[1]-14,width:5,height:14,class:'Rf'},g);mk('ellipse',{cx:p[0],cy:p[1]-h*.7,rx:16+r*10,ry:h*.55,class:'Lf',style:'fill:var(--acc);opacity:.35'},g);mk('ellipse',{cx:p[0]-3,cy:p[1]-h*.7-4,rx:12+r*6,ry:h*.42,class:'T',style:'opacity:.9'},g);items.push({d:x+y,g})}
// lamps
let cum=0;const lamp=[];for(let i=0;i<N;i++){const l=legs[i];for(let s=0;s<l.length-1;s++){const a=l[s],b=l[s+1],len=Math.hypot(b[0]-a[0],b[1]-a[1]);for(let d=60;d<len-50;d+=130){const t=d/len,x=a[0]+(b[0]-a[0])*t+14,y=a[1]+(b[1]-a[1])*t;const g=mk('g',{},null);mk('rect',{x:x-1.5,y:y-26,width:3,height:26,class:'Rf'},g);const gl=mk('circle',{cx:x,cy:y-28,r:5,fill:'#ffc36b'},g);lamp.push(gl);const gl3=mk('circle',{cx:x,cy:y-28,r:22,fill:'#ffc36b'},g);gl3.setAttribute('class','lg');lamp.push(gl3);items.push({d:(x/W+y/H)/1.0/1+0,g,sx:y})}}}
items.sort((a,b)=>a.d-b.d).forEach(it=>world.appendChild(it.g));
// traveler
const trav=mk('g',{},world);mk('ellipse',{cx:0,cy:0,rx:13,ry:5.5,style:'fill:#000;opacity:.25'},trav);
const fig=mk('g',{},trav),FS=1.35;
const lim=(par,rx,ry,w,h,f,r)=>mk('rect',{x:rx,y:ry,width:w,height:h,rx:r||2,style:'fill:'+f+';stroke:rgba(0,0,0,.28);stroke-width:.8'},par);
const mkLimb=(x,y,fill,h,w)=>{const g=mk('g',{transform:`translate(${x} ${y})`},fig);const i=mk('g',{},g);lim(i,-w/2,0,w,h,fill,w/2);return i};
const legB=mkLimb(-2.5,-13,'#5a3a2a',13,5),armB=mkLimb(0,-27,'#a3401f',12,4.4);
const pack=lim(fig,-10,-28,6,13,'var(--R)',2.5);
const legF=mkLimb(2.5,-13,'#6b4532',13,5);
lim(fig,-6.5,-28,13,16,'var(--acc)',5);
const head=mk('g',{},fig);mk('circle',{cx:0,cy:-36,r:7.5,style:'fill:#f0c8a0;stroke:rgba(0,0,0,.28);stroke-width:.8'},head);
const hair=mk('path',{d:'M-7.6 -37 A7.6 7.6 0 0 1 7.6 -37 Q4 -41 0 -40.5 Q-4 -41 -7.6 -37Z',style:'fill:#3a2820'},head);
const hairBack=mk('circle',{cx:0,cy:-36,r:7.6,style:'fill:#3a2820'},head);
const eyes=mk('g',{},head);mk('circle',{cx:1.5,cy:-35.5,r:1.1,fill:'#2b2118'},eyes);mk('circle',{cx:5,cy:-35.5,r:1.1,fill:'#2b2118'},eyes);mk('path',{d:'M2 -32 Q3.5 -30.6 5 -32',stroke:'#7a3a2a','stroke-width':.9,fill:'none'},eyes);
const armF=mkLimb(0,-27,'#bd4a22',12,4.4);
let sxF=1,fx=1,fback=false,phase=0,pp=null,stillT=0,tnow=0;
function animTrav(p,dt){tnow+=dt;let dx=0,dy=0;if(pp){dx=p[0]-pp[0];dy=p[1]-pp[1]}pp=[p[0],p[1]];const dist=Math.hypot(dx,dy),moving=dist>.25;
 if(moving){if(Math.abs(dx)>.05)fx=dx>0?1:-1;fback=dy<-.05&&Math.abs(dy)>Math.abs(dx)*.3;phase+=dist*.22;stillT=0}else stillT+=dt;
 sxF+=(fx-sxF)*Math.min(1,dt*13);
 const sw=moving?Math.sin(phase)*32:0,bob=moving?Math.abs(Math.sin(phase))*1.8:Math.sin(tnow*2.2)*.5;
 legF.setAttribute('transform',`rotate(${sw})`);legB.setAttribute('transform',`rotate(${-sw})`);
 let af=-sw*1.1,ab=sw*1.1;
 if(!moving&&stillT<2.8&&u>.01){af=-155+Math.sin(tnow*9)*16}else if(!moving){af=3;ab=-3}
 armF.setAttribute('transform',`rotate(${af})`);armB.setAttribute('transform',`rotate(${ab})`);
 eyes.setAttribute('opacity',fback?0:1);hairBack.setAttribute('opacity',fback?1:0);hair.setAttribute('opacity',fback?0:1);
 fig.setAttribute('transform',`scale(${sxF*FS} ${FS}) translate(0 ${-bob})`);
 trav.setAttribute('transform',`translate(${p[0]} ${p[1]})`)}
for(let c=0;c<3;c++){const cg=mk('g',{},world);mk('rect',{x:-9,y:-9,width:18,height:9,rx:3,class:'A'},cg);mk('rect',{x:-4,y:-13,width:9,height:5,rx:2,class:'T'},cg);const am=mk('animateMotion',{dur:'70s',repeatCount:'indefinite',path:rd,begin:(-c*23)+'s'},cg)}
const labs=S.map((b,i)=>{const P=pt(b.x+b.s/2,b.y+b.s+2.2,0),w=Math.round(20+b.n.length*8.6);const g=mk('g',{class:'lab',transform:`translate(${P[0]} ${P[1]})`,style:'cursor:pointer'},world);mk('rect',{x:-w/2,y:-13,width:w,height:27,rx:13.5},g);const t=mk('text',{y:5.5,'text-anchor':'middle'},g);t.textContent=b.n;g.onclick=()=>go(i);g._p=P;g._w=w;return g});
// demo cards on top
const top=mk('g',{},svg);S.forEach((b,i)=>{if(!demos[b.id])return;const B=pt(b.x+b.s/2,b.y+b.s/2,0);const g=mk('g',{class:'demo','data-for':i},top);g.innerHTML=demos[b.id];dem.push([i,g])});placeDemos();
// fog overlay
const fog=mk('rect',{x:0,y:0,width:2000,height:2000,fill:'url(#fog)',style:'pointer-events:none'},svg);svg.insertBefore(fog,top);
// palette
const KF=[[0,{sky1:'#fbe3b8',sky2:'#efd9b0',ground:'#e0c08a',line:'#c49f62',L:'#d3a56c',R:'#a97a48',T:'#f8e9c9',acc:'#bd4a22',ink:'#2b2118',mute:'#5f4d38',card:'#fff6e3',road:'#9c7a52',win:'#e39a4c'},0],
[.5,{sky1:'#f6c98a',sky2:'#eeb978',ground:'#dcae72',line:'#c08e50',L:'#cc9358',R:'#9a6a3c',T:'#f4d9a8',acc:'#b03e16',ink:'#2b2118',mute:'#5a4630',card:'#fff1d6',road:'#8f6c45',win:'#f0a24e'},.15],
[.625,{sky1:'#3b2a3f',sky2:'#b2593f',ground:'#6a4a3d',line:'#7d5a49',L:'#7a5848',R:'#5a4034',T:'#94705a',acc:'#f08a55',ink:'#f5e6d0',mute:'#d2b99d',card:'#3a2a26',road:'#5e4538',win:'#ffc36b'},.6],
[1,{sky1:'#140f0d',sky2:'#2a1d17',ground:'#2a201a',line:'#43342a',L:'#4a392c',R:'#3a2c22',T:'#6a5340',acc:'#e0764a',ink:'#f1e4cf',mute:'#b59f86',card:'#2a201a',road:'#54402f',win:'#ffc36b'},1]];
const hx=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),lerp=(a,b,t)=>a+(b-a)*t,ch=(a,b,t)=>'#'+hx(a).map((v,i)=>Math.round(lerp(v,hx(b)[i],t)).toString(16).padStart(2,'0')).join('');
let mode='walk';
function pal(k){let i=0;while(i<KF.length-2&&k>KF[i+1][0])i++;const A=KF[i],B=KF[i+1],t=Math.max(0,Math.min(1,(k-A[0])/(B[0]-A[0])));const o={};for(const key in A[1]){const tt=(key=='ink'||key=='mute'||key=='card')?Math.max(0,Math.min(1,(t-.3)/.4)):t;o[key]=ch(A[1][key],B[1][key],tt)}o.glow=lerp(A[2],B[2],t);return o}
function paint(k){const p=pal(k);for(const key in p)if(key!='glow')root.style.setProperty('--'+key,p[key]);root.style.setProperty('--page',p.sky2);g1.setAttribute('stop-color',p.sky1);g2.setAttribute('stop-color',p.sky2);gfe.setAttribute('stop-color',p.sky2);gfe.setAttribute('stop-opacity',.5);root.style.setProperty('--lp',(62+26*Math.min(1,k*1.3))+'%');
 stars.setAttribute('opacity',Math.max(0,(k-.72)/.28));clouds.setAttribute('opacity',Math.max(.1,1-k*1.1));
 lamp.forEach(l=>l.setAttribute('opacity',l.getAttribute('class')=='lg'?p.glow*.22:Math.min(1,p.glow*1.2+.15)));
 const sunk=k<.8,t=k;orb.setAttribute('cx',VW*(.12+.76*t));orb.setAttribute('cy',VH*(.3-.2*Math.sin(Math.PI*Math.min(1,t)))+40);orb.setAttribute('fill',sunk?(k>.55?'#ffb36b':'#ffd98a'):'#f3ead6');orb.setAttribute('opacity',sunk?1:.9)}
// road distance
const along=(l,f)=>{const L=[];let T=0;for(let i=0;i<l.length-1;i++){const d=Math.hypot(l[i+1][0]-l[i][0],l[i+1][1]-l[i][1]);L.push(d);T+=d}let d=f*T;for(let i=0;i<L.length;i++){if(d<=L[i]||i==L.length-1){const k=Math.min(1,d/L[i]);return[l[i][0]+(l[i+1][0]-l[i][0])*k,l[i][1]+(l[i+1][1]-l[i][1])*k]}d-=L[i]}};
const posAt=u=>{const i=Math.min(N-1,Math.max(0,Math.floor(u)));if(u<=0)return pt(C[0][0],C[0][1],0);if(u>=N)return pt(C[N][0],C[N][1],0);const f=u-i;return along(legs[i],f)};
// state
let cur=0,u=0,live=-1,fixU=q.get('u')!==null?+q.get('u'):null;
const playB=$('#play');let auto=!matchMedia('(prefers-reduced-motion:reduce)').matches,dwell=0,vis=false,done=false;
const io=new IntersectionObserver(es=>{vis=es[0].isIntersecting},{threshold:.35});io.observe($('#stage'));cleanups.push(()=>io.disconnect());
function syncPlay(){playB.textContent=done?'↻':auto?'❚❚':'▶';playB.setAttribute('aria-label',done?'Replay the walk':auto?'Pause the walk':'Play the walk')}
playB.onclick=()=>{if(done){done=false;auto=true;go(0);instant=false;u=0;pp=null}else auto=!auto;dwell=0;syncPlay()};
const dots=$('#dots'),info=$('#info'),prev=$('#prev'),next=$('#next');
S.forEach((s,i)=>{const b=document.createElement('button');b.setAttribute('aria-label',s.n);b.onclick=()=>go(i);dots.appendChild(b)});
function setInfo(){const s=S[cur];info.innerHTML=`<div class="wtag">${s.tag}</div><h2>${s.n}</h2><p>${s.d}</p>${s.l?`<p><a href="${s.l}" target="_blank" rel="noopener noreferrer">Open the case study</a></p>`:''}`;
 [...dots.children].forEach((b,i)=>b.setAttribute('aria-current',i==cur));prev.disabled=cur==0;next.disabled=cur==N}
function go(i){dwell=0;cur=Math.max(0,Math.min(N,i));setInfo();if(instant){u=cur}}
let instant=false;
prev.onclick=()=>go(cur-1);next.onclick=()=>go(cur+1);
const stage=$('#stage');stage.addEventListener('keydown',e=>{if(e.key=='ArrowRight'||e.key=='ArrowDown'){e.preventDefault();go(cur+1)}if(e.key=='ArrowLeft'||e.key=='ArrowUp'){e.preventDefault();go(cur-1)}});
let sx0=null;stage.addEventListener('pointerdown',e=>{sx0=e.clientX});stage.addEventListener('pointerup',e=>{if(sx0!==null&&Math.abs(e.clientX-sx0)>50)go(cur+(e.clientX<sx0?1:-1));sx0=null});
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const mb=$('#mode');mb.onclick=()=>{mode=mode=='walk'?'day':mode=='day'?'night':'walk';mb.textContent='Time: '+mode};
function frame(dt){if(auto&&vis&&!document.hidden&&u===cur&&fixU===null){dwell+=dt;if(dwell>(cur==0?3.5:8)){dwell=0;if(cur<N)go(cur+1);else{auto=false;done=true;syncPlay()}}}
 if(fixU!==null)u=fixU;else if(still||instant)u=cur;else{const d=cur-u;u+=Math.sign(d)*Math.min(Math.abs(d),Math.max(.012,Math.abs(d)*dt*2.4))}
 if(fixU===null&&Math.abs(cur-u)<.004)u=cur;
 const k=mode=='walk'?u/N:mode=='day'?.05:1;paint(k);
 const p=posAt(u);animTrav(p,dt);
 const tr=`translate(${VW/2-p[0]*SC} ${VH*(VW>600?.74:.7)-p[1]*SC}) scale(${SC})`;world.setAttribute('transform',tr);camT=[VW/2-p[0]*SC,VH*(VW>600?.74:.7)-p[1]*SC];
 const l=(u===cur&&fixU===null)||(fixU!==null&&Math.abs(fixU-cur)<.001)?cur:-1;if(l!==live){live=l;stg.forEach((g,i)=>g.classList.toggle('live',i==l));dem.forEach(([i,g])=>{g.parentNode.classList.toggle('x',false)});dem.forEach(([i,g])=>g.classList.toggle('livedemo',i==l));root.querySelectorAll('.demo').forEach(d=>d.parentNode);}}
// demos live follow station class: demo groups live outside station g, so mirror class
const _f=frame;
function frame2(dt){_f(dt);labs.forEach((g,i)=>{g.classList.toggle('cur',i===cur);const x=g._p[0]*SC+camT[0],y=g._p[1]*SC+camT[1],hw=g._w/2*SC,cardB=(cur>0&&demos[S[cur].id])?(VW>600?190:138):0;const ok=i===cur||(Math.abs(i-u)<=1.15&&x-hw>8&&x+hw<VW-8&&y+14*SC<VH-56&&y-14*SC>cardB+4);g.style.opacity=ok?1:0;g.style.pointerEvents=ok?'auto':'none'});dem.forEach(([i,g])=>{const on=i===live;g.classList.toggle('live',on);g.style.opacity=on?1:0})}
// make .live selectors apply to demo group itself
const st=document.createElement('style');st.textContent='.wr .demo.live{opacity:1}.wr .demo.live .a{animation:fadeUp .6s ease calc(var(--d,0s)*.5) both}.wr .demo.live .pop{animation:pop .55s cubic-bezier(.2,1.4,.4,1) calc(var(--d,0s)*.5) both;transform-box:fill-box;transform-origin:center}.wr .demo.live .grow{animation:grow .9s ease calc(var(--d,0s)*.5) both;transform-box:fill-box;transform-origin:left center}.wr .demo.live .orbit{animation:spin 9s linear infinite}.wr .demo.live .ship{animation:ship 3.2s linear infinite}.wr .demo.live .gate{animation:gate .6s ease calc(var(--d,0s)*.5) both}.wr .demo.live .pulse{animation:pulse 2.2s ease-in-out infinite}';document.head.appendChild(st);
// init
const si=+q.get('s');if(q.get('s')!==null){instant=true;cur=si;u=si}
if(q.get('mode')){mode=q.get('mode');mb.textContent='Time: '+mode}
if(q.get('end'))root.classList.add('end');
setInfo();
let last=performance.now();
function loop(n){if(dead)return;const dt=Math.min(.05,(n-last)/1000);last=n;frame2(dt);requestAnimationFrame(loop)}
frame2(0);requestAnimationFrame(loop);
if(q.get('at')!==null){setTimeout(()=>{document.getAnimations().forEach(a=>{try{a.pause();a.currentTime=+q.get('at')}catch(e){}})},400)}
const rz=()=>layout();addEventListener('resize',rz);cleanups.push(()=>removeEventListener('resize',rz));syncPlay();
return ()=>{dead=true;cleanups.forEach(f=>f());svg.replaceChildren();dots.replaceChildren();info.replaceChildren()}
}

