/* =============================================================
   EASY EDITS - everything you'll want to change is in this block
   ============================================================= */

// Your showreel's YouTube ID (the part after "watch?v="). Leave "" to hide.
const SHOWREEL = "";

// Links to your best Instagram reels, e.g. "https://www.instagram.com/reel/ABC123/"
const REELS = [
  // "https://www.instagram.com/reel/XXXXXXXXXXX/",
];

// Selected Instagram reels: just the code from the link (instagram.com/reel/CODE/)
const REELS_DJ = [
  "DY2UGpsIm9r", "DYcpzHooQpe", "DVbUdrCCMBl", "DS16tixiOk1", "DTAQvaBiC9j",
  "De-GVrgx_fp", "DdeaPWdILGb", "DcPK1w_IAHn", "DcJ28nuRytf", "Db6clx7RaZN",
  "DbGytL9xhfm", "DaviiH9oFrZ", "DZLDJJFovbO",
];
const REELS_BSL = [
  "C374lP_NG5P", "C_n1rhtNln-", "DAvxHGoNigO", "DE29d-StwAp", "DF_A-R5N5fi", "DGlJ1aTNByA", "DKAMgxMtZv6",
];

// Full episodes shown under a project: [video ID, title, small line, "link" if age-restricted]
// Age-restricted videos can't play inside other websites, so "link" opens them on YouTube.
const WITP_EPISODES = [
  ["VDmNOxgUtoM", "Episode 2", "12 min / camera and edit by me"],
  ["ovS9lSbq-fQ", "Episode 3", "18 min / camera and edit by me"],
];
const VSA_VIDEOS = [
  ["sZbNW_AUgt0", "STANDART", "Official video, 2023"],
  ["Ei1IpoHXosM", "ПАЛИМ (Palim)", "Official video, July 2023"],
  ["1DKxT73_uu0", "ТРЕТОТО ОКО (Tretoto Oko)", "Official video, September 2023"],
];
const AYM_EPISODES = [
  ["a1_u9RdP_Gw", "Episode 1", "16 min / opens on YouTube", "link"],
  ["DbPrGk1ccdg", "Episode 2: Spice Challenge", "24 min / full episode"],
];

// YouTube sliders: [video ID, title, small line under the title]
const VLOGS = [
  ["G71JpTXkimw", "Week with Zander #1", "DJing a silent disco"],
  ["rQm6nprSxeU", "Week with Zander #2", "Obstacle run and the trip to Bulgaria"],
  ["kq_HlPN2bjI", "Week with Zander #3", "Training and a gig in Plovdiv"],
  ["K1ABtIw2OIs", "Week with Zander #4", "Orienteering camp and New Year"],
  ["hCSl4K2XNrE", "Week with Zander #5-6", "Gigs, travel and training"],
  ["tbgcMQno6HM", "Live with Dimoff, Mom4eto & Djaany", "Moonlight, 1.5K views"],
  ["vnKZxr3UuWM", "Varna Day at Moonlight", "Vlog"],
];

const SETS = [
  ["ijzeG5jlHdM", "Moombahton & Reggaeton live mix", "42 min outdoor set, 2026"],
  ["I2ZFxHv77R8", "Kingsday Block Party", "EDM and dance set"],
  ["nGDKRFYFYyc", "Hip-hop & Trap mix", "1.6K views"],
  ["Y-Z-09cwZ9U", "Summer Reggaeton mix", "Bad Bunny, Daddy Yankee, Karol G and more"],
  ["xuo8iLtqgMo", "Tech House Mix #1", "1.3K views"],
  ["P_ufeR-G_nU", "Feel the Energy", "21 min deep house mix"],
  ["ZBKbmrMX6M8", "Chalga Party Mix", "Live mix, 1.2K views"],
  ["CG0LvR0S3fU", "Bar0na Mix", "19K views"],
];

const REMIXES = [
  ["hlu_L4Spe_4", "Tishinata Im x Ne Dulja Nishto", "Mashup, 780K views"],
  ["WcvtdQSx8eg","Voices In My Head", "Balkan intro, 26K views"],
  ["9GHv63Va2lk", "Cheburashka", "House remix, 22K views"],
  ["chGSqC4mlJE", "EXAGGERATE", "My original track, official video"],
  ["-w8-WNtGwjA", "Gasolina", "Balkan remix, 3.1K views"],
  ["HtoeEiakGS0", "Mrusni & Tumni", "Zander flip, 2K views"],
  ["6IxPU6t2WVI", "Bizzey x Krisko - Drop Some", "Mashup, 2K views"],
  ["1nzmP8cYKEI", "Florin Salam - Saint Tropez", "DnB remix, 1.6K views"],
  ["0jkp2ecblQA", "Europapa", "Balkan mashup"],
  ["Dm95Soh4CCQ", "Az Sum 6 x Too Bizarre", "Mashup"],
  ["6rkB5VcFzfs", "V:RGO - OPCIQ", "Tech house remix"],
];

