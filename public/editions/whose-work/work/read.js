function locate(){
 const dest=document.getElementById(location.hash.slice(1)),notes=document.querySelector('details.history');
 if(notes)notes.open=!!dest&&notes.contains(dest);
 if(!dest)return;
 const focus=dest.tagName==='DETAILS'?dest.querySelector('summary'):dest;
 if(focus)focus.focus({preventScroll:true});
 if(dest.matches('.screen'))window.scrollTo(0,0);else dest.scrollIntoView({block:'start'});
}
addEventListener('hashchange',locate);
addEventListener('pageshow',e=>{if(!e.persisted)locate()});
document.querySelectorAll('a[href^="#"]').forEach(a=>a.addEventListener('click',e=>{if(a.hash===location.hash){e.preventDefault();locate()}}));
locate();