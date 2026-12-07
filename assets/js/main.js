
// // Use real photos: set data-img on any .ph element to an image path
// document.querySelectorAll('[data-img]').forEach(function(el){
//   var img=new Image(),src=el.dataset.img;
//   img.onload=function(){el.style.backgroundImage='url("'+src+'")'};
//   img.src=src;
// });
// var tr=document.getElementById('track');
// document.querySelectorAll('.arrow').forEach(function(b){
//   b.addEventListener('click',function(){tr.scrollBy({left:b.dataset.d*(tr.clientWidth/1.5),behavior:'smooth'})});
// });
// document.querySelectorAll('.menu a').forEach(function(a){a.addEventListener('click',function(){document.getElementById('m').classList.remove('open')})});

// var fb=document.querySelectorAll('.filters button');
// fb.forEach(function(b){b.addEventListener('click',function(){
//   fb.forEach(function(x){x.classList.remove('on')});b.classList.add('on');
//   document.querySelectorAll('.gal .ph').forEach(function(p){p.classList.toggle('hide',b.dataset.f!=='all'&&p.dataset.c!==b.dataset.f)});
// })});
// var bf=document.getElementById('bookform');
// if(bf)bf.addEventListener('submit',function(e){e.preventDefault();var f=new FormData(bf);
//   var t='Hi Bhumi! I would like to book.%0AName: '+f.get('name')+'%0AService: '+f.get('service')+'%0ADate: '+f.get('date')+'%0ALocation: '+f.get('place')+'%0AMessage: '+f.get('msg');
//   window.open('https://wa.me/910000000000?text='+t,'_blank');});
// var hero=document.querySelector('.hero');
// if(hero){var hp=hero.querySelector('[data-img]');
//   if(hp){var hi=new Image();hi.onload=function(){hero.style.setProperty('--hero','url("'+hp.dataset.img+'")');hero.classList.add('has-img')};hi.src=hp.dataset.img;}}


// Use real photos: set data-img on any .ph element to an image path
document.querySelectorAll('[data-img]').forEach(function(el){
  var img=new Image(),src=el.dataset.img;
  img.onload=function(){el.style.backgroundImage='url("'+src+'")'};
  img.src=src;
});
var tr=document.getElementById('track');
document.querySelectorAll('.arrow').forEach(function(b){
  b.addEventListener('click',function(){tr.scrollBy({left:b.dataset.d*(tr.clientWidth/1.5),behavior:'smooth'})});
});
document.querySelectorAll('.menu a').forEach(function(a){a.addEventListener('click',function(){document.getElementById('m').classList.remove('open')})});

var fb=document.querySelectorAll('.filters button');
fb.forEach(function(b){b.addEventListener('click',function(){
  fb.forEach(function(x){x.classList.remove('on')});b.classList.add('on');
  document.querySelectorAll('.gal .ph').forEach(function(p){p.classList.toggle('hide',b.dataset.f!=='all'&&p.dataset.c!==b.dataset.f)});
})});
var bf=document.getElementById('bookform');
if(bf)bf.addEventListener('submit',function(e){e.preventDefault();var f=new FormData(bf);
  var t='Hi Bhumi! I would like to book.%0AName: '+f.get('name')+'%0AService: '+f.get('service')+'%0ADate: '+f.get('date')+'%0ALocation: '+f.get('place')+'%0AMessage: '+f.get('msg');
  window.open('https://wa.me/910000000000?text='+t,'_blank');});
var hero=document.querySelector('.hero');
if(hero){var hp=hero.querySelector('[data-img]');
  if(hp){var hi=new Image();hi.onload=function(){hero.style.setProperty('--hero','url("'+hp.dataset.img+'")');hero.classList.add('has-img')};hi.src=hp.dataset.img;}}

// ---- V2: scroll reveal + count-up numbers ----
(function(){
  var els=document.querySelectorAll('.head,.card,.look,.t,.step,.post,.stat>div,.pkg,.feat .card,.gal .ph,.faq details,.grid2>*,.about .wrap>*,.insta .ph,.info,.quote blockquote,.tl-item,.chips span');
  els.forEach(function(e,i){e.classList.add('rv');var m=i%4;if(m)e.classList.add('d'+Math.min(m,3))});
  if(!('IntersectionObserver' in window)){els.forEach(function(e){e.classList.add('in')});return}
  var io=new IntersectionObserver(function(en){en.forEach(function(x){if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}})},{threshold:.12,rootMargin:'0px 0px -40px 0px'});
  els.forEach(function(e){io.observe(e)});
  // safety: never leave content hidden
  setTimeout(function(){els.forEach(function(e){var r=e.getBoundingClientRect();if(r.top<innerHeight)e.classList.add('in')})},1200);
  // count-up
  document.querySelectorAll('.stat b').forEach(function(b){
    var m=b.textContent.match(/^(\d+)(.*)$/);if(!m)return;var n=+m[1],suf=m[2],done=false;
    new IntersectionObserver(function(en,o){if(en[0].isIntersecting&&!done){done=true;var t0=performance.now();(function s(t){var p=Math.min((t-t0)/1400,1);b.textContent=Math.round(n*(1-Math.pow(1-p,3)))+suf;if(p<1)requestAnimationFrame(s)})(t0);o.disconnect()}},{threshold:.5}).observe(b);
  });
})();
