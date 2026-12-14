/* Berryboo — video promo: putar otomatis (tanpa suara) saat terlihat, jeda saat keluar layar */
(function(){
  const cards=[...document.querySelectorAll(".promo-video-card")];if(!cards.length)return;
  const reduce=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches;
  cards.forEach(card=>{
    const v=card.querySelector("video"),b=card.querySelector(".promo-video-toggle");
    const sync=()=>{b.textContent=v.paused?"▶":"❚❚";b.classList.toggle("is-playing",!v.paused);};
    const play=()=>{const p=v.play();if(p&&p.catch)p.catch(()=>{});};
    b.addEventListener("click",()=>{v.paused?play():v.pause();});
    v.addEventListener("click",()=>{v.paused?play():v.pause();});
    v.addEventListener("play",sync);v.addEventListener("pause",sync);sync();
    if(!reduce&&"IntersectionObserver" in window){
      new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting&&e.intersectionRatio>=.6)play();else if(!v.dataset.userPaused)v.pause();}),{threshold:[0,.6]}).observe(card);
    }
  });
})();
