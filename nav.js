(function(){
  var burger=document.getElementById('navBurger'), nav=document.getElementById('siteNav');
  if(burger&&nav){burger.addEventListener('click',function(){var open=nav.classList.toggle('open');burger.setAttribute('aria-expanded',open)});}

  function closeAll(){
    document.querySelectorAll('.nav-group.open').forEach(function(x){
      x.classList.remove('open');
      var b=x.querySelector('.nav-btn'); if(b)b.setAttribute('aria-expanded','false');
    });
  }

  document.querySelectorAll('.nav-btn').forEach(function(b){
    b.addEventListener('click',function(e){
      e.stopPropagation();
      var g=b.parentElement,was=g.classList.contains('open');
      closeAll();
      if(!was){g.classList.add('open');b.setAttribute('aria-expanded','true');}
    });
  });

  /* On hover-capable desktop the CSS already opens the menu.
     Clear any click-set .open when the cursor leaves, otherwise the
     panel stays stuck open and the next click looks unresponsive. */
  var desktopHover=window.matchMedia('(hover:hover) and (min-width:861px)');
  document.querySelectorAll('.nav-group').forEach(function(g){
    g.addEventListener('mouseleave',function(){
      if(desktopHover.matches&&g.classList.contains('open')){
        g.classList.remove('open');
        var b=g.querySelector('.nav-btn'); if(b)b.setAttribute('aria-expanded','false');
      }
    });
  });

  document.addEventListener('click',function(e){
    if(!e.target.closest('.nav-group'))closeAll();
  });

  document.addEventListener('keydown',function(e){
    if(e.key==='Escape')closeAll();
  });
})();

/* Cookie consent banner — choice stored locally, Google Consent Mode updated. */
(function(){
  var KEY='fbm-cookie-consent';
  window.dataLayer=window.dataLayer||[];
  function gtag(){dataLayer.push(arguments);}
  function apply(choice){
    var granted=choice==='accepted';
    gtag('consent','update',{
      ad_storage:granted?'granted':'denied',
      ad_user_data:granted?'granted':'denied',
      ad_personalization:granted?'granted':'denied',
      analytics_storage:granted?'granted':'denied'
    });
  }
  function stored(){
    try{return localStorage.getItem(KEY);}catch(e){return null;}
  }
  function show(){
    if(document.getElementById('cookieBar'))return;
    var bar=document.createElement('div');
    bar.className='cookie-bar'; bar.id='cookieBar';
    bar.setAttribute('role','dialog');
    bar.setAttribute('aria-label','Cookie consent');
    bar.innerHTML='<p><strong>We use cookies.</strong> FitBodyMetric uses cookies for analytics and to serve ads through Google AdSense. '+
      'Accept to allow them, or reject to keep only what the site needs to work. '+
      'See our <a href="/privacy-policy">privacy policy</a>.</p>'+
      '<div class="cookie-btns">'+
      '<button type="button" class="cookie-reject" id="cookieReject">Reject</button>'+
      '<button type="button" class="cookie-accept" id="cookieAccept">Accept</button>'+
      '</div>';
    document.body.appendChild(bar);
    function choose(choice){
      try{localStorage.setItem(KEY,choice);}catch(e){}
      apply(choice);
      bar.remove();
    }
    document.getElementById('cookieAccept').addEventListener('click',function(){choose('accepted');});
    document.getElementById('cookieReject').addEventListener('click',function(){choose('rejected');});
  }
  var choice=stored();
  if(choice==='accepted'||choice==='rejected'){apply(choice);}
  else{show();}
  /* Footer link so consent can be changed/withdrawn anytime. */
  var base=document.querySelector('.foot-base');
  if(base){
    var sep=document.createTextNode(' · ');
    var link=document.createElement('button');
    link.type='button'; link.className='cookie-settings'; link.textContent='Cookie settings';
    link.addEventListener('click',show);
    base.appendChild(sep); base.appendChild(link);
  }
})();

