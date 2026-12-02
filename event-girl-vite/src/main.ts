import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { ROM, SVC, PRIX, OPT, FAQ, GAL } from "./content";
import { initDevis, fmt } from "./devis";

gsap.registerPlugin(ScrollTrigger);
const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const A = !reduced; // animations au défilement actives
const root = document.documentElement;
if (A) root.classList.add("anim");
const $ = <T extends HTMLElement = HTMLElement>(id: string) => document.getElementById(id) as T;
const esc = (s: string) => s.replace(/&/g, "&amp;");
let lenis: Lenis | null = null;

/* ---------- Contenus générés ---------- */
function renderContent() {
  $("track").innerHTML = SVC.map(([t, d, img], i) =>
    `<article class="card"><div class="ph"><img src="/img/${img}" alt="${esc(t)}" loading="lazy"></div><span class="n">${ROM[i]}.</span><h3>${esc(t)}</h3><p>${d}</p></article>`).join("");
  const rib = SVC.map((s) => `<span>${esc(s[0])}</span>`).join("");
  $("rib").innerHTML = rib;
  $("rib2").innerHTML = rib;
  $("opts").innerHTML = OPT.map(([a, b]) => `<li>${esc(a)}<b>${b}</b></li>`).join("");
}

/* ---------- Carte des tarifs ---------- */
function initCarte() {
  const N = [1, 2, 4, 6, 10];
  let cur = 2;
  $("ml").innerHTML = PRIX.map(([t, p, s], i) =>
    `<li><div><h3>${esc(t)}</h3><small>${s}</small></div><span class="dots"></span><span class="p" data-i="${i}">${fmt(p * cur)}</span></li>`).join("");
  const cnt = document.querySelector<HTMLElement>(".count")!;
  cnt.insertAdjacentHTML("beforeend", N.map((n) => `<button aria-pressed="${n === cur}">${n}</button>`).join(""));
  const btns = [...cnt.querySelectorAll<HTMLButtonElement>("button")];
  btns.forEach((b, k) => (b.onclick = () => {
    cur = N[k];
    btns.forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
    document.querySelectorAll<HTMLElement>(".menu-l .p").forEach((p, j) => {
      p.classList.add("flip");
      setTimeout(() => { p.textContent = fmt(PRIX[+p.dataset.i!][1] * cur); p.classList.remove("flip"); }, reduced ? 0 : 220 + j * 40);
    });
  }));
}

/* ---------- FAQ ---------- */
function initFaq() {
  const qa = $("qa");
  qa.innerHTML = FAQ.map(([q, a], i) =>
    `<li class="rv"><button aria-expanded="false" aria-controls="qa${i}" id="qb${i}">${q}<i aria-hidden="true"></i></button><div class="ans" id="qa${i}" role="region" aria-labelledby="qb${i}"><div><p>${a}</p></div></div></li>`).join("");
  qa.querySelectorAll<HTMLButtonElement>("button").forEach((b) => (b.onclick = () => {
    const li = b.parentElement!, open = !li.classList.contains("open");
    li.classList.toggle("open", open);
    b.setAttribute("aria-expanded", String(open));
    if (A) setTimeout(() => ScrollTrigger.refresh(), 750);
  }));
}

/* ---------- Galerie + visionneuse ---------- */
const gal = $("gal"), lb = $("lb"), lbi = $<HTMLImageElement>("lbi");
let li = 0, lastFocus: HTMLElement | null = null;
const showLb = (i: number) => { li = (i + GAL.length) % GAL.length; lbi.src = "/img/" + GAL[li][0]; lbi.alt = GAL[li][1]; };
const openLb = (i: number) => { lastFocus = document.activeElement as HTMLElement; showLb(i); lb.classList.add("open"); document.body.style.overflow = "hidden"; lenis?.stop(); $("lbx").focus(); };
const closeLb = () => { lb.classList.remove("open"); document.body.style.overflow = ""; lenis?.start(); lastFocus?.focus(); };
function buildGal() {
  const nc = innerWidth >= 900 ? 4 : 2;
  if (gal.dataset.nc === String(nc)) return;
  gal.dataset.nc = String(nc);
  const cols: number[][] = Array.from({ length: nc }, () => []);
  GAL.forEach((_, i) => cols[i % nc].push(i));
  gal.innerHTML = cols.map((c) => `<div class="gcol">${c.map((i) =>
    `<button data-i="${i}" aria-label="Agrandir : ${GAL[i][1]}"><img src="/img/${GAL[i][0]}" alt="${GAL[i][1]}" loading="lazy"></button>`).join("")}</div>`).join("");
  gal.querySelectorAll<HTMLButtonElement>("button").forEach((b) => (b.onclick = () => openLb(+b.dataset.i!)));
}
function initLightbox() {
  $("lbx").onclick = closeLb;
  $("lbp").onclick = () => showLb(li - 1);
  $("lbn").onclick = () => showLb(li + 1);
  lb.onclick = (e) => { if (e.target === lb) closeLb(); };
  buildGal();
}

