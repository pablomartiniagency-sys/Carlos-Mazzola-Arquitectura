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
    const previous = folio.querySelector<HTMLButtonElement>('.previous')!;
    const forward = folio.querySelector<HTMLButtonElement>('.forward')!;
    const reveal = folio.querySelector<HTMLButtonElement>('.reveal')!;
    const status = folio.querySelector<HTMLElement>('.paging .label')!;
    const studies = [...folio.querySelectorAll<HTMLElement>('.study')];
    const finished = sheets[0].querySelector<HTMLElement>('.finished')!;
    const tracing = folio.querySelector<SVGElement>('.tracing')!;
    const lines = [...tracing.querySelectorAll('path')];
    // The first two sheets get an extra beat for the sketch reveal.
    const turns = sheets.slice(0,-1).map((_,i) => i + Math.min(i,1) + 1.54);
    const end = sheets.length + studies.length;
    const stops = sheets.map((_,i) => i === 0 ? 0 : turns[i-1] + .78);
    let active = -1;
    folio.classList.add('moving');
    const activate = (index: number) => {
      if (active === index) return;
      active = index;
      sheets.forEach((s,i) => s.inert = i !== index);
      status.textContent = '0' + (index + 1) + ' / 0' + sheets.length;
      previous.disabled = index === 0;
      forward.disabled = index === sheets.length - 1;
      reveal.hidden = index >= studies.length;
    };
    activate(0);

    const timeline = gsap.timeline({
      scrollTrigger: {trigger:folio, start:'top top', end:'bottom bottom', scrub:.32, invalidateOnRefresh:true}
    });
    const isRevealed = () => timeline.time() >= stops[active] + (active === 0 ? 1.04 : .56);
    timeline.eventCallback('onUpdate', () => {
      const nextTurn = turns.findIndex(start => timeline.time() < start + .39);
      activate(nextTurn === -1 ? sheets.length - 1 : nextTurn);
      if (!reveal.hidden) {
        const label = isRevealed() ? 'Ver croquis' : active === 0 ? 'Ver obra' : 'Ver render';
        if (reveal.textContent !== label) reveal.textContent = label;
      }
    });
    const seek = (time: number) => {
      const trigger = timeline.scrollTrigger!;
      window.scrollTo({top:trigger.start + time / end * (trigger.end - trigger.start), behavior:'smooth'});
    };
    const go = (step:number) => {
      const destination = Math.max(0, Math.min(sheets.length-1,active+step));
      seek(stops[destination]);
    };
    const toggleDrawing = () => seek(isRevealed() ? stops[active] : turns[active] - .08);
    reveal.addEventListener('click', toggleDrawing);
    const back = () => go(-1);
    const next = () => go(1);
    previous.addEventListener('click', back);
    forward.addEventListener('click', next);
    gsap.fromTo(sheets[0].parentElement!, { rotation: -5, scale:.88, yPercent:6 }, {
      rotation:0, scale:1, yPercent:0, ease:'none',
      scrollTrigger:{trigger:folio, start:'top 85%', end:'top top', scrub:true}
    });

    // The original study and the pool-side view use different viewpoints.
    // Draw the final elevation between them, then reveal the photograph along its lines.
    gsap.set(finished,{clipPath:'inset(0 100% 0 0)'});
    lines.forEach(line => {
      const length = line.getTotalLength();
      gsap.set(line, { strokeDasharray:length, strokeDashoffset:length });
    });
    timeline.to(studies[0], { opacity:0, scale:1.04, duration:.5, ease:'power1.inOut' },.12)
      .to(lines,{ strokeDashoffset:0, duration:.49, stagger:.05, ease:'power1.inOut' },.13)
      .to(finished,{clipPath:'inset(0 0% 0 0)',duration:.68, ease:'power1.inOut'},.69)
      .to(tracing,{opacity:0,duration:.44},1.04);
    const render = sheets[1].querySelector<HTMLElement>('.finished')!;
    gsap.set(render, {clipPath:'inset(100% 0 0 0)'});
    timeline.to(studies[1], {scale:1.06, opacity:0, duration:.85, ease:'power1.inOut'}, stops[1]+.12)
      .to(render, {clipPath:'inset(0% 0 0 0)', duration:.85, ease:'power1.inOut'}, stops[1]+.14);
    sheets.forEach((sheet,i) => {
      if (i) {
        gsap.set(sheet,{rotation:i%2 ? 1.25 : -1.25, xPercent:i*.59});
        timeline.to(sheet,{rotation:0,xPercent:0,duration:.62,ease:'power1.out'},turns[i-1]+.12);
      }
      if (i < sheets.length-1) {
        timeline.to(sheet,{rotationY:-150,rotation:-2.5,duration:.73,ease:'power1.inOut'},turns[i])
          .to(sheet,{filter:'brightness(.74)',duration:.4},turns[i]+.02);
      }
    });
    timeline.to({}, {duration:.01},end-.01);
    ScrollTrigger.refresh();
    return () => {
      previous.removeEventListener('click', back);
      reveal.removeEventListener('click', toggleDrawing);
      reveal.textContent = 'Ver obra';
      forward.removeEventListener('click', next);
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
