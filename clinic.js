((originals)=>{
const translations={
 "yuan": [
  [
   "유안",
   "긴 붉은 머리를 반묶음으로 올린 차분한 인상의 남성. 살짝 내리깐 은빛 눈과 목에서 어깨로 이어지는 문신이 눈에 띈다.",
   "크림슨 레드 · 긴 머리, 반묶음",
   "메탈릭 실버",
   "근육질에 넓은 어깨",
   "여러 개의 피어싱, 목과 어깨의 문신"
  ],
  [
   "His long crimson hair is tied half up. Beneath a calm expression, silver eyes look down. Tattoos run from his neck to his shoulders.",
   "Crimson red · Long, half up",
   "Metallic silver",
   "Muscular, broad shoulders",
   "Multiple piercings and tattoos on his neck and shoulders"
  ]
 ],
 "alru": [
  [
   "아르루",
   "윤기 나는 검은 머리 위로 커다란 늑대 귀가 아래로 늘어져 있다. 오른쪽 눈은 금색, 왼쪽 눈은 흰색이다. 머리칼에 하얀 깃털이 살짝 닿아 있다.",
   "검은색 · 매끈한 긴 생머리",
   "오른쪽 금색  왼쪽 흰색",
   "검은 늑대 귀와 꼬리",
   "하얀 깃털, 차분한 표정"
  ],
  [
   "Large wolf ears droop over sleek black hair. Her right eye is gold and her left is white. A white feather brushes her hair.",
   "Black · Long and sleek",
   "Right: gold  Left: white",
   "Black wolf ears and a wolf tail",
   "White feather, calm expression"
  ]
 ],
 "kate": [
  [
   "케이트",
   "연한 크림색 귀와 풍성한 꼬리를 지닌 시베리안 고양이 수인 청년. 부스스한 금발 사이로 나른한 호박색 눈이 보이고 입가에는 작은 송곳니가 비친다.",
   "시베리안 고양이 수인",
   "따뜻한 금발 · 폭신한 숏 레이어드 컷",
   "호박색 · 반쯤 감긴 눈",
   "크림색 귀와 큰 꼬리, 작은 송곳니와 금색 피어싱"
  ],
  [
   "A young Siberian cat boy with pale cream ears and a bushy tail. Tousled golden locks frame half-lidded amber eyes. Small fangs peek out when he smiles.",
   "Siberian cat boy",
   "Warm gold · Short, fluffy layers",
   "Amber · Half-lidded",
   "Cream ears, large tail, small fangs and gold piercings"
  ]
 ],
 "momo": [
  [
   "모모",
   "차분한 로즈 핑크색 머리를 뒤로 작게 말아 묶은 청년. 은근한 색기가 감도는 검은 눈과 귓가에 겹겹이 달린 은색 피어싱이 부드러운 인상에 날카로움을 더한다.",
   "인간 · 성인 남성",
   "뮤트 로즈 · 레이어드 컷, 작은 번",
   "짙은 검은색 · 날카롭게 반쯤 감긴 눈",
   "긴 앞머리, 여러 개의 은색 피어싱"
  ],
  [
   "He ties his dusty rose hair in a small bun at the back. His dark, sultry gaze and rows of silver piercings give a sharp edge to his gentle expression.",
   "Human · Adult man",
   "Dusty rose · Layered, small bun",
   "Deep black · Sharp, half-lidded",
   "Long bangs and multiple silver piercings"
  ]
 ],
 "ragna": [
  [
   "라그나",
   "묵직하게 휘어진 검은 양 뿔과 왼쪽 눈을 가린 안대가 특징인 남성. 드러난 오른쪽 눈은 금빛이다. 얼굴에서 목과 가슴까지 검은 봉합 자국이 이어진다.",
   "검은색 · 크게 말린 양 뿔",
   "오른쪽 금색  왼쪽 검은 안대",
   "검은색 · 긴 머리, 가운데 가르마",
   "얼굴과 목, 가슴의 검은 봉합 자국"
  ],
  [
   "Heavy black ram horns curl around his head. A patch covers his left eye, leaving the golden right eye visible. Black stitches trail from his face down his neck and chest.",
   "Black · Large, curled",
   "Right: gold  Left: black eyepatch",
   "Black · Long, center part",
   "Black stitches on the face, neck and chest"
  ]
 ],
 "ryona": [
  [
   "료나",
   "긴 백금발 사이로 새까만 속머리가 비친다. 비대칭 앞머리 아래 나른한 은회색 눈과 잔잔한 미소가 어우러진다. 쇄골에서 어깨까지 검은 학 문신이 펼쳐져 있다.",
   "백금발과 검은색 · 긴 머리, 깊은 옆가르마",
   "은회색 · 차분하게 내리깐 눈",
   "잘록한 허리와 굴곡진 몸매",
   "쇄골과 어깨의 학 문신, 여러 개의 은색 피어싱과 뺨의 점"
  ],
  [
   "Jet black shows beneath her long platinum hair. Asymmetrical bangs frame silver-gray eyes and a soft smile. Silver piercings line her ears, and a black crane tattoo spans her collarbone and shoulder.",
   "Platinum blond over black · Long, deep side part",
   "Silver gray · Relaxed, half-lidded",
   "Curvy, narrow waist",
   "Crane tattoo, silver piercings and a beauty mark on her cheek"
  ]
 ],
 "yukino": [
  [
   "유키노",
   "윤기 나는 긴 흑발과 잿빛이 도는 보랏빛 아몬드형 눈을 지닌 여성. 왼쪽 눈 아래에 작은 점이 있고 왼쪽 목에서 어깨까지 뱀과 석산 문신이 이어진다.",
   "검은색 · 긴 생머리, 시스루뱅",
   "애시 라벤더",
   "흰 피부, 유연한 체형",
   "왼쪽 눈 밑의 점, 왼쪽 목과 어깨의 뱀과 석산 문신"
  ],
  [
   "Her long black hair has a soft sheen. A tiny beauty mark sits beneath her left almond-shaped lavender eye. A snake and red spider lilies wind from the left side of her neck to her shoulder.",
   "Black · Long and straight, wispy bangs",
   "Ash lavender",
   "Fair skin, lithe build",
   "Beauty mark under the left eye, snake and spider lily tattoo on the left side of her neck and shoulder"
  ]
 ],
 "chaolin": [
  [
   "차오린",
   "짧은 흰 머리의 윗부분을 작게 말아 묶고 긴 앞머리로 한쪽 눈을 가렸다. 청록색 머리띠와 붉은 장식 뿔, 검정과 금색의 중국풍 의상이 특징이다.",
   "흰색 · 짧은 머리, 반묶음 번, 한쪽 눈을 덮는 앞머리",
   "검은색",
   "붉게 휜 장식 뿔과 청록색 머리띠",
   "검정과 금색의 중국풍 옷, 노란 숄과 꽃 자수, 붉은 리본"
  ],
  [
   "She gathers the top of her short white hair into a tiny bun. Long bangs cover one eye. A turquoise headband and red decorative horns complement her black and gold Chinese outfit.",
   "White · Short, half-up bun, bangs over one eye",
   "Black",
   "Curved red decorative horns and turquoise headband",
   "Black and gold Chinese attire, yellow shawl, floral embroidery and red ribbon"
  ]
 ]
};
const labels=[["男性","남성","Men"],["女性","여성","Women"],["すべて","모두","All"],["性別","성별","Gender"],["全員","전체","All"],["未面会","미면회","Unvisited"],["面会済","면회 완료","Visited"],["お気に入り","즐겨찾기","Favorites"],["面会一覧","면회 명단","Visitors"],["ランダム受付","랜덤 접수","Random"],["作品分類","작품 분류","Collection"],["すべての作品","전체 작품","All collections"],["名前・特徴で検索","이름·특징 검색","Search names or traits"],["該当するカルテがありません。","일치하는 차트가 없어요.","No matching records."],["全員を表示","전체 보기","Show all"],["面会カルテ","면회 차트","Visitor chart"],["押印する","도장 찍기","Stamp"],["詳細カルテ","상세 차트","Details"],["プロンプトを見る","프롬프트 보기","View prompt"],["プロンプト","프롬프트","Prompt"],["受付番号","접수 번호","No."],["前のカルテ","이전 차트","Previous chart"],["次のカルテ","다음 차트","Next chart"],["面会記録","면회 기록","Visit log"],["次の方を呼ぶ","다음 사람 부르기","Call next"],["別のイラスト","다른 일러스트","Next artwork"],["全文をコピー","전체 복사","Copy prompt"],["プロフィール","프로필","Profile"],["コピーしました","복사했어요","Copied"],["選択した文字を長押ししてコピーしてください","선택한 텍스트를 길게 눌러 복사해 주세요.","Press and hold the selected text to copy."],["服装あり","의상 포함","With outfit"],["服装なし","의상 제외","Without outfit"],["閉じる","닫기","Close"],["毛髪","머리","Hair"],["瞳","눈","Eyes"],["仮面","가면","Mask"],["HAIR","머리","Hair"],["EYES","눈","Eyes"],["MASK","가면","Mask"],["BUILD","체형","Build"],["DETAILS","특징","Details"],["FEATURE","특징","Features"],["OUTFIT","의상","Outfit"],["SPECIES","종족","Species"],["HORNS","뿔","Horns"],["APPEARANCE PROMPT","외형 프롬프트","Appearance prompt"],["VISITOR CHECK-IN","면회 접수","CHECK-IN"],["MEDICAL RECORD","진료 기록","MEDICAL RECORD"]];
let language='ja';
try{language=localStorage.visitorLanguage||'ja'}catch{}
if(!['ja','ko','en'].includes(language))language='ja';
const cast=originals.map(c=>({...c}));
const names=['ja','ko','en'];
const ui=new Map(labels.map(row=>[row[0],row]));
const pattern=new RegExp(labels.map(row=>row[0]).filter(s=>!/^[A-Z]+$/.test(s)).sort((a,b)=>b.length-a.length).join('|'),'g');
const t=s=>ui.get(s)?.[names.indexOf(language)]||s;
const tr=s=>language==='ja'?s:s.replace(pattern,t);
function localize(){
 document.documentElement.lang=language;
 document.querySelector('#close').ariaLabel=t('閉じる');
 cast.forEach((c,i)=>{
  const src=originals[i], [ko,en]=translations[c.slug]||[[src.ko||src.jp,src.intro,...src.facts.map(x=>x[1])],[src.intro,...src.facts.map(x=>x[1])]], english=src.en[0]+src.en.slice(1).toLowerCase();
  const localized=language==='ko'?ko.slice(1):language==='en'?en:null;
  c.jp=language==='ja'?src.jp:language==='ko'?ko[0]:english;
  c.en=language==='en'?src.jp:src.en;
  c.ko=ko[0];
  c.intro=localized?localized[0]:src.intro;
  c.facts=src.facts.map(([k,v],j)=>[k,localized?localized[j+1]:v]);
  c.search=[src.search,src.jp,src.en,src.reading,src.intro,...src.facts.flat(),...ko,...en].join(' ');
 });
}
function switcher(){
 return '<div class="languages" role="group" aria-label="Language">'+['日本語','한국어','English'].map((name,i)=>'<button type="button" lang="'+names[i]+'" data-language="'+names[i]+'" aria-pressed="'+(language===names[i])+'">'+name+'</button>').join('')+'</div>'
}
let reopen;
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-language]');if(!b||language===b.dataset.language)return;
 const offset=scrollY,ms=modal.scrollTop,detail=!!document.querySelector('.chartX');
 language=b.dataset.language;
 try{localStorage.visitorLanguage=language}catch{}
 localize();
 if(detail)ward(cast[current]);else reception();
 if(modal.open&&reopen){reopen();modal.scrollTop=ms}
 window.scrollTo(0,offset);
 (modal.open?modal:el).querySelector('[data-language="'+language+'"]')?.focus({preventScroll:true});
});
localize();
const langStyle=document.createElement('style');
langStyle.textContent=`
.languages{display:flex;gap:2px;background:var(--milk);border:2px solid var(--ink);border-radius:40px;box-shadow:1px 2px var(--ink);padding:3px;align-items:center;width:max-content}
body.poison .languages button,body.poison dialog .languages button{white-space:nowrap;background:none;border:none;box-shadow:none;margin:0;padding:8px 13px;line-height:1.3;border-radius:28px;color:var(--ink);font:bold 14px system-ui,sans-serif}
body.poison .languages button[aria-pressed=true]{background:var(--ink);color:var(--shine)}
dialog .languages{margin:0 0 18px}
html:not(:lang(ja)) .ward :is(button,h2,.passName,.deskHead h2,.wbar b,.traits b,.tally),html:not(:lang(ja)) dialog :is(h3,button,dt){font-family:system-ui,sans-serif;font-weight:800;letter-spacing:0}
html:lang(ko) .ward,html:lang(ko) dialog{word-break:keep-all}
html:lang(en) .wname h2,html:lang(en) .passName{font-family:Pop,system-ui,sans-serif;font-weight:400}
html:not(:lang(ja)) .traits b{min-width:46px}
html:not(:lang(ja)) .deskHead small{letter-spacing:.03em}
html:not(:lang(ja)) .toolsV>div{flex-wrap:wrap}
html:not(:lang(ja)) .passName small{letter-spacing:.03em}
@media(max-width:680px){
body.poison .languages button,body.poison dialog .languages button{font-size:12px;padding:8px 7px}
.ward .wlogo{flex-wrap:wrap;row-gap:8px}
html:not(:lang(ja)) .deskHead .rx{width:26%}
html:not(:lang(ja)) .deskHead h2{font-size:19px}
html:not(:lang(ja)) .ward .toolsV button{font-size:11px;padding:9px 4px}
html:not(:lang(ja)) .ward .tally{font-size:10px}
html:not(:lang(ja)) .ward .wfoot{gap:7px}
html:not(:lang(ja)) #groupV{font-size:12px}
html:not(:lang(ja)) .ward #seal{font-size:11px}
html:not(:lang(ja)) .ward .wbar b{font-size:14px}
html:not(:lang(ja)) .ward .wbar span{font-size:9px;letter-spacing:0}
}
@media(max-width:365px){.ward .wlogo svg{display:none}.ward .toolsV>div{display:grid;grid-template-columns:1fr 1fr}}
`;
langStyle.textContent+='@media(max-width:680px){.poison .toolsV #queryV{grid-column:1/-1}}';langStyle.textContent+='.ward .wname .partnerBadge{display:inline-block;vertical-align:middle;margin-left:7px;padding:2px 7px;border:1px solid var(--light);border-radius:999px;background:var(--milk);color:var(--label);font:700 11px/1.4 system-ui,sans-serif;white-space:nowrap}';
document.head.append(langStyle);
const $=s=>document.querySelector(s),on=(s,f)=>$(s).onclick=f,modal=$('dialog'),reduce=matchMedia('(prefers-reduced-motion: reduce)');
const anim=(el,frames,time=460)=>el.animate(frames,{duration:reduce.matches?0:time,easing:'cubic-bezier(.2,.75,.2,1)'});
function show(html,full=false){modal.classList.toggle('full',full);$('#content').innerHTML=(full?'':switcher())+tr(html);if(!modal.open)modal.showModal();modal.scrollTop=0;anim($('#content'),[{opacity:0,transform:'translateY(9px)'},{opacity:1,transform:'none'}],320)}
function gallery(n){let c=cast[current],imgs=c.gallery||[{src:c.image}];show('<img src="'+imgs[n].src.split('?')[0]+'" alt="'+c.jp+'">'+(imgs.length>1?'<button id="more">別のイラスト　'+(n+1)+' / '+imgs.length+'</button>':''),true);if(imgs.length>1)on('#more',()=>gallery((n+1)%imgs.length))}
function promptView(n=0){reopen=()=>promptView(n);let c=cast[current],variants=c.promptVariants||[{text:c.prompt}],v=variants[n];show('<h3>'+c.jp+'</h3><div class="tabs">'+(variants.length>1?variants.map((x,i)=>'<button aria-pressed="'+(i===n)+'">'+x.label+'</button>').join(''):'<small>APPEARANCE PROMPT</small>')+'</div><pre tabindex="0"></pre><button class="solid" id="copy">全文をコピー</button>　<button id="back">プロフィール</button><div role="status" id="status"></div>');$('pre').textContent=v.text;document.querySelectorAll('.tabs button').forEach((b,i)=>b.onclick=()=>promptView(i));on('#back',profile);on('#copy',async()=>{let status=$('#status');try{await navigator.clipboard.writeText(v.text);status.textContent=t('コピーしました')}catch{let sel=getSelection();sel.selectAllChildren($('pre'));status.textContent=document.execCommand('copy')?t('コピーしました'):t('選択した文字を長押ししてコピーしてください')}})}
function profile(){reopen=profile;let c=cast[current];show('<h3>'+c.jp+'</h3><small>'+c.en+'　'+(language==='ja'?(c.reading||c.ko||''):'')+'</small><p>'+c.intro+'</p><button class="solid" id="view">プロンプトを見る</button><dl>'+c.facts.map(([k,v])=>'<dt>'+t(k)+'</dt><dd>'+v+'</dd>').join('')+'</dl>');on('#view',()=>promptView())}
on('#close',()=>modal.close());
modal.onclick=e=>{if(e.target===modal)modal.close()};
history.scrollRestoration='manual';
const el=$('#world'),pad=i=>String(i+1).padStart(2,'0');
let current=0,visited=[],fav=new Set();
const legacyVisits=["yuan","alru","kate","momo","ragna",null,"ryona","yukino","chaolin",null,null,null,null,null,null,null,null,null,null,null,null,null];
function persist(){try{localStorage.visitSlugs=JSON.stringify(visited.map(i=>cast[i].slug))}catch{}}
try{
 const ids=localStorage.visitSlugs?JSON.parse(localStorage.visitSlugs):JSON.parse(localStorage.pinkVisits||'[]').map(i=>legacyVisits[i]);
 visited=cast.flatMap((c,i)=>ids.includes(c.slug)?[i]:[]);
 persist();
 localStorage.removeItem('pinkVisits');
 fav=new Set(JSON.parse(localStorage.ibaraLikes||'[]').filter(k=>cast.some(c=>c.slug===k)));
 localStorage.ibaraLikes=JSON.stringify([...fav]);
}catch{}
function choose(i){current=(i+cast.length)%cast.length;ward(cast[current])}
function bind(){on('#infoX',profile);on('#copyX',()=>promptView());on('#photoX',()=>gallery(0));on('#prevX',()=>step(-1));on('#nextX',()=>step(1));on('#likeX',()=>{let k=cast[current].slug;fav.has(k)?fav.delete(k):fav.add(k);try{localStorage.ibaraLikes=JSON.stringify([...fav])}catch{}$('#likeX').textContent=fav.has(k)?'♥':'♡'})}
 const bunny=`<svg viewBox="0 0 90 90" width="74" stroke="var(--ink)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" fill="white"><path d="M20 40C-3 3 21-12 36 31L54 31C65-11 94 4 71 40C102 95-10 96 20 40Z"/><path fill="var(--red)" d="M28 41L23 25Q45 15 67 25L62 41Z"/><path stroke="white" d="M40 31H50M45 26V36"/><path d="M27 52l8 8m0-8-8 8M55 52l8 8m0-8-8 8M42 62q3 4 6 0"/><path stroke="var(--light)" d="M21 65h7m34 0h7"/></svg>`;