// Posters: add more by pasting image links (or "images/your-file.jpg") to this list.
const CDN = "https://cdn.myportfolio.com/d1dbd0b9-d7d7-43d2-ac03-eef2bbe977e5/";
// site root (works from every page, e.g. /dj/ or /work/x/), so "images/..." always points to the right folder
const ROOT = new URL(".", document.currentScript.src).href;
const POSTERS = [
  "images/poster-bnr-zander-artist-card.jpg",
  "images/poster-emanuela-villa-thalia.jpg",
  "images/poster-bnr-de-club-eindhoven.jpg",
  "images/poster-for-the-culture-shooters.jpg",
  "images/poster-disney-channel-party-shooters.jpg",
  "5a436320-5705-4eca-8ae6-68e2a0d5bc51_rw_1200.PNG?h=d1b48917ad11061bb44608df53675f39",
  "b20f2650-419a-4631-ac90-020e3c69ebc0_rw_1200.jpg?h=ec84fada2efca90a53f2c74d84583d2b",
  "d47c9844-e4be-4937-99a9-9a9d16492033_rw_1200.jpg?h=c89463395793e9205e83d6e85ddb5e59",
  "da54b630-6381-4966-b3e2-1cd1224fa892_rw_1200.jpg?h=bec27c1e2b68d26445c23b98411de799",
  "471bec33-e5bd-4061-852b-4814df8b8be9_rw_1200.jpg?h=02f56ada204c8760c4c0db1fdce0ef8c",
  "8ed97530-cfe2-40ee-8bc3-f9ba859f61c0_rw_1200.jpg?h=8dd07f1cd1ebbf5a26e90e2773fdbb70",
  "fb74f639-5727-4184-94a6-c2043e9217d3_rw_1200.jpg?h=56080f1149b1ea2cfe51f0f25a0d3489",
  "1265d837-33a3-41a0-858b-312eb64bde91_rw_1200.jpg?h=0a73a78c36b0a46414fa1c0110c5737d",
  "6858f252-4ce2-425c-9c3a-7d938a79deed_rw_1200.jpg?h=bf35266404d7113a8518620ef55f44e1",
  "c5011e22-0489-4681-9970-aad8984ae0fe_rw_1200.jpg?h=1440ec658fef67cf02a7d172c93c8ccc",
  "6467c657-afd3-44a6-8ddd-3a237b70f85e_rw_1200.jpg?h=71062212a46166da108db1279e12f287",
  "17b04059-46bf-4117-aebd-09ae91d5c1b8_rw_1200.jpg?h=17d2afa7773714a6d9bf0aea632f7d3e",
  "511b2dc4-d587-406e-ad58-fedd232ce4f3_rw_1200.jpg?h=f994e241831abe8796e73925b4caff2e",
  "de6817b9-1144-4867-9397-87c6b26e0bf9_rw_1200.jpg?h=83116b07f46a4f0e9dad9405ccf9adf1",
  "4874bdf0-5a42-451e-a2c9-d0c62dfa947b_rw_1200.jpg?h=706c3937aa995b5c596ab87687780bcb",
  "fb37cc8f-1f09-4eb1-aca5-87a8c8800d16_rw_1200.jpg?h=8d11fd0efb0573726abbb2fc0d9e3cb3",
  "20c51582-e1bf-4b89-865d-642b25401f88_rw_1200.jpg?h=fb9b17056b3377c1d874d5df38c19244",
  "0ca8c447-5115-433a-b386-b68c13e9176b_rw_1200.jpg?h=6bd8aa96707e6658464c119d9bdeb810",
  "cf77c3a0-d514-44aa-80fc-060f1b850272_rw_1200.jpg?h=fcef8bdc364eda059d733fbf58f982d4",
  "c8a4e214-c1ce-4dc9-960c-693dad72a848_rw_1200.jpg?h=e07e75c7024e80286e5a8b4da1ca74a3",
  "e913bd44-13a1-4c4c-9528-9d33f1a5dfdb_rw_1200.jpg?h=07c3b59e499ee1aae3490a07afcf8d25",
  "8e567c32-0e71-424a-9ac0-d2092eed7dd4_rw_1200.jpg?h=881a786b68adbbb9ebbce4d17f8f99fa",
  "61514b92-2a84-4422-9920-64b429b19373_rw_1200.jpg?h=0294bde6c904e3728bea0e217f1e6312",
  "6d88712d-c9cc-42b6-ac62-cd716764a095_rw_1200.jpg?h=5a766b1fce849bce5c89760f85149361",
  "0e39dc28-e3a1-4659-a3a2-92461d343666_rw_600.JPG?h=30eb34c97d79126cff04f81abea3caed",
  "c48ccbe6-e7fb-4988-9bb4-e1baa61c70db_rw_1200.jpg?h=e43aae4a05501c47d6346798988219d7",
  "436b5f0a-147a-46a5-8e7f-cef696c86c5b_rw_1200.PNG?h=8c29b98be0fa180db760c3a688df85d6",
  "724e0157-fe2a-42d3-9c27-d7a689250e24_rw_1200.jpg?h=a7cd06c52b2f92dc0f931cdc6887f05b",
  "22c2e9b6-fe9d-4695-bfbf-41887f545045_rw_1920.jpg?h=f540124254891a2a94f6e13461e9498d",
  "b2969d37-24ff-4aa5-b45b-5a6def5b4666_rw_1920.JPG?h=e775cf5ce84392fcaa9e9bb827067236",
  "65fbe27e-b857-486c-83d6-c5b1a929ed62_rw_1200.PNG?h=a427a1431336962a0f82d1e20946161c",
  "a9c43954-be22-40dd-a6d3-8eb36cf0f13b_rw_1200.PNG?h=1a5c5bcfe090b2b767b33eb7f88741d5",
  "e5d6c93f-a25b-4107-89b6-2260325fbe1b_rw_1200.JPG?h=e4529cc833a9eec3eb1014c5dc44ee94",
];

