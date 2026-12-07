/* Original illustrative artwork. No external portfolios or claimed real projects. */
const oldIllustration = (type, caption='') => {
  const base = {
    sculpture: '<rect width="700" height="500" fill="#bab6a7"/><rect y="365" width="700" height="135" fill="#ded8c8"/><path d="M0 365L700 320M0 450L700 392" stroke="#948e80" stroke-width="2"/><ellipse cx="390" cy="407" rx="220" ry="35" fill="#584e4a" opacity=".22"/><g fill="#c15836" stroke="#4c2b27" stroke-width="2"><path d="M135 365L315 80L460 95L325 365Z"/><path d="M315 80L460 95L575 365L435 365Z" fill="#973d2d"/><path d="M212 353L343 160L399 169L287 353Z" fill="#e6ae64"/><path d="M343 160L399 169L475 353L418 353Z" fill="#652d38"/></g><path d="M0 20H700" stroke="#ffffff50" stroke-width="2"/><circle cx="589" cy="75" r="45" fill="#edc777" opacity=".7"/><path d="M80 375h540" stroke="#534c47" stroke-width="2"/>',
    dance: '<rect width="700" height="500" fill="#1d1733"/><circle cx="360" cy="230" r="192" fill="#7857b8"/><circle cx="360" cy="230" r="143" fill="#a982d7"/><path d="M0 420Q220 365 700 415V500H0" fill="#181425"/><path d="M-40 384Q230 5 710 140" fill="none" stroke="#f5a05e" stroke-width="8" opacity=".75"/><path d="M-40 440Q260 30 710 265" fill="none" stroke="#f6c57b" stroke-width="2"/><g stroke="#171525" stroke-linecap="round" fill="none"><path d="M356 207L320 290L398 334" stroke-width="33"/><path d="M333 243L248 190L177 222M338 249L438 180L522 161" stroke-width="18"/><path d="M320 289L260 358L184 396M398 334L451 380L520 388" stroke-width="26"/></g><circle cx="356" cy="176" r="25" fill="#171525"/><path d="M299 233Q344 247 414 288L399 346Q330 306 285 294Z" fill="#ec704e"/>',
    sound: '<rect width="700" height="500" fill="#153838"/><circle cx="440" cy="239" r="161" fill="#d2e1a0"/><circle cx="440" cy="239" r="126" fill="#123536"/><circle cx="440" cy="239" r="92" fill="#c4dd7a"/><circle cx="440" cy="239" r="17" fill="#193a36"/><path d="M20 270Q68 142 112 270T204 270T296 270T388 270T480 270T572 270T664 270" fill="none" stroke="#f7c68b" stroke-width="7"/><g stroke="#bfe1aa" opacity=".5"><path d="M35 60V440M63 60V440M91 60V440M119 60V440M147 60V440"/></g><path d="M58 421H650" stroke="#ffffff55"/>',
    digital: '<rect width="700" height="500" fill="#10141b"/><g fill="none" stroke-width="3"><path d="M0 400L350 50L700 400M0 450L350 105L700 450M0 500L350 160L700 500" stroke="#66edd5"/><path d="M75 0L350 390L625 0M0 0L350 445L700 0" stroke="#9a7ff5"/></g><circle cx="350" cy="245" r="117" fill="#a88af0" opacity=".9"/><circle cx="350" cy="245" r="75" fill="#15141d"/><circle cx="350" cy="245" r="35" fill="#c9f466"/><g fill="#fff" opacity=".7"><circle cx="100" cy="110" r="3"/><circle cx="602" cy="320" r="3"/><circle cx="550" cy="62" r="3"/><circle cx="197" cy="414" r="3"/></g>',
    hero: '<rect width="700" height="550" fill="#d6c5a0"/><rect x="0" y="0" width="700" height="550" fill="#8a79ba"/><path d="M0 0H700V180L0 390Z" fill="#b4a6d1"/><path d="M0 550V390L700 180V550Z" fill="#544378"/><g transform="translate(350 264)"><circle r="188" fill="#e7ff52"/><circle r="156" fill="#241d35"/><circle r="128" fill="#f0d2b4"/><circle r="99" fill="#aa694f"/><circle r="68" fill="#292238"/><circle r="25" fill="#e7ff52"/></g><path d="M-45 494L323 125L479 313L744 30" stroke="#f9dfbe" stroke-width="39" fill="none" stroke-linejoin="round"/><path d="M-45 494L323 125L479 313L744 30" stroke="#c15b4b" stroke-width="27" fill="none" stroke-linejoin="round"/><g stroke="#e7ff52" stroke-width="4"><path d="M90 78v63M58 109h64M68 87l44 44M112 87l-44 44"/><path d="M610 395v80M570 435h80M582 407l56 56M638 407l-56 56"/></g><path d="M30 530H670" stroke="#e4def0" opacity=".5"/>'
  };
  return '<div class="artframe '+(type==='hero'?'heroart':'')+'"><svg viewBox="0 0 700 '+(type==='hero'?550:500)+'" preserveAspectRatio="xMidYMid slice" aria-hidden="true">'+(base[type]||base.digital)+'</svg>'+(caption?'<span class="artcaption">'+caption+'</span>':'')+'</div>';
};
// Public-domain reproductions from the Metropolitan Museum of Art.
// These are curatorial references, never a representation of a Spark project or member.
const curatedArt = {
  hero: {id:'437980',image:'794518',artist:'Vincent van Gogh',title:'Cypresses',year:'1889',position:'center 52%'},
  sculpture: {id:'207554',image:'1705977',artist:'Auguste Rodin',title:'Despairing Adolescent',year:'1882 (modeled)',position:'center 46%'},
  dance: {id:'438817',image:'2007191',artist:'Edgar Degas',title:'The Dance Class',year:'1874',position:'center 48%'},
  sound: {id:'435844',image:'1581937',artist:'Caravaggio',title:'The Musicians',year:'1597',position:'center 42%'},
  digital: {id:'36491',image:'140211',artist:'Katsushika Hokusai',title:'The Great Wave',year:'ca. 1830–32',position:'center 45%'},
  korea: {id:'73188',image:'2195508',artist:'김수규 (Kim Su-gyu)',title:'산수도 · Rainy Landscape',year:'18세기 후반',position:'center 45%'},
  landscape: {id:'436535',image:'2383011',artist:'Vincent van Gogh',title:'Wheat Field with Cypresses',year:'1889',position:'center'}
};
const sparkArt = (type) => {
  const a=curatedArt[type]||curatedArt.digital;
  const src='https://collectionapi.metmuseum.org/api/collection/v1/iiif/'+a.id+'/'+a.image+'/main-image';
  const link='https://www.metmuseum.org/art/collection/search/'+a.id;
  return '<figure class="artframe masterpiece '+(type==='hero'?'heroart':'')+'" style="--art-position:'+a.position+'"><img src="'+src+'" alt="'+a.artist+' — '+a.title+'" '+(type==='hero'?'fetchpriority="high"':'loading="lazy"')+' decoding="async"><figcaption class="artcaption"><a href="'+link+'" target="_blank" rel="noopener"><strong>'+a.artist+' · '+a.title+'</strong><span>'+a.year+' · The Met / Public Domain · 영감의 작품</span></a></figcaption></figure>';
};
if (document.getElementById('app')) {
  const prior = render;
  render = function() {
    prior();
    if(view==='홈'){
      document.getElementById('app').innerHTML =
      '<section class="atelier-hero"><div class="atelier-copy"><div class="eyebrow">CULTURE IS A LIVING ASSET</div><h1>Talent.<br>Culture.<br><i>Impact.</i></h1><p>기업의 가치와 예술가의 가능성이 만나는 곳. Creative Talent를 지속가능한 사회적 가치로 연결합니다.</p><div class="row"><button onclick="go(\'기업 브리프\')">기업 프로젝트 시작</button><button class="secondary" onclick="go(\'Creator Portal\')">Creator 참여</button></div></div>'+sparkArt('hero','SPARK / ORIGINAL VISUAL STUDY')+'</section>'+
      '<div class="gallery-header"><div><div class="eyebrow">CURATED POSSIBILITIES</div><h2>예술이 만나는 새로운 무대</h2><p>기업의 공간, 사람, 이야기를 창작의 장으로. 아래 명작은 각 장르의 영감을 보여주는 미술관 소장품으로, 실제 SPARK 실적이 아닙니다.</p></div><button class="secondary" onclick="go(\'Creator 탐색\')">전체 Creator 탐색</button></div>'+
      '<section class="art-grid">'+[
        ['sculpture','CIRCULAR ART','순환의 정원','폐자원과 공동창작을 통해 공간을 재해석하는 설치미술.'],
        ['dance','LIVE PERFORMANCE','사람의 움직임','기업과 지역의 이야기를 무대 위에서 새롭게 연결하는 공연.'],
        ['sound','MUSIC & HERITAGE','소리의 기억','전통과 현대를 결합해 기억에 남는 문화 경험을 설계합니다.']
      ].map(([a,k,t,d])=>'<article class="art-tile">'+sparkArt(a,'ILLUSTRATIVE CONCEPT')+'<div class="tilebody"><div class="eyebrow">'+k+'</div><h3>'+t+'</h3><p>'+d+'</p><button class="secondary" onclick="go(\'Creator 탐색\')">프로젝트 탐색</button></div></article>').join('')+'</section>'+
      '<section class="impactband"><div><div class="eyebrow">CREATIVE ECOSYSTEM</div><h2>다음 세대의 거장을<br>함께 만들어갑니다.</h2><button onclick="go(\'Next Master\')">Next Master 프로그램</button></div><div><span class="figure">20</span><p>예술 장르 · 전 분야 Creative Talent</p></div><div><span class="figure">4</span><p>기업에 제공하는 ESG 증빙 문서</p></div></section>'+
      '<div class="gallery-header"><div><div class="eyebrow">SPARK STUDIO PROCESS</div><h2>아이디어에서 실행, 결과까지.</h2></div></div><section class="journey">'+stages.map((s,i)=>'<div class="card"><b class="marker">'+String(i+1).padStart(2,'0')+'</b><span>'+s+'</span></div>').join('')+'</section>'+
      '<section class="proof-section"><div><div class="eyebrow" style="color:#e1ff52">TRUST BUILT IN</div><h2>발주 전에<br>결과를 확인하세요.</h2><p>계약서와 권리 범위, 완성된 ESG 증빙 예시까지. 내부 결재에 필요한 자료를 사전에 열람하고 인쇄할 수 있습니다.</p><button onclick="location.href=\'./documents.html\'">계약·증빙 자료실</button></div>'+sparkArt('korea')+'</section><p class="credit-note">ARTWORK CREDITS · The Metropolitan Museum of Art, Open Access / Public Domain. 모든 소장품은 감상·영감용이며 SPARK Studio 소유 작품·참여 Creator·수주 실적이 아닙니다. 각 작품의 캡션에서 소장처 원문을 확인할 수 있습니다.</p>';
    }
    if(view==='Creator 탐색') showCrews();
  };
  const priorCrews=showCrews;
  showCrews=function(){priorCrews();const target=document.getElementById('crews');if(!target)return;const art=['sculpture','dance','sound','digital'];target.querySelectorAll('.card').forEach(c=>{const title=c.querySelector('h3')?.textContent||'';let i=crews.findIndex(x=>title.includes(x.name));if(i<0)return;const inner=document.createElement('div');inner.className='inside';while(c.firstChild)inner.appendChild(c.firstChild);c.classList.add('creative-card');c.innerHTML=sparkArt(art[i],'CREATOR CONCEPT / DEMO');c.appendChild(inner)})};
  render();
} else if (document.getElementById('detail')) {
  document.body.classList.add('docs');
  for(const [id,type] of [['cards','e'],['contracts','c']])document.querySelectorAll('#'+id+' .card').forEach((c,i)=>{
    const content=document.createElement('div');content.className='card-content';while(c.firstChild)content.appendChild(c.firstChild);
    const cover=document.createElement('div');cover.className='cover '+(type==='e'?'c'+i:'contract');cover.textContent=type==='e'?'0'+(i+1):'SPARK / LEGAL';c.append(cover,content);
  });
}