const medicine=`<svg class="rx" aria-hidden="true" viewBox="0 0 300 105" fill="none" stroke="var(--ink)" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">
<defs>
<g id="cap"><rect width="40" height="19" rx="9.5" fill="#fff"/><path d="M20 0H10a9.5 9.5 0 0 0 0 19h10Z" fill="currentColor"/><path d="M7 5h6" stroke="white" stroke-width="2"/></g>
<g id="tab"><circle r="11" fill="currentColor"/><path d="M-6 6 6-6" stroke-width="2"/></g>
</defs>
<g transform="translate(12 12) rotate(-18 32 40)">
<path d="M17 16h37v9q13 4 13 15v35q0 10-10 10H13Q3 85 3 75V40q0-10 14-15Z" fill="var(--shine)" stroke="white" stroke-width="5"/>
<rect x="10" y="2" width="51" height="18" rx="5" fill="var(--light)" stroke="white"/>
<path d="M19 7v8m8-8v8m8-8v8m8-8v8m8-8v8" stroke-width="2"/>
<path d="M4 38h62v36H4Z" fill="#fff"/>
<path d="M36 68 22 55c-8-11 7-18 14-8 8-10 22-3 14 8Z" fill="var(--red)"/>
<path d="M36 51v10m-5-5h10" stroke="white"/>
</g>
<path d="M72 52h23l8-9 7 10h16l6-25 9 53 9-65 11 53 8-18h13q9-20 19 0h31" stroke="var(--light)" stroke-width="3" class="trace"/>
<g class="floatingRx"><use href="#cap" transform="translate(82 23) rotate(-26)" color="var(--red)"/><use href="#tab" x="108" y="79" color="var(--shine)"/><use href="#cap" transform="translate(172 66) rotate(22)" color="var(--shine)"/><use href="#tab" x="191" y="18" color="var(--red)"/></g>
<g transform="translate(222 8) rotate(15 30 44)"><rect width="61" height="88" rx="8" stroke="white" fill="#a1c6df"/>
<path d="M30 1v86M1 30h59M1 58h59" stroke-dasharray="3 4" stroke-width="1.5"/>
<use href="#tab" x="15" y="15" color="var(--red)"/><use href="#tab" x="46" y="15" color="white"/>
<use href="#tab" x="15" y="44" color="white"/><circle cx="46" cy="44" r="10" fill="var(--ink)" stroke="#fff" stroke-dasharray="3 4"/>
<use href="#tab" x="15" y="73" color="var(--red)"/><use href="#tab" x="46" y="73" color="white"/></g>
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
qp.delete('group');if(!cast.some(c=>c.slug===qp.get('file')))qp.delete('file');
history.replaceState(history.state,'',location.pathname+(qp.size?'?'+qp:''));

let term='',segment=0,position=0,origin=-1;
const categories=['all','male','female']
let gender=0
const inGroup=c=>!gender||c.gender===categories[gender]
const groupIndices=()=>cast.map((_,i)=>i).filter(i=>inGroup(cast[i]))
function step(delta){
 const ids=groupIndices()
 choose(ids[(ids.indexOf(current)+delta+ids.length)%ids.length])
}
function pickFrom(ids){
 const fresh=ids.filter(i=>!visited.includes(i))
 const pool=fresh.length?fresh:ids
 return pool[Math.floor(Math.random()*pool.length)]
}
const segments=['すべて','未面会','面会済','♥ お気に入り'];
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
 document.title=t("面会一覧");
 document.body.classList.add('poison');
 const previous=el.querySelector('#photoX img');if(previous)previous.lastBox=previous.getBoundingClientRect();
 el.innerHTML=tr(`<div class="ward lobby">
 <div class="wlogo">${bunny}${switcher()}<button id="drawVisit">ランダム受付</button></div>
 <div class="ledger"><div class="deskHead"><div><small>VISITOR CHECK-IN</small><h2>面会一覧</h2></div>${medicine}<div class="tally">面会済 <b>${String(visited.length).padStart(2,'0')}</b> / ${cast.length}<div><i style="width:${100*visited.length/cast.length}%"></i></div></div></div>
 <div class="genderTabs" role="group" aria-label="性別">${['全員','男性','女性'].map((s,i)=>'<button aria-pressed="'+(i===gender)+'">'+s+' <small>'+cast.filter(c=>!i||c.gender===categories[i]).length+'</small></button>').join('')}</div>
 <div class="toolsV"><div>${segments.map((s,i)=>'<button aria-pressed="'+(segment===i)+'">'+s+'</button>').join('')}</div><input type="search" id="queryV" placeholder="名前・特徴で検索" aria-label="名前・特徴で検索"></div>
 <div id="roster"></div></div></div>`);
 const search=$('#queryV'),grid=$('#roster'),tabs=[...el.querySelectorAll('.toolsV button')];
 search.value=term;
 const genders=[...el.querySelectorAll('.genderTabs button')]
 genders.forEach((b,i)=>b.onclick=()=>{gender=i;genders.forEach(x=>x.setAttribute('aria-pressed',x===b));fill()})


 function fill(){
 const q=term.toLowerCase().trim();
 grid.innerHTML=tr(cast.map((c,i)=>{
 let v=visited.includes(i),liked=fav.has(c.slug);

 if(!inGroup(c)||![true,!v,v,liked][segment]||![c.jp,c.en,c.ko,c.search,c.intro,c.reading].join(' ').toLowerCase().includes(q))return '';
 return `<button class="passV" data-v="${i}" aria-label="${c.jp} ${t("面会カルテ")}${v?' 面会済':''}"><div class="passTop"><b>✚ No. ${pad(i)}</b><i></i></div><div class="passImg"><img src="${c.image}" alt="">${v?'<em>面会済</em>':''}${liked?'<strong>♥</strong>':''}</div><div class="passName"><small>${c.en}</small>${c.jp}<span aria-hidden="true" class="miniRx"></span></div></button>`
 }).join('')||'<div class="emptyV">該当するカルテがありません。<button>全員を表示</button></div>');
 $('#drawVisit').disabled=!grid.querySelector('[data-v]');
 }
 search.oninput=()=>{term=search.value;fill()};
 tabs.forEach((b,i)=>b.onclick=()=>{segment=i;tabs.forEach(t=>t.setAttribute('aria-pressed',t===b));fill()});
 grid.onclick=e=>{const card=e.target.closest('[data-v]');if(card)openVisit(+card.dataset.v);else if(e.target.closest('.emptyV button')){term=search.value='';segment=0;genders[0].click();tabs[0].click()}};
 on('#drawVisit',()=>{const ids=[...grid.querySelectorAll('[data-v]')].map(b=>+b.dataset.v);if(ids.length)dispense(()=>openVisit(pickFrom(ids.filter(i=>inGroup(cast[i])).length?ids.filter(i=>inGroup(cast[i])):groupIndices())))})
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
 document.title=c.jp+"｜"+t("面会カルテ");
 const src=el.querySelector('[data-v="'+current+'"] img');
 if(src)src.lastBox=src.getBoundingClientRect();
 const url=new URL(location.href);url.searchParams.set('file',c.slug);url.hash='';history.replaceState(history.state,'',url);
 
 document.body.classList.add('poison');
 const done=visited.includes(current),id=pad(current),traits=['HAIR','EYES'].map(k=>c.facts.find(x=>x[0]===k)||c.facts.find(x=>x[0]==='MASK'));

 el.innerHTML=tr(`<div class="ward">
 <div class="wlogo">${bunny}${switcher()}<button id="allX">← 面会一覧</button></div>
 <div class="chartX">
 <div class="wbar"><b>✚　面会カルテ</b><span>MEDICAL RECORD</span><button id="likeX" aria-label="お気に入り">${fav.has(c.slug)?'♥':'♡'}</button></div>
 <div class="wbody"><button id="photoX"><img src="${c.image}" alt="${c.jp}"><span>＋</span></button>
 <div class="winfo"><div class="wname"><small>${c.en}</small>${['yuan','ragna'].includes(c.slug)?`<span class="partnerBadge"><span aria-hidden="true">♥ </span>${({ja:"お相手有り",ko:"애인 있음",en:"Taken"})[language]}</span>`:""}<h2 class="${c.jp.length>4?'longJP':''}">${c.jp}</h2></div>
 <div class="traits">${traits.filter(Boolean).map(([k,v])=>'<div><b>'+({HAIR:'毛髪',EYES:'瞳',MASK:'仮面'}[k])+'</b><span>'+(/^(右：|Right:|오른쪽 )/.test(v)?v.replace('  ','<br>'):v.split(/  | · /)[0])+'</span></div>').join('')}</div>
 <div class="wtag"><div><i></i>No. ${id}</div><span class="plaster" aria-hidden="true"></span><button id="seal" class="${done?'done':''}">${done?'面会済':'押印する'}</button></div></div>
 <div class="wbtn"><button id="infoX">詳細カルテ　↗</button><button id="copyX">プロンプト　↗</button></div></div>
 <div class="wfoot"><div class="pulse"><small>受付番号</small><b>${id}</b><svg viewBox="0 0 145 44" fill="none" stroke="currentColor" stroke-width="3"><path d="M0 24h22l6-7 6 7h14l5 12 8-33 9 39 8-18h12q9-18 18 0h37"/></svg></div>
 <button id="call">ランダム受付</button><div class="wpg"><button id="prevX" aria-label="前のカルテ">←</button><span>面会済　${visited.length} / ${cast.length}</span><button id="nextX" aria-label="次のカルテ">→</button></div></div>
 </div></div>`);
 $('#allX').focus({preventScroll:true});
 window.scrollTo(0,0);
 bind();on('#allX',leaveVisit);
 travel(src,$('#photoX img'));
 on('#call',()=>dispense(()=>choose(pickFrom(groupIndices().filter(i=>i!==current))??current)))
 on('#seal',()=>{if(!visited.includes(current))visited.push(current);persist();let b=$('#seal');b.classList.add('done');b.textContent=t('面会済');$('.wpg span').textContent=t('面会済')+'　'+visited.length+' / '+cast.length;anim(b,[{transform:'scale(1.5)'},{transform:'scale(.85)'},{transform:'none'}]);reopen=()=>{show('<h3>面会記録　'+id+'</h3><small>'+c.en+'　／　'+c.jp+'</small><p>'+c.intro+'</p><button id="again" class="solid">次の方を呼ぶ</button>');on('#again',()=>{modal.close();$('#call').click()})};reopen()});
 anim($('.wbody'),[{transform:'translateX(10px) rotate(1deg)'},{transform:'none'}],310)
}
document.addEventListener('keydown',e=>{
 if(modal.open||e.repeat||!$('#allX'))return;
 if(e.key==='Escape')leaveVisit();
 if(e.key==='ArrowLeft')step(-1);
 if(e.key==='ArrowRight')step(1)
});
window.onpopstate=routeVisit;
if(qp.has('file'))routeVisit();else reception()

})(cast);

