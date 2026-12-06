const projects = [
  {
    name: "ShareShelf",
    category: "web",
    image: "statics/shareshelf.png",
    alt: "ShareShelf student resource-sharing web app",
    tags: "Group project · Python · Django · SWI-Prolog · Web app",
    summary: "A student resource-sharing web app for donating or lending academic supplies.",
    details: "ShareShelf brings students together to donate or lend academic supplies, request items, arrange handoffs, and track returns. It combines a Django web app with a SWI-Prolog-powered system.",
    repo: "https://github.com/YsaMee/ShareShelf"
  },
  {
    name: "BPulse — Blood Pressure Tracker",
    category: "ux",
    image: "statics/bpulse.png",
    alt: "BPulse blood pressure tracker logo",
    tags: "Collaboration · Python · Flask · Health tech · Data tracking",
    summary: "A health-tracking app for logging blood pressure readings and medications.",
    details: "Built in collaboration with Yma Khaliya Basio, BPulse logs blood pressure readings and medications, visualizes trends, and exports reports. It is not a medical device.",
    repo: "https://github.com/YsaMee/BPulse-Blood-Pressure-Tracker"
  },
  {
    name: "Pause+Play",
    category: "ux",
    image: "statics/pauseplay.png",
    alt: "Pause+Play wellness prototype screens",
    tags: "Prototype · UX/UI · Gamification · Wellness",
    summary: "An HCI research prototype for building healthier gaming habits.",
    details: "Pause+Play explores non-intrusive reminders, mood journaling, and gamified wellness features to help gamers build healthier habits.",
    repo: "https://github.com/YsaMee/Pause-Play"
  },
  {
    name: "Malayan Colleges Mixdown",
    category: "games",
    image: "statics/mcmixdown.jpg",
    alt: "Malayan Colleges Mixdown rhythm game",
    tags: "Python · Pygame · Game development · Custom music",
    summary: "A rhythm game with a custom chiptune remix of the MMCM Hymn.",
    details: "Malayan Colleges Mixdown is a Python and Pygame rhythm game built around a custom chiptune remix of the Mapúa Malayan Colleges Mindanao Hymn.",
    repo: "https://github.com/YsaMee/Malayan-Colleges-Mixdown"
  },
  {
    name: "Traveler's Tavern",
    category: "games",
    image: "statics/travelerstav.jpg",
    alt: "Traveler's Tavern self-ordering restaurant kiosk",
    tags: "Python · Text UI · Menu system · Receipt generation",
    summary: "A Python command-line mock kiosk for a self-ordering restaurant.",
    details: "Traveler's Tavern is a text-based restaurant kiosk where customers can customize orders and receive a generated receipt.",
    repo: "https://github.com/YsaMee/TravelersTavern"
  }
];

const credentials = [
  { title: "AWS Academy Graduate - Cloud Foundations - Training Badge", issuer: "Amazon Web Services (AWS)", date: "October 2026", year: 2026, month: 10, category: "cloud", id: "", image: "statics/aws-academy-graduate-cloud-foundations-training-bad.png", url: "https://www.credly.com/badges/3b2421f6-8f0b-4147-892f-993625a272c7/linked_in_profile" },
  { title: "Intermediate C++ Programming Techniques", issuer: "Microsoft", date: "March 2026", year: 2026, month: 3, category: "cloud", id: "9J28946EAIE6", url: "https://www.coursera.org/account/accomplishments/certificate/9J28946EAIE6" },
  { title: "Microsoft Office Specialist: Excel Associate (Microsoft 365 Apps)", issuer: "Microsoft", date: "October 2025", year: 2025, month: 10, category: "data", id: "", image: "statics/microsoft-office-specialist-excel-associate-microsoft-365-apps.png", url: "https://www.credly.com/badges/f3f36586-74af-453d-8588-b664b01053b9/linked_in_profile", expires: "Expires October 2030" },
  { title: "Introduction to Computers and Office Productivity Software", issuer: "The Hong Kong University of Science and Technology", date: "September 2025", year: 2025, month: 9, category: "data", id: "Q0NAPQB2LRTT", url: "https://www.coursera.org/account/accomplishments/records/Q0NAPQB2LRTT" },
  { title: "Foundations of User Experience (UX) Design", issuer: "Google", date: "July 2025", year: 2025, month: 7, category: "ux", id: "UOXZ8XL7BCPW", url: "https://www.coursera.org/account/accomplishments/records/UOXZ8XL7BCPW" },
  { title: "What is Data Science?", issuer: "IBM", date: "July 2025", year: 2025, month: 7, category: "data", id: "AZT6HCTD8BZ7", url: "https://www.coursera.org/account/accomplishments/records/AZT6HCTD8BZ7" },
  { title: "Build Wireframes and Low Fidelity Prototypes", issuer: "Google", date: "July 2025", year: 2025, month: 7, category: "ux", id: "ABTHRI16ZILY", url: "https://www.coursera.org/verify/ABTHRI16ZILY" },
  { title: "Data Science Orientation", issuer: "IBM", date: "June 2025", year: 2025, month: 6, category: "data", id: "", image: "statics/data-science-orientation.png", url: "https://www.credly.com/badges/7c772172-4786-42a4-b184-26305aae0306" },
  { title: "Introduction to User Experience Design", issuer: "Georgia Institute of Technology", date: "May 2025", year: 2025, month: 5, category: "ux", id: "SBJU5CVMV4IR", url: "https://www.coursera.org/account/accomplishments/verify/SBJU5CVMV4IR" },
  { title: "Input and Interaction", issuer: "University of California San Diego", date: "May 2025", year: 2025, month: 5, category: "ux", id: "T40ZOQWPESBI", url: "https://www.coursera.org/account/accomplishments/verify/T40ZOQWPESBI" }
];

