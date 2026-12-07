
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