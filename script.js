const menuButton = document.querySelector('.menu-button');
const mobileNav = document.querySelector('#mobile-nav');

menuButton?.addEventListener('click', () => {
  const expanded = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!expanded));
  mobileNav.hidden = expanded;
});

mobileNav?.addEventListener('click', (event) => {
  if (event.target instanceof HTMLAnchorElement) {
    mobileNav.hidden = true;
    menuButton.setAttribute('aria-expanded', 'false');
  }
});

document.querySelectorAll('.experiment-frame iframe').forEach((iframe) => {
  iframe.addEventListener('load', () => {
    const documentElement = iframe.contentDocument?.documentElement;
    const body = iframe.contentDocument?.body;
    if (!documentElement || !body) return;

    let animationFrame;
    const fitContent = () => {
      cancelAnimationFrame(animationFrame);
      animationFrame = requestAnimationFrame(() => {
        const contentHeight = Math.max(
          documentElement.scrollHeight,
          documentElement.offsetHeight,
          body.scrollHeight,
          body.offsetHeight
        );
        if (Math.abs(iframe.offsetHeight - contentHeight) > 1) {
          iframe.style.height = `${contentHeight}px`;
        }
      });
    };

    fitContent();
    const resizeObserver = new ResizeObserver(fitContent);
    resizeObserver.observe(documentElement);
    resizeObserver.observe(body);
    window.addEventListener('resize', fitContent);
  });
});
