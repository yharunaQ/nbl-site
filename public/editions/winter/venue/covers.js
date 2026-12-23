'use strict';
// Stage names, colors and artwork shared by the venue and its local previews.
const stages=[["星降る夜の開幕", "OVERTURE", "ひとつの星がともる。最初の音は、きみと。", "#101e39", "#ffe4a4"], ["霞が関ヒットパレード", "ON HOLD", "今夜の第1位は、電話の向こうで。", "#421427", "#ffb6bf"], ["窓の数だけ", "VOICES", "誰かの朝7時。誰かの、踊りたくなる夜。", "#292043", "#e3c5ff"], ["世界の試着室", "THE FITTING ROOM", "ほんの半音、世界のほうを仕立て直す。", "#103942", "#a8edea"], ["同じテーブルで", "TABLE TALK", "得意も苦手も、同じテーブルにのせてみたら。", "#41201c", "#ffcb94"], ["未来の相談室", "TOMORROW CALLING", "小さな丸テーブルに、今夜は人類が肘をつく。", "#211648", "#d1c0ff"], ["46億年目の開演", "ENCORE", "なんていいとこで、きみに会えたんだ。", "#301737", "#ffd5a3"]];
const artRoot=new URL('art/',document.currentScript.src).href;
const artVersion=new URL(document.currentScript.src).search;
const words=[
 "ピアノを弾きながら歌う男性。ウッドベース、ドラム、エレピ、コーラスの向こうで総立ちの客席が歌う",
 "赤いコートのポケットに手を入れ、雪道へ踏み出した女性が振り返る。開いた扉の向こうで、エプロン姿の女性が笑顔で手を振る",
 "最後列のギターに客席が振り向く。天井の光の線が檻から大きな鳥に変わる",
 "大きな光の疑問符の下、青いスーツの女性歌手が投げかけた問いに、三人のコーラスが返す",
 "時計と机が並ぶ透明な部屋を手が開く。赤い糸でつながった先で、仲間が大きな青い図面を囲む",
 "男女の歌い手の間で窓が閉じかけ、細い光の中で一輪の花が揺れる",
 "電話を受けた花屋の女性がピンクの花束を前に、自分を指さす。後ろの店長は注文カードを見ている",
 "ホテルのフロントに見立てたこたつで、女性が客室の鍵を差し出す。みかんをむく客役のきみ、求人票と履歴書",
 "レコードの溝をなぞる真っ赤な電話の受話器。盤面にミラーボールの光が回る",
 "駅前の赤信号。車椅子の友人が資料を開いてプレゼンの練習をし、隣の男性が質問の手を挙げる",
 "人工呼吸器を背面に載せた大型電動車椅子の男性が、海の向こうの船を見る",
 "斜めに射す窓の光。夜の部屋で踊る女性の足元から、水面に波紋が広がる",
 "評価の札が空に舞い上がる。見つめ合う二人の後ろには、違う歩幅で進む大勢の人たち",
 "空の下、女性歌手と男性ベーシストが声と音を合わせる",
 "女性歌手と客席が胸に手を当てて歌う。鍵盤に並べたメモが、光の星座になっていく",
 "街を縫い込んだドレスで振り返ると、仕立てた三人が本人より大きく跳ねて踊っている",
 "赤いベルベットに白いリボン、星のイヤリング。ルミがそっとほほえみ、雪の夜の馬小屋に明かりがともる",
 "女性の赤い鉛筆と課長の青い鉛筆。二人の線から、取っ手の付いた引き戸が図面の上に立ち上がる",
 "点滴のしずくが青い本に変わり、常連客の手に届く。コーヒー2杯の向こうで男性店長が5冊の山にもう1冊をそっと足す",
 "右手にライス、左手にスープ。背後でグラスを掲げるお客さんに、店員がマンボのステップで振り返る",
 "青と赤の光の上でふたりが橋の一片を渡す。金色の道は大勢の人を乗せ、遠い街まで続く",
 "赤い衣装の歌手が机の向こうから呼びかけ、手前の両手が机を持つ。手描きの絵から伸びた光が、満員のドームに青い地球を描く",
 "金の糸が地球を一周し、フィジーの父娘、ムンバイの自転車、赤いスカートで踊る東京のハルさんをつなぐ",
 "大樹の下、川に立つ男性の影と星の渦が水面で重なる",
 "ピアノを弾く男性の隣で、女性がこちらを向いて歌う。五線譜から立ち上がる海辺の街は手前で鉛筆の下描きに戻り、余白に赤い鉛筆が一本",
 "濃紺の衣装に星のイヤリングのルミが、開幕でピアノを弾いた男性シンガーに笑顔でマイクを向ける。金の紙吹雪の中、仲間も客席も歌っている"
];
const sleeves=new Map([
 [1,'overture-jazz'],
 [2,'open-door'],
 [3,'back-row-solo'],
 [4,'ask-together'],
 [5,'shape-turn'],
 [6,'neo-enka'],
 [7,'flowers-for-me'],
 [8,'mandarin-front-desk'],
 [9,'hold-my-record'],
 [10,'long-red-light'],
 [12,'dancing-space'],
 [13,'beyond-labels'],
 [15,'my-own-beat'],
 [16,'tailors-dancing'],
 [17,'lumi-starlight'],
 [18,'draw-the-door'],
 [19,'one-more-copy'],
 [20,'mambo-service'],
 [21,'neon-crossing'],
 [22,'move-together'],
 [23,'golden-thread'],
 [25,'our-next-note'],
 [26,'lumi-piano-encore']
]);
const coverPanels=new Map([
 [11,['portraits',0]], [14,['together',2]], [24,['portraits',3]]
]);
function setCover(el,file,size,x,y){
 el.style.setProperty('--art','url("'+artRoot+file+'.png'+artVersion+'")');
 el.style.setProperty('--size',size);
 el.style.setProperty('--ax',x+'%');
 el.style.setProperty('--ay',y+'%');
}
function portrait(el,n,hide=false){
 if(hide)return setCover(el,'last-light','auto 155%',0,100);
 if(sleeves.has(n))return setCover(el,sleeves.get(n),'cover',50,50);
 const [sheet,i]=coverPanels.get(n);
 setCover(el,sheet,'200% 200%',i%2*100,Math.floor(i/2)*100);
}

// A local script can supply a data URL even on file://. Load just this
// jacket, without fetching all 26 at the entrance or delaying playback.
function loadFullArtwork(n){
 return new Promise(resolve=>{
  const script=document.createElement('script');
  script.src=new URL('now-playing/'+String(n).padStart(2,'0')+'.js'+artVersion,artRoot).href;
  script.onload=script.onerror=()=>{
   const artwork=script.artwork;
   script.remove();
   resolve(artwork)
  };
  document.head.append(script)
 })
}