/* ---------- Menu, en-tête, navigation ---------- */
function initNav() {
  const menu = $("menu"), ob = $("open"), hd = $("hd");
  const setM = (o: boolean) => {
    menu.classList.toggle("open", o);
    menu.setAttribute("aria-hidden", String(!o));
    ob.setAttribute("aria-expanded", String(o));
    document.body.style.overflow = o ? "hidden" : "";
    if (lenis) o ? lenis.stop() : lenis.start();
    if (o) $("close").focus();
    menu.querySelectorAll<HTMLElement>("a").forEach((a, i) => (a.style.transitionDelay = o ? 0.25 + i * 0.05 + "s" : "0s"));
  };
  ob.onclick = () => setM(true);
  $("close").onclick = () => { setM(false); ob.focus(); };
  addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (menu.classList.contains("open")) { setM(false); ob.focus(); }
      if (lb.classList.contains("open")) closeLb();
    }
    if (lb.classList.contains("open")) {
      if (e.key === "ArrowRight") showLb(li + 1);
      if (e.key === "ArrowLeft") showLb(li - 1);
    }
  });
  const links = [...document.querySelectorAll<HTMLAnchorElement>(".nav a")];
  const secs = links.map((a) => document.querySelector<HTMLElement>(a.getAttribute("href")!));
  let lastY = 0;
  const onScroll = () => {
    const y = scrollY, vh = innerHeight;
    hd.classList.toggle("solid", y > 40);
    hd.classList.toggle("hide", y > vh && y > lastY + 2 && !menu.classList.contains("open"));
    if (y < lastY - 2) hd.classList.remove("hide");
    lastY = y;
    let c = -1;
    secs.forEach((s, i) => { if (s && s.getBoundingClientRect().top < vh * 0.4) c = i; });
    links.forEach((a, i) => a.classList.toggle("cur", i === c));
  };
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();
  document.querySelectorAll<HTMLAnchorElement>('a[href^="#"]').forEach((a) => a.addEventListener("click", (e) => {
    const t = document.querySelector<HTMLElement>(a.getAttribute("href")!);
    if (!t) return;
    if (menu.classList.contains("open")) setM(false);
    if (lenis) { e.preventDefault(); lenis.scrollTo(t, { offset: a.getAttribute("href") === "#accueil" ? 0 : -10 }); }
  }));
  requestAnimationFrame(() => requestAnimationFrame(() => document.body.classList.add("go")));
  setTimeout(() => document.body.classList.add("settled"), 3400);
}

/* ---------- Texte qui s'éclaire mot à mot ---------- */
function splitWords(el: HTMLElement) {
  const wrap = (t: string) => t.split(/(\s+)/).map((w) => (!w || /^\s+$/.test(w) ? w : `<span class="w">${w}</span>`)).join("");
  const walk = (n: Node): string => [...n.childNodes].map((c) => {
    if (c.nodeType === Node.TEXT_NODE) return wrap(c.textContent ?? "");
    const tag = (c as Element).tagName.toLowerCase();
    return tag === "mark" ? `<span class="kw">${walk(c)}</span>` : `<${tag}>${walk(c)}</${tag}>`;
  }).join("");
  el.innerHTML = walk(el);
}
function initFillText() {
  document.querySelectorAll<HTMLElement>(".fill").forEach((el) => {
    splitWords(el);
    const words = [...el.querySelectorAll<HTMLElement>(".w")];
    const kws = [...el.querySelectorAll<HTMLElement>(".kw")].map((k) => ({ k, last: words.indexOf([...k.querySelectorAll<HTMLElement>(".w")].pop()!) }));
    const gauge = el.parentElement?.querySelector<HTMLElement>(".gauge");
    const dim = el.closest(".feat") ? 0.3 : 0.18;
    const paint = (p: number) => {
      const lit = p * words.length;
      words.forEach((w, i) => (w.style.opacity = String(dim + (1 - dim) * Math.min(1, Math.max(0, lit - i)))));
      kws.forEach(({ k, last }) => k.classList.toggle("on", lit >= last + 1));
      gauge?.style.setProperty("--p", String(p));
    };
    if (!A) return paint(1);
    paint(0);
    ScrollTrigger.create({ trigger: el, start: "top 82%", end: "bottom 45%", onUpdate: (s) => paint(s.progress), onLeave: () => paint(1) });
  });
}

