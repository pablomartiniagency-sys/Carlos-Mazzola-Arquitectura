import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export function animateHome(root: HTMLElement) {
  gsap.registerPlugin(ScrollTrigger);
  const media = gsap.matchMedia();
  const images = Array.from(root.querySelectorAll<HTMLImageElement>('.hero-photo'));
  const folio = root.querySelector<HTMLElement>('.folio')!;
  const sheets = Array.from(root.querySelectorAll<HTMLElement>('.sheet'));
  let slide: gsap.core.Timeline | undefined;
  let enabled = false;

  media.add('(prefers-reduced-motion: no-preference)', () => {
    enabled = true;
    const select = gsap.utils.selector(root);
    gsap.timeline({ defaults: { ease:'power3.out' } })
      .from(select('.intro h1 > *'), {
        y:36, clipPath:'inset(0 0 100% 0)', duration:1, stagger:.13, clearProps:'clipPath,transform'
      })
      .from(select('.intro .label, .intro .action, .controls'), {
        opacity:0, y:14, duration:.7, stagger:.07, clearProps:'opacity,transform'
      }, .25);
    gsap.to(select('.backdrop'), {
      yPercent:13, ease:'none',
      scrollTrigger:{trigger:select('.hero')[0], start:'top top', end:'bottom top', scrub:true}
    });
    gsap.from(select('.about > *'), {
      y:42, opacity:0, stagger:.12, duration:.85, ease:'power2.out', clearProps:'opacity,transform',
      scrollTrigger:{trigger:select('.about')[0],start:'top 88%',once:true}
    });
    return () => {
      enabled = false;
      slide?.kill();
      gsap.set(images, { clearProps:'visibility,clipPath,zIndex' });
    };
  });

  media.add('(prefers-reduced-motion: no-preference) and (min-height: 640px)', () => {
    folio.classList.add('moving');
    const activate = (index: number) => sheets.forEach((s,i) => s.inert = i !== index);
    activate(0);
    const timeline = gsap.timeline({
      scrollTrigger: {trigger:folio, start:'top top', end:'bottom bottom', scrub:.35}
    });
    let active = 0;
    timeline.eventCallback('onUpdate', () => {
      const current = Math.min(sheets.length-1, Math.floor(timeline.time()+.5));
      if (current !== active) activate(active = current);
    });
    gsap.fromTo(sheets[0].parentElement!, { rotation: -7, scale:.86 }, {
      rotation:0, scale:1, ease:'none',
      scrollTrigger:{trigger:folio, start:'top 80%', end:'top top', scrub:true}
    });
    sheets.forEach((sheet,i) => {
      if (i) {
        gsap.set(sheet,{rotation:i%2 ? 2 : -2, xPercent:i*1.1});
        timeline.to(sheet,{rotation:0,xPercent:0,duration:.72,ease:'power1.out'},i-1+.15);
      }
      if (i < sheets.length-1) {
        timeline.to(sheet, {rotationY:-150,rotation:-4, duration:.82,ease:'power1.inOut'},i+.1);
      }
    });
    ScrollTrigger.refresh();
    return () => {
      folio.classList.remove('moving');
      sheets.forEach(s => s.inert = false);
    };
  });

  return {
    switchPhoto(previous: number, current: number, step: number) {
      if (!enabled) return;
      slide?.kill();
      gsap.set(images,{clearProps:'visibility,zIndex,clipPath'});
      gsap.set(images[previous], {visibility:'visible',zIndex:1});
      slide = gsap.timeline({onComplete: () => {
        gsap.set(images,{clearProps:'visibility,zIndex,clipPath'});
      }});
      slide.fromTo(images[current],{
        visibility:'visible', zIndex:2, clipPath:step > 0 ? 'inset(0 0 0 100%)' : 'inset(0 100% 0 0)'
      },{clipPath:'inset(0 0 0 0)',duration:.85,ease:'power3.inOut'});
    },
    dispose() { media.revert(); }
  };
}
