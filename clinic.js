const $=s=>document.querySelector(s),on=(s,f)=>$(s).onclick=f,modal=$('dialog'),reduce=matchMedia('(prefers-reduced-motion: reduce)');
const anim=(el,frames,time=460)=>el.animate(frames,{duration:reduce.matches?0:time,easing:'cubic-bezier(.2,.75,.2,1)'});
function show(html,full=false){modal.classList.toggle('full',full);$('#content').innerHTML=html;if(!modal.open)modal.showModal();modal.scrollTop=0;anim($('#content'),[{opacity:0,transform:'translateY(9px)'},{opacity:1,transform:'none'}],320)}
function gallery(n){let c=cast[current],imgs=c.gallery||[{src:c.image}];show('<img src="'+imgs[n].src.split('?')[0]+'" alt="'+c.jp+'">'+(imgs.length>1?'<button id="more">別のイラスト　'+(n+1)+' / '+imgs.length+'</button>':''),true);if(imgs.length>1)on('#more',()=>gallery((n+1)%imgs.length))}
function promptView(n=0){let c=cast[current],variants=c.promptVariants||[{text:c.prompt}],v=variants[n];show('<h3>'+c.jp+'</h3><div class="tabs">'+(variants.length>1?variants.map((x,i)=>'<button aria-pressed="'+(i===n)+'">'+x.label+'</button>').join(''):'<small>APPEARANCE PROMPT</small>')+'</div><pre tabindex="0"></pre><button class="solid" id="copy">全文をコピー</button>　<button id="back">プロフィール</button><div role="status" id="status"></div>');$('pre').textContent=v.text;document.querySelectorAll('.tabs button').forEach((b,i)=>b.onclick=()=>promptView(i));on('#back',profile);on('#copy',async()=>{let status=$('#status');try{await navigator.clipboard.writeText(v.text);status.textContent='コピーしました'}catch{let sel=getSelection();sel.selectAllChildren($('pre'));status.textContent=document.execCommand('copy')?'コピーしました':'選択した文字を長押ししてコピーしてください'}})}
function profile(){let c=cast[current];show('<h3>'+c.jp+'</h3><small>'+c.en+'　'+(c.reading||c.ko||'')+'</small><p>'+c.intro+'</p><button class="solid" id="view">プロンプトを見る</button><dl>'+c.facts.map(([k,v])=>'<dt>'+k+'</dt><dd>'+v+'</dd>').join('')+'</dl>');on('#view',()=>promptView())}
on('#close',()=>modal.close());
modal.onclick=e=>{if(e.target===modal)modal.close()};
history.scrollRestoration='manual';
const el=$('#world'),pad=i=>String(i+1).padStart(2,'0');
let current=0,visited=[],fav=new Set();
try{visited=JSON.parse(localStorage.pinkVisits||'[]');fav=new Set(JSON.parse(localStorage.ibaraLikes||'[]'))}catch{}
function persist(){try{localStorage.pinkVisits=JSON.stringify(visited)}catch{}}
function choose(i){current=(i+cast.length)%cast.length;ward(cast[current])}
function bind(){on('#infoX',profile);on('#copyX',()=>promptView());on('#photoX',()=>gallery(0));on('#prevX',()=>choose(current-1));on('#nextX',()=>choose(current+1));on('#likeX',()=>{let k=cast[current].slug;fav.has(k)?fav.delete(k):fav.add(k);try{localStorage.ibaraLikes=JSON.stringify([...fav])}catch{}$('#likeX').textContent=fav.has(k)?'♥':'♡'})}
 const bunny=`<svg viewBox="0 0 90 90" width="74" stroke="#24172f" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" fill="white"><path d="M20 40C-3 3 21-12 36 31L54 31C65-11 94 4 71 40C102 95-10 96 20 40Z"/><path fill="#ff65ad" d="M28 41L23 25Q45 15 67 25L62 41Z"/><path stroke="white" d="M40 31H50M45 26V36"/><path d="M27 52l8 8m0-8-8 8M55 52l8 8m0-8-8 8M42 62q3 4 6 0"/><path stroke="#ff85ba" d="M21 65h7m34 0h7"/></svg>`;
