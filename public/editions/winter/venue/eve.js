'use strict';
const $=id=>document.getElementById(id), audio=$('audio'), menu=$('menu'), pauseScreen=$('interval');
const cuts=[
 [5, '議場が歌番組に変わる'],
 [9, '電話の向こう、それぞれの朝'],
 [13, '半音下げて、バンドごと引っ越す'],
 [16, 'Christmas Special　／　LUMI'],
 [17, '一拍のあと、会議の「あ」'],
 [21, '未来からの相談'],
 [24, 'アンコールは、ピアノの隣で'],
 [25, 'Last Encore　／　会場全員で'],
 [26, 'FINALE　／　最後の一拍']
];

const pad=n=>String(n).padStart(2,'0'), fmt=s=>Math.floor(s/60)+':'+pad(Math.floor(s%60)), list=k=>tracks.filter(t=>t.stage===k), mins=k=>fmt(Math.round(list(k).reduce((a,t)=>a+t.dur,0)));
const icon=type=>'<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+({play:'M6 3v18l15-9Z',pause:'M5 4h5v16H5zM14 4h5v16h-5z',prev:'M4 4h3v16H4zM20 4v16L8 12Z',next:'M17 4h3v16h-3zM4 4v16l12-8Z'})[type]+'"/></svg>';
const credit=n=>n===17?'LUMI':n===26?'LUMI ＋ ALL CAST ＋ YOU':'';
const section=n=>n===17?'Christmas Special':n===26?'Last Encore':'';
const stageName=k=>stages[k-1][1];
const stageTitle=k=>stageName(k)+'　'+stages[k-1][0];
const castLabel=n=>special(n)?section(n)+'　/　'+credit(n):'';
// The encore begins with two people. The full band returns only for track 26.
const stageArt=n=>n===17?'special':n===26?'all-cast':tracks[n-1].stage;
let current=1,browse=1,curtain=0,timer=0,playingRequest=0,moveTo=null,lastFocus=null,revealed=false;
const track=()=>tracks[current-1], reads=()=>!$('stageView').hidden, special=n=>n===17||n===26;
// A second window for Mac window sharing. The venue remains the only player.
const sing=lyricDisplay($('verse'));
const bookLabel=$('paperTitle').textContent;
function follow(on){
 const button=$('follow');
 button.textContent=on?bookLabel:'一緒に歌おう';
 button.title=on?bookLabel+'を開く':'曲に合わせて歌詞を表示';
 button.setAttribute('aria-label',on?button.title:button.textContent+'　'+button.title);
 $('stageView').classList.toggle('following',on);
 $('verse').hidden=!on;$('paper').hidden=on;
 if(on)sing(track(),moveTo??audio.currentTime)
}
$('follow').onclick=()=>follow($('verse').hidden);
let tvWindow=null,tvScenery=null;
function syncTV(){
 if(!tvWindow||tvWindow.closed)return;
 const phase=pauseScreen.dataset.phase;
 const incoming=phase==='reveal'||phase==='rest';
 const n=incoming?curtain:current;
 tvWindow.postMessage({
  kind:'nbl-screen',n,phase,credit:credit(n),section:section(n),
  elapsed:incoming?0:(moveTo??audio.currentTime),paused:audio.paused,
  scene:phase?{...tvScenery,ms:pauseScreen.style.getPropertyValue('--phase'),
   text:['endlabel','nextlabel','nextname','aside'].map(id=>$(id).textContent)}:null
 },location.protocol==='file:'?'*':location.origin)
}
window.addEventListener('message',e=>{
 if(tvWindow&&e.source===tvWindow&&e.data==='nbl-screen-ready')syncTV()
});
$('tv').onclick=$('sendTV').onclick=$('artTv').onclick=()=>{
 if(!tvWindow||tvWindow.closed)tvWindow=window.open('tv.html','_blank','popup,width=1152,height=648');
 closeArt();
 if(!tvWindow){
  $('err').textContent='テレビ表示を開けませんでした。ポップアップを許可してから、もう一度お試しください。';
  $('err').hidden=false;
  return
 }
 $('err').hidden=true;tvWindow.focus();syncTV()
};
// Keep the last song through pauses and scene changes. Browsing another
// stage must not change what the Mac reports as playing.
const venueTitle=document.title,tabArt=document.createElement('link');
tabArt.rel='icon';tabArt.type='image/jpeg';
const useSmallArt=new URLSearchParams(location.search).get('art')==='512';
let announced=null;
function nowPlaying(t){
 if(t===announced)return;
 announced=t;
 const image=t&&typeof nowPlayingArt!=='undefined'&&nowPlayingArt[t.no];
 document.title=t?t.title+' ｜ '+(section(t.no)||'NBL クリスマスフェス 2026'):venueTitle;
 audio.title=t?t.title:'';
 if(image){tabArt.href=image;if(!tabArt.isConnected)document.head.append(tabArt)}
 else tabArt.remove();
 if(!('mediaSession' in navigator)||typeof MediaMetadata==='undefined')return;
 const small=image?{src:image,sizes:'512x512',type:'image/jpeg'}:null;
 function publish(art){
  if(t!==announced||(t&&current!==t.no))return;
  try{
   navigator.mediaSession.metadata=t?new MediaMetadata({
    title:t.title,
    artist:credit(t.no)||'Next Being Lab',
    album:'NBL クリスマスフェス 2026 ｜ '+(section(t.no)||stageName(t.stage)),
    artwork:art?[art]:[]
   }):null;
  }catch(error){
   if(art&&art!==small)return publish(small);
   console.warn('再生中の曲情報を更新できませんでした。',error)
  }
 }
 if(!t||useSmallArt)return publish(small);
 // Give the browser a single full-size candidate. Avoid leaving an old
 // title on screen if the high-resolution file is slow or unavailable.
 const timer=setTimeout(()=>publish(small),750);
 loadFullArtwork(t.no).then(art=>{clearTimeout(timer);publish(art||small)})
}
audio.addEventListener('play',()=>{if(!audio.paused)nowPlaying(track())});
function place(el,num){
 el.dataset.set=String(num);
 if(!Number.isInteger(num))return;
 el.style.setProperty('--x',((num-1)%2)*100+'%');el.style.setProperty('--y',Math.floor((num-1)/2)*100/3+'%')}