/* ============================================================= */

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const lists = { VLOGS, SETS, REMIXES };

// Showreel goes into the big video at the top
if (SHOWREEL) {
  const hv = document.getElementById("hero-video");
  hv.dataset.id = SHOWREEL;
  hv.dataset.title = "Showreel";
  document.getElementById("hero-caption").textContent = "Showreel - a minute of my work.";
}

// Episodes under projects
const epLists = { WITP_EPISODES, AYM_EPISODES, VSA_VIDEOS };
document.querySelectorAll(".episodes").forEach((box) => {
  const list = epLists[box.dataset.list] || [];
  if (!list.length) return;
  box.innerHTML = `<p class="episodes__label">${esc(box.dataset.label || "Full episodes")}</p>` + list.map(([id, title, meta, mode]) => {
    const card = mode === "link"
      ? `<a class="ep-link" href="https://www.youtube.com/watch?v=${esc(id)}" target="_blank" rel="noopener"><div class="yt yt--static" data-id="${esc(id)}" data-label="Watch on YouTube ↗"></div>`
      : `<div><div class="yt" data-id="${esc(id)}" data-title="${esc(title)}"></div>`;
    return card + `<p class="ep__title">${esc(title)}</p><p class="ep__meta">${esc(meta || "")}</p>` + (mode === "link" ? `</a>` : `</div>`);
  }).join("");
});

// Big video at the top: plays muted on loop, "Sound on" restarts it with sound
(() => {
  const box = document.getElementById("hero-video");
  if (!box) return;
  const id = box.dataset.id;
  const iframe = document.createElement("iframe");
  iframe.src = `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&mute=1&loop=1&playlist=${id}&controls=0&modestbranding=1&rel=0&playsinline=1&iv_load_policy=3&cc_load_policy=0&enablejsapi=1&origin=${encodeURIComponent(location.origin)}`;
  iframe.title = box.dataset.title || "Video";
  iframe.allow = "autoplay; encrypted-media; picture-in-picture";
  iframe.setAttribute("tabindex", "-1");
  box.prepend(iframe);
  const cmd = (func, args = []) =>
    iframe.contentWindow && iframe.contentWindow.postMessage(JSON.stringify({ event: "command", func, args }), "*");
  // listen to the player and switch YouTube's auto subtitles off
  iframe.addEventListener("load", () => {
    iframe.contentWindow.postMessage(JSON.stringify({ event: "listening", id: 1, channel: "widget" }), "*");
    [300, 1500, 4000].forEach((t) => setTimeout(() => cmd("unloadModule", ["captions"]), t));
  });
  window.addEventListener("message", (e) => {
    if (!String(e.origin).includes("youtube")) return;
    try {
      const d = JSON.parse(e.data);
      if (d.event === "onReady" || (d.info && d.info.playerState === 1)) cmd("unloadModule", ["captions"]);
    } catch (_) {}
  });
  const btn = box.querySelector(".hero-loop__sound");
  let soundOn = false;
  btn.addEventListener("click", () => {
    soundOn = !soundOn;
    if (soundOn) { cmd("seekTo", [0, true]); cmd("unMute"); cmd("setVolume", [100]); cmd("playVideo"); }
    else { cmd("mute"); }
    btn.textContent = soundOn ? "Sound off" : "Sound on";
    btn.setAttribute("aria-pressed", String(soundOn));
    box.classList.toggle("is-sound", soundOn);
  });
})();

