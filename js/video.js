/* Berryboo — homepage harvest video: autoplay (muted), loop, pause when off-screen */
(function(){
  const video=document.getElementById("harvest-video");
  if(!video)return;
  const soundBtn=document.getElementById("video-sound");
  video.muted=true;video.defaultMuted=true;video.playsInline=true;
  let visible=true;

  function tryPlay(){
    const p=video.play();
    if(p&&p.catch)p.catch(()=>{ /* autoplay blocked: retry on first user interaction */ });
  }
  function setLabel(){
    if(!soundBtn)return;
    soundBtn.textContent=video.muted?"🔇 Sound off":"🔊 Sound on";
    soundBtn.setAttribute("aria-pressed",String(!video.muted));
    soundBtn.setAttribute("aria-label",video.muted?"Turn video sound on":"Turn video sound off");
  }

  // Play as soon as the page loads, then only while visible
  tryPlay();
  video.addEventListener("loadeddata",tryPlay);
  video.addEventListener("canplay",tryPlay);
  if("IntersectionObserver" in window){
    new IntersectionObserver(entries=>{
      visible=entries[0].isIntersecting;
      if(visible)tryPlay();else video.pause();
    },{threshold:.25}).observe(video);
  }
  // Some browsers (low-power mode) only allow playback after a touch/click
  ["pointerdown","touchstart","keydown","scroll"].forEach(ev=>
    window.addEventListener(ev,()=>{if(video.paused&&visible)tryPlay();},{once:true,passive:true}));
  document.addEventListener("visibilitychange",()=>{if(!document.hidden&&visible)tryPlay();});

  if(soundBtn){
    soundBtn.addEventListener("click",()=>{video.muted=!video.muted;if(!video.muted)video.volume=.7;tryPlay();setLabel();});
    setLabel();
  }
})();