/* Layout polish: favicon, table scroll wrap, homepage search, mobile sticky result. */
(function(){
  if(!document.querySelector('link[rel="icon"]')){
    var fav=document.createElement('link');
    fav.rel='icon'; fav.type='image/svg+xml'; fav.href='/favicon.svg';
    document.head.appendChild(fav);
  }
  document.querySelectorAll('table.tbl').forEach(function(t){
    if(t.parentElement.classList.contains('tbl-wrap'))return;
    var w=document.createElement('div'); w.className='tbl-wrap';
    t.parentNode.insertBefore(w,t); w.appendChild(t);
  });
  var search=document.getElementById('calcSearch');
  if(search){
    var cards=[].slice.call(document.querySelectorAll('.cluster-sec .rel-card'));
    var sections=[].slice.call(document.querySelectorAll('.cluster-sec'));
    var none=document.getElementById('noResults');
    search.addEventListener('input',function(){
      var q=search.value.trim().toLowerCase(), any=false;
      cards.forEach(function(c){
        var hit=!q||c.textContent.toLowerCase().indexOf(q)>-1;
        c.style.display=hit?'':'none'; if(hit)any=true;
      });
      sections.forEach(function(s){
        var visible=[].some.call(s.querySelectorAll('.rel-card'),function(c){return c.style.display!=='none';});
        s.style.display=visible?'':'none';
      });
      if(none)none.style.display=any?'none':'block';
    });
  }
  var result=document.querySelector('.calc-result'), num=document.getElementById('rNum');
  if(result&&num){
    var label=result.querySelector('.r-label'), cat=document.getElementById('rCat');
    var bar=document.createElement('div');
    bar.className='sticky-result'; bar.setAttribute('aria-hidden','true');
    bar.innerHTML='<span class="sr-label"></span><span class="sr-num"></span><span class="sr-cat"></span>';
    document.body.appendChild(bar);
    document.body.classList.add('has-sticky-result');
    function sync(){
      bar.querySelector('.sr-label').textContent=label?label.textContent:'Result';
      bar.querySelector('.sr-num').textContent=num.textContent.trim();
      bar.querySelector('.sr-cat').textContent=cat?cat.textContent.trim():'';
    }
    sync();
    new MutationObserver(sync).observe(result,{subtree:true,childList:true,characterData:true});
    if('IntersectionObserver' in window){
      new IntersectionObserver(function(es){
        bar.classList.toggle('show',!es[0].isIntersecting);
      },{threshold:0.15}).observe(result);
    }else{bar.classList.add('show');}
  }
})();

