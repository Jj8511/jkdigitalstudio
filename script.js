// Gentle 3D tilt that follows the pointer (desktop only, respects reduced motion)
(function(){
  var scene=document.querySelector('.scene');
  if(!scene||matchMedia('(prefers-reduced-motion: reduce)').matches||!matchMedia('(pointer:fine)').matches)return;
  var stage=scene.parentElement;
  stage.addEventListener('pointermove',function(e){
    var r=stage.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
    scene.style.transform='rotateY('+(-14+x*22)+'deg) rotateX('+(6-y*16)+'deg)';
  });
  stage.addEventListener('pointerleave',function(){scene.style.transform='';});
})();
