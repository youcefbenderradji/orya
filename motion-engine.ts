import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function setupEditorialMotion(root: HTMLDivElement) {
  const media = gsap.matchMedia(root);
  media.add({
    reduced: '(prefers-reduced-motion: reduce)',
    desktop: '(min-width: 761px)',
    mobile: '(max-width: 760px)',
  }, ({ conditions }) => {
    if (conditions?.reduced) return;

    root.querySelectorAll<HTMLElement>('.reveal, .collection-head, .site-map, .footer-contact').forEach((element) => {
      gsap.from(Array.from(element.children), {
        y: 25,
        opacity: 0,
        duration: .68,
        stagger: .085,
        ease: 'power3.out',
        scrollTrigger: { trigger: element, start: 'top 87%', once: true },
        clearProps: 'opacity,transform',
      });
    });

    root.querySelectorAll<HTMLElement>('.mask-reveal').forEach((element) => {
      gsap.fromTo(element, { clipPath: 'inset(7% 1% 7% 1%)' }, {
        clipPath: 'inset(0% 0% 0% 0%)',
        duration: 1.03,
        ease: 'power3.out',
        scrollTrigger: { trigger: element, start: 'top 88%', once: true },
        clearProps: 'clipPath',
      });
    });

    if (!conditions?.desktop) return;

    const story = root.querySelector('.story');
    if (story) {
      gsap.to('.story-parallax', {
        yPercent: -8,
        ease: 'none',
        scrollTrigger: { trigger: story, start: 'top top', end: 'bottom bottom', scrub: .6 },
      });
    }

    root.querySelectorAll<HTMLElement>('.campaign-image, .pack-trim').forEach((frame) => {
      const photo = frame.querySelector('img');
      if (!photo) return;
      gsap.fromTo(photo, { yPercent: -2.5, scale: 1.07 }, {
        yPercent: 2.5,
        scale: 1.07,
        ease: 'none',
        scrollTrigger: { trigger: frame, start: 'top bottom', end: 'bottom top', scrub: .7 },
      });
    });
  });
  return () => media.revert();
}