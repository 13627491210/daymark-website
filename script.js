const header = document.querySelector("[data-header]");
const menuButton = document.querySelector("[data-menu-button]");
const menu = document.querySelector("[data-menu]");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

const setMenuOpen = (open) => {
  menuButton.setAttribute("aria-expanded", String(open));
  menuButton.setAttribute("aria-label", open ? "关闭导航" : "打开导航");
  menu.classList.toggle("open", open);
  document.body.classList.toggle("menu-open", open);
};

menuButton.addEventListener("click", () => {
  setMenuOpen(menuButton.getAttribute("aria-expanded") !== "true");
});

menu.addEventListener("click", (event) => {
  if (event.target.closest("a")) setMenuOpen(false);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") setMenuOpen(false);
});

const updateHeader = () => header.classList.toggle("scrolled", window.scrollY > 18);
updateHeader();
window.addEventListener("scroll", updateHeader, { passive: true });

const revealObserver = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    });
  },
  { threshold: 0.14, rootMargin: "0px 0px -6%" },
);

document.querySelectorAll(".reveal").forEach((element) => revealObserver.observe(element));

const previews = {
  today: {
    number: "01 / 03",
    title: "今天，一页看清生活",
    description: "收支、日记、习惯与待办自然汇总，重要的事一眼就能看见。",
    src: "assets/today.webp",
    alt: "慢记今天页面预览",
  },
  calendar: {
    number: "02 / 03",
    title: "翻开日历，看见生活的脉络",
    description: "所有记录按日期自然归位，过去的日常不再需要费力查找。",
    src: "assets/calendar.webp",
    alt: "慢记日历页面预览",
  },
  review: {
    number: "03 / 03",
    title: "生活有回应，每一步都算数",
    description: "月度摘要、收支趋势与记录分布，让微小的积累变得清晰。",
    src: "assets/review.webp",
    alt: "慢记回顾页面预览",
  },
};

const previewImage = document.querySelector("[data-preview-image]");
const previewNumber = document.querySelector("[data-preview-number]");
const previewTitle = document.querySelector("[data-preview-title]");
const previewDescription = document.querySelector("[data-preview-description]");
const previewPanel = document.querySelector("#preview-panel");
const previewTabs = [...document.querySelectorAll("[data-preview]")];
let previewTimer;

const setPreview = (key) => {
  const preview = previews[key];
  if (!preview || previewImage.dataset.current === key) return;

  clearTimeout(previewTimer);
  previewImage.classList.add("changing");

  previewTimer = window.setTimeout(() => {
    previewImage.src = preview.src;
    previewImage.alt = preview.alt;
    previewImage.dataset.current = key;
    previewNumber.textContent = preview.number;
    previewTitle.textContent = preview.title;
    previewDescription.textContent = preview.description;

    previewTabs.forEach((tab) => {
      const active = tab.dataset.preview === key;
      tab.setAttribute("aria-selected", String(active));
      tab.tabIndex = active ? 0 : -1;
      if (active) previewPanel.setAttribute("aria-labelledby", tab.id);
    });

    requestAnimationFrame(() => previewImage.classList.remove("changing"));
  }, reduceMotion.matches ? 0 : 180);
};

previewImage.dataset.current = "today";
previewTabs.forEach((tab, index) => {
  tab.addEventListener("click", () => setPreview(tab.dataset.preview));
  tab.addEventListener("keydown", (event) => {
    if (!['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
    event.preventDefault();
    const offset = event.key === 'ArrowRight' ? 1 : -1;
    const nextIndex = (index + offset + previewTabs.length) % previewTabs.length;
    previewTabs[nextIndex].focus();
    setPreview(previewTabs[nextIndex].dataset.preview);
  });
});

const parallax = document.querySelector("[data-parallax]");
let ticking = false;

const updateParallax = () => {
  if (reduceMotion.matches || window.innerWidth < 761) {
    parallax.style.transform = "";
  } else {
    const progress = Math.min(window.scrollY / window.innerHeight, 1);
    parallax.style.transform = `translate3d(0, ${progress * 42}px, 0)`;
  }
  ticking = false;
};

window.addEventListener(
  "scroll",
  () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(updateParallax);
  },
  { passive: true },
);

window.addEventListener("resize", () => {
  if (window.innerWidth > 760) setMenuOpen(false);
  updateParallax();
});