const projectGrid = document.querySelector("#project-grid");
const projectSearch = document.querySelector("#project-search");
const projectEmpty = document.querySelector("#project-empty");
const certGrid = document.querySelector("#cert-grid");
const certSearch = document.querySelector("#cert-search");
const certEmpty = document.querySelector("#cert-empty");
const projectDialog = document.querySelector("#project-dialog");
const dialogContent = document.querySelector("#dialog-content");
const dialogCount = document.querySelector("#dialog-count");
let activeProjectFilter = "all";
let activeCredentialFilter = "all";
let visibleProjects = projects;
let currentProjectIndex = 0;
let lastDialogTrigger = null;

function renderProjects() {
  const query = projectSearch.value.trim().toLowerCase();
  visibleProjects = projects.filter(project => {
    const categoryMatch = activeProjectFilter === "all" || project.category === activeProjectFilter;
    const textMatch = `${project.name} ${project.tags} ${project.summary}`.toLowerCase().includes(query);
    return categoryMatch && textMatch;
  });
  projectDialog.addEventListener("cancel", event => {
    event.preventDefault();
    projectDialog.close();
  });
  projectGrid.innerHTML = visibleProjects.map((project, index) => `
    <article class="project-card" tabindex="0" role="button" aria-label="View case study: ${project.name}" data-visible-index="${index}">
      <div class="project-image-wrap"><img src="${project.image}" alt="${project.alt}" loading="lazy" ${project.name.startsWith("BPulse") ? 'class="image-contain"' : ""}></div>
      <div class="project-card-body">
        <div class="project-card-top"><p class="project-tags">${project.tags}</p><span class="card-arrow" aria-hidden="true">↗</span></div>
        <h3>${project.name}</h3>
        <p>${project.summary}</p>
      </div>
    </article>`).join("");
  projectEmpty.hidden = visibleProjects.length !== 0;
  projectGrid.querySelectorAll(".project-card").forEach(card => {
    const open = () => showProject(Number(card.dataset.visibleIndex), card);
    card.addEventListener("click", open);
    card.addEventListener("keydown", event => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        open();
      }
    });
  });
}

function showProject(index, trigger) {
  currentProjectIndex = (index + visibleProjects.length) % visibleProjects.length;
  lastDialogTrigger = trigger || lastDialogTrigger;
  const project = visibleProjects[currentProjectIndex];
  dialogContent.innerHTML = `
    <img class="dialog-project-image" src="${project.image}" alt="${project.alt}">
    <div class="dialog-project-content">
      <p class="project-tags">${project.tags}</p>
      <h2 id="dialog-title">${project.name}</h2>
      <p>${project.details}</p>
      <a class="button button-plum" href="${project.repo}" target="_blank" rel="noopener noreferrer">Explore on GitHub <span aria-hidden="true">↗</span></a>
    </div>`;
  dialogCount.textContent = `${String(currentProjectIndex + 1).padStart(2, "0")} / ${String(visibleProjects.length).padStart(2, "0")}`;
  if (!projectDialog.open) projectDialog.showModal();
}

