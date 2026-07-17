import Lenis from 'lenis';
import {
  ArrowLeft,
  ArrowRight,
  BadgeCheck,
  BadgeInfo,
  BatteryLow,
  BookOpen,
  Building2,
  Check,
  CircleHelp,
  ClipboardList,
  CloudRain,
  createIcons,
  FileCheck2,
  Focus,
  Heart,
  HeartHandshake,
  House,
  Info,
  Landmark,
  Map,
  Menu,
  MessageCircleHeart,
  PawPrint,
  PlayCircle,
  Plus,
  QrCode,
  Scale,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Star,
  Stethoscope,
  SunMedium,
  X
} from 'lucide';
import { initAccordion } from './accordion.js';
import { initCursorFollower } from './cursor-follower.js';
import { initRevealAnimations } from './animations.js';
import { initPlaceholderForms, initResourceSearch } from './forms.js';
import { initNavigation } from './navigation.js';
import { renderSiteShell } from './site-shell.js';
import { trapFocus } from './utils.js';

const initSmoothScroll = () => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const lenis = new Lenis({ duration: 1.05, smoothWheel: true });
  const update = (time) => {
    lenis.raf(time);
    requestAnimationFrame(update);
  };
  requestAnimationFrame(update);
};

const initTestimonialSlider = () => {
  const slider = document.querySelector('[data-testimonial-slider]');
  if (!slider) return;

  const slides = [...slider.querySelectorAll('[data-testimonial-slide]')];
  const dots = [...slider.querySelectorAll('[data-testimonial-dot]')];
  const previous = slider.querySelector('[data-testimonial-prev]');
  const next = slider.querySelector('[data-testimonial-next]');
  let activeIndex = 0;
  let autoplay;

  const showSlide = (index) => {
    activeIndex = (index + slides.length) % slides.length;
    slides.forEach((slide, slideIndex) => {
      const isActive = slideIndex === activeIndex;
      slide.classList.toggle('hidden', !isActive);
      slide.classList.toggle('grid', isActive);
      slide.setAttribute('aria-hidden', String(!isActive));
    });
    dots.forEach((dot, dotIndex) => {
      const isActive = dotIndex === activeIndex;
      dot.setAttribute('aria-selected', String(isActive));
      dot.classList.toggle('bg-white', isActive);
      dot.classList.toggle('bg-white/30', !isActive);
    });
  };

  const stopAutoplay = () => window.clearInterval(autoplay);
  const startAutoplay = () => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    stopAutoplay();
    autoplay = window.setInterval(() => showSlide(activeIndex + 1), 6000);
  };

  previous?.addEventListener('click', () => {
    showSlide(activeIndex - 1);
    startAutoplay();
  });
  next?.addEventListener('click', () => {
    showSlide(activeIndex + 1);
    startAutoplay();
  });
  dots.forEach((dot, index) => dot.addEventListener('click', () => {
    showSlide(index);
    startAutoplay();
  }));
  slider.addEventListener('mouseenter', stopAutoplay);
  slider.addEventListener('mouseleave', startAutoplay);
  slider.addEventListener('focusin', stopAutoplay);
  slider.addEventListener('focusout', (event) => {
    if (!slider.contains(event.relatedTarget)) startAutoplay();
  });

  showSlide(0);
  startAutoplay();
};

const initEligibilityDialog = () => {
  const dialog = document.querySelector('[data-quiz-dialog]');
  const panel = document.querySelector('[data-quiz-panel]');
  const form = document.querySelector('[data-quiz-form]');
  const success = document.querySelector('[data-quiz-success]');
  const openers = document.querySelectorAll('[data-quiz-open]');
  const closers = document.querySelectorAll('[data-quiz-close]');
  let opener = null;

  const close = () => {
    dialog.classList.remove('is-open');
    document.body.classList.remove('is-locked');
    form.reset();
    form.classList.remove('hidden');
    success.classList.add('hidden');
    form.querySelectorAll('[data-error]').forEach((error) => {
      error.textContent = '';
      error.classList.add('hidden');
    });
    opener?.focus();
  };

  const open = (event) => {
    opener = event.currentTarget;
    dialog.classList.add('is-open');
    document.body.classList.add('is-locked');
    window.setTimeout(() => document.querySelector('#first-name').focus(), 30);
  };

  const showError = (name, message) => {
    const error = form.querySelector(`[data-error="${name}"]`);
    error.textContent = message;
    error.classList.toggle('hidden', !message);
  };

  openers.forEach((button) => button.addEventListener('click', open));
  closers.forEach((button) => button.addEventListener('click', close));
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) close();
  });
  document.addEventListener('keydown', (event) => {
    if (!dialog.classList.contains('is-open')) return;
    if (event.key === 'Escape') close();
    trapFocus(event, panel);
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const data = new FormData(form);
    const firstName = data.get('firstName').trim();
    const email = data.get('email').trim();
    const interest = data.get('interest');
    const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    showError('firstName', firstName ? '' : 'Enter your first name.');
    showError('email', validEmail ? '' : 'Enter a valid email address.');
    showError('interest', interest ? '' : 'Choose a topic.');
    if (!firstName || !validEmail || !interest) return;
    form.classList.add('hidden');
    success.classList.remove('hidden');
    success.querySelector('[data-quiz-close]').focus();
  });
};

const initStickyCta = () => {
  const stickyCta = document.querySelector('[data-sticky-cta]');
  const footer = document.querySelector('footer');
  const update = () => {
    const passedThreshold = window.scrollY > window.innerHeight * 0.25;
    const footerTop = footer.getBoundingClientRect().top;
    stickyCta.classList.toggle('is-visible', passedThreshold && footerTop > window.innerHeight);
  };
  window.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', update);
  update();
};

renderSiteShell();

createIcons({
  icons: {
    ArrowLeft,
    ArrowRight,
    BadgeCheck,
    BadgeInfo,
    BatteryLow,
    BookOpen,
    Building2,
    Check,
    CircleHelp,
    ClipboardList,
    CloudRain,
    FileCheck2,
    Focus,
    Heart,
    HeartHandshake,
    House,
    Info,
    Landmark,
    Map,
    Menu,
    MessageCircleHeart,
    PawPrint,
    PlayCircle,
    Plus,
    QrCode,
    Scale,
    ShieldAlert,
    ShieldCheck,
    Sparkles,
    Star,
    Stethoscope,
    SunMedium,
    X
  }
});
initSmoothScroll();
initCursorFollower();
initNavigation();
initAccordion();
initRevealAnimations();
initTestimonialSlider();
initEligibilityDialog();
initStickyCta();
initPlaceholderForms();
initResourceSearch();