function makeCards(k){
 browse=k;const stage=stages[k-1],tunes=list(k);
 for(const [idx,b] of Array.from($('stages').children).entries())b.setAttribute('aria-pressed',String(idx===k-1));
 const active=$('stages').children[k-1],nav=$('stages');if(active)nav.scrollLeft=active.offsetLeft-nav.offsetLeft-(nav.clientWidth-active.offsetWidth)/2;
 const panel=$('hall');panel.style.setProperty('--wash',stage[3]);panel.style.setProperty('--accent',stage[4]);place($('back'),k);
 $('tag').textContent='STAGE '+pad(k)+'　·　'+mins(k);$('halltitle').textContent=stage[1];$('subtitle').textContent=stage[0];$('story').textContent=stage[2];$('stageplay').textContent='▶　ここから聴く　'+tunes.length+'曲';
 $('cards').style.gridTemplateColumns=innerWidth>760?'repeat('+Math.max(3,tunes.length)+',minmax(0,1fr))':'';
 $('cards').replaceChildren();
 for(const t of tunes){
  const n=t.no,c=document.createElement('article');c.className='card';c.dataset.n=n;
  const masked=n===26&&!revealed;
  c.innerHTML='<button class="art" aria-label="'+t.title+'を聴く"><span class="disc-play">'+icon('play')+'</span>'+(t.special?'<span class="star">✦ '+(n===17?'Christmas Special':'Last Encore')+'</span>':'')+'</button><div class="tagline"><span>'+pad(n)+' / '+fmt(Math.round(t.dur))+'</span><button class="letter">'+bookLabel+'</button></div><button class="cap">'+t.title+'</button>';
  portrait(c.querySelector('.art'),n,masked);
  c.querySelector('.art').setAttribute('aria-description',masked?'終演を待つ客席に無数の光がともる':words[n-1]);
  if(special(n)){
    const caption=document.createElement('div');caption.className='artist';
    caption.textContent=masked?'ALL CAST ＋ YOU':credit(n);c.append(caption)
  }
  const listen=()=>{if(n===current)toggle();else select(n,true);openBook()};
  c.querySelector('.cap').onclick=listen;
  c.querySelector('.art').onclick=()=>n===current&&!audio.paused?openArt():listen();
  const letter=c.querySelector('.letter');
  letter.setAttribute('aria-label',bookLabel+'　'+pad(n)+'　'+t.title);
  letter.onclick=()=>{if(n!==current)select(n,!audio.paused);follow(false);openBook()};
  $('cards').append(c)
 }
 $('toNext').textContent=k===7?'最初のステージへ　↗':'次のステージ　'+stageName(k+1)+'　→';draw()
}
function showHall(k){makeCards(k);$('hall').scrollIntoView({block:'start'})}
function draw(){
 syncTV();
 const on=!audio.paused&&!audio.ended;
 $('artPlay').innerHTML=icon(on?'pause':'play')+(on?'一時停止':'再生');
 $('play').innerHTML=icon(on?'pause':'play');$('play').setAttribute('aria-label',on?'一時停止':'再生');
 document.querySelectorAll('.card').forEach(c=>{
  const live=+c.dataset.n===current;c.classList.toggle('live',live);
  c.querySelector('.disc-play').innerHTML=live&&on?$('cover').querySelector('svg').outerHTML:icon('play');
  c.querySelector('.art').setAttribute('aria-label',[section(+c.dataset.n),tracks[+c.dataset.n-1].title].filter(Boolean).join('　')+(live&&on?'のジャケットを拡大':'を聴く'))
 })
}
function drawBook(){
 const t=track();place($('vbg'),stageArt(t.no));$('stageView').style.setProperty('--wash',stages[t.stage-1][3]);
 $('stageView').style.setProperty('--accent',stages[t.stage-1][4]);$('title').textContent=t.title;
 $('vnumber').textContent='STAGE '+pad(t.stage);$('vname').textContent=stageName(t.stage);$('vsubtitle').textContent=stages[t.stage-1][0];
 resetListening();
 $('hint').textContent=t.hint;
 $('billing').textContent=t.special?castLabel(current):'TRACK '+pad(current)+'　/　26';
 portrait($('cover'),t.no);$('cover').setAttribute('aria-label',t.title+'のジャケットを拡大');$('cover').setAttribute('aria-description',words[t.no-1]);$('lyrics').textContent=t.lyrics;
 $('pair').hidden=!special(current);$('pair').textContent=current===17?'全員で歌うアンコールへ　→':'LUMIの特別出演へ　→';
 $('paper').scrollTop=0;
 if(!$('verse').hidden)sing(t,moveTo??audio.currentTime);
}
// Use the same sleeve and crop in the player, the full-size viewer and the review.
const artView=$('artView'),frame=$('artFrame');
function closeArt(){if(artView.open)artView.close()}
function sizeArt(big){
 frame.classList.toggle('magnified',big);
 $('artScale').setAttribute('aria-pressed',String(big));
 $('artScale').textContent=big?'全体を表示　−':'さらに拡大　＋';
 $('artZoom').setAttribute('aria-label',big?'ジャケット全体を表示':'ジャケットをさらに拡大');
 frame.scrollLeft=(frame.scrollWidth-frame.clientWidth)/2;
 frame.scrollTop=(frame.scrollHeight-frame.clientHeight)/2;
}
function openArt(){
 const t=track();
 $('artTitle').textContent=pad(t.no)+'　'+t.title;
 portrait($('fullCover'),t.no);
 $('fullCover').setAttribute('aria-label',words[t.no-1]);
 $('artZoom').setAttribute('aria-description',words[t.no-1]);
 artView.showModal();sizeArt(false)
}
$('cover').onclick=$('mini').onclick=openArt;
$('artClose').onclick=closeArt;
$('artScale').onclick=$('artZoom').onclick=()=>sizeArt(!frame.classList.contains('magnified'));
$('artPlay').onclick=toggle;
artView.addEventListener('click',e=>{if(e.target===artView||e.target===frame)closeArt()});
// One reading, reachable from either end of the lyrics. Never carry it into another song.
const readings=[$('beforeLyrics'),$('afterLyrics')];
const reading=$('listeningText').content.firstElementChild;
function resetListening(){
 for(const section of readings)section.open=false;
 reading.remove()
}
for(const section of readings)section.ontoggle=()=>{
 if(!section.open||section.hidden){
  if(section.contains(reading))reading.remove();
  return
 }
 const {hint,background,thanks}=track();
 const paper=$('paper');
 const top=section.getBoundingClientRect().top;
 for(const sibling of readings)if(sibling!==section)sibling.open=false;
 // At the end of the lyrics the lead is already out of view.
 reading.querySelector('.lead').textContent=section.id==='afterLyrics'?hint:'';
 reading.querySelector('.background').textContent=background;
 reading.querySelector('.thanks').textContent=thanks||'';
 reading.querySelector('.related')?.remove();
 const related=document.createElement('p');related.className='related';
 const readingsByTrack={
  1:['/materials/textbook#textbook-section-1-4','同じ腕前から、三つの仕事の探し方へ'],
  2:['/december-brief#forum','企業に移る人と、残る人。二つの勤務表を読む'],
  4:['/work-design-views-guide','仕事のやり方を変えてみる'],
  5:['/materials/textbook#bookshop-shift','水曜の発注を代われるのは、どんなとき？'],
  6:['/december-brief','12月の意見書案を読む'],
  7:['/first-day-assistance','採用が決まってから、初日まで'],
  8:['/employment-rare-disease#recognition','いま働いている人はどうなる？'],
  9:['/december-brief#forum','連携会議のあと、誰が動けるか'],
  10:['/first-day-assistance','介助者の勤務までたどる'],
  11:['/case-readings','望む暮らしから、仕事を考える'],
  12:['/work-condition-window','障害名から見えない仕事の条件'],
  13:['/employment-support-layers','職場からも相談を始める'],
  14:['/employment-support-layers#comparison','配慮を続けられる職場の条件'],
  15:['/materials/textbook#textbook-section-5-3','途中で別の用事が入ったら、どこから再開する？'],
  16:['/support-organization-checklist','相談を受けた側の体制を確かめる'],
  17:['/questions','社会に問う、三つのこと'],
  18:['/toolkit-studio/virtual-news/citizens-invite-employers','まちの決定に、誰が加われるか'],
  19:['/bookshop','火曜の書店で、仕入れを決める'],
  20:['/bookshop#wednesday','水曜の勤務表を組み直す'],
  21:['/work-design-views-guide','人と仕事が出会える条件を探す'],
  22:['/bookshop#estimate','仕事を減らした人に、何が返る？'],
  23:['/theory-method-trust#nbl-future','2036年の二つの未来を読む'],
  25:['/theory-method-trust#nbl-future','2036年の二つの未来を読む'],
  26:['/questions','明日、誰かと考える三つの問い']
 };
 const links=readingsByTrack[current]?[readingsByTrack[current]]:[];
 for(const [href,label] of links){const a=document.createElement('a');a.href=href;a.textContent=label;related.append(a,document.createTextNode('　'))}
 if(links.length)reading.append(related);
 section.append(reading);
 // Leave the last lines of the song visible when there is room for them.
 if(section.id==='afterLyrics'){
  const view=paper.getBoundingClientRect(),box=section.getBoundingClientRect();
  const inset=Math.max(8,Math.min(top-view.top,view.height-box.height-16));
  paper.scrollTop+=box.top-view.top-inset
 }
};
$('tipToggle').onclick=()=>{
 resetListening();
 const hide=!$('hint').hidden;
 for(const el of [$('hint'),...readings])el.hidden=hide;
 $('tipToggle').setAttribute('aria-expanded',String(!hide))
};

