export function backToTop(document: Document) {
  document.querySelector<HTMLElement>('header .brand')?.focus({preventScroll: true});
  document.defaultView?.scrollTo({top: 0, left: 0, behavior: 'instant'});
}