// Phone menu
(() => {
  const btn = document.querySelector(".nav__toggle");
  const menu = document.getElementById("mobile-menu");
  if (!btn || !menu) return;
  const label = btn.querySelector(".nav__toggle-text");
  const set = (open) => {
    document.body.classList.toggle("menu-open", open);
    document.documentElement.classList.toggle("menu-lock", open);
    btn.setAttribute("aria-expanded", String(open));
    menu.setAttribute("aria-hidden", String(!open));
    label.textContent = open ? "Close" : "Menu";
  };
  btn.addEventListener("click", () => set(!document.body.classList.contains("menu-open")));
  menu.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => set(false)));
  // "+" next to Work opens the list of projects
  menu.querySelectorAll(".mmenu__more").forEach((b) => b.addEventListener("click", () => {
    const g = b.closest(".mmenu__group");
    const open = !g.classList.contains("is-open");
    g.classList.toggle("is-open", open);
    b.setAttribute("aria-expanded", String(open));
    b.setAttribute("aria-label", open ? "Hide projects" : "Show projects");
    b.textContent = open ? "−" : "+";
  }));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") set(false); });
  window.addEventListener("resize", () => { if (window.innerWidth > 760) set(false); });
})();

// Tracks a running in-page scroll (back to top, "Book a show")
const navLock = { id: undefined };

// Old one-page links (zanderproduction.nl/#about etc.) go to the new pages
(() => {
  if (document.body.dataset.page !== "home") return;
  const map = { "#music": "dj/", "#content": "dj/#content", "#about": "about/", "#contact": "contact/" };
  if (map[location.hash]) location.replace(map[location.hash]);
})();

// Menu clicks (sections and Home): our own scroll animation instead of the browser's.
// A new click takes over the running animation from where the page is right now, so there is
// only ever one movement and nothing fires later to pull the page somewhere else.
(() => {
  const navH = () => (document.querySelector(".nav")?.offsetHeight || 64);
  const maxY = () => document.documentElement.scrollHeight - window.innerHeight;
  const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let raf = 0, job = 0;
  const jumpTo = (y) => window.scrollTo({ top: y, behavior: "instant" });
  const stop = () => { cancelAnimationFrame(raf); raf = 0; };
  const release = () => { stop(); navLock.id = undefined; };
  // the visitor scrolling by hand takes over straight away
  ["wheel", "touchstart", "keydown"].forEach((ev) =>
    window.addEventListener(ev, () => { if (navLock.id !== undefined) release(); }, { passive: true }));

  const goTo = (id) => {
    stop();
    const my = ++job;
    const el = id ? document.getElementById(id) : null;
    // worked out again on every frame, so images loading above the target can't make it miss
    const target = () => Math.min(maxY(), Math.max(0, el ? el.getBoundingClientRect().top + window.scrollY - navH() : 0));
    navLock.id = id;
    const from = window.scrollY;
    const dist = Math.abs(target() - from);
    const dur = reduce ? 0 : Math.min(1000, Math.max(450, dist * 0.12));
    let t0 = null;
    const frame = (now) => {
      if (my !== job) return;
      if (t0 === null) t0 = now;
      const p = dur ? Math.min(1, (now - t0) / dur) : 1;
      jumpTo(from + (target() - from) * ease(p));
      if (p < 1) { raf = requestAnimationFrame(frame); return; }
      raf = 0;
      setTimeout(() => { if (my === job) release(); }, 150);
    };
    // short wait so the phone menu has released the page before scrolling
    setTimeout(() => { if (my === job) raf = requestAnimationFrame(frame); }, 40);
  };

  document.querySelectorAll('a[href^="#"]').forEach((a) => {
    const id = a.getAttribute("href").slice(1);
    if (id !== "top" && !document.getElementById(id)) return;
    a.addEventListener("click", (e) => {
      e.preventDefault();
      goTo(id === "top" ? null : id);
    });
  });
})();

