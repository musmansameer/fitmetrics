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
