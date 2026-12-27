(function(){
var b=document.querySelector('.burger'),n=document.getElementById('nav');
if(b&&n)b.addEventListener('click',function(){var o=n.classList.toggle('open');b.setAttribute('aria-expanded',o?'true':'false');b.setAttribute('aria-label',o?'Close menu':'Open menu');});
function $(i){return document.getElementById(i);}
var f=$('cform');
if(f)f.addEventListener('submit',function(e){e.preventDefault();var fm=$('fm');
 if($('website').value)return;
 if(!f.checkValidity()){fm.hidden=false;fm.textContent='Please add your name, a valid email address and a message, and tick the agreement box.';return;}
 var body='Name: '+$('name').value+'\nEmail: '+$('email').value+'\nTopic: '+$('topic').value+'\n\n'+$('message').value;
 location.href='mailto:'+f.getAttribute('data-to')+'?subject='+encodeURIComponent(f.getAttribute('data-brand')+': '+$('topic').value)+'&body='+encodeURIComponent(body);
 fm.hidden=false;fm.textContent='Your email app should open with the message ready to send. If nothing happens, write to us directly at '+f.getAttribute('data-to')+'.';});
var c=$('cookie'),k=null;try{k=localStorage.getItem('ck_'+location.hostname);}catch(e){}
if(c&&!k)c.classList.add('show');
if(c)c.querySelectorAll('button').forEach(function(bt){bt.addEventListener('click',function(){try{localStorage.setItem('ck_'+location.hostname,bt.getAttribute('data-cookie'));}catch(e){}c.classList.remove('show');});});
var y=$('year');if(y)y.textContent=new Date().getFullYear();
})();
(function(){var d=document.documentElement,rm=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
[].forEach.call(document.querySelectorAll('.stg'),function(g){[].forEach.call(g.children,function(c,i){c.style.transitionDelay=(i*110)+'ms';});});
function cnt(el){var to=parseFloat(el.getAttribute('data-count')),dec=(el.getAttribute('data-count').split('.')[1]||'').length,t0=null,dur=1600;if(rm){el.textContent=to.toFixed(dec);return;}function f(t){if(!t0)t0=t;var p=Math.min(1,(t-t0)/dur),e=1-Math.pow(1-p,3);el.textContent=(to*e).toFixed(dec);if(p<1)requestAnimationFrame(f);}requestAnimationFrame(f);}
var els=[].slice.call(document.querySelectorAll('.rv,[data-count]'));
if(rm||!('IntersectionObserver' in window)){els.forEach(function(e){e.classList.add('in');if(e.hasAttribute('data-count'))e.textContent=e.getAttribute('data-count');});}
else{var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){var ts=(e.target.__rv||[]).concat(els.indexOf(e.target)>-1?[e.target]:[]);ts.forEach(function(t){t.classList.add('in');if(t.hasAttribute('data-count'))cnt(t);});io.unobserve(e.target);}});},{rootMargin:'0px 0px -6% 0px',threshold:.01});
 els.forEach(function(e){var o=e;if(e.classList.contains('rv-c')||e.classList.contains('rv-w')){o=e.parentElement;}if(o!==e){(o.__rv=o.__rv||[]).push(e);}io.observe(o);});
 setTimeout(function(){els.forEach(function(e){var r=e.getBoundingClientRect();if(r.top<innerHeight&&r.bottom>0)e.classList.add('in');});},1200);}
var px=[].slice.call(document.querySelectorAll('[data-px]')),pr=document.getElementById('prog'),tk=false;
function upd(){var h=innerHeight;if(!rm)px.forEach(function(el){var r=el.parentElement.getBoundingClientRect();if(r.bottom<0||r.top>h)return;var s=+el.getAttribute('data-px');el.style.transform='translate3d(0,'+((r.top+r.height/2-h/2)*s).toFixed(1)+'px,0) scale(1.14)';});
 if(pr){var m=d.scrollHeight-h;pr.style.width=(m>0?scrollY/m*100:0)+'%';}d.classList.toggle('scd',scrollY>60);tk=false;}
