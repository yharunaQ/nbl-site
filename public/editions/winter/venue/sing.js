'use strict';
// The booklet and the two displays share the very same lines. Cue times are
// hundredths of a second in each recording. A negative cue starts a long rest.
function lyricDisplay(container){
 const previous=document.createElement('span'),current=document.createElement('strong'),next=document.createElement('span');
 container.replaceChildren(previous,current,next);
 // Hold back short answers and comic reveals until the singer delivers them.
 const surprises={6:[36],7:[31],8:[49],10:[55],14:[31],16:[43],18:[2,43],19:[34],20:[24,55],22:[43],23:[59]};
 let number=0,lines=[],cues=[],late=[],index=-2;
 function setTrack(t){
  number=t.no;
  const words=t.lyrics.split(/\n/).map(s=>s.trim()).filter(Boolean);
  const times=lyricCues[t.no]||[];
  let row=0;
  late=[];
  lines=times.map((at,i)=>{
   if(!Array.isArray(at)&&at<0)return '';
   const key=Array.isArray(at)?at[1]:row++;
   late[i]=surprises[t.no]?.includes(key);
   return words[key]
  });
  cues=times.map(at=>Array.isArray(at)?at[0]:Math.abs(at));
  if(row!==words.length){lines=[];cues=[]}
  index=-2
 }
 return (t,seconds)=>{
  if(number!==t.no)setTrack(t);
  // Give the eye a fraction of a second to reach the next line.
  const now=Math.round(seconds*100)+23;
  let i=cues.length-1;
  while(i>=0&&cues[i]>now)i--;
  const far=cues[i+1]-now>540;
  next.style.visibility=late[i+1]||far?'hidden':'';
  if(i===index)return;
  index=i;
  const singing=!!lines[i];
  previous.textContent=singing?lines[i-1]||'':'';
  current.textContent=singing?lines[i]:'✦　✦　✦';
  next.textContent=lines[i+1]||'';
  current.classList.toggle('rest',!singing);
  container.dataset.line=String(i)
 }
}