// Build sliders
document.querySelectorAll(".slider").forEach((slider) => {
  const name = slider.dataset.list;
  let slides;
  const reels = { REELS_DJ, REELS_BSL }[name];
  if (reels) {
    slides = reels.map((id) =>
      `<div class="slide slide--reel"><div class="reel" data-reel="${esc(id)}"></div>` +
      `<a class="slide__meta reel__link" href="https://www.instagram.com/reel/${esc(id)}/" target="_blank" rel="noopener">Open on Instagram ↗</a></div>`
    );
  } else if (name === "POSTERS") {
    slides = POSTERS.map((p) => {
      const src = /^https?:/.test(p) ? p : /^images\//.test(p) ? ROOT + p : CDN + p;
      return `<div class="slide"><img loading="lazy" src="${esc(src)}" alt="DJZander show poster"></div>`;
    });
  } else {
    slides = (lists[name] || []).map(([id, title, meta]) =>
      `<div class="slide"><div class="yt" data-id="${esc(id)}" data-title="${esc(title)}"></div>` +
      `<p class="slide__title">${esc(title)}</p><p class="slide__meta">${esc(meta || "")}</p></div>`
    );
  }
  slider.innerHTML =
    `<div class="slider__track">${slides.join("")}</div>` +
    `<div class="slider__nav"><button type="button" data-dir="-1" aria-label="Previous">←</button>` +
    `<button type="button" data-dir="1" aria-label="Next">→</button>` +
    `<span class="slider__count">${slides.length} ${name === "POSTERS" ? "posters" : reels ? "reels" : "videos"}</span></div>`;

  const track = slider.querySelector(".slider__track");
  slider.querySelectorAll("[data-dir]").forEach((b) =>
    b.addEventListener("click", () => track.scrollBy({ left: Number(b.dataset.dir) * track.clientWidth * 0.9 }))
  );

  // drag to scroll on desktop
  let down = false, startX = 0, startLeft = 0, moved = false;
  track.addEventListener("pointerdown", (e) => {
    if (e.pointerType !== "mouse") return;
    down = true; moved = false; startX = e.clientX; startLeft = track.scrollLeft;
    track.style.scrollSnapType = "none";
  });
  window.addEventListener("pointermove", (e) => {
    if (!down) return;
    const dx = e.clientX - startX;
    if (Math.abs(dx) > 4) moved = true;
    track.scrollLeft = startLeft - dx;
  });
  window.addEventListener("pointerup", () => {
    if (!down) return;
    down = false; track.style.scrollSnapType = "";
  });
  track.addEventListener("click", (e) => { if (moved) { e.stopPropagation(); e.preventDefault(); moved = false; } }, true);
  track.addEventListener("dragstart", (e) => e.preventDefault());

  // Instagram reels are heavy: build each one only when it slides into view, and only once the slider is near the screen
  if (reels) {
    const load = (box) => {
      if (box.firstChild) return;
      const f = document.createElement("iframe");
      f.src = `https://www.instagram.com/reel/${box.dataset.reel}/embed/`;
      f.scrolling = "no";
      f.title = "Instagram reel";
      f.setAttribute("allow", "encrypted-media; fullscreen");
      box.appendChild(f);
    };
    const boxes = [...slider.querySelectorAll(".reel[data-reel]")];
    if (!("IntersectionObserver" in window)) { boxes.forEach(load); return; }
    const inner = new IntersectionObserver((es) => es.forEach((en) => {
      if (en.isIntersecting) { load(en.target); inner.unobserve(en.target); }
    }), { root: track, rootMargin: "0px 40% 0px 40%" });
    const outer = new IntersectionObserver(([en]) => {
      if (!en.isIntersecting) return;
      outer.disconnect();
      boxes.forEach((b) => inner.observe(b));
    }, { rootMargin: "300px 0px" });
    outer.observe(slider);
  }
});