document.querySelectorAll("[data-project-filter]").forEach(button => button.addEventListener("click", () => {
  activeProjectFilter = button.dataset.projectFilter;
  document.querySelectorAll("[data-project-filter]").forEach(tab => {
    const selected = tab === button;
    tab.classList.toggle("is-selected", selected);
    tab.setAttribute("aria-pressed", String(selected));
  });
  renderProjects();
}));
projectSearch.addEventListener("input", renderProjects);
document.querySelector(".dialog-close").addEventListener("click", () => projectDialog.close());
document.querySelector(".dialog-prev").addEventListener("click", () => showProject(currentProjectIndex - 1));
document.querySelector(".dialog-next").addEventListener("click", () => showProject(currentProjectIndex + 1));
projectDialog.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    event.preventDefault();
    projectDialog.close();
  } else if (event.key === "ArrowLeft") {
    event.preventDefault();
    showProject(currentProjectIndex - 1);
  } else if (event.key === "ArrowRight") {
    event.preventDefault();
    showProject(currentProjectIndex + 1);
  }
});
projectDialog.addEventListener("close", () => lastDialogTrigger?.focus());
projectDialog.addEventListener("click", event => {
  if (event.target === projectDialog) projectDialog.close();
});

function renderCredentials() {
  const query = certSearch.value.trim().toLowerCase();
  const sortBy = document.querySelector("#cert-sort").value;
  const items = credentials.filter(item => {
    const categoryMatch = activeCredentialFilter === "all" || item.category === activeCredentialFilter;
    const textMatch = `${item.title} ${item.issuer} ${item.id}`.toLowerCase().includes(query);
    return categoryMatch && textMatch;
  });
  items.sort(sortBy === "issuer"
    ? (a, b) => a.issuer.localeCompare(b.issuer) || b.year - a.year || b.month - a.month
    : (a, b) => b.year - a.year || b.month - a.month || a.title.localeCompare(b.title));
  certGrid.innerHTML = items.map(item => {
    const badge = item.image
      ? `<span class="cert-badge"><img src="${item.image}" alt="" loading="lazy"></span>`
      : `<span class="cert-badge" aria-hidden="true"><span class="cert-initial">${item.issuer === "Microsoft" ? "MS" : item.issuer.slice(0, 2).toUpperCase()}</span></span>`;
    const credentialLink = item.url
      ? `<a href="${item.url}" target="_blank" rel="noopener noreferrer">View credential ↗</a>`
      : "";
    return `<article class="cert-card">${badge}<div class="cert-copy"><h3>${item.title}</h3><p>${item.issuer} · Issued ${item.date}${item.id ? ` · ID: ${item.id}` : ""}${item.expires ? ` · ${item.expires}` : ""}</p>${credentialLink}</div></article>`;
  }).join("");
  certEmpty.hidden = items.length !== 0;
}

document.querySelectorAll("[data-cert-filter]").forEach(button => button.addEventListener("click", () => {
  activeCredentialFilter = button.dataset.certFilter;
  document.querySelectorAll("[data-cert-filter]").forEach(tab => {
    const selected = tab === button;
    tab.classList.toggle("is-selected", selected);
    tab.setAttribute("aria-pressed", String(selected));
  });
  renderCredentials();
}));
certSearch.addEventListener("input", renderCredentials);
document.querySelector("#cert-sort").addEventListener("change", renderCredentials);
renderProjects();
renderCredentials();

const root = document.documentElement;
const themeButtons = document.querySelectorAll(".theme-toggle");
function setTheme(theme, save = true) {
  root.dataset.theme = theme;
  themeButtons.forEach(button => {
    const dark = theme === "dark";
    button.setAttribute("aria-label", `Switch to ${dark ? "light" : "dark"} mode`);
    button.querySelector(".theme-icon").textContent = dark ? "☀" : "☾";
    button.querySelector(".theme-label").textContent = dark ? "Light mode" : "Dark mode";
  });
  document.querySelector('meta[name="theme-color"]').content = theme === "dark" ? "#18131b" : "#fbf8fc";
  if (save) {
    try { localStorage.setItem("jahna-portfolio-theme", theme); }
    catch (error) { console.warn("Could not save the color theme preference.", error); }
  }
}
let savedTheme = null;
try { savedTheme = localStorage.getItem("jahna-portfolio-theme"); }
catch (error) { console.warn("Could not read the saved color theme preference.", error); }
setTheme(savedTheme === "dark" ? "dark" : "light", false);
themeButtons.forEach(button => button.addEventListener("click", () => setTheme(root.dataset.theme === "dark" ? "light" : "dark")));