const medicine=`<svg class="rx" aria-hidden="true" viewBox="0 0 300 105" fill="none" stroke="#25182f" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">
<defs>
<g id="cap"><rect width="40" height="19" rx="9.5" fill="#fff"/><path d="M20 0H10a9.5 9.5 0 0 0 0 19h10Z" fill="currentColor"/><path d="M7 5h6" stroke="white" stroke-width="2"/></g>
<g id="tab"><circle r="11" fill="currentColor"/><path d="M-6 6 6-6" stroke-width="2"/></g>
</defs>
<g transform="translate(12 12) rotate(-18 32 40)">
<path d="M17 16h37v9q13 4 13 15v35q0 10-10 10H13Q3 85 3 75V40q0-10 14-15Z" fill="#b3fff1" stroke="white" stroke-width="5"/>
<rect x="10" y="2" width="51" height="18" rx="5" fill="#ff7bba" stroke="white"/>
<path d="M19 7v8m8-8v8m8-8v8m8-8v8m8-8v8" stroke-width="2"/>
<path d="M4 38h62v36H4Z" fill="#fff"/>
<path d="M36 68 22 55c-8-11 7-18 14-8 8-10 22-3 14 8Z" fill="#ff65aa"/>
<path d="M36 51v10m-5-5h10" stroke="white"/>
</g>
<path d="M72 52h23l8-9 7 10h16l6-25 9 53 9-65 11 53 8-18h13q9-20 19 0h31" stroke="#ff81bc" stroke-width="3" class="trace"/>
<g class="floatingRx"><use href="#cap" transform="translate(82 23) rotate(-26)" color="#ff61ac"/><use href="#tab" x="108" y="79" color="#77ffda"/><use href="#cap" transform="translate(172 66) rotate(22)" color="#79ffdb"/><use href="#tab" x="191" y="18" color="#ff7dbb"/></g>
<g transform="translate(222 8) rotate(15 30 44)"><rect width="61" height="88" rx="8" stroke="white" fill="#a1c6df"/>
<path d="M30 1v86M1 30h59M1 58h59" stroke-dasharray="3 4" stroke-width="1.5"/>
<use href="#tab" x="15" y="15" color="#ff7dbb"/><use href="#tab" x="46" y="15" color="white"/>
<use href="#tab" x="15" y="44" color="white"/><circle cx="46" cy="44" r="10" fill="#25182f" stroke="#fff" stroke-dasharray="3 4"/>
<use href="#tab" x="15" y="73" color="#ff7dbb"/><use href="#tab" x="46" y="73" color="white"/></g>
</svg>`;
function scatter(x,y,count=8){
 if(reduce.matches)return;
 const layer=modal.open?modal:document.body;
 for(let i=0;i<count;i++){
 const bit=document.createElement('i'),a=i*6.283/count+Math.random()*.4,r=48+Math.random()*56;
 bit.className='dose d'+i%4;bit.setAttribute('aria-hidden','true');
 bit.style.left=x+'px';bit.style.top=y+'px';layer.append(bit);
 const dx=Math.cos(a)*r,dy=Math.sin(a)*r;
 bit.animate([{transform:'scale(.2)'},{transform:'translate('+dx*.7+'px,'+(dy*.7-22)+'px) rotate(90deg)',offset:.43,opacity:1},{transform:'translate('+dx+'px,'+(dy+18)+'px) rotate(230deg) scale(.55)',opacity:0}],{duration:550+Math.random()*200,easing:'ease-out'}).onfinish=()=>bit.remove()
 }
}
document.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return;
 const r=b.getBoundingClientRect();
 scatter(e.detail?e.clientX:r.left+r.width/2,e.detail?e.clientY:r.top+r.height/2,b.id==='seal'||b.id==='drawVisit'?14:7);
},true)
function dispense(action){
 if(reduce.matches)return action();
 const shell=document.createElement('div');
 shell.className='splitRx';shell.setAttribute('aria-hidden','true');shell.innerHTML='<i></i><b></b>';
 document.body.append(shell);
 setTimeout(()=>{shell.remove();if($('#drawVisit')||$('#call')){action();scatter(innerWidth*.5,innerHeight*.43,14)}},520)
}