// YouTube lite embeds: thumbnail first, real player on click
document.querySelectorAll(".yt").forEach((el) => {
  const id = el.dataset.id;
  const title = el.dataset.title || "video";
  el.style.backgroundImage = `url(https://i.ytimg.com/vi/${id}/hqdefault.jpg)`;
  if (el.classList.contains("yt--static")) {
    el.innerHTML = `<span class="yt__play">${el.dataset.label || "Watch"}</span>`;
    return;
  }
  el.setAttribute("role", "button");
  el.setAttribute("tabindex", "0");
  el.setAttribute("aria-label", `Play ${title}`);
  el.innerHTML = `<span class="yt__play">Play</span>`;
  const play = () => {
    if (el.querySelector("iframe")) return;
    const f = document.createElement("iframe");
    f.src = `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`;
    f.title = title;
    f.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
    f.allowFullscreen = true;
    el.appendChild(f);
  };
  el.addEventListener("click", play);
  el.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); play(); } });
});

// Instagram reels
if (REELS.length && document.getElementById("reels")) {
  document.getElementById("reels").innerHTML = REELS.map((u) =>
    `<blockquote class="instagram-media" data-instgrm-permalink="${esc(u)}" data-instgrm-version="14"></blockquote>`
  ).join("");
  const s = document.createElement("script");
  s.async = true;
  s.src = "https://www.instagram.com/embed.js";
  document.body.appendChild(s);
}

// CV links stay hidden until cv.pdf is in the folder
fetch("cv.pdf", { method: "HEAD" })
  .then((r) => { if (!r.ok || (r.headers.get("content-type") || "").includes("text/html")) throw 0; })
  .catch(() => document.querySelectorAll(".cv-link").forEach((n) => (n.style.display = "none")));