function openBook(){
 if(!reads())lastFocus=document.activeElement;
 $('stageView').hidden=false;document.body.style.overflow='hidden';$('read').textContent='曲目';$('now').setAttribute('aria-label','曲目へ戻る');
 document.querySelector('main').inert=true;document.querySelector('header').inert=true;
 drawBook();$('return').focus({preventScroll:true});
}
function closeBook(){
 closeArt();
 if(!reads())return;
 resetListening();
 $('stageView').hidden=true;document.body.style.overflow='';$('read').textContent=bookLabel;$('now').setAttribute('aria-label','この曲の'+bookLabel+'を開く');
 document.querySelector('main').inert=false;document.querySelector('header').inert=false;
 if(lastFocus&&lastFocus.isConnected)lastFocus.focus({preventScroll:true});else $('read').focus({preventScroll:true})
}
function progress(){
 syncTV();
 const v=moveTo===null?audio.currentTime:moveTo;
 if(reads()&&!$('verse').hidden)sing(track(),v);
 $('seek').value=v;$('time').textContent=fmt(v);$('seek').setAttribute('aria-valuetext',fmt(v)+' / '+$('duration').textContent)
}
function seek(v){if(audio.readyState){audio.currentTime=v;moveTo=null}else moveTo=v;progress()}
async function run(){
 const i=++playingRequest;try{await audio.play();if(i===playingRequest)$('err').hidden=true}
 catch(e){if(e.name!=='AbortError'&&i===playingRequest){$('err').hidden=false;$('err').textContent='再生ボタンでお聴きください。音源は試聴版の audio フォルダにあります。'}}
}
function toggle(){
 if(audio.paused||audio.ended){if(audio.ended)seek(0);run()}else{++playingRequest;audio.pause()}
}
function select(n,go=false,position=0){
 if(n<1||n>26)return;
 closeArt();
 ++playingRequest;audio.pause();$('err').hidden=true;
 $('shareStatus').textContent='';current=n;if(n===26)revealed=true;
 if(venueReady)history.replaceState(null,'','#t'+n);
 const t=track();$('songname').textContent=t.title;$('meta').textContent=pad(n)+'　/　'+(t.special?section(n):stageName(t.stage));
 $('duration').textContent=fmt(Math.round(t.dur));$('seek').max=t.dur;
 $('prev').disabled=n===1;$('next').disabled=n===26;
 $('status').textContent=[section(n),t.title].filter(Boolean).join('　');portrait($('mini'),n);
 moveTo=position;audio.src='../audio/'+pad(n)+'.mp3';audio.load();progress();
 if(browse!==t.stage||n===26)makeCards(t.stage);else draw();
 if(reads())drawBook();
 if(go)run();else nowPlaying(null)
}
function nextSelect(n){if(n>26||n<1)return;select(n,true)}
// The outgoing set fades out, then the next set lights up on the same proscenium.
const fullCut=[['afterglow',1450],['black',440],['reveal',2150]];
const guestCut=[['afterglow',900],['black',320],['reveal',1680]];
let phases=[],phaseIndex=0;
function stopCut(){
 clearTimeout(timer);curtain=0;phases=[];
 if(pauseScreen.open)pauseScreen.close();
 pauseScreen.removeAttribute('data-phase')
}
function endCut(){
 const to=curtain;if(!to)return;stopCut();
 if(to===27){select(1,false);closeBook();window.scrollTo(0,0);return}
 select(to,true);
 if(special(to)&&!reads())openBook();
 if(!reads())$('hall').scrollIntoView({block:'start'});
}
function setPhase(rest=false){
 if(!curtain)return;
 if(phaseIndex>=phases.length){endCut();return}
 const [phase,ms]=rest?['rest',0]:phases[phaseIndex];
 const finale=phase==='finale',incoming=phase==='reveal'||phase==='rest';
 const n=incoming?curtain:curtain-1;
 const k=tracks[n-1].stage;
 const guest=incoming&&special(n);
 // Change the scenery in the dark so the image can decode before the first light.
 place($('scene'),stageArt(phase==='black'?curtain:n));
 $('endlabel').textContent=finale?'NBL　/　CHRISTMAS 2026':'STAGE '+pad(k);
 $('nextlabel').textContent=finale?'FINALE':guest?section(n).toUpperCase():stageName(k);
 $('nextname').textContent=finale?'メリークリスマス。':guest?credit(n):stages[k-1][0];
 $('aside').textContent=finale?'最後の一拍を、あなたの明日へ。':'';
 pauseScreen.dataset.phase=phase;
 pauseScreen.style.setProperty('--phase',ms+'ms');
 // Share the actual stage art and crop, including the two special performances.
 const css=getComputedStyle($('scene'));
 tvScenery={image:css.backgroundImage,size:css.backgroundSize,position:css.backgroundPosition};
 syncTV();
 if(phase!=='black')pauseScreen.setAttribute('aria-label',[$('endlabel').textContent,$('nextlabel').textContent,$('nextname').textContent].join('　'));
 if(ms>0)timer=setTimeout(()=>{phaseIndex++;setPhase()},ms)
}
function change(after){
 stopCut();closeArt();if(menu.open)menu.close();++playingRequest;audio.pause();curtain=after+1;
 const finish=after===26,inside=!finish&&special(curtain);
 pauseScreen.dataset.after=String(after);
 pauseScreen.dataset.kind=finish?'finale':inside?'guest':'change';
 $('skip').textContent=finish?'曲目に戻る':'曲へ進む　▶';
 $('break').hidden=finish;$('leave').hidden=finish;
 phases=finish?[['finale',0]]:inside?guestCut:fullCut;
 phaseIndex=0;setPhase();pauseScreen.showModal();
}
$('skip').onclick=()=>{if(pauseScreen.dataset.phase==='rest'){
 $('break').hidden=false;$('skip').textContent='曲へ進む　▶';
 phaseIndex=phases.length-1;setPhase()
}else endCut()};
$('break').onclick=()=>{
 clearTimeout(timer);setPhase(true);
 $('break').hidden=true;$('skip').textContent='ここから再開　▶';$('skip').focus()
};
function leave(){stopCut();closeBook();showHall(track().stage)}
$('leave').onclick=leave;
pauseScreen.oncancel=e=>{e.preventDefault();leave()};
pauseScreen.addEventListener('click',e=>{if(e.target===pauseScreen&&pauseScreen.dataset.phase==='black')endCut()});

