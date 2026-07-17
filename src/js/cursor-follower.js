export const initCursorFollower = () => {
  const canUseFollower = window.matchMedia('(pointer: fine)').matches
    && !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!canUseFollower) return;

  const follower = document.createElement('div');
  follower.className = 'cursor-follower';
  follower.setAttribute('aria-hidden', 'true');
  follower.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="11.5" cy="4.5" r="2.5"></circle><circle cx="18.5" cy="8.5" r="2.5"></circle><circle cx="4.5" cy="9.5" r="2.5"></circle><path d="M7 16.5c0-2.1 2.2-3.5 5-3.5s5 1.4 5 3.5c0 1.8-1.5 3-5 3s-5-1.2-5-3Z"></path></svg>';
  document.body.append(follower);

  let targetX = -80;
  let targetY = -80;
  let currentX = targetX;
  let currentY = targetY;
  let isVisible = false;

  const update = () => {
    currentX += (targetX - currentX) * 0.1;
    currentY += (targetY - currentY) * 0.1;
    follower.style.transform = `translate3d(${currentX}px, ${currentY}px, 0)`;
    requestAnimationFrame(update);
  };

  window.addEventListener('pointermove', (event) => {
    targetX = event.clientX + 18;
    targetY = event.clientY - 22;
    if (!isVisible) {
      follower.classList.add('is-visible');
      isVisible = true;
    }
  }, { passive: true });
  document.addEventListener('pointerover', (event) => {
    follower.classList.toggle('is-active', Boolean(event.target.closest('a, button, input, select, textarea')));
  });
  document.addEventListener('pointerleave', () => follower.classList.remove('is-visible'));
  document.addEventListener('pointerenter', () => follower.classList.add('is-visible'));

  requestAnimationFrame(update);
};