const menuToggle = document.querySelector(".menu-toggle");
const navMenu = document.querySelector(".nav-menu");
function closeMenu(returnFocus = false) {
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Open navigation menu");
  navMenu.classList.remove("is-open");
  if (returnFocus) menuToggle.focus();
}
menuToggle.addEventListener("click", () => {
  const open = menuToggle.getAttribute("aria-expanded") !== "true";
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.setAttribute("aria-label", open ? "Close navigation menu" : "Open navigation menu");
  navMenu.classList.toggle("is-open", open);
  if (open) navMenu.querySelector("a").focus();
});
navMenu.querySelectorAll("a").forEach(link => link.addEventListener("click", () => closeMenu()));
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true") closeMenu(true);
});
document.addEventListener("click", event => {
  if (!navMenu.contains(event.target) && !menuToggle.contains(event.target)) closeMenu();
});
const navLinks = [...document.querySelectorAll(".nav-link")];
const sectionObserver = new IntersectionObserver(entries => {
  const visible = entries.filter(entry => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
  if (!visible) return;
  navLinks.forEach(link => {
    const active = link.hash === `#${visible.target.id}`;
    link.classList.toggle("is-active", active);
    if (active) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  });
}, { rootMargin: "-25% 0px -60% 0px", threshold: [0, .1, .3, .6] });
document.querySelectorAll("main section[id]").forEach(section => sectionObserver.observe(section));

const card = document.querySelector("#id-card");
function flipCard() {
  const flipped = card.classList.toggle("is-flipped");
  card.setAttribute("aria-pressed", String(flipped));
  card.setAttribute("aria-label", `Flip student developer ID card to see the ${flipped ? "front" : "back"}`);
}
card.addEventListener("click", flipCard);
document.querySelector("#flip-card-button").addEventListener("click", flipCard);
card.addEventListener("pointermove", event => {
  if (event.pointerType === "touch" || card.classList.contains("is-flipped")) return;
  const bounds = card.getBoundingClientRect();
  const x = (event.clientX - bounds.left) / bounds.width;
  const y = (event.clientY - bounds.top) / bounds.height;
  const rotateY = (x - .5) * 13;
  const rotateX = (.5 - y) * 11;
  card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
  card.style.setProperty("--glare", String(.1 + Math.max(0, 1 - Math.abs(x - .5) * 2) * .35));
});
card.addEventListener("pointerleave", () => {
  card.style.transform = "";
  card.style.setProperty("--glare", ".15");
});

const connectDialog = document.querySelector("#connect-dialog");
const copyFeedback = document.querySelector("#copy-feedback");
document.querySelectorAll(".connect-trigger").forEach(button => button.addEventListener("click", () => {
  lastDialogTrigger = button;
  connectDialog.showModal();
}));
document.querySelector(".connect-close").addEventListener("click", () => connectDialog.close());
connectDialog.addEventListener("click", event => {
  if (event.target === connectDialog) connectDialog.close();
});
connectDialog.addEventListener("cancel", event => {
  event.preventDefault();
  connectDialog.close();
});
connectDialog.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    event.preventDefault();
    connectDialog.close();
  }
});
connectDialog.addEventListener("close", () => lastDialogTrigger?.focus());

async function copyText(text, successMessage) {
  try {
    await navigator.clipboard.writeText(text);
    copyFeedback.textContent = successMessage;
  } catch (error) {
    copyFeedback.textContent = "Copy isn't available in this browser. Please copy the text manually.";
    console.error("Could not copy text to clipboard.", error);
  }
}
document.querySelector(".copy-url").addEventListener("click", () => {
  const portfolioUrl = document.querySelector('link[rel="canonical"]').href;
  copyText(portfolioUrl, "Portfolio link copied!");
});
document.querySelector(".copy-message").addEventListener("click", () => {
  const greetings = {
    hello: "Hi Jahna! I came across your portfolio and wanted to say hello.",
    project: "Hi Jahna! I saw your portfolio and have a project idea I would love to talk about.",
    collab: "Hi Jahna! I enjoyed seeing your work and would love to explore a collaboration."
  };
  copyText(greetings[document.querySelector("#message-select").value], "Your note is ready to paste into a message.");
});
document.querySelector("#current-year").textContent = new Date().getFullYear();

const laneElements = [...document.querySelectorAll(".game-lane")];
const gameOverlay = document.querySelector("#game-overlay");
const startButton = document.querySelector("#game-start");
const muteButton = document.querySelector(".mute-toggle");
const scoreElement = document.querySelector("#score");
const streakElement = document.querySelector("#streak");
const timerElement = document.querySelector("#timer");
const game = { active: false, muted: false, score: 0, streak: 0, bestStreak: 0, startedAt: 0, lastSpawn: 0, notes: [], frame: 0, audio: null };
const laneKeys = ["d", "f", "j", "k"];
const noteTravel = 1600;
const hitWindow = 180;

