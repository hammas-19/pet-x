import Lenis from 'lenis';
import {
  ArrowRight,
  BadgeCheck,
  BatteryLow,
  Brain,
  CalendarCheck,
  Check,
  CircleHelp,
  ClipboardList,
  Clock,
  CloudRain,
  createIcons,
  Frown,
  GraduationCap,
  Heart,
  Home,
  Info,
  Lock,
  Mail,
  Phone,
  Plane,
  Plus,
  RefreshCw,
  Repeat,
  Scale,
  ShieldAlert,
  ShieldCheck,
  Star,
  SunMedium,
  TriangleAlert,
  X,
  Zap
} from 'lucide';
import { initAccordion } from './accordion.js';
import { initCursorFollower } from './cursor-follower.js';
import { initRevealAnimations } from './animations.js';
import { initPlaceholderForms, initResourceSearch } from './forms.js';

const initFaqSearch = () => {
  const search = document.querySelector('[data-faq-search]');
  if (!search) return;
  const categories = Array.from(document.querySelectorAll('[data-faq-category]'));
  const count = document.querySelector('[data-faq-count]');
  const empty = document.querySelector('[data-faq-empty]');
  const items = categories.flatMap((cat) => {
    const questionEls = Array.from(cat.querySelectorAll('[data-accordion-trigger]'));
    return questionEls.map((trigger) => {
      const panel = trigger.nextElementSibling;
      return { trigger, panel, parent: trigger.parentElement };
    });
  });
  const update = () => {
    const term = search.value.trim().toLowerCase();
    let visible = 0;
    categories.forEach((cat) => {
      let catVisible = 0;
      cat.querySelectorAll('[data-accordion-trigger]').forEach((trigger) => {
        const panel = trigger.nextElementSibling;
        const text = (trigger.textContent + ' ' + panel.textContent).toLowerCase();
        const matches = text.includes(term);
        trigger.parentElement.style.display = matches ? '' : 'none';
        if (matches) catVisible++;
      });
      cat.style.display = catVisible > 0 ? '' : 'none';
      visible += catVisible;
    });
    if (count) count.textContent = `${visible} question${visible === 1 ? '' : 's'} shown`;
    if (empty) empty.classList.toggle('hidden', visible !== 0);
  };
  search.addEventListener('input', update);
  update();
};

createIcons({
  icons: {
    ArrowRight,
    BadgeCheck,
    BatteryLow,
    Brain,
    CalendarCheck,
    Check,
    CircleHelp,
    ClipboardList,
    Clock,
    CloudRain,
    Frown,
    GraduationCap,
    Heart,
    Home,
    Info,
    Lock,
    Mail,
    Phone,
    Plane,
    Plus,
    RefreshCw,
    Repeat,
    Scale,
    ShieldAlert,
    ShieldCheck,
    Star,
    SunMedium,
    TriangleAlert,
    X,
    Zap
  }
});

initCursorFollower();
initRevealAnimations();
initAccordion();
initPlaceholderForms();
initResourceSearch();
initFaqSearch();

if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const lenis = new Lenis({ duration: 1.05, smoothWheel: true });
  const update = (time) => {
    lenis.raf(time);
    requestAnimationFrame(update);
  };
  requestAnimationFrame(update);
}