const qp=new URLSearchParams(location.search);
for(const k of ['classic','soft','mode'])qp.delete(k);
if(qp.has('file')===false && cast.some(c=>'#'+c.slug===location.hash))qp.set('file',location.hash.slice(1));
if(location.hash==="#uchiyoso")qp.set("group","uchiyoso");
history.replaceState(history.state,'',location.pathname+(qp.size?'?'+qp:''));
let group=qp.get("group")||"";
let term='',segment=0,position=0,origin=-1;
const segments=['全員','未面会','面会済','♥ お気に入り'];
function travel(from,to){
 if(!from||!to||reduce.matches)return;
 const a=from.lastBox||from.getBoundingClientRect(),b=to.getBoundingClientRect();
 if(!a.width||!b.width||a.bottom<0||b.bottom<0||a.top>innerHeight||b.top>innerHeight)return;
 const sprite=from.cloneNode();sprite.alt='';sprite.style.cssText='position:fixed;z-index:99;pointer-events:none;object-fit:cover;object-position:top;box-shadow:0 0 0 3px white,0 8px 24px #43183333';
 document.body.append(sprite);
 const rect=r=>({top:r.top+'px',left:r.left+'px',width:r.width+'px',height:r.height+'px'});
 anim(sprite,[rect(a),rect(b)],390).finished.then(()=>sprite.remove())
}
function reception(back=false){
 document.title="面会一覧";
 document.body.classList.add('poison');
 const previous=el.querySelector('#photoX img');if(previous)previous.lastBox=previous.getBoundingClientRect();
 el.innerHTML=`<div class="ward lobby">
 <div class="wlogo">${bunny}<button id="drawVisit">ランダム受付</button></div>
 <div class="ledger"><div class="deskHead"><div><small>VISITOR CHECK-IN</small><h2>面会一覧</h2></div>${medicine}<div class="tally">面会済 <b>${String(visited.length).padStart(2,'0')}</b> / ${cast.length}<div><i style="width:${100*visited.length/cast.length}%"></i></div></div></div>
 <div class="toolsV"><div>${segments.map((s,i)=>'<button aria-pressed="'+(segment===i)+'">'+s+'</button>').join('')}</div><select id="groupV" aria-label="作品分類"><option value="">すべての作品</option><option value="original">OC</option><option value="uchiyoso">OUR WORLD</option></select><input type="search" id="queryV" placeholder="名前・特徴で検索" aria-label="名前・特徴で検索"></div>
 <div id="roster"></div></div></div>`;
 const search=$('#queryV'),grid=$('#roster'),tabs=[...el.querySelectorAll('.toolsV button')];
 search.value=term;
 const selector=$('#groupV');selector.value=group;
 selector.onchange=()=>{group=selector.value;const url=new URL(location.href);if(group)url.searchParams.set('group',group);else url.searchParams.delete('group');history.replaceState(history.state,'',url);fill()};
 function fill(){
 const q=term.toLowerCase().trim();
 grid.innerHTML=cast.map((c,i)=>{
 let v=visited.includes(i),liked=fav.has(c.slug);
 if(group&&(c.section||"original")!==group)return "";
 if(![true,!v,v,liked][segment]||![c.jp,c.en,c.ko,c.search,c.intro,c.reading].join(' ').toLowerCase().includes(q))return '';
 return `<button class="passV" data-v="${i}" aria-label="${c.jp}のカルテ${v?' 面会済':''}"><div class="passTop"><b>✚ No. ${pad(i)}</b><i></i></div><div class="passImg"><img src="${c.image}" alt="">${v?'<em>面会済</em>':''}${liked?'<strong>♥</strong>':''}</div><div class="passName"><small>${c.en}</small>${c.jp}<span aria-hidden="true" class="miniRx"></span></div></button>`
 }).join('')||'<div class="emptyV">該当するカルテがありません。<button>全員を表示</button></div>';
 }
 search.oninput=()=>{term=search.value;fill()};
 tabs.forEach((b,i)=>b.onclick=()=>{segment=i;tabs.forEach(t=>t.setAttribute('aria-pressed',t===b));fill()});
 grid.onclick=e=>{const card=e.target.closest('[data-v]');if(card)openVisit(+card.dataset.v);else if(e.target.closest('.emptyV button')){term=search.value='';selector.value='';selector.onchange();tabs[0].click()}};
 on('#drawVisit',()=>{const pool=cast.map((c,i)=>i).filter(i=>!visited.includes(i));dispense(()=>openVisit(pool.length?pool[Math.floor(Math.random()*pool.length)]:Math.floor(Math.random()*cast.length)))});
 fill();
 const card=grid.querySelector('[data-v="'+origin+'"]');
 if(back){window.scrollTo(0,position);card?.focus({preventScroll:true});if(previous&&card&&origin===current)travel(previous,card.querySelector('img'))}
 else{window.scrollTo(0,0);if(!reduce.matches)grid.querySelectorAll('.passV').forEach((b,i)=>b.animate([{transform:'translateY(18px) rotate(-2deg)'},{transform:'none'}],{duration:320,delay:Math.min(i,9)*28,fill:'backwards'}))}
}
function openVisit(i){
 position=scrollY;origin=i;
 const u=new URL(location.href);u.searchParams.set('file',cast[i].slug);u.hash='';
 history.pushState({visit:true},'',u);choose(i);
}
function routeVisit(){
 if(modal.open)modal.close();
 const n=cast.findIndex(c=>c.slug===new URLSearchParams(location.search).get('file'));
 if(n<0)reception(true);else choose(n)
}
function leaveVisit(){
 if(history.state?.visit)return history.back();
 const u=new URL(location.href);u.searchParams.delete('file');u.hash='';history.replaceState(null,'',u);reception(true)
}
function ward(c){
 document.title=c.jp+"｜面会カルテ";
 const src=el.querySelector('[data-v="'+current+'"] img');
 if(src)src.lastBox=src.getBoundingClientRect();
 const url=new URL(location.href);url.searchParams.set('file',c.slug);url.hash='';history.replaceState(history.state,'',url);
 
 document.body.classList.add('poison');
 const done=visited.includes(current),id=pad(current),traits=['HAIR','EYES'].map(k=>c.facts.find(x=>x[0]===k)||c.facts.find(x=>x[0]==='MASK'));

 el.innerHTML=`<div class="ward">
 <div class="wlogo">${bunny}<button id="allX">← 面会一覧</button></div>
 <div class="chartX">
 <div class="wbar"><b>✚　面会カルテ</b><span>MEDICAL RECORD</span><button id="likeX" aria-label="お気に入り">${fav.has(c.slug)?'♥':'♡'}</button></div>
 <div class="wbody"><button id="photoX"><img src="${c.image}" alt="${c.jp}"><span>＋</span></button>
 <div class="winfo"><div class="wname"><small>${c.en}</small><h2 class="${c.jp.length>4?'longJP':''}">${c.jp}</h2></div>
 <div class="traits">${traits.filter(Boolean).map(([k,v])=>'<div><b>'+({HAIR:'毛髪',EYES:'瞳',MASK:'仮面'}[k])+'</b><span>'+(v.startsWith('右：')?v.replace('  ','<br>'):v.split(/  | · /)[0])+'</span></div>').join('')}</div>
 <div class="wtag"><div><i></i>No. ${id}</div><span class="plaster" aria-hidden="true"></span><button id="seal" class="${done?'done':''}">${done?'面会済':'押印する'}</button></div></div>
 <div class="wbtn"><button id="infoX">詳細カルテ　↗</button><button id="copyX">プロンプト　↗</button></div></div>
 <div class="wfoot"><div class="pulse"><small>受付番号</small><b>${id}</b><svg viewBox="0 0 145 44" fill="none" stroke="currentColor" stroke-width="3"><path d="M0 24h22l6-7 6 7h14l5 12 8-33 9 39 8-18h12q9-18 18 0h37"/></svg></div>
 <button id="call">ランダム受付</button><div class="wpg"><button id="prevX" aria-label="前のカルテ">←</button><span>面会済　${visited.length} / 22</span><button id="nextX" aria-label="次のカルテ">→</button></div></div>
 </div></div>`;
 $('#allX').focus({preventScroll:true});
 window.scrollTo(0,0);
 bind();on('#allX',leaveVisit);
 travel(src,$('#photoX img'));
 on('#call',()=>{let pool=cast.map((_,i)=>i).filter(i=>i!==current&&!visited.includes(i));dispense(()=>choose(pool.length?pool[Math.floor(Math.random()*pool.length)]:current+1))});
 on('#seal',()=>{if(!visited.includes(current))visited.push(current);persist();let b=$('#seal');b.classList.add('done');b.textContent='面会済';$('.wpg span').textContent='面会済　'+visited.length+' / 22';anim(b,[{transform:'scale(1.5)'},{transform:'scale(.85)'},{transform:'none'}]);show('<h3>面会記録　'+id+'</h3><small>'+c.en+'　／　'+c.jp+'</small><p>'+c.intro+'</p><button id="again" class="solid">次の方を呼ぶ</button>');on('#again',()=>{modal.close();$('#call').click()})});
 anim($('.wbody'),[{transform:'translateX(10px) rotate(1deg)'},{transform:'none'}],310)
}
document.addEventListener('keydown',e=>{
 if(modal.open||e.repeat||!$('#allX'))return;
 if(e.key==='Escape')leaveVisit();
 if(e.key==='ArrowLeft')choose(current-1);
 if(e.key==='ArrowRight')choose(current+1)
});
window.onpopstate=routeVisit;
if(qp.has('file'))routeVisit();else reception()