function playTone(lane) {
  if (game.muted) return;
  try {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;
    game.audio ||= new AudioContextClass();
    if (game.audio.state === "suspended") game.audio.resume();
    const oscillator = game.audio.createOscillator();
    const gain = game.audio.createGain();
    oscillator.type = "square";
    oscillator.frequency.value = [261.63, 329.63, 392, 523.25][lane];
    gain.gain.setValueAtTime(.035, game.audio.currentTime);
    gain.gain.exponentialRampToValueAtTime(.001, game.audio.currentTime + .12);
    oscillator.connect(gain);
    gain.connect(game.audio.destination);
    oscillator.start();
    oscillator.stop(game.audio.currentTime + .12);
  } catch (error) {
    console.warn("Audio playback is unavailable.", error);
  }
}

function updateGame(now) {
  if (!game.active) return;
  const elapsed = now - game.startedAt;
  const remaining = Math.max(0, Math.ceil((30000 - elapsed) / 1000));
  timerElement.textContent = String(remaining);
  if (now - game.lastSpawn > 720) {
    const lane = Math.floor(Math.random() * 4);
    const note = document.createElement("span");
    note.className = "game-note";
    note.setAttribute("aria-hidden", "true");
    laneElements[lane].append(note);
    game.notes.push({ lane, time: now, element: note });
    game.lastSpawn = now;
  }
  game.notes = game.notes.filter(note => {
    const progress = (now - note.time) / noteTravel;
    note.element.style.top = `${Math.min(83, progress * 83)}%`;
    if (progress > .99) {
      note.element.remove();
      game.streak = 0;
      streakElement.textContent = "0×";
      return false;
    }
    return true;
  });
  if (remaining === 0) {
    endGame();
    return;
  }
  game.frame = requestAnimationFrame(updateGame);
}

function startGame() {
  cancelAnimationFrame(game.frame);
  game.active = true;
  game.score = 0;
  game.streak = 0;
  game.bestStreak = 0;
  game.notes.forEach(note => note.element.remove());
  game.notes = [];
  game.startedAt = performance.now();
  game.lastSpawn = game.startedAt;
  scoreElement.textContent = "0000";
  streakElement.textContent = "0×";
  timerElement.textContent = "30";
  gameOverlay.hidden = true;
  startButton.textContent = "Round in progress…";
  startButton.disabled = true;
  game.frame = requestAnimationFrame(updateGame);
}

function endGame() {
  game.active = false;
  cancelAnimationFrame(game.frame);
  game.notes.forEach(note => note.element.remove());
  game.notes = [];
  gameOverlay.innerHTML = `Round complete · ${game.score} points<span>${game.bestStreak ? `Best streak: ${game.bestStreak}×` : "Ready for another?"}</span>`;
  gameOverlay.hidden = false;
  startButton.innerHTML = 'Play again <span aria-hidden="true">↻</span>';
  startButton.disabled = false;
}

function hitLane(lane) {
  if (!game.active) return;
  const now = performance.now();
  const candidates = game.notes.filter(note => note.lane === lane);
  const hit = candidates.find(note => Math.abs((now - note.time) - noteTravel * .8) <= hitWindow);
  laneElements[lane].classList.add("is-hit");
  window.setTimeout(() => laneElements[lane].classList.remove("is-hit"), 90);
  if (hit) {
    hit.element.remove();
    game.notes = game.notes.filter(note => note !== hit);
    game.score += 100 + Math.min(game.streak, 20) * 5;
    game.streak += 1;
    game.bestStreak = Math.max(game.bestStreak, game.streak);
    playTone(lane);
  } else {
    game.streak = 0;
  }
  scoreElement.textContent = String(game.score).padStart(4, "0");
  streakElement.textContent = `${game.streak}×`;
}

startButton.addEventListener("click", startGame);
document.addEventListener("keydown", event => {
  if (event.altKey || event.ctrlKey || event.metaKey || event.target.matches("input, textarea, select, [contenteditable='true']")) return;
  const lane = laneKeys.indexOf(event.key.toLowerCase());
  if (lane !== -1) {
    event.preventDefault();
    hitLane(lane);
  }
});
document.querySelectorAll("[data-hit]").forEach(button => button.addEventListener("pointerdown", event => {
  event.preventDefault();
  hitLane(Number(button.dataset.hit));
}));
muteButton.addEventListener("click", () => {
  game.muted = !game.muted;
  muteButton.setAttribute("aria-pressed", String(game.muted));
  muteButton.innerHTML = `${game.muted ? "♫̸" : "♫"} <span>Sound ${game.muted ? "off" : "on"}</span>`;
  muteButton.setAttribute("aria-label", game.muted ? "Unmute game sounds" : "Mute game sounds");
});