addEventListener('scroll',function(){if(!tk){requestAnimationFrame(upd);tk=true;}},{passive:true});addEventListener('resize',upd);upd();
[].forEach.call(document.querySelectorAll('.hs'),function(s){var down=false,x0=0,s0=0,mv=0;s.addEventListener('pointerdown',function(e){if(e.pointerType!=='mouse')return;down=true;mv=0;x0=e.clientX;s0=s.scrollLeft;s.classList.add('drag');});addEventListener('pointerup',function(){down=false;s.classList.remove('drag');});s.addEventListener('pointermove',function(e){if(!down)return;mv=Math.abs(e.clientX-x0);s.scrollLeft=s0-(e.clientX-x0);});s.addEventListener('click',function(e){if(mv>6){e.preventDefault();e.stopPropagation();}},true);});
})();
(function(){function $(i){return document.getElementById(i);}function fmt(s){s=Math.max(0,Math.round(s));return Math.floor(s/60)+':'+('0'+s%60).slice(-2);}
var D=1,M=0,PH=[],RUN=null,END=0,IDX=0;var TEMP=[51,56,61,66,71],COL=['#B8323F','#C94E5A','#D47A75','#B88A72','#8B6450'],DN=['Rare','Medium rare','Medium','Medium well','Well done'];
function plan(){var t=+$('st-t').value;$('st-tv').textContent=t;var side=Math.round((t*55+20)*[.7,.9,1.1,1.3,1.6][D]),rest=Math.max(300,Math.round(side));
 if(M===2){PH=[['Low oven at 120 °C',Math.round(t*600*[.7,.85,1,1.15,1.35][D])],['Sear side one',60],['Sear side two',60],['Rest',300]];}else{PH=[['Side one',side],['Side two',side],['Rest',rest]];}
 $('st-in').textContent=DN[D];document.querySelector('.cx-cut').style.setProperty('--in',COL[D]);
 $('st-l').innerHTML=PH.map(function(p){return '<li><span>'+p[0]+'</span><b>'+fmt(p[1])+'</b></li>';}).join('')+'<li><span>Target centre</span><b>'+TEMP[D]+' °C after resting</b></li><li><span>Heat</span><b>'+['Smoking hot pan, thin oil','Hot grill, lid open','Low oven, then very hot pan'][M]+'</b></li>';
 if(!RUN){IDX=0;$('st-c').textContent=fmt(PH[0][1]);$('st-ph').textContent='Ready: '+PH[0][0];}}
function beep(){try{var A=new (window.AudioContext||window.webkitAudioContext)(),o=A.createOscillator(),g=A.createGain();o.frequency.value=880;o.connect(g);g.connect(A.destination);g.gain.setValueAtTime(.2,A.currentTime);g.gain.exponentialRampToValueAtTime(.0001,A.currentTime+.6);o.start();o.stop(A.currentTime+.65);}catch(e){}}
function tick(){var left=(END-Date.now())/1000;if(left<=0){beep();IDX++;if(IDX>=PH.length){clearInterval(RUN);RUN=null;$('st-c').textContent='0:00';$('st-ph').textContent='Slice against the grain and serve';$('st-go').textContent='Start timer';return;}END=Date.now()+PH[IDX][1]*1000;left=PH[IDX][1];}$('st-c').textContent=fmt(left);$('st-ph').textContent=PH[IDX][0];}
function grp(id,fn,cb){[].slice.call(document.querySelectorAll('#'+id+' button')).forEach(function(x){x.addEventListener('click',function(){fn(x.dataset.v);[].slice.call(document.querySelectorAll('#'+id+' button')).forEach(function(y){y.classList.toggle('on',y===x);});cb();});});}
if($('st-t')){$('st-t').addEventListener('input',plan);grp('st-d',function(v){D=+v;},plan);grp('st-m',function(v){M=+v;},plan);
 $('st-go').addEventListener('click',function(){if(RUN){clearInterval(RUN);RUN=null;$('st-go').textContent='Start timer';return;}if(IDX>=PH.length)IDX=0;END=Date.now()+PH[IDX][1]*1000;RUN=setInterval(tick,250);$('st-go').textContent='Pause';tick();});
 $('st-rs').addEventListener('click',function(){clearInterval(RUN);RUN=null;IDX=0;$('st-go').textContent='Start timer';plan();});plan();}
var C=1,SH=0,DG=0;var SHP=[['Tagliatelle','setting 6 of 7, about 1 mm','3 minutes','Cut into 6 mm ribbons'],['Pappardelle','setting 5 of 7, about 1.2 mm','3 to 4 minutes','Cut into 2.5 cm wide ribbons'],['Ravioli','setting 7 of 7, about 0.8 mm','3 to 4 minutes','Fill with a teaspoon, seal well'],['Lasagne sheets','setting 5 of 7, about 1.2 mm','No boiling for baked lasagne','Cut to fit your dish']];
function pa(){var n=+$('pa-n').value;$('pa-nv').textContent=n;var f=n*(C?100:65),e=DG===0?Math.max(1,Math.round(f/100)):0,w=DG===1?Math.round(f*.5):0;$('pa-f').textContent=f+' g';$('pa-e').textContent=DG===0?e:w+' ml';$('pa-el').textContent=DG===0?(e>1?'eggs':'egg'):'warm water';
 $('pa-egg').style.setProperty('--w',Math.min(100,30+n*6)+'px');var s=SHP[SH];
 $('pa-l').innerHTML=[['Flour',DG===0?'Tipo 00 or plain flour':'Fine semolina (durum wheat)'],['Rest dough','30 minutes, wrapped'],['Roll to',s[1]],['Shape',s[3]],['Cook',s[2]+' in well salted boiling water'],['Makes','About '+Math.round(f*1.5)+' g fresh pasta']].map(function(r){return '<li><span>'+r[0]+'</span><b>'+r[1]+'</b></li>';}).join('');}
if($('pa-n')){$('pa-n').addEventListener('input',pa);grp('pa-c',function(v){C=+v;},pa);grp('pa-s',function(v){SH=+v;},pa);grp('pa-d',function(v){DG=+v;},pa);pa();}
})();
