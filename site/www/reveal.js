/* Apparition douce des cartes au défilement, avec une très légère lueur.
   Rien ne se passe sans JavaScript, sans IntersectionObserver ou si l'utilisateur
   a demandé moins d'animations : le contenu reste alors visible tel quel. */
(()=>{
  if(!("IntersectionObserver" in window)||matchMedia("(prefers-reduced-motion: reduce)").matches)return;
  const sel=".app,.item,.step,.facts>div,.row,.card,.chart,.shots,.end,.risk,.tblw";
  const start=()=>{
    const els=[...document.querySelectorAll(sel)];
    const io=new IntersectionObserver(es=>{
      let n=0;
      for(const e of es){
        if(!e.isIntersecting)continue;
        const el=e.target;io.unobserve(el);
        el.style.transitionDelay=Math.min(n++*70,280)+"ms";
        el.classList.add("on");
        setTimeout(()=>{el.classList.remove("rv","on");el.style.transitionDelay=""},1400+Math.min(n*70,280));
      }
    },{rootMargin:"0px 0px -8% 0px",threshold:.08});
    for(const el of els){el.classList.add("rv");io.observe(el)}
  };
  document.readyState==="loading"?document.addEventListener("DOMContentLoaded",start):start();
})();