/* ---------- Compteurs mécaniques ---------- */
function initOdometers() {
  document.querySelectorAll<HTMLElement>(".odo").forEach((el) => {
    const v = el.dataset.v!;
    el.setAttribute("aria-label", v);
    if (!A) return;
    el.innerHTML = [...v].map((ch) => /\d/.test(ch)
      ? `<span class="col" aria-hidden="true"><span>${Array.from({ length: 20 }, (_, i) => `<span>${i % 10}</span>`).join("")}</span></span>`
      : `<span aria-hidden="true">${ch === " " ? "&nbsp;" : ch}</span>`).join("");
    const digits = v.replace(/\D/g, "");
    el.querySelectorAll<HTMLElement>(".col>span").forEach((stk, k) => {
      gsap.fromTo(stk, { yPercent: 0 }, {
        yPercent: -(10 + Number(digits[k])) * 5, duration: 2 + k * 0.3, ease: "expo.out",
        scrollTrigger: { trigger: el, start: "top 88%", once: true },
      });
    });
  });
}

/* ---------- Animations (hors mouvement réduit) ---------- */
function initMotion() {
  // Défilement fluide synchronisé avec ScrollTrigger
  const l = new Lenis({ duration: 1.15, smoothWheel: true });
  lenis = l;
  l.on("scroll", ScrollTrigger.update);
  gsap.ticker.add((t) => l.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);

  // Apparitions en cascade
  const rv = gsap.utils.toArray<HTMLElement>(".rv");
  gsap.set(rv, { autoAlpha: 0, y: 36 });
  ScrollTrigger.batch(rv, { start: "top 90%", once: true, onEnter: (b) => gsap.to(b, { autoAlpha: 1, y: 0, duration: 1.1, stagger: 0.1, ease: "expo.out" }) });

  // Ruban : défilement infini qui accélère et change de sens avec le scroll
  const loop = gsap.to(".ribbon div", { xPercent: -100, duration: 38, ease: "none", repeat: -1 });
  ScrollTrigger.create({
    trigger: ".ribbon", start: "top bottom", end: "bottom top",
    onUpdate: (s) => {
      gsap.to(loop, { timeScale: s.direction * (1 + Math.abs(s.getVelocity()) / 250), duration: 0.25, overwrite: true });
      gsap.to(loop, { timeScale: s.direction, duration: 1.2, delay: 0.3, overwrite: false });
    },
  });

  // Sceau qui tourne
  gsap.to(".seal svg", { rotation: 360, duration: 22, ease: "none", repeat: -1 });

  // Réalisations : l'arche s'ouvre, la photo glisse dans son cadre
  gsap.utils.toArray<HTMLElement>(".ev .ph").forEach((ph) => {
    gsap.fromTo(ph, { clipPath: "inset(100% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.4, ease: "expo.inOut", scrollTrigger: { trigger: ph, start: "top 88%", once: true } });
    gsap.fromTo(ph.querySelector("img"), { yPercent: -13 }, { yPercent: 0, ease: "none", scrollTrigger: { trigger: ph, start: "top bottom", end: "bottom top", scrub: true } });
  });

  // Équipe : dévoilement, parallaxe, inclinaison au survol
  const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  gsap.utils.toArray<HTMLElement>(".mb").forEach((m, i) => {
    const ph = m.querySelector<HTMLElement>(".ph")!, img = ph.querySelector("img")!;
    const tl = gsap.timeline({ scrollTrigger: { trigger: ".team", start: "top 80%", once: true } });
    tl.fromTo(ph, { clipPath: "inset(100% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.3, ease: "expo.inOut" }, i * 0.14)
      .fromTo(img, { scale: 1.35 }, { scale: 1.12, duration: 1.8, ease: "expo.out" }, i * 0.14 + 0.2)
      .from(m.querySelectorAll("h3,p"), { autoAlpha: 0, y: 16, duration: 0.9, stagger: 0.08, ease: "expo.out" }, i * 0.14 + 0.6);
    gsap.fromTo(img, { yPercent: -5 }, { yPercent: 5, ease: "none", scrollTrigger: { trigger: ph, start: "top bottom", end: "bottom top", scrub: true } });
    if (!fine) return;
    const glare = document.createElement("span");
    glare.className = "glare";
    ph.append(glare);
    gsap.set(ph, { transformPerspective: 900 });
    const rx = gsap.quickTo(ph, "rotationX", { duration: 0.6, ease: "power3" });
    const ry = gsap.quickTo(ph, "rotationY", { duration: 0.6, ease: "power3" });
    ph.addEventListener("pointermove", (e) => {
      const r = ph.getBoundingClientRect(), nx = (e.clientX - r.left) / r.width - 0.5, ny = (e.clientY - r.top) / r.height - 0.5;
      ry(nx * 10); rx(-ny * 8);
      ph.style.setProperty("--gx", (nx + 0.5) * 100 + "%");
      ph.style.setProperty("--gy", (ny + 0.5) * 100 + "%");
    });
    ph.addEventListener("pointerleave", () => { rx(0); ry(0); });
  });

  // Avis : légère entrée inclinée
  gsap.utils.toArray<HTMLElement>(".quote").forEach((q, i) =>
    gsap.fromTo(q, { rotation: i % 2 ? 1.5 : -1.5 }, { rotation: 0, ease: "none", scrollTrigger: { trigger: q, start: "top bottom", end: "top 50%", scrub: true } }));

  // Fin : l'arche nuit s'ouvre jusqu'à remplir l'écran
  gsap.fromTo("#fin", { clipPath: "inset(0% 18% 0% 18% round 999px 999px 0px 0px)" }, {
    clipPath: "inset(0% 0% 0% 0% round 0px 0px 0px 0px)", ease: "none",
    scrollTrigger: { trigger: ".fin", start: "top 95%", end: "top 15%", scrub: true },
  });

  // Séquences épinglées : ordinateur uniquement
  const mm = gsap.matchMedia();
  mm.add("(min-width: 900px)", () => {
    root.classList.add("fx");
    const cleanHero = initHeroSequence();
    const cleanRail = initRail();
    buildGal();
    const sp = [-8, 6, -12, 4];
    gsap.utils.toArray<HTMLElement>(".gcol").forEach((c, i) =>
      gsap.fromTo(c, { yPercent: -sp[i] / 2 }, { yPercent: sp[i], ease: "none", scrollTrigger: { trigger: "#gal", start: "top bottom", end: "bottom top", scrub: true } }));
    return () => {
      root.classList.remove("fx");
      cleanHero();
      cleanRail();
      gsap.set(".gcol", { clearProps: "all" });
      buildGal();
    };
  });
  addEventListener("resize", () => { if (innerWidth < 900) buildGal(); });

  // Les photos se chargent au fil du défilement : on recalcule les positions quand la hauteur change
  addEventListener("load", () => ScrollTrigger.refresh());
  document.fonts?.ready.then(() => ScrollTrigger.refresh());
  let rt = 0, lastH = 0;
  new ResizeObserver(() => {
    const h = document.body.scrollHeight;
    if (Math.abs(h - lastH) < 2) return;
    lastH = h;
    clearTimeout(rt);
    rt = window.setTimeout(() => ScrollTrigger.refresh(), 200);
  }).observe(document.querySelector("main")!);
}

/* ---------- Accueil : l'arche s'ouvre jusqu'au plein écran, trois scènes se relaient ---------- */
function initHeroSequence() {
  const pin = $("pin"), arch = $("arch"), slot = $("slot"), collage = arch.parentElement!;
  const sc2 = $("sc2"), sc3 = $("sc3"), sc3btn = sc3.querySelector<HTMLAnchorElement>("a")!;
  pin.appendChild(arch);
  const box = () => {
    const p = pin.getBoundingClientRect(), s = slot.getBoundingClientRect();
    return { left: s.left - p.left, top: s.top - p.top, width: s.width, height: s.height };
  };
  gsap.set(arch, { right: "auto" });
  const tl = gsap.timeline({
    defaults: { ease: "none" },
    scrollTrigger: {
      trigger: ".hero", start: "top top", end: "bottom bottom", scrub: 0.6, invalidateOnRefresh: true,
      onUpdate: (s) => {
        gsap.set(".hero-bar i", { scaleX: s.progress });
        sc2.classList.toggle("active", s.progress > 0.42 && s.progress < 0.64);
        sc3.classList.toggle("active", s.progress > 0.7);
        sc3btn.tabIndex = s.progress > 0.7 ? 0 : -1;
      },
    },
  });
  tl.fromTo(arch,
    { left: () => box().left, top: () => box().top, width: () => box().width, height: () => box().height, borderRadius: "999px 999px 26px 26px" },
    { left: 0, top: 0, width: () => pin.clientWidth, height: () => pin.clientHeight, borderRadius: "0px 0px 0px 0px", duration: 0.36, ease: "power2.inOut" }, 0.06)
    .to(".hint", { autoAlpha: 0, duration: 0.04 }, 0)
    .to(".copy1", { autoAlpha: 0, y: -70, duration: 0.18 }, 0.04)
    .to(".medal,.seal,.outline", { autoAlpha: 0, scale: 0.9, duration: 0.12 }, 0.04)
    .to("#arch .shade", { opacity: 1, duration: 0.12 }, 0.3)
    .fromTo("#sc2 .wrap>*", { autoAlpha: 0, y: 50 }, { autoAlpha: 1, y: 0, stagger: 0.025, duration: 0.08 }, 0.42)
    .to("#sc2 .wrap>*", { autoAlpha: 0, y: -50, stagger: 0.015, duration: 0.06 }, 0.6)
    .fromTo("#sc3 .eyebrow", { autoAlpha: 0, y: 40 }, { autoAlpha: 1, y: 0, duration: 0.06 }, 0.68)
    .fromTo("#sc3 li", { autoAlpha: 0, xPercent: -6 }, { autoAlpha: 1, xPercent: 0, stagger: 0.04, duration: 0.08 }, 0.7)
    .fromTo("#sc3 .btn", { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: 0.06 }, 0.84)
    .to({}, { duration: 0.06 }, 0.94);
  return () => {
    collage.insertBefore(arch, collage.querySelector(".medal"));
    gsap.set([arch, "#arch .shade", ".copy1", ".medal", ".seal", ".outline", ".hint"], { clearProps: "all" });
  };
}

/* ---------- Prestations : rail horizontal ---------- */
function initRail() {
  const rail = document.querySelector<HTMLElement>(".rail")!, track = $("track"), rc = $("rc");
  const cards = track.querySelectorAll<HTMLElement>(".card");
  const dist = () => Math.max(0, track.scrollWidth - innerWidth);
  const setH = () => (rail.style.height = dist() + innerHeight + "px");
  setH();
  const tw = gsap.to(track, {
    x: () => -dist(), ease: "none",
    scrollTrigger: {
      trigger: rail, start: "top top", end: "bottom bottom", scrub: 0.6, invalidateOnRefresh: true, onRefreshInit: setH,
      onUpdate: (s) => { rc.textContent = ROM[Math.min(7, Math.floor(s.progress * 8))]; gsap.set(".rail-bar i", { scaleX: s.progress }); },
    },
  });
  // Légère inclinaison des cartes selon la vitesse
  const skew = gsap.quickTo(cards, "skewX", { duration: 0.5, ease: "power3" });
  const st = tw.scrollTrigger!;
  const tick = () => void skew(gsap.utils.clamp(-5, 5, st.getVelocity() / -450));
  gsap.ticker.add(tick);
  cards.forEach((c) => gsap.fromTo(c.querySelector("img"), { xPercent: 0, scale: 1.15 }, { xPercent: -8, ease: "none", scrollTrigger: { trigger: rail, start: "top top", end: "bottom bottom", scrub: true } }));
  return () => {
    gsap.ticker.remove(tick);
    rail.style.height = "";
    gsap.set([track, ...cards, ...track.querySelectorAll("img")], { clearProps: "all" });
  };
}

renderContent();
initCarte();
initFaq();
initLightbox();
initNav();
initFillText();
initOdometers();
initDevis();
if (A) initMotion();
