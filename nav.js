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