// Count-up for the Instagram numbers. Plays again every time they scroll back into view.
const counters = document.querySelectorAll("[data-count]");
const runCount = (el) => {
  const end = Number(el.dataset.count), suffix = el.dataset.suffix || "", t0 = performance.now(), dur = 1400;
  const run = (el._run = (el._run || 0) + 1);
  const step = (t) => {
    if (run !== el._run) return;
    const p = Math.min(1, (t - t0) / dur), v = Math.round(end * (1 - Math.pow(1 - p, 3)));
    el.textContent = v.toLocaleString("en-US") + suffix;
    if (p < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
};
const resetCount = (el) => {
  el._run = (el._run || 0) + 1;
  el.textContent = "0" + (el.dataset.suffix || "");
  const bar = el.closest(".bar");
  if (bar) {
    // empty the bar instantly (no reverse animation) so it fills up fresh next time
    bar.classList.add("no-anim");
    bar.classList.remove("is-filled");
    void bar.offsetWidth;
    bar.classList.remove("no-anim");
  }
};
if (counters.length && "IntersectionObserver" in window && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
  document.querySelectorAll(".bubble--hot").forEach((b) => b.classList.add("bar"));
  const co = new IntersectionObserver((entries) => entries.forEach((en) => {
    const el = en.target;
    if (en.intersectionRatio >= 0.6 && !el._shown) {
      el._shown = true;
      runCount(el);
      const bar = el.closest(".bar");
      if (bar) bar.classList.add("is-filled");
    } else if (!en.isIntersecting && el._shown) {
      el._shown = false;
      resetCount(el);
    }
  }), { threshold: [0, 0.6] });
  counters.forEach((c) => co.observe(c));
}

// Fade in on scroll
const fadeEls = document.querySelectorAll(".card, .row:not(.row--first), .insta, .partners, .highlights, .photos, .case, .cvgrid");
if ("IntersectionObserver" in window) {
  fadeEls.forEach((el) => el.classList.add("fade"));
  const io = new IntersectionObserver((entries) => entries.forEach((en) => {
    if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
  }), { threshold: 0.08 });
  fadeEls.forEach((el) => io.observe(el));
}

const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = new Date().getFullYear();

// "Where I've played" map on the DJZander page: tap a country to zoom in, tap a city to highlight it
(() => {
  const map = document.querySelector(".wmap");
  if (!map) return;
  const svg = map.querySelector(".wmap__svg");
  const W = +map.dataset.w, H = +map.dataset.h;
  const zooms = JSON.parse(map.dataset.zoom);
  const cities = [...map.querySelectorAll(".wmap__city")];
  const back = map.querySelector(".wmap__back");
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let vb = [0, 0, W, H], anim = 0, current = null;

  const draw = (v) => {
    vb = v;
    svg.setAttribute("viewBox", v.map((n) => n.toFixed(2)).join(" "));
    // map units per screen pixel: keeps dots and labels the same size on screen, zoomed or not, phone or laptop
    const s = v[2] / (svg.clientWidth || W);
    cities.forEach((c) => c.setAttribute("transform", `translate(${c.dataset.x} ${c.dataset.y}) scale(${s.toFixed(4)})`));
  };
  const fit = ([x0, y0, x1, y1]) => {
    // match the shape of the map box on screen (it gets taller on phones when zoomed in)
    const A = (svg.clientWidth || W) / (svg.clientHeight || H);
    let w = x1 - x0, h = y1 - y0;
    const pad = Math.max(w, h) * (A < 1.1 ? 0.1 : 0.18) + 18;
    x0 -= pad; y0 -= pad; w += pad * 2; h += pad * 2;
    if (w / h > A) { const nh = w / A; y0 -= (nh - h) / 2; h = nh; }
    else { const nw = h * A; x0 -= (nw - w) / 2; w = nw; }
    return [x0, y0, w, h];
  };
  const go = (target) => {
    cancelAnimationFrame(anim);
    if (reduce) return draw(target);
    const from = vb.slice(), t0 = performance.now(), dur = 650;
    const ease = (t) => 1 - Math.pow(1 - t, 3);
    const step = (t) => {
      const p = Math.min(1, (t - t0) / dur), e = ease(p);
      draw(from.map((f, i) => f + (target[i] - f) * e));
      if (p < 1) anim = requestAnimationFrame(step);
    };
    anim = requestAnimationFrame(step);
  };
  const mark = (sel, on) => map.querySelectorAll(sel).forEach((el) => el.classList.toggle("is-on", on(el)));
  const setActiveCity = (name) => {
    cities.forEach((c) => c.classList.toggle("is-active", c.dataset.name === name));
    mark(".wmap__chip", (b) => b.dataset.name === name);
  };
  const zoomTo = (cc, cityName) => {
    const z = zooms[cc];
    if (!z) return;
    const same = (a, b) => a && b && a.join() === b.join();
    current = cc;
    map.classList.add("is-zoomed");
    back.hidden = false;
    // Netherlands and Belgium share one view, so show both countries' labels there
    const shown = Object.keys(zooms).filter((k) => same(zooms[k], z));
    cities.forEach((c) => c.classList.toggle("show-label", shown.includes(c.dataset.cc)));
    mark(".wmap__land path.is-played", (p) => shown.includes(p.dataset.cc));
    mark(".wmap__group", (g) => g.dataset.cc === cc);
    setActiveCity(cityName || null);
    go(fit(z));
  };
  const reset = () => {
    current = null;
    map.classList.remove("is-zoomed");
    back.hidden = true;
    cities.forEach((c) => c.classList.remove("show-label"));
    mark(".wmap__land path.is-played", () => false);
    mark(".wmap__group", () => false);
    setActiveCity(null);
    go([0, 0, W, H]);
  };

  map.querySelectorAll(".wmap__land path.is-played").forEach((p) =>
    p.addEventListener("click", () => (current === p.dataset.cc ? null : zoomTo(p.dataset.cc))));
  cities.forEach((c) => c.addEventListener("click", (e) => { e.stopPropagation(); zoomTo(c.dataset.cc, c.dataset.name); }));
  map.querySelectorAll(".wmap__country").forEach((b) =>
    b.addEventListener("click", () => (current === b.dataset.cc ? reset() : zoomTo(b.dataset.cc))));
  map.querySelectorAll(".wmap__chip").forEach((b) =>
    b.addEventListener("click", () => zoomTo(b.dataset.cc, b.dataset.name)));
  back.addEventListener("click", reset);
  draw(vb);
  window.addEventListener("resize", () => (current ? zoomTo(current, (map.querySelector(".wmap__city.is-active") || {}).dataset?.name) : draw([0, 0, W, H])));
})();

// Endless animations only run while you can see them (saves a lot of work in Chrome and Brave)
if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver((es) => es.forEach((en) => en.target.classList.toggle("in-view", en.isIntersecting)));
  document.querySelectorAll(".wmap__stage, .allwork, .faceoff, .swap").forEach((el) => io.observe(el));
} else document.querySelectorAll(".wmap__stage, .allwork, .faceoff, .swap").forEach((el) => el.classList.add("in-view"));

// Photo viewer: click a photo to see it big, arrows / swipe keys to move
(() => {
  const items = [...document.querySelectorAll(".photos__item")];
  if (!items.length) return;
  const box = document.createElement("div");
  box.className = "lbox";
  box.innerHTML = '<img alt=""><button class="lbox__prev" aria-label="Previous photo">‹</button><button class="lbox__next" aria-label="Next photo">›</button><button class="lbox__close" aria-label="Close">×</button>';
  document.body.appendChild(box);
  const img = box.querySelector("img");
  let i = 0;
  const show = (n) => { i = (n + items.length) % items.length; img.src = items[i].href; img.alt = items[i].querySelector("img").alt; };
  const close = () => { box.classList.remove("open"); document.body.style.overflow = ""; document.body.style.paddingRight = ""; };
  items.forEach((a, n) => a.addEventListener("click", (e) => { e.preventDefault(); show(n); const sb = window.innerWidth - document.documentElement.clientWidth; document.body.style.paddingRight = sb ? sb + "px" : ""; box.classList.add("open"); document.body.style.overflow = "hidden"; }));
  box.querySelector(".lbox__prev").addEventListener("click", (e) => { e.stopPropagation(); show(i - 1); });
  box.querySelector(".lbox__next").addEventListener("click", (e) => { e.stopPropagation(); show(i + 1); });
  box.addEventListener("click", close);
  document.addEventListener("keydown", (e) => {
    if (!box.classList.contains("open")) return;
    if (e.key === "Escape") close();
    if (e.key === "ArrowLeft") show(i - 1);
    if (e.key === "ArrowRight") show(i + 1);
  });
})();

// Document "book" (What Is This Place? pre-production): tabs per document, pages turn like a book
document.querySelectorAll(".book").forEach((book) => {
  const docs = JSON.parse(book.dataset.docs);
  const stage = book.querySelector(".book__stage");
  const pages = book.querySelector(".book__pages");
  const count = book.querySelector(".book__count");
  const open = book.querySelector(".book__open");
  const tabs = [...book.querySelectorAll(".book__tab")];
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let d = 0, i = 0, busy = false;

  const img = (p) => {
    const el = document.createElement("img");
    el.src = p[0]; el.width = p[1]; el.height = p[2]; el.alt = `${docs[d].t}, page ${i + 1}`;
    el.className = "book__page"; el.draggable = false;
    return el;
  };
  const preload = () => { const n = docs[d].p[i + 1]; if (n) new Image().src = n[0]; };
  const ui = () => {
    const p = docs[d].p[i];
    stage.style.aspectRatio = `${p[1]} / ${p[2]}`;
    stage.style.setProperty("--ar", (p[1] / p[2]).toFixed(4));
    count.textContent = `${docs[d].t} · page ${i + 1} / ${docs[d].p.length}`;
    open.href = p[0];
    book.classList.toggle("is-first", i === 0);
    book.classList.toggle("is-last", i === docs[d].p.length - 1);
    tabs.forEach((t, k) => { t.classList.toggle("is-on", k === d); t.setAttribute("aria-selected", String(k === d)); });
    preload();
  };
  const show = () => { pages.replaceChildren(img(docs[d].p[i])); ui(); };

  const turn = (dir) => {
    const n = i + dir;
    if (busy || n < 0 || n >= docs[d].p.length) return;
    const old = pages.firstElementChild;
    i = n;
    const fresh = img(docs[d].p[i]);
    if (reduce || !old) { show(); return; }
    busy = true;
    if (dir > 0) {
      // the current page lifts off to the left, the next one is underneath
      pages.prepend(fresh);
      old.classList.add("is-turning-out");
    } else {
      // the previous page swings back in from the left on top
      fresh.classList.add("is-turning-in");
      pages.append(fresh);
    }
    ui();
    setTimeout(() => { pages.replaceChildren(fresh); fresh.classList.remove("is-turning-in"); busy = false; }, 620);
  };
  const pick = (k) => { if (k === d) return; d = k; i = 0; busy = false; show(); };

  tabs.forEach((t, k) => t.addEventListener("click", () => pick(k)));
  book.querySelectorAll("[data-dir]").forEach((b) => b.addEventListener("click", () => turn(+b.dataset.dir)));
  book.querySelector(".book__hit--prev").addEventListener("click", () => turn(-1));
  book.querySelector(".book__hit--next").addEventListener("click", () => turn(1));
  stage.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight") { e.preventDefault(); turn(1); }
    if (e.key === "ArrowLeft") { e.preventDefault(); turn(-1); }
  });
  let x0 = null;
  stage.addEventListener("touchstart", (e) => { x0 = e.touches[0].clientX; }, { passive: true });
  stage.addEventListener("touchend", (e) => {
    if (x0 === null) return;
    const dx = e.changedTouches[0].clientX - x0; x0 = null;
    if (Math.abs(dx) > 40) turn(dx < 0 ? 1 : -1);
  });
  show();
});
