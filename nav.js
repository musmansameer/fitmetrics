(function(){
  var burger=document.getElementById('navBurger'), nav=document.getElementById('siteNav');
  if(burger&&nav){burger.addEventListener('click',function(){var open=nav.classList.toggle('open');burger.setAttribute('aria-expanded',open)});}
  document.querySelectorAll('.nav-btn').forEach(function(b){
    b.addEventListener('click',function(e){
      e.stopPropagation();
      var g=b.parentElement,was=g.classList.contains('open');
      document.querySelectorAll('.nav-group.open').forEach(function(x){x.classList.remove('open');x.querySelector('.nav-btn').setAttribute('aria-expanded','false')});
      if(!was){g.classList.add('open');b.setAttribute('aria-expanded','true');}
    });
  });
  document.addEventListener('click',function(e){
    if(!e.target.closest('.nav-group')){
      document.querySelectorAll('.nav-group.open').forEach(function(x){x.classList.remove('open');x.querySelector('.nav-btn').setAttribute('aria-expanded','false')});
    }
  });
  document.addEventListener('keydown',function(e){
    if(e.key==='Escape')document.querySelectorAll('.nav-group.open').forEach(function(x){x.classList.remove('open')});
  });
})();
