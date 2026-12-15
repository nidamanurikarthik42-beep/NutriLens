const $=s=>document.querySelector(s),st={get(k,d){try{const v=JSON.parse(localStorage.getItem(k));return v==null?d:v}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const R=[["Samosa","🥟","crunch",308,20,9,28,3,5,2,620,100,"g"],["Potato Chips","🥔","crunch",536,34,13,50,1,6,3,700,50,"g"],["Cola","🥤","drink",42,0,0,10.6,10.6,0,0,5,330,"ml"],["Cream Biscuits","🍪","sweet",480,20,10,68,32,5,1.5,300,40,"g"],["Instant Noodles","🍜","meal",450,17,8,60,3,9,2.5,1800,70,"g"],["Energy Drink","⚡","drink",45,0,0,11,11,0,0,40,250,"ml"],["Bhujia Sev","🥨","crunch",560,36,12,42,2,15,6,900,40,"g"],["Gulab Jamun","🍡","sweet",330,14,8,50,38,5,1,90,80,"g"],["Vada Pav","🍔","meal",290,13,4,38,4,7,3,650,120,"g"],["Chocolate Bar","🍫","sweet",535,30,18,57,52,7,3,80,45,"g"],["French Fries","🍟","meal",312,15,5,41,.5,3.4,3.8,400,100,"g"],["Packaged Juice","🧃","drink",48,0,0,11.5,11.5,.3,.2,10,200,"ml"],
["Roasted Makhana","🌰","crunch",360,2,1,70,1,10,14,300,30,"g"],["Roasted Chana","🫘","crunch",364,6,.8,58,5,19,17,250,40,"g"],["Baked Soya Crisps","🥠","crunch",380,6,1,40,2,32,10,420,30,"g"],["Air-popped Popcorn","🍿","crunch",387,4,.6,78,1,13,14,200,25,"g"],["Dates and Almonds","🌴","sweet",280,12,1,40,28,6,6,10,40,"g"],["Fruit Chaat","🍎","sweet",60,.3,.1,14,10,1,2.5,5,150,"g"],["Coconut Water","🥥","drink",19,.2,.1,3.7,3.7,.7,1.1,105,250,"ml"],["Buttermilk","🥛","drink",40,1,.6,4.5,4.5,3.3,0,150,250,"ml"],["Sprouts Salad","🌱","meal",90,.6,.1,15,2,7,4,30,150,"g"],["Veg Oats Upma","🥣","meal",110,3,.5,17,1,3.5,2.5,300,200,"g"],["Peanut Butter Toast","🥪","meal",280,12,2,32,4,11,6,300,70,"g"],["Curd with Honey","🍯","sweet",95,3,2,10,8,6,0,50,100,"g"]];
const cnt=(v,a)=>a.filter(t=>v>t).length,lin=(s,n)=>Array.from({length:n},(_,i)=>s*(i+1));
function score(s){const kj=s.kcal*4.184;if(s.u=="ml")return cnt(kj,[0,30,60,90,120,150,180,210,240,270])+cnt(s.sugar,[0,1.5,3,4.5,6,7.5,9,10.5,12,13.5])+cnt(s.sod,lin(90,10))-cnt(s.prot,[1.2,1.5,1.8,2.1,2.4,2.7,3]);
const N=cnt(kj,lin(335,10))+cnt(s.sugar,lin(4.5,10))+cnt(s.sat,lin(1,10))+cnt(s.sod,lin(90,10));return N-cnt(s.fib,[.9,1.9,2.8,3.7,4.7])-(N<11?cnt(s.prot,[1.6,3.2,4.8,6.4,8]):0)}
const D=R.map((r,i)=>{const s={n:r[0],e:r[1],t:r[2],kcal:r[3],fat:r[4],sat:r[5],carb:r[6],sugar:r[7],prot:r[8],fib:r[9],sod:r[10],serv:r[11],u:r[12],junk:i<12};const c=score(s);s.gi=c<=0?0:c<=4?1:c<=8?2:c<=11?3:4;s.g="ABCDE"[s.gi];return s});
const K=["kcal","fat","carb","prot","sugar","sod"],MX={};["kcal","fat","sat","carb","sugar","prot","fib","sod"].forEach(k=>MX[k]=Math.max(...D.map(d=>d[k])));
const dist=(a,b)=>Math.sqrt(K.reduce((t,k)=>t+((a[k]-b[k])/MX[k])**2,0))+(a.t==b.t?0:.35);
const swaps=s=>D.filter(x=>!x.junk&&x.u==s.u&&x.gi<s.gi).sort((a,b)=>dist(s,a)-dist(s,b)).slice(0,3);
const fm=v=>Math.round(v*10)/10,$$=s=>[...document.querySelectorAll(s)];
let user="",sel=D[0],tgt=swaps(D[0])[0],mode="100",tag="all",ch,drink=D[2];
const toast=m=>{const t=$("#toast");t.textContent=m;t.className="s";clearTimeout(toast.h);toast.h=setTimeout(()=>t.className="",2600)};
/* waves */
class Wave{constructor(c,o){this.c=c;this.x=c.getContext("2d");this.o=Object.assign({n:70,level:.5,col:["#ffb27a","#f26a21"],circle:false,bub:12},o);this.h=new Float32Array(this.o.n);this.v=new Float32Array(this.o.n);this.b=Array.from({length:this.o.bub},()=>({x:Math.random(),u:Math.random(),s:2+Math.random()*5,sp:.002+Math.random()*.004}));this.lv=0;this.t=0;const f=()=>{if(c.getClientRects().length){this.step();this.draw()}requestAnimationFrame(f)};f()}
kick(i,a){const n=this.o.n;for(let d=-4;d<=4;d++){const k=Math.min(n-1,Math.max(0,i+d));this.v[k]+=a*(1-Math.abs(d)/5)}}
step(){const h=this.h,v=this.v,n=h.length;for(let i=0;i<n;i++){const l=h[i?i-1:0],r=h[i<n-1?i+1:n-1];v[i]+=-.04*h[i]+.09*(l+r-2*h[i]);v[i]*=.975}for(let i=0;i<n;i++)h[i]+=v[i]}
draw(){const c=this.c,d=Math.min(devicePixelRatio,2),W=c.clientWidth,H=c.clientHeight,o=this.o,n=o.n,x=this.x;if(c.width!=Math.round(W*d)){c.width=Math.round(W*d);c.height=Math.round(H*d)}x.setTransform(d,0,0,d,0,0);x.clearRect(0,0,W,H);this.t+=.03;this.lv+=(o.level-this.lv)*.04;const R=Math.min(W,H)/2,top=o.circle?H/2-R+4:0,bot=o.circle?H/2+R-4:H,y0=bot-(bot-top)*this.lv;
x.save();if(o.circle){x.beginPath();x.arc(W/2,H/2,R-4,0,7);x.clip()}
[1,0].forEach(L=>{x.globalAlpha=L?.5:1;x.beginPath();x.moveTo(0,H);for(let i=0;i<n;i++){const X=i/(n-1)*W;x.lineTo(X,y0+this.h[i]*(L?6:9)+Math.sin(this.t*(L?1.4:1)+X*.018+L*2)*(L?4:6))}x.lineTo(W,H);x.closePath();const g=x.createLinearGradient(0,y0,0,bot);g.addColorStop(0,o.col[0]);g.addColorStop(1,o.col[1]);x.fillStyle=g;x.fill()});
x.globalAlpha=1;x.fillStyle="rgba(255,255,255,.55)";this.b.forEach(b=>{b.u+=b.sp;let y=bot-b.u*(bot-top);if(y<y0+8){b.u=0;b.x=Math.random();y=bot}x.beginPath();x.arc(b.x*W+Math.sin(this.t+b.s)*6,y,b.s,0,7);x.fill()});x.restore();
if(o.circle){x.lineWidth=4;x.strokeStyle="rgba(242,106,33,.7)";x.beginPath();x.arc(W/2,H/2,R-4,0,7);x.stroke()}}}
/* rail, nav, hero */
const rail=$("#rail"),app=$("#app"),SEC=["top","showcase","stories","lookup","labs","tracker","extras"];let IN=false;
const toSec=id=>app.scrollTo({top:$("#"+id).offsetTop,behavior:"smooth"});
app.addEventListener("scroll",()=>{const t=app.scrollTop;$("#pg").style.width=t/Math.max(1,app.scrollHeight-app.clientHeight)*100+"%";let c="top";SEC.forEach(id=>{if($("#"+id).offsetTop<=t+170)c=id});document.querySelectorAll("nav [data-go]").forEach(b=>b.classList.toggle("on",b.dataset.go==c))},{passive:true});
addEventListener("pointermove",e=>{const k=$("#tt");k.style.setProperty("--ry",(e.clientX/innerWidth-.5)*22+"deg");k.style.setProperty("--rx",-(e.clientY/innerHeight-.5)*14+"deg")});
function hero(){const s=D[0],t=swaps(s)[0],sv=Math.round(s.kcal*ps(s)-t.kcal*ps(t)),L=(x,n)=>`<div class="lh"><div><b class="lt">Nutrition Facts</b><span>${x.e} ${x.n}, per 100${x.u}</span></div><span class="g g${x.g} big">${x.g}</span></div><div class="lk"><small>Calories</small><b>${x.kcal}</b></div>${[["Saturated fat",x.sat+" g"],["Sugars",x.sugar+" g"],["Sodium",x.sod+" mg"],["Protein",x.prot+" g"],["Fibre",x.fib+" g"]].map(r=>`<div class="lr2"><span>${r[0]}</span><b>${r[1]}</b></div>`).join("")}<p class="ln">${n}</p>`;
$("#fc").innerHTML=`<div class="fa">${L(s,"A common late-night pick")}</div><div class="fa bk">${L(t,"Swap saves "+sv+" kcal per serving")}</div>`;
const it=D.filter(x=>x.junk&&swaps(x)[0]).map(x=>{const y=swaps(x)[0];return`<span>${x.e} ${x.n} <i class="g g${x.g} sm">${x.g}</i> → ${y.e} ${y.n} <i class="g g${y.g} sm">${y.g}</i> saves ${Math.round(x.kcal*ps(x)-y.kcal*ps(y))} kcal</span>`}).join("");$("#mq").innerHTML=it+it}
/* 3D junk to healthy carousel */
function carousel(){const P=D.filter(x=>x.junk&&swaps(x)[0]).map(x=>[x,swaps(x)[0]]),N=P.length,st=360/N,cr=$("#cr"),cs=$("#cs"),md=n=>(n%N+N)%N;let pos=0,hy=false,hold=false,vis=false,dx=null;
cs.style.setProperty("--rd",Math.round(112/Math.tan(Math.PI/N))+34+"px");
const F=x=>`<div class="cf${x.q?" cb":""}"><span class="ce">${x.e}</span><b>${x.n}</b><small>${x.kcal} kcal per 100${x.u}</small><span class="g g${x.g} big">${x.g}</span></div>`;
cr.innerHTML=P.map((p,i)=>`<div class="cc" style="--a:${i*st}deg;--i:${i}"><div class="ci">${F(p[0])}${F(Object.assign({q:1},p[1]))}</div></div>`).join("");const cards=[...cr.children];
function up(){const i=md(pos),[a,b]=P[i],sv=Math.round(a.kcal*ps(a)-b.kcal*ps(b));cr.style.setProperty("--r",-pos*st+"deg");cr.classList.toggle("hy",hy);
cards.forEach((c,j)=>{const d=md(j-i),k=Math.min(d,N-d);c.style.opacity=[1,.9,.6][k]??0;c.style.pointerEvents=k?"none":"auto"});
$("#cinfo").innerHTML=`<span style="display:flex;gap:10px;align-items:center;flex-wrap:wrap;justify-content:center;color:var(--tx);font-size:1.15rem"><b>${a.n}</b><i class="g g${a.g} sm">${a.g}</i>→<b>${b.n}</b><i class="g g${b.g} sm">${b.g}</i></span><span>saves ${sv} kcal and ${fm(Math.max(0,a.sugar*ps(a)-b.sugar*ps(b)))} g sugar per serving</span>`;
document.querySelectorAll("#cmode button").forEach(x=>x.classList.toggle("on",(x.dataset.c=="h")==hy))}
const mv=d=>{pos+=d;hy=false;up()};$("#cp").onclick=()=>mv(-1);$("#cn2").onclick=()=>mv(1);$("#copen").onclick=()=>pick(P[md(pos)][0].n,1);
document.querySelectorAll("#cmode button").forEach(x=>x.onclick=()=>{hy=x.dataset.c=="h";up()});
cs.onpointerenter=()=>hold=true;cs.onpointerleave=()=>{hold=false;dx=null};cs.onpointerdown=e=>dx=e.clientX;cs.onpointerup=e=>{if(dx!=null&&Math.abs(e.clientX-dx)>40)mv(e.clientX<dx?1:-1);else if(dx!=null){hy=!hy;up()}dx=null};
new IntersectionObserver(e=>vis=e[0].isIntersecting,{root:app,threshold:.4}).observe($("#showcase"));
setInterval(()=>{if(hold||!vis)return;if(!hy){hy=true;up()}else mv(1)},3200);up()}
/* colour-band swap stories */
function stories(){const C=[["Samosa","Same crunch. Less fry.","#a79fff"],["Cola","Sip the smart way.","#ff7a70"],["Potato Chips","Built for late-night study.","#f7c63f"],["Chocolate Bar","Sweet without the sugar rush.","#9b93f5"]],AR={crunch:["🌾","🥜","🌰"],drink:["🥥","🍋","🍊"],sweet:["🍓","🍯","🥭"],meal:["🥦","🥕","🌽"]};
const B=(c,i)=>{const a=D.find(x=>x.n==c[0]),b=swaps(a)[0],sv=Math.round(a.kcal*ps(a)-b.kcal*ps(b)),su=fm(Math.max(0,a.sugar*ps(a)-b.sugar*ps(b))),jg=Math.round(a.kcal*ps(a)/10),f=AR[b.t]||AR.crunch;
return`<div class="band${i%2?" r":""}" style="background:${c[2]}"><div class="bt"><h3>${c[1]}</h3><p>${a.n} <i class="g g${a.g} sm">${a.g}</i> becomes ${b.n} <i class="g g${b.g} sm">${b.g}</i>. That is ${sv} kcal${su>0?" and "+su+" g of sugar":""} less per serving, plus about ${jg} minutes of jogging you do not have to do.</p><button class="btn" data-n="${a.n}">Compare in the swap lab</button></div><div class="bv"><span class="bf" style="left:2%;top:16%">${f[0]}</span><span class="bf" style="right:4%;top:6%;animation-delay:-2s">${f[1]}</span><span class="bf" style="right:0;bottom:6%;animation-delay:-4s">${f[2]}</span><div class="bot"><i class="cap"></i><div class="bd2"><span class="be">${b.e}</span><b>${b.n}</b><span class="g g${b.g}">${b.g}</span></div></div></div></div>`};
$("#bands").innerHTML=B(C[0],0)+B(C[1],1)+'<div class="rb"><span style="background:#5b52d9">Honest A to E grades</span><span style="background:#ef4b4b">Fair 100 g baseline</span><span style="background:#1c8f5a">Swaps students can afford</span></div>'+B(C[2],0)+B(C[3],1)}
/* data views */
const badge=s=>`<span class="g g${s.g}">${s.g}</span>`;
function pills(){const T=[["all","All"],["crunch","Crunchy"],["sweet","Sweet"],["drink","Drinks"],["meal","Meals"]];$("#pills").innerHTML=T.map(t=>`<button class="pill ${tag==t[0]?"on":""}" data-t="${t[0]}">${t[1]}</button>`).join("")}
function grid(){const q=$("#q").value.toLowerCase().trim(),L=D.filter(s=>(tag=="all"||s.t==tag)&&s.n.toLowerCase().includes(q));
$("#grid").innerHTML=L.length?L.map(s=>`<button class="sn gl" data-n="${s.n}"><i class="em">${s.e}</i><b>${s.n}</b><small>${s.kcal} kcal per 100${s.u}</small><span>${badge(s)} <small>${s.junk?"Junk":"Healthier pick"}</small></span></button>`).join(""):`<p class="sub">No snack matches “${q}”. Try a shorter name like “chip” or “tea”.</p>`}
function pick(n,g){sel=D.find(s=>s.n==n);const w=swaps(sel);tgt=w[0]||null;lab();if(g)toSec("labs")}
const ps=s=>s.serv/100,lvl=(v,a,b)=>v<a?"A":v<b?"C":"E",lv2=(v,a,b)=>v>=a?"A":v>=b?"C":"E";
function lab(){const s=sel,k=mode=="100"?1:ps(s),w=swaps(s),ser=mode=="100"?`per 100${s.u}`:`per serving (${s.serv}${s.u})`;
const bars=[["Sat. fat",s.sat,10,lvl(s.sat,1.5,5),"g"],["Sugar",s.sugar,30,lvl(s.sugar,5,15),"g"],["Sodium",s.sod,1000,lvl(s.sod,120,600),"mg"],["Fibre",s.fib,10,lv2(s.fib,3,1.5),"g"]],cl={A:"var(--ga)",C:"var(--gc)",E:"var(--ge)"},tt=["Low","Medium","High"],tf=["High","Medium","Low"];
const kc=s.kcal*ps(s),h=`<div class="panel gl"><div class="top"><div><h2 style="margin:0">${s.e} ${s.n}</h2><p class="sub" style="margin:6px 0 0">${s.junk?"A common late-night pick.":"Already a healthier choice."} Serving ${s.serv}${s.u}, ${Math.round(kc)} kcal.</p></div><div class="row" style="align-items:center"><span style="color:var(--mu)">Health grade</span>${badge(s)}</div></div>
<div class="row" style="margin-top:16px"><button class="pill ${mode=="100"?"on":""}" data-m="100">Per 100</button><button class="pill ${mode!="100"?"on":""}" data-m="s">Per serving</button></div></div>
<div class="cols"><div class="panel gl"><h3>Traffic-light profile</h3><div class="tl">${bars.map((b,i)=>`<div><span>${b[0]}</span><span class="tr"><i style="width:${Math.min(100,b[1]/b[2]*100)}%;background:${cl[b[3]]}"></i></span><b style="color:${cl[b[3]]}">${fm(b[1])}${b[4]} ${(i==3?tf:tt)[b[3]=="A"?0:b[3]=="C"?1:2]}</b></div>`).join("")}</div>
<h3 style="margin-top:26px">Burn it off</h3><div class="ex"><div><b>${Math.round(kc/4.5)}</b>min walking</div><div><b>${Math.round(kc/10)}</b>min jogging</div><div><b>${Math.round(kc/7.5)}</b>min cycling</div></div><p class="sub" style="margin-top:10px">1 serving of ${s.n} (${Math.round(kc)} kcal) takes about ${Math.round(kc/10)} minutes of jogging.</p></div>
<div class="panel gl"><h3>${w.length?"Swap it for":"Nothing to swap"}</h3>${w.length?`<div class="sw">${w.map(x=>`<button class="${tgt==x?"on":""}" data-w="${x.n}"><i class="em" style="width:42px;height:42px;font-size:1.4rem">${x.e}</i><span><b>${x.n}</b><small>${x.serv}${x.u}, ${Math.round(x.kcal*ps(x))} kcal</small></span>${badge(x)}</button>`).join("")}</div>`:`<p class="sub" style="margin-top:12px">${s.n} is already a good choice. Pick a junk snack to see healthier swaps.</p>`}</div></div>`;
let cmp="";if(tgt){const t=tgt,tk=mode=="100"?1:ps(t),R2=[["Calories","kcal",1],["Total fat","fat",1],["Sat. fat","sat",1],["Carbs","carb",1],["Sugar","sugar",1],["Sodium (mg)","sod",1],["Protein","prot",0],["Fibre","fib",0]];
const a=x=>s[x]*k,b=x=>t[x]*tk,sp=a("sat")?Math.round((1-b("sat")/a("sat"))*100):0,dk=Math.round(a("kcal")-b("kcal")),dp=fm(b("prot")-a("prot"));
cmp=`<div class="cols"><div class="panel gl"><h3>${s.n} vs ${t.n}</h3><div class="chips"><span class="chip">${dk>=0?dk+" kcal saved":-dk+" kcal more"}</span><span class="chip">${sp}% less saturated fat</span><span class="chip">${dp>=0?"+":""}${dp}g protein</span></div>
<table><tr><th>${ser}</th><th>${s.n}</th><th>${t.n}</th><th>Change</th></tr>${R2.map(r=>{const x=fm(a(r[1])),y=fm(b(r[1])),d=fm(y-x),good=r[2]?d<0:d>0;return`<tr><td>${r[0]}</td><td>${x}</td><td>${y}</td><td class="${d==0?"":good?"up":"dn"}">${d>0?"+":""}${d}</td></tr>`}).join("")}</table>
<button class="btn" id="swp" style="margin-top:18px">I swapped this!</button></div><div class="panel gl"><h3>Nutrient balance</h3><div class="cw"><canvas id="rd"></canvas></div></div></div>`}
$("#lab").innerHTML=h+cmp;if(tgt)radar()}
function radar(){const ax=["kcal","fat","sat","carb","sugar","sod","prot","fib"],nm=["Calories","Fat","Sat. fat","Carbs","Sugar","Sodium","Protein","Fibre"],n=s=>ax.map(k=>Math.round(s[k]/MX[k]*100));
if(ch)ch.destroy();if(!window.Chart)return;Chart.defaults.color="#6b655f";ch=new Chart($("#rd"),{type:"radar",data:{labels:nm,datasets:[{label:sel.n,data:n(sel),borderColor:"#f26a21",backgroundColor:"rgba(242,106,33,.22)"},{label:tgt.n,data:n(tgt),borderColor:"#1f9d57",backgroundColor:"rgba(31,157,87,.2)"}]},options:{maintainAspectRatio:false,scales:{r:{min:0,max:100,ticks:{display:false},grid:{color:"rgba(26,23,20,.12)"},angleLines:{color:"rgba(26,23,20,.12)"},pointLabels:{color:"#1a1714"}}},plugins:{legend:{labels:{color:"#1a1714"}}}}})}
/* tracker */
const key=()=>"nl_"+user,logs=()=>st.get(key(),[]);
function track(){const L=logs(),sum=k=>fm(L.reduce((t,x)=>t+x[k],0));
$("#stats").innerHTML=[[Math.round(sum("k")),"kcal saved"],[sum("s"),"g sugar saved"],[Math.round(sum("o")),"mg sodium saved"],[L.length,"swaps logged"]].map(x=>`<div class="panel gl"><b>${x[0]}</b><span>${x[1]}</span></div>`).join("");
const days=[...Array(7)].map((_,i)=>new Date(Date.now()-(6-i)*864e5).toDateString()),on=days.map(d=>L.some(x=>new Date(x.t).toDateString()==d)),n=on.filter(Boolean).length;
tk.o.level=Math.min(1,sum("k")/1500);$("#tkn").textContent=`${Math.round(sum("k"))} of 1,500 kcal goal`;$("#pips").innerHTML=on.map((o,i)=>`<i class="${o?"on":""}">${o?"✓":i+1}</i>`).join("");
$("#bd").innerHTML=[[1,"First swap"],[3,"Hat-trick"],[5,"High five"],[7,"Full week"]].map(b=>`<i class="${n>=b[0]?"on":""}">${b[1]}</i>`).join("");
$("#log").innerHTML=L.length?L.slice(-5).reverse().map(x=>`<li><span>${x.a} → ${x.b}</span><b>${Math.round(x.k)} kcal</b></li>`).join(""):"<li>No swaps yet. Open the swap lab and press “I swapped this!”.</li>"}
function logSwap(a,b,t){const A=a.kcal*ps(a),B=b.kcal*ps(b);return{a:a.n,b:b.n,k:A-B,s:a.sugar*ps(a)-b.sugar*ps(b),o:a.sod*ps(a)-b.sod*ps(b),t}}
function sugar(){const s=drink,g=s.sugar*s.serv/100,c=g/4,f=Math.floor(c),h=c-f>=.5;$("#cubes").innerHTML="<div class='cube'></div>".repeat(f)+(h?"<div class='cube h'></div>":"");$("#cn").textContent=`1 ${s.n} (${s.serv}${s.u}) holds about ${fm(g)}g of sugar. That is roughly ${fm(c)} sugar cubes.`;
$("#dp").innerHTML=D.filter(x=>x.u=="ml"&&x.sugar>5).map(x=>`<button class="pill ${x==s?"on":""}" data-d="${x.n}">${x.e} ${x.n}</button>`).join("")}
/* events */
document.addEventListener("click",e=>{const t=e.target.closest("[data-go],[data-t],[data-n],[data-m],[data-w],[data-d],#swp,#demo,#sim,#lo");if(!t)return;
if(t.dataset.go)toSec(t.dataset.go);else if(t.dataset.t){tag=t.dataset.t;pills();grid()}else if(t.dataset.n)pick(t.dataset.n,1);else if(t.dataset.m){mode=t.dataset.m;lab()}
else if(t.dataset.w){tgt=D.find(x=>x.n==t.dataset.w);lab()}else if(t.dataset.d){drink=D.find(x=>x.n==t.dataset.d);sugar()}
else if(t.id=="swp"){const x=logSwap(sel,tgt,Date.now()),L=logs();L.push(x);st.set(key(),L);track();tk.kick(28,6);toast(`Swapped! ${Math.round(x.k)} kcal saved by choosing ${tgt.n}.`)}
else if(t.id=="demo"){pick("Samosa",1)}
else if(t.id=="sim"){const L=logs(),p=D.filter(s=>s.junk&&swaps(s)[0]);for(let i=6;i>=0;i--){const a=p[i%p.length];L.push(logSwap(a,swaps(a)[0],Date.now()-i*864e5))}st.set(key(),L);track();toast("Simulated a full week of swaps.")}
else if(t.id=="lo")flip(false)});
let db;$("#q").oninput=()=>{clearTimeout(db);db=setTimeout(grid,200)};
$("#ls").onclick=()=>{const p=$("#lp"),h=p.type=="password";p.type=h?"text":"password";$("#ls").textContent=h?"Hide":"Show"};
$("#lf").onsubmit=e=>{e.preventDefault();const r=$("#lr").value.trim().toUpperCase();if(/^NL0(0[1-9]|[1-4]\d|50)$/.test(r)&&$("#lp").value=="snack@123")flip(true,r);else $("#err").textContent="Roll number or password does not match. Use NL001 to NL050 with snack@123."};
$("#gb").onclick=()=>flip(true,"GUEST");
function flip(inn,u){if(inn){user=u;IN=true;$("#who").textContent=u=="GUEST"?"Guest":u;lc.o.level=1;setTimeout(()=>{rail.classList.remove("locked");app.scrollTop=0;track();rail.scrollTo({left:innerWidth,behavior:"smooth"});setTimeout(()=>document.body.classList.add("in"),500)},800)}else{IN=false;document.body.classList.remove("in");rail.scrollTo({left:0,behavior:"smooth"});setTimeout(()=>{rail.classList.add("locked");lc.o.level=.25;$("#lp").value="";$("#err").textContent=""},900)}}
pills();grid();lab();sugar();hero();carousel();stories();
const lw=new Wave($("#lw"),{n:50,level:0,circle:true,bub:8}),lc=new Wave($("#lc"),{n:80,level:.25,circle:true,bub:16}),tk=new Wave($("#tk"),{n:60,bub:10});
addEventListener("pointermove",e=>{if(IN)return;const r=$("#lc").getBoundingClientRect();lc.kick(Math.floor((e.clientX-r.left)/r.width*80),Math.max(-5,Math.min(5,e.movementX*.25)))});setInterval(()=>{if(!IN)lc.kick(Math.floor(Math.random()*80),3)},1500);
const fill=()=>{lc.o.level=.25+Math.min(.25,$("#lr").value.length*.05)+Math.min(.25,$("#lp").value.length*.04)};$("#lr").addEventListener("input",fill);$("#lp").addEventListener("input",fill);
$("#tk").addEventListener("pointermove",e=>tk.kick(Math.floor(e.offsetX/e.target.clientWidth*60),Math.max(-5,Math.min(5,e.movementX*.3))));
[...document.querySelectorAll(".lg>*")].forEach((e,i)=>{if(i)e.style.animationDelay=i*.08+"s"});
const p0=performance.now();(function ld(){const p=Math.min(1,(performance.now()-p0)/2000);lw.o.level=p;$("#pc").textContent=Math.round(p*100)+"%";if(Math.random()<.07)lw.kick(25,2.5);
if(p<1)requestAnimationFrame(ld);else setTimeout(()=>{$("#ld").style.opacity=0;$("#login").hidden=false;setTimeout(()=>$("#ld").remove(),600)},500)})();

/* card tilt + spotlight on cards */
document.addEventListener("pointermove",e=>{const c=e.target.closest&&e.target.closest(".gl");if(!c)return;const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;c.style.setProperty("--mx",x*100+"%");c.style.setProperty("--my",y*100+"%");if(c.classList.contains("sn"))c.style.transform=`perspective(700px) rotateY(${(x-.5)*14}deg) rotateX(${(.5-y)*14}deg) translateY(-4px)`});
document.addEventListener("pointerout",e=>{const c=e.target.closest&&e.target.closest(".sn");if(c&&!c.contains(e.relatedTarget))c.style.transform=""});
document.addEventListener("click",e=>{const h=e.target.closest(".hk");$$(".hk.open").forEach(x=>x!=h&&x.classList.remove("open"));if(h)h.classList.toggle("open")});