/* Per-calculator icons + cluster color accents on cards and mega menu. */
(function(){
  var ICONS={
"bmi-calculator":["body",'<rect x="4" y="4" width="16" height="16" rx="3"/><path d="M9 9a3.5 3.5 0 0 1 6 0"/><line x1="12" y1="9" x2="13.5" y2="6.5"/>'],
"body-fat-calculator":["body",'<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3.5"/><path d="M12 4v2M12 18v2M4 12h2M18 12h2"/>'],
"lean-body-mass-calculator":["body",'<path d="M6 20v-6a6 6 0 0 1 12 0v6"/><path d="M6 20h12M9 20v-4M15 20v-4"/>'],
"ideal-weight-calculator":["body",'<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r="1" fill="currentColor"/>'],
"waist-ratio-calculator":["body",'<path d="M4 8c2.5-1.6 5.5-1.6 8 0s5.5 1.6 8 0"/><path d="M4 16c2.5 1.6 5.5 1.6 8 0s5.5-1.6 8 0"/><line x1="12" y1="6" x2="12" y2="18"/>'],
"ffmi-calculator":["body",'<path d="M7 4v16M17 4v16M7 8h10M7 16h10"/>'],
"tdee-calculator":["calories",'<path d="M12 3c1 3-2 4.5-2 7a4 4 0 0 0 8 0c0-1.5-.5-2.5-1.5-4C15 8 14 9 13.5 10 13 8 12.5 5.5 12 3z"/><path d="M7 21h10"/>'],
"bmr-calculator":["calories",'<path d="M20 14.5A8.5 8.5 0 1 1 9.5 4a7 7 0 0 0 10.5 10.5z"/>'],
"maintenance-calorie-calculator":["calories",'<line x1="12" y1="4" x2="12" y2="20"/><path d="M5 7h14M5 7l-2.5 6a3.5 3.5 0 0 0 5 0L5 7zM19 7l-2.5 6a3.5 3.5 0 0 0 5 0L19 7zM8 20h8"/>'],
"calorie-deficit-calculator":["calories",'<polyline points="4 6 10 12 13 9 20 16"/><polyline points="15 16 20 16 20 11"/>'],
"calorie-surplus-calculator":["calories",'<polyline points="4 18 10 12 13 15 20 8"/><polyline points="15 8 20 8 20 13"/>'],
"reverse-dieting-calculator":["calories",'<path d="M4 12a8 8 0 1 1 2.3 5.6"/><path d="M4 20v-5h5"/>'],
"calories-burned-walking":["activity",'<path d="M7 4a2 2 0 1 1 0 .01M13 21l-2.5-4L13 13l-1-4-3 2-2.5 1M12 9l3 2 3 1M10.5 17L8 20"/>'],
"calories-burned-running":["activity",'<polygon points="13 2 5 13 11 13 9 22 19 10 13 10 13 2"/>'],
"calories-burned-cycling":["activity",'<circle cx="6" cy="17" r="3.5"/><circle cx="18" cy="17" r="3.5"/><path d="M6 17 10 8h5l3 9M10 8 8.5 5H6M15 8l-1.5-3H11"/>'],
"steps-to-calories":["activity",'<path d="M8 4c1.8 0 3 2 3 4.5S9.8 13 8 13 5 11 5 8.5 6.2 4 8 4z"/><path d="M16 11c1.8 0 3 2 3 4.5S17.8 20 16 20s-3-2-3-4.5 1.2-4.5 3-4.5z"/>'],
"running-pace-calculator":["activity",'<circle cx="12" cy="13" r="7.5"/><path d="M12 9v4l3 2M9.5 2.5h5M12 2.5v3"/>'],
"heart-rate-zone-calculator":["activity",'<path d="M12 20s-7-4.3-9-9a5 5 0 0 1 9-3 5 5 0 0 1 9 3c-2 4.7-9 9-9 9z"/><polyline points="6 12 9.5 12 11 9.5 13 14 14.5 12 18 12"/>'],
"calories-burned-swimming":["activity",'<path d="M2 17c2-1.5 4-1.5 6 0s4 1.5 6 0 4-1.5 6 0"/><path d="M2 21c2-1.5 4-1.5 6 0s4 1.5 6 0 4-1.5 6 0"/><circle cx="15" cy="7" r="2.5"/><path d="M5 13l5-4 4 2"/>'],
"macro-calculator":["nutrition",'<path d="M12 3a9 9 0 1 0 9 9h-9V3z"/><path d="M15 2.5A9 9 0 0 1 21.5 9H15V2.5z"/>'],
"protein-calculator":["nutrition",'<path d="M15 4a5 5 0 0 1 5 5c0 2-1 3.5-2.5 4.5L12 19a2.8 2.8 0 0 1-4-4l5.5-5.5C14.5 8 14 6 15 4z"/><circle cx="9" cy="15" r="1" fill="currentColor"/>'],
"water-intake-calculator":["nutrition",'<path d="M12 3s6.5 7 6.5 11.5a6.5 6.5 0 0 1-13 0C5.5 10 12 3 12 3z"/><path d="M9.5 14.5a2.5 2.5 0 0 0 2.5 2.5"/>'],
"intermittent-fasting-calculator":["nutrition",'<circle cx="12" cy="13" r="8"/><path d="M12 9v4l3 2M9 2h6"/>'],
"one-rep-max-calculator":["strength",'<path d="M4 9v6M7 6v12M17 6v12M20 9v6M7 12h10"/>']
  };
  var NEW=["one-rep-max-calculator", "heart-rate-zone-calculator", "running-pace-calculator", "waist-ratio-calculator", "calorie-surplus-calculator"];
  var POPULAR=["bmi-calculator", "tdee-calculator", "macro-calculator"];
  function slugOf(a){
    var href=a.getAttribute('href')||'';
    return href.replace(/^\//,'').replace(/\/$/,'');
  }
  function svg(inner,size){
    return '<svg width="'+size+'" height="'+size+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+inner+'</svg>';
  }
  var onHome=!!document.getElementById('calcSearch');
  document.querySelectorAll('a.rel-card').forEach(function(card){
    var slug=slugOf(card), meta=ICONS[slug];
    if(!meta||card.querySelector('.card-icon'))return;
    card.classList.add('has-icon','cl-'+meta[0]);
    var ic=document.createElement('span');
    ic.className='card-icon'; ic.innerHTML=svg(meta[1],22);
    card.insertBefore(ic,card.firstChild);
    if(onHome&&(NEW.indexOf(slug)>-1||POPULAR.indexOf(slug)>-1)){
      var tag=document.createElement('span');
      tag.className='card-tag';
      tag.textContent=NEW.indexOf(slug)>-1?'New':'Popular';
      card.appendChild(tag);
    }
  });
  document.querySelectorAll('.cluster-sec').forEach(function(sec){
    var eb=sec.querySelector('.eyebrow');
    if(!eb)return;
    var name=eb.textContent.trim().toLowerCase();
    sec.classList.add('cl-'+name);
  });
  document.querySelectorAll('.mega a').forEach(function(a){
    var meta=ICONS[slugOf(a)];
    if(!meta||a.querySelector('.mega-ic'))return;
    a.classList.add('cl-'+meta[0]);
    var ic=document.createElement('span');
    ic.className='mega-ic'; ic.innerHTML=svg(meta[1],16);
    a.insertBefore(ic,a.firstChild);
  });
})();

/* Guides link in nav + footer */
(function(){
  var nav=document.querySelector('.site-nav');
  if(nav&&!nav.querySelector('a[href="/guides"]')){
    var a=document.createElement('a');
    a.className='nav-all'; a.href='/guides'; a.textContent='Guides';
    if(location.pathname==='/guides'||location.pathname.indexOf('/guides/')===0)a.setAttribute('aria-current','page');
    nav.appendChild(a);
  }
  document.querySelectorAll('.foot-in > div').forEach(function(col){
    var h=col.querySelector('h4');
    if(h&&h.textContent.trim()==='Site'&&!col.querySelector('a[href="/guides"]')){
      var a=document.createElement('a');
      a.href='/guides'; a.textContent='Guides';
      col.insertBefore(a,col.children[1]||null);
    }
  });
})();