function menuOpen(test){
 $('menuTitle').textContent=test?'幕間から聴く':'25曲・26演奏から選ぶ';const box=$('contents');box.replaceChildren();
 if(test){
  box.innerHTML='<p>曲の残り6秒から、次のステージや特別出演、終演の場面を試せます。</p>';
  for(const [n,label] of cuts){
   const b=document.createElement('button');b.className='cut';b.innerHTML='<b>'+pad(n)+' → '+(n===26?'END':pad(n+1))+'</b><span>'+label+'</span><small>▶</small>';
   b.onclick=()=>{menu.close();$('mode').value='theater';select(n,true,tracks[n-1].dur-6);openBook()};box.append(b)
  }
 }else for(const t of tracks){
  if(list(t.stage)[0]===t){const h=document.createElement('h3');h.textContent=pad(t.stage)+'　'+stageTitle(t.stage);box.append(h)}
  const n=t.no,b=document.createElement('button');b.className='row';
  b.innerHTML='<b>'+pad(n)+'</b><span class="thumb"></span><span>'+(special(n)?'<em>'+section(n)+'</em>':'')+t.title+'</span><small>'+fmt(Math.round(t.dur))+'</small>';
  portrait(b.querySelector('.thumb'),n,n===26&&!revealed);b.onclick=()=>{menu.close();select(n,true);openBook()};box.append(b)
 }
 menu.showModal();$('contents').parentElement.scrollTop=0
}
audio.onplay=audio.onpause=draw;audio.onloadedmetadata=()=>{if(moveTo!==null)seek(moveTo)};audio.ontimeupdate=progress;
audio.onended=()=>{draw();const mode=$('mode').value;if(mode==='single')return;
 if(mode==='theater'&&(cuts.some(a=>a[0]===current))){change(current);return}
 nextSelect(current+1)
};
$('prev').onclick=()=>nextSelect(current-1);$('next').onclick=()=>nextSelect(current+1);$('prev').innerHTML=icon('prev');$('next').innerHTML=icon('next');
$('seek').oninput=e=>seek(+e.target.value);$('play').onclick=toggle;
$('read').onclick=$('now').onclick=()=>{
 if(reads())return closeBook();
 follow(false);openBook()
};
$('return').onclick=closeBook;
$('share').onclick=async()=>{
 const n=current,url=new URL('./index.html#t'+n,location.href).href;
 try{
  await navigator.clipboard.writeText(url);
  if(n===current)$('shareStatus').textContent='コピーしました';
 }catch{
  if(n===current)$('shareStatus').textContent=url
 }
};
$('pair').onclick=()=>select(current===17?26:17,true);
$('zoom').onclick=()=>{const enlarged=$('paper').classList.toggle('big');$('zoom').textContent=enlarged?'標準に戻す':'文字を大きく';$('zoom').setAttribute('aria-pressed',String(enlarged))};
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!menu.open&&!artView.open&&!pauseScreen.open&&reads())closeBook()});
$('start').onclick=()=>{select(1,true);openBook()};$('guest').onclick=()=>{select(17,true);openBook()};
$('stageplay').onclick=()=>{select(list(browse)[0].no,true);openBook()};
$('all').onclick=()=>menuOpen(false);$('try').onclick=()=>menuOpen(true);
$('toNext').onclick=()=>showHall(browse%7+1);$('jump').onclick=()=>showHall(track().stage);
menu.querySelector('.close').onclick=()=>menu.close();
for(const [i,s] of stages.entries()){
 const b=document.createElement('button');b.className='tile';place(b,i+1);b.innerHTML='<span>'+pad(i+1)+'</span><strong>'+s[1]+'</strong><small>'+s[0]+'</small>';b.setAttribute('aria-label','Stage '+(i+1)+'　'+stageTitle(i+1));
 b.onclick=()=>showHall(i+1);$('stages').append(b)
}
for(let i=0;i<42;i++){const star=document.createElement('i');star.style.cssText='top:'+(i*67%97)+'%;left:'+(i*31%97)+'%;opacity:'+(i%6+2)/11;$('sky').append(star)}
function route(){
 if(menu.open)menu.close();
 if(pauseScreen.open){stopCut();syncTV()}
 const match=location.hash.match(/^#(t|s|cut|live)(\d+)$/),n=Number(match?.[2]);
 if(match&&['t','live'].includes(match[1])&&n>0&&n<=26){select(n);follow(match[1]==='live');openBook()}
 else if(match&&match[1]==='s'&&n>0&&n<=7){closeBook();showHall(n)}
 else if(match&&match[1]==='cut'&&cuts.some(c=>c[0]===n)){$('mode').value='theater';select(n,false,tracks[n-1].dur-6);openBook()}
}
window.addEventListener('hashchange',route);window.addEventListener('resize',()=>{$('cards').style.gridTemplateColumns=innerWidth>760?'repeat('+Math.max(3,list(browse).length)+',minmax(0,1fr))':''});
new ResizeObserver(()=>{document.documentElement.style.setProperty('--measured',$('deck').offsetHeight+'px')}).observe($('deck'));
let venueReady=false;
makeCards(1);select(1);route();venueReady=true;
// Keep a return point on this history entry only, never start playback on return.
function saveReturnPoint(){
 history.replaceState({...history.state,nblWinterReturn:{track:current,seconds:moveTo??audio.currentTime,hash:location.hash}},'');
}
const returnPoint=history.state?.nblWinterReturn;
if(returnPoint&&returnPoint.hash===location.hash&&returnPoint.track===current&&Number.isFinite(returnPoint.seconds)){
 seek(Math.max(0,Math.min(returnPoint.seconds,track().dur)));draw();
}
window.addEventListener('pagehide',saveReturnPoint);
document.addEventListener('click',saveReturnPoint,true);
window.addEventListener('pageshow',event=>{
 if(event.persisted){++playingRequest;audio.pause();draw()}
});
