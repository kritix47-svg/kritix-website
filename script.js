const products = [
  {
    id: "hoodie",
    name: "KriTix EMB Hoodie Black",
    category: "apparel",
    tag: "Hoodie",
    price: 47.99,
    currency: "$",
    url: "https://kritix.creator-spring.com/listing/KriTix-EMB-Hoodie-Black?product=2222",
    image: "assets/merch/hoodie.png",
    description: "Embroidered soft-wash hoodie from the official KriTix Creator Spring store.",
    visual: "linear-gradient(145deg, #000, #111 55%, #3d547e)"
  },
  {
    id: "tee",
    name: "KriTix Premium Tee Black",
    category: "apparel",
    tag: "Tee",
    price: 29.99,
    currency: "$",
    url: "https://kritix.creator-spring.com/listing/KriTix-Premium-Tee-Black?product=2213",
    image: "assets/merch/tee.png",
    description: "Printed premium tee that links straight to Spring checkout.",
    visual: "linear-gradient(145deg, #0b0b0b, #1f2a3f 60%, #957f5b)"
  },
  {
    id: "beanie",
    name: "KriTix EMB Beanie Black",
    category: "apparel",
    tag: "Beanie",
    price: 27.99,
    currency: "$",
    url: "https://kritix.creator-spring.com/listing/Kritix-Emb-Beanie-Black?product=2152",
    image: "assets/merch/beanie.png",
    description: "Embroidered KriTix beanie from the official merch store.",
    visual: "linear-gradient(145deg, #050505, #171717 56%, #957f5b)"
  },
  {
    id: "desk-mat",
    name: "KriTix Gspot Black V1",
    category: "accessories",
    tag: "Desk Mat",
    price: 29.99,
    currency: "$",
    url: "https://kritix.creator-spring.com/listing/Kritix-Gspot-Black-V1?product=1959",
    image: "assets/merch/desk-mat.png",
    description: "KriTix desk mat merch item. This is merch, not setup equipment for sale.",
    visual: "linear-gradient(145deg, #020202, #151922 58%, #3d547e)"
  },
  {
    id: "tumbler",
    name: "KriTix Stainless Tumbler Black",
    category: "drinkware",
    tag: "Drinkware",
    price: 21.99,
    currency: "$",
    url: "https://kritix.creator-spring.com/listing/KriTix-Stainless-Tumbler-Black?product=1370",
    image: "assets/merch/tumbler.png",
    description: "20 oz stainless tumbler linked directly to Spring payment.",
    visual: "linear-gradient(145deg, #000, #1f2a3f 52%, #957f5b)"
  },
  {
    id: "sticker",
    name: "KriTix Sticker",
    category: "accessories",
    tag: "Sticker",
    price: 6.78,
    currency: "$",
    url: "https://kritix.creator-spring.com/listing/KriTix-Sticker-Name?product=794",
    image: "assets/merch/sticker.png",
    description: "Die cut KriTix sticker from Creator Spring.",
    visual: "linear-gradient(145deg, #000, #4a4846 52%, #b39f79)"
  }
];

const affiliatePicks = [
  {
    title: "Performance Setup",
    category: "PC Hardware",
    description: "Monitors, mice, keyboards, headsets, chairs, and upgrade ideas that fit the tactical FPS and creator setup lane.",
    accent: "PC",
    status: "Curated list"
  },
  {
    title: "Stream Desk",
    category: "Creator Gear",
    description: "Mics, cameras, lighting, capture cards, stream controls, and audio gear for cleaner clips and livestreams.",
    accent: "Live",
    status: "Creator tools"
  },
  {
    title: "Games And Services",
    category: "FPS Library",
    description: "Game deals, server hosting, editing tools, overlays, and clip services that make sense for the KriTix community.",
    accent: "FPS",
    status: "Links pending"
  }
];

const initialThreads = [
  { title: "Welcome to the new KriTix hub", category: "General", replies: 12, body: "Drop feedback, ideas, and site requests here." },
  { title: "Merch drop wish list", category: "Merch", replies: 8, body: "Vote on the next apparel, accessories, and sticker ideas." },
  { title: "Private setup preview", category: "Setup", replies: 21, body: "Behind-the-scenes setup showcase and stream room updates." },
  { title: "Preset and file requests", category: "Files", replies: 6, body: "Ask for configs, wallpapers, and profile packs." }
];

const clips = [
  {
    title: "Almost lost 2 of my heli's",
    platform: "YouTube Shorts",
    game: "Arma 3",
    meta: "YouTube Shorts / Arma 3",
    description: "Heli chaos from the public KriTix Shorts feed.",
    videoId: "TTbG_imi3vc",
    url: "https://www.youtube.com/shorts/TTbG_imi3vc",
    thumbnail: "https://img.youtube.com/vi/TTbG_imi3vc/hqdefault.jpg"
  },
  {
    title: "Sniped Out of a Helicopter",
    platform: "YouTube Shorts",
    game: "Arma 3",
    meta: "YouTube Shorts / Arma 3",
    description: "One of the stronger action clips from the current Shorts feed.",
    videoId: "Ax3lp9CjTvQ",
    url: "https://www.youtube.com/shorts/Ax3lp9CjTvQ",
    thumbnail: "https://img.youtube.com/vi/Ax3lp9CjTvQ/hqdefault.jpg"
  },
  {
    title: "Kar89k in PUBG",
    platform: "YouTube Shorts",
    game: "PUBG",
    meta: "YouTube Shorts / PUBG",
    description: "PUBG short-form clip from the public KriTix channel.",
    videoId: "AAzMCsnjl_g",
    url: "https://www.youtube.com/shorts/AAzMCsnjl_g",
    thumbnail: "https://img.youtube.com/vi/AAzMCsnjl_g/hqdefault.jpg"
  },
  {
    title: "He tried but I was too fast",
    platform: "YouTube Shorts",
    game: "PUBG",
    meta: "YouTube Shorts / PUBG",
    description: "Fast reaction PUBG moment from the public KriTix Shorts feed.",
    videoId: "f8m0VydABM8",
    url: "https://www.youtube.com/shorts/f8m0VydABM8",
    thumbnail: "https://img.youtube.com/vi/f8m0VydABM8/hqdefault.jpg"
  },
  {
    title: "78 KILLS with ISO HEMLOCK",
    platform: "YouTube",
    game: "Warzone",
    meta: "YouTube / Warzone",
    description: "High-kill Call of Duty clip from the public KriTix video feed.",
    videoId: "q249kuc_B3k",
    url: "https://www.youtube.com/watch?v=q249kuc_B3k",
    thumbnail: "https://img.youtube.com/vi/q249kuc_B3k/hqdefault.jpg"
  }
];

const discordConfig = {
  serverId: "819129631092768808",
  inviteUrl: "https://discord.gg/PafbQGC7kB"
};

const state = {
  filter: "all",
  query: "",
  threads: JSON.parse(localStorage.getItem("kritixThreads") || "null") || initialThreads
};

let currentUser = null;
let actualUser = null;
let authResolved = false;
const notificationEmail = "admin@kritix.co.za";
const maxClipFileSize = 1024 * 1024 * 1024;
const acceptedClipExtensions = [".mp4", ".mov", ".webm"];
const severeCommunityTerms = [
  ["n", "i", "g", "g", "e", "r"].join(""),
  ["k", "a", "f", "f", "i", "r"].join(""),
  ["c", "h", "i", "n", "k"].join(""),
  ["s", "p", "i", "c"].join(""),
  ["f", "a", "g", "g", "o", "t"].join("")
];
const blockedCommunityPatterns = [
  /\bkys\b/i,
  /\bkill\s+yourself\b/i,
  /\bgo\s+die\b/i,
  /\bwhite\s+power\b/i,
  /\bheil\s+hitler\b/i
];
let activeSupportRequest = { tier: "", price: "" };

const formatPrice = (value, currency = "R") => `${currency}${value.toLocaleString("en-ZA", { minimumFractionDigits: currency === "$" ? 2 : 0, maximumFractionDigits: 2 })}`;

function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    "\"": "&quot;",
    "'": "&#039;"
  }[character]));
}

function queueNotification(type, payload = {}) {
  const stored = JSON.parse(localStorage.getItem("kritixNotificationQueue") || "[]");
  const item = {
    type,
    to: notificationEmail,
    createdAt: new Date().toISOString(),
    payload
  };
  stored.unshift(item);
  localStorage.setItem("kritixNotificationQueue", JSON.stringify(stored.slice(0, 75)));
  return item;
}

const tierRank = {
  Public: 0,
  Spawn: 1,
  Loadout: 2,
  Killstreak: 3,
  Prestige: 4
};

const tierBadgeData = {
  Spawn: { image: "assets/badges/spawn.png", label: "Spawn" },
  Loadout: { image: "assets/badges/loadout.png", label: "Loadout" },
  Killstreak: { image: "assets/badges/killstreak.png", label: "Killstreak" },
  Prestige: { image: "assets/badges/prestige.png", label: "Prestige" }
};

const roleRank = {
  public: 0,
  member: 1,
  moderator: 2,
  admin: 3,
  owner: 4
};

const pageAccessRules = {
  "members.html": { tier: "Spawn", label: "Spawn", message: "Members unlock after signup/login." },
  "groups.html": { tier: "Loadout", label: "Loadout", message: "Groups unlock at Loadout and above." },
  "file-share.html": { tier: "Loadout", label: "Loadout", message: "File Share unlocks at Loadout and above." },
  "forum.html": { tier: "Killstreak", label: "Killstreak", message: "Forum unlocks at Killstreak and above." },
  "moderation.html": { role: "moderator", label: "Moderator", message: "Moderation is only for moderators, admins, and owner." },
  "admin.html": { role: "moderator", label: "Admin", message: "Manual control is only for moderators, admins, and owner." }
};

function hasRole(user, requiredRole) {
  if (!requiredRole) return true;
  return (roleRank[user?.role || "public"] || 0) >= roleRank[requiredRole];
}

function hasTier(user, requiredTier) {
  if (!requiredTier) return true;
  if (["admin", "owner"].includes(user?.role)) return true;
  return (tierRank[user?.tier || "Public"] || 0) >= tierRank[requiredTier];
}

function canAccessRule(user, rule) {
  if (!rule) return true;
  return hasRole(user, rule.role) && hasTier(user, rule.tier);
}

function tierBadge(tier, variant = "") {
  const badge = tierBadgeData[tier];
  if (!badge) return "";
  const variantClass = variant ? ` tier-badge--${escapeHtml(variant)}` : "";
  return `
    <span class="tier-badge${variantClass}" data-tier="${escapeHtml(tier)}" title="${escapeHtml(badge.label)}">
      <img src="${escapeHtml(badge.image)}" alt="" loading="lazy">
      <span>${escapeHtml(badge.label)}</span>
    </span>
  `;
}

function tierBadgeList(tiers = [], variant = "") {
  const normalized = (Array.isArray(tiers) && tiers.length ? tiers : []).filter((tier, index, list) => tierBadgeData[tier] && list.indexOf(tier) === index);
  return normalized.map((tier) => tierBadge(tier, variant)).join("");
}

function highestTier(tiers = [], fallback = "Spawn") {
  const list = Array.isArray(tiers) && tiers.length ? tiers : [fallback];
  return list
    .filter((tier) => tierBadgeData[tier])
    .sort((a, b) => (tierRank[b] || 0) - (tierRank[a] || 0))[0] || fallback;
}

function roleBadge(role) {
  if (!role || role === "member") return "";
  return `<span class="role-badge">${escapeHtml(role)}</span>`;
}

function ruleForHref(href) {
  const cleanHref = String(href || "").split("#")[0].split("?")[0];
  const page = cleanHref.split("/").pop();
  return pageAccessRules[page];
}

function applyAccessUi(user) {
  document.querySelectorAll(".site-nav a").forEach((link) => {
    const rule = ruleForHref(link.getAttribute("href"));
    link.hidden = Boolean(rule && !canAccessRule(actualUser, rule));
  });

  document.querySelectorAll(".account-button").forEach((button) => {
    if (button.matches("[data-header-logout]")) return;
    button.innerHTML = actualUser
      ? `<span class="account-status-dot" aria-hidden="true"></span><span>${escapeHtml(actualUser.gamertag)}</span>${tierBadge(highestTier(actualUser.tierBadges, actualUser.tier), "header")}${roleBadge(actualUser.role)}`
      : "Sign In";
    button.href = actualUser ? "members.html" : "index.html#join";
  });

  document.querySelectorAll("[data-header-logout]").forEach((button) => {
    button.hidden = !actualUser;
  });

  const page = window.location.pathname.split("/").pop() || "index.html";
  const rule = pageAccessRules[page];
  if (rule && !authResolved) return;
  if (rule && !canAccessRule(actualUser, rule)) {
    renderAccessDenied(rule, actualUser);
  }
}

function previewUserFromMode(mode, baseUser) {
  if (!mode || mode === "Actual") return baseUser;
  if (mode === "Public") return null;
  const preview = {
    id: "preview",
    gamertag: `Preview ${mode}`,
    email: "preview@kritix.local",
    tier: ["Spawn", "Loadout", "Killstreak", "Prestige"].includes(mode) ? mode : "Prestige",
    role: ["Moderator", "Admin", "Owner"].includes(mode) ? mode.toLowerCase() : "member"
  };
  if (mode === "Moderator") preview.tier = "Prestige";
  if (mode === "Admin") preview.tier = "Prestige";
  if (mode === "Owner") preview.tier = "Prestige";
  return preview;
}

function applyPreviewMode() {
  const savedView = localStorage.getItem("kritixViewAs") || "Actual";
  const previewEnabled = Boolean(document.querySelector("[data-admin-page]"));
  currentUser = previewEnabled ? previewUserFromMode(savedView, actualUser) : actualUser;
  applyAccessUi(currentUser);
  const status = document.querySelector("[data-view-as-status]");
  if (status) {
    const label = savedView === "Actual" ? "actual login session" : savedView;
    status.textContent = `Previewing: ${label}. Backend access still uses your real login.`;
  }
  document.body.dataset.previewMode = previewEnabled ? savedView.toLowerCase() : "actual";
}

function renderAccessDenied(rule, user) {
  const main = document.querySelector("main");
  if (!main || main.dataset.accessBlocked === "true") return;
  main.dataset.accessBlocked = "true";
  main.innerHTML = `
    <section class="section page-hero access-denied-page">
      <p class="eyebrow">A C C E S S</p>
      <h1>Access locked.</h1>
      <p class="hero-copy">${escapeHtml(rule.message)}</p>
      <div class="access-denied-card page-panel">
        ${tierBadge(rule.tier, "locked")}
        <h2>${escapeHtml(rule.label)}</h2>
        <p>${user ? `Logged in as ${escapeHtml(user.gamertag)}. Your current access is ${escapeHtml(user.tier)} / ${escapeHtml(user.role)}.` : "Log in or request access to continue."}</p>
        <div class="hero-actions">
          <a class="button primary" href="index.html#join">${user ? "Request access" : "Sign in"}</a>
          <a class="button ghost" href="support.html">View tiers</a>
        </div>
      </div>
    </section>
  `;
}

function containsBlockedLanguage(value) {
  const normalized = String(value || "")
    .toLowerCase()
    .replace(/[@4]/g, "a")
    .replace(/[!1|]/g, "i")
    .replace(/0/g, "o")
    .replace(/[^a-z0-9]+/g, " ");
  const tokens = normalized.split(" ").filter(Boolean);
  return blockedCommunityPatterns.some((pattern) => pattern.test(normalized))
    || severeCommunityTerms.some((term) => tokens.includes(term));
}

const productGrid = document.querySelector("[data-product-grid]");
const affiliateGrid = document.querySelector("[data-affiliate-grid]");
const threadList = document.querySelector("[data-thread-list]");
const postModal = document.querySelector("[data-post-modal]");
const supportModal = document.querySelector("[data-support-modal]");
const clipGrid = document.querySelector("[data-clip-grid]");
const communityClipGrid = document.querySelector("[data-community-clip-grid]");
const discordWidget = document.querySelector("[data-discord-widget]");
const discordLink = document.querySelector("[data-discord-link]");
const themeToggle = document.querySelector("[data-theme-toggle]");
const themeLabel = document.querySelector("[data-theme-label]");
const siteHeader = document.querySelector("[data-header]");
const navToggle = document.querySelector("[data-nav-toggle]");
const siteNav = document.querySelector("[data-nav]");
const uploadStatus = document.querySelector("[data-upload-status]");
const uploadConfirmation = document.querySelector("[data-upload-confirmation]");

function renderProducts() {
  if (!productGrid) return;
  const filtered = products.filter((product) => {
    const matchesFilter = state.filter === "all" || product.category === state.filter;
    const haystack = `${product.name} ${product.tag} ${product.description}`.toLowerCase();
    return matchesFilter && haystack.includes(state.query.toLowerCase());
  });

  productGrid.innerHTML = filtered.map((product) => {
    const image = product.image
      ? `<img src="${product.image}" alt="${product.name}" loading="lazy">`
      : `<span class="mock">${product.tag}</span>`;
    return `
      <article class="product-card reveal visible" data-category="${product.category}">
        <div class="product-visual" style="--visual: ${product.visual}">
          <span class="official-drop">Official merch</span>
          ${image}
        </div>
        <div class="product-body">
          <div class="product-meta">
            <span>${product.tag}</span>
            <strong class="price">${formatPrice(product.price, product.currency)}</strong>
          </div>
          <h3>${product.name}</h3>
          <p>${product.description}</p>
          <a class="button primary" href="${product.url}" target="_blank" rel="noopener">View on Spring</a>
        </div>
      </article>
    `;
  }).join("");
}

function renderAffiliatePicks() {
  if (!affiliateGrid) return;
  affiliateGrid.innerHTML = affiliatePicks.map((pick) => `
    <article class="affiliate-card reveal visible">
      <div class="affiliate-visual">
        <span>${pick.accent}</span>
      </div>
      <div>
        <small>${pick.category} / ${pick.status}</small>
        <h3>${pick.title}</h3>
        <p>${pick.description}</p>
        <a class="button ghost" href="affiliate-disclosure.html">How picks work</a>
      </div>
    </article>
  `).join("");
}

function renderThreads() {
  if (!threadList) return;
  threadList.innerHTML = state.threads.map((thread, index) => `
    <article class="thread reveal visible">
      <span class="thread-badge">${String(index + 1).padStart(2, "0")}</span>
      <div>
        <h3>${escapeHtml(thread.title)}</h3>
        <p>${escapeHtml(thread.body)}</p>
      </div>
      <small>${escapeHtml(thread.category)} / ${escapeHtml(thread.replies)} replies</small>
    </article>
  `).join("");
}

function renderClips(extraClips = []) {
  if (!clipGrid) return;
  const allClips = [...extraClips, ...clips];
  clipGrid.innerHTML = allClips.map((clip, index) => {
    const platform = escapeHtml(clip.platform || clip.meta?.split("/")[0]?.trim() || "Clip");
    const game = escapeHtml(clip.game || clip.meta?.split("/")[1]?.trim() || "KriTix");
    const title = escapeHtml(clip.title);
    const description = escapeHtml(clip.description);
    const media = clip.thumbnail
      ? `
        <button class="clip-thumb" type="button" data-play-clip="${escapeHtml(clip.videoId)}" aria-label="Play ${title} preview">
          <img src="${escapeHtml(clip.thumbnail)}" alt="${title}" loading="lazy">
          <span class="play-mark">Play</span>
        </button>
      `
      : clip.src
      ? `<video src="${escapeHtml(clip.src)}" controls playsinline preload="metadata"></video>`
      : `<div class="clip-placeholder"><span>Clip</span></div>`;
    const action = clip.url
      ? `<a class="clip-link" href="${escapeHtml(clip.url)}" target="_blank" rel="noopener">Watch source</a>`
      : "";
    return `
      <article class="clip-card reveal visible${index === 0 ? " featured" : ""}">
        ${media}
        <div>
          <span>${platform} / Official clip</span>
          <h3>${title}</h3>
          <p>${description}</p>
          <div class="community-clip-meta">
            <span>${game}</span>
            <span>Public source</span>
          </div>
          ${action}
        </div>
      </article>
    `;
  }).join("");
}

function renderCommunityClips(clips = []) {
  if (!communityClipGrid) return;
  if (!clips.length) {
    communityClipGrid.innerHTML = `
      <article class="community-empty-card reveal visible">
        <div class="clip-placeholder community-url-preview community-empty-preview">
          <span>Community</span>
          <strong>URL wall</strong>
        </div>
        <div class="community-empty-copy">
          <span class="community-kicker">Approved uploads / 14 days</span>
          <h3>Your clip could be first</h3>
          <p>Submit a public YouTube, TikTok, Twitch, Kick, Facebook, Instagram, X, or Rumble URL from File Share. Approved clips appear here after moderation.</p>
          <div class="community-clip-meta">
            <span>URL-only</span>
            <span>Hidden until approved</span>
            <span>14 days live</span>
          </div>
          <a class="clip-link" href="file-share.html">Submit a clip URL</a>
        </div>
      </article>
    `;
    return;
  }
  communityClipGrid.innerHTML = clips.map((clip, index) => {
    const title = escapeHtml(clip.title || clip.filename || "Community upload");
    const member = escapeHtml(clip.member || "Community member");
    const likes = Number(clip.likes || 0);
    const platform = escapeHtml(clip.platform || (clip.sourceType === "url" ? "Clip URL" : "Community"));
    const game = escapeHtml(clip.game || "KriTix");
    const uploaded = clip.createdAt ? `Uploaded ${escapeHtml(formatShortDate(clip.createdAt))}` : "Approved clip";
    const likeLabel = `${likes} like${likes === 1 ? "" : "s"}`;
    const featureLabel = index === 0 ? "Featured by likes" : "Community upload";
    const media = clip.mediaUrl
      ? `<video src="${escapeHtml(clip.mediaUrl)}" controls playsinline preload="metadata"></video>`
      : `<a class="clip-placeholder clip-url-placeholder community-url-preview" href="${escapeHtml(clip.sourceUrl || "#")}" target="_blank" rel="noopener" aria-label="Open ${title}">
          <em>${index === 0 ? "Featured clip" : "Community clip"}</em>
          <span>${platform}</span>
          <strong>URL clip</strong>
        </a>`;
    const action = clip.sourceUrl
      ? `<a class="clip-link" href="${escapeHtml(clip.sourceUrl)}" target="_blank" rel="noopener">Watch clip</a>`
      : "";
    return `
      <article class="clip-card community-clip-card reveal visible${index === 0 ? " featured" : ""}">
        ${media}
        <div>
          <span class="community-kicker">${featureLabel} / ${member}</span>
          <h3>${title}</h3>
          <p>${uploaded}. ${platform} clip for ${game}, visible for 14 days after approval.</p>
          <div class="community-clip-meta">
            <span>${platform}</span>
            <span>${game}</span>
            <span>${likeLabel}</span>
            <span>14 days</span>
          </div>
          <div class="clip-action-row">
            ${action}
            <button class="clip-link" type="button" data-like-upload="${escapeHtml(clip.id)}">Like clip</button>
          </div>
        </div>
      </article>
    `;
  }).join("");
}

async function loadCommunityClips() {
  if (!communityClipGrid) return;
  try {
    const response = await fetch("/api/community-clips", { cache: "no-store" });
    const result = await response.json();
    if (!response.ok) throw new Error(result.error || "Could not load community clips.");
    renderCommunityClips(result.clips || []);
  } catch {
    renderCommunityClips([]);
  }
}

function playClipPreview(button) {
  const videoId = button.dataset.playClip;
  if (!videoId) return;
  button.classList.add("is-playing");
  const frame = document.createElement("iframe");
  frame.src = `https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0`;
  frame.title = button.getAttribute("aria-label") || "YouTube preview";
  frame.loading = "lazy";
  frame.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
  frame.allowFullscreen = true;
  setTimeout(() => {
    button.replaceWith(frame);
  }, 220);
}

function setTheme(theme) {
  const isLight = theme === "light";
  document.body.classList.toggle("light-theme", isLight);
  document.querySelectorAll("[data-dark-src][data-light-src]").forEach((image) => {
    image.src = isLight ? image.dataset.lightSrc : image.dataset.darkSrc;
  });
  if (themeToggle) {
    themeToggle.setAttribute("aria-pressed", String(isLight));
    themeToggle.setAttribute("aria-label", isLight ? "Switch to dark theme" : "Switch to light theme");
  }
  if (themeLabel) {
    themeLabel.textContent = isLight ? "Day" : "Night";
  }
  localStorage.setItem("kritixTheme", theme);
}

async function renderDiscord() {
  if (!discordWidget) return;
  if (discordLink && discordConfig.inviteUrl) {
    discordLink.href = discordConfig.inviteUrl;
  }
  discordWidget.querySelectorAll(".discord-live-card a").forEach((link) => {
    link.href = discordConfig.inviteUrl;
  });
  if (!discordConfig.serverId) return;

  const onlineLabel = discordWidget.querySelector("[data-discord-online]");
  const memberList = discordWidget.querySelector("[data-discord-members]");
  try {
    const response = await fetch("/api/discord-widget", { cache: "no-store" });
    if (!response.ok) throw new Error("Discord widget unavailable");
    const data = await response.json();
    const members = (data.members || []).slice(0, 10);
    if (onlineLabel) {
      const count = Number(data.presence_count || members.length || 0);
      onlineLabel.textContent = `${count} ${count === 1 ? "member" : "members"} online`;
    }
    if (memberList) {
      memberList.innerHTML = members.length ? members.map((member) => `
        <article class="discord-member">
          <img src="${escapeHtml(member.avatar_url)}" alt="" loading="lazy">
          <span>${escapeHtml(member.username)}</span>
          ${member.game?.name ? `<small>${escapeHtml(member.game.name)}</small>` : ""}
        </article>
      `).join("") : "<p>No public members online right now.</p>";
    }
  } catch (error) {
    if (onlineLabel) onlineLabel.textContent = "Status unavailable";
    if (memberList) {
      memberList.innerHTML = "<p>Discord status could not load. The invite still works.</p>";
    }
  }
}

function openPostModal() {
  const status = postModal.querySelector("[data-post-status]");
  if (status) {
    status.textContent = "";
    delete status.dataset.state;
  }
  postModal.classList.add("open");
  postModal.setAttribute("aria-hidden", "false");
  postModal.querySelector("input").focus();
}

function closePostModal() {
  const status = postModal.querySelector("[data-post-status]");
  if (status) {
    status.textContent = "";
    delete status.dataset.state;
  }
  postModal.classList.remove("open");
  postModal.setAttribute("aria-hidden", "true");
}

function openSupportModal(button) {
  if (!supportModal) return;
  const tier = button.dataset.tier || "KriTix";
  const price = button.dataset.price || "";
  activeSupportRequest = { tier, price };
  const title = supportModal.querySelector("[data-support-title]");
  const copy = supportModal.querySelector("[data-support-copy]");
  if (title) {
    title.textContent = tier === "Spawn" ? "Join Spawn access" : `Unlock ${tier}`;
  }
  if (copy) {
    copy.textContent = tier === "Spawn"
      ? "Spawn is the free member tier. Use this popup as the placeholder signup path until the website login is built."
      : `${tier} access is ${price}. Choose PayPal or StreamLabs for now; final automated membership unlocks can be wired later.`;
  }
  supportModal.classList.add("open");
  supportModal.setAttribute("aria-hidden", "false");
  const firstLink = supportModal.querySelector(".support-payment-grid a");
  if (firstLink) firstLink.focus();
}

function closeSupportModal() {
  if (!supportModal) return;
  supportModal.classList.remove("open");
  supportModal.setAttribute("aria-hidden", "true");
}

function getUploadConsent() {
  return {
    owner: Boolean(document.querySelector('[data-upload-consent="owner"]')?.checked),
    website: Boolean(document.querySelector('[data-upload-consent="website"]')?.checked),
    social: Boolean(document.querySelector('[data-upload-consent="social"]')?.checked)
  };
}

function setUploadStatus(message, stateName = "") {
  if (!uploadStatus) return;
  uploadStatus.textContent = message;
  if (stateName) {
    uploadStatus.dataset.state = stateName;
  } else {
    delete uploadStatus.dataset.state;
  }
}

function clearUploadConfirmation() {
  if (!uploadConfirmation) return;
  uploadConfirmation.hidden = true;
  uploadConfirmation.innerHTML = "";
}

function showUploadConfirmation(uploaded = []) {
  if (!uploadConfirmation) return;
  const count = uploaded.length;
  uploadConfirmation.hidden = false;
  uploadConfirmation.innerHTML = `
    <div>
      <strong>Upload received</strong>
      <span>${count} clip${count === 1 ? "" : "s"} added to your member history as pending.</span>
    </div>
    <div class="upload-confirmation-list">
      ${uploaded.map((upload) => `
        <div>
          <span>${escapeHtml(upload.filename || upload.title || "Clip")}</span>
          ${uploadStatusPill("pending_review")}
        </div>
      `).join("")}
    </div>
    <a class="button ghost" href="members.html">View upload history</a>
  `;
}

function isAcceptedClipFile(file) {
  const fileName = file.name.toLowerCase();
  return acceptedClipExtensions.some((extension) => fileName.endsWith(extension));
}

function readVideoDimensions(file) {
  return new Promise((resolve) => {
    const src = URL.createObjectURL(file);
    const video = document.createElement("video");
    video.preload = "metadata";
    video.onloadedmetadata = () => {
      URL.revokeObjectURL(src);
      resolve({ width: video.videoWidth, height: video.videoHeight });
    };
    video.onerror = () => {
      URL.revokeObjectURL(src);
      resolve(null);
    };
    video.src = src;
  });
}

async function validateClipFile(file) {
  if (!isAcceptedClipFile(file)) {
    return { ok: false, reason: `${file.name}: use MP4, MOV, or WebM.` };
  }
  if (file.size > maxClipFileSize) {
    return { ok: false, reason: `${file.name}: max file size is 1GB.` };
  }

  const dimensions = await readVideoDimensions(file);
  if (!dimensions) {
    return { ok: false, reason: `${file.name}: video metadata could not be read.` };
  }
  if (Math.min(dimensions.width, dimensions.height) < 1080) {
    return { ok: false, reason: `${file.name}: minimum 1080p is required.` };
  }

  return {
    ok: true,
    clip: {
      title: file.name.replace(/\.[^/.]+$/, ""),
      filename: file.name,
      size: file.size,
      type: file.type,
      file,
      meta: "Local preview",
      description: "Preview loaded from your selected file. Website display still needs review before publishing.",
      src: URL.createObjectURL(file)
    }
  };
}

function scrollToAnchorTarget(target) {
  if (!target) return;
  const headerHeight = siteHeader ? siteHeader.getBoundingClientRect().height : 0;
  const targetStyles = window.getComputedStyle(target);
  const targetPaddingTop = target.classList.contains("section") ? parseFloat(targetStyles.paddingTop) || 0 : 0;
  const targetTop = target.getBoundingClientRect().top + window.scrollY;
  const top = Math.max(targetTop + targetPaddingTop - headerHeight - 12, 0);
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  window.scrollTo({ top, behavior: prefersReducedMotion ? "auto" : "smooth" });
}

function returnToHomeTop() {
  const homeTarget = document.getElementById("home");
  const page = window.location.pathname.split("/").pop() || "index.html";
  if (homeTarget && (page === "index.html" || page === "")) {
    history.pushState(null, "", "#home");
    scrollToAnchorTarget(homeTarget);
    return;
  }
  window.location.href = "index.html#home";
}

function setupParticles() {
  const canvas = document.querySelector("#particle-field");
  if (!canvas) return;
  const context = canvas.getContext("2d");
  const particles = Array.from({ length: 72 }, () => ({
    x: Math.random(),
    y: Math.random(),
    vx: (Math.random() - 0.5) * 0.00055,
    vy: (Math.random() - 0.5) * 0.00055,
    size: 1 + Math.random() * 2.4
  }));

  function resize() {
    canvas.width = window.innerWidth * window.devicePixelRatio;
    canvas.height = window.innerHeight * window.devicePixelRatio;
    context.setTransform(window.devicePixelRatio, 0, 0, window.devicePixelRatio, 0, 0);
  }

  function draw() {
    const width = window.innerWidth;
    const height = window.innerHeight;
    context.clearRect(0, 0, width, height);
    context.fillStyle = "rgba(179, 159, 121, 0.72)";
    context.strokeStyle = "rgba(179, 159, 121, 0.13)";

    particles.forEach((particle, index) => {
      particle.x = (particle.x + particle.vx + 1) % 1;
      particle.y = (particle.y + particle.vy + 1) % 1;
      const x = particle.x * width;
      const y = particle.y * height;
      context.beginPath();
      context.arc(x, y, particle.size, 0, Math.PI * 2);
      context.fill();

      for (let i = index + 1; i < particles.length; i += 1) {
        const other = particles[i];
        const ox = other.x * width;
        const oy = other.y * height;
        const distance = Math.hypot(x - ox, y - oy);
        if (distance < 130) {
          context.globalAlpha = 1 - distance / 130;
          context.beginPath();
          context.moveTo(x, y);
          context.lineTo(ox, oy);
          context.stroke();
          context.globalAlpha = 1;
        }
      }
    });

    requestAnimationFrame(draw);
  }

  resize();
  draw();
  window.addEventListener("resize", resize);
}

function setupBioVideoAutoplay() {
  const video = document.querySelector("[data-bio-video]");
  if (!video) return;

  async function playWhenVisible() {
    try {
      video.muted = false;
      await video.play();
    } catch {
      video.muted = true;
      await video.play().catch(() => {});
    }
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          playWhenVisible();
        } else {
          video.pause();
        }
      });
    },
    { threshold: 0.45 }
  );

  observer.observe(video);
}

document.querySelectorAll("[data-filter]").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll("[data-filter]").forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    state.filter = button.dataset.filter;
    renderProducts();
  });
});

const storeSearch = document.querySelector("[data-store-search]");
if (storeSearch) {
  storeSearch.addEventListener("input", (event) => {
    state.query = event.target.value;
    renderProducts();
  });
}

if (navToggle && siteNav) {
  navToggle.addEventListener("click", (event) => {
    const expanded = event.currentTarget.getAttribute("aria-expanded") === "true";
    event.currentTarget.setAttribute("aria-expanded", String(!expanded));
    siteNav.classList.toggle("open");
  });
}

document.addEventListener("click", (event) => {
  const anchor = event.target.closest('a[href^="#"]');
  if (!anchor) return;
  const hash = anchor.getAttribute("href");
  if (!hash || hash === "#") return;
  const target = document.getElementById(hash.slice(1));
  if (!target) return;
  event.preventDefault();
  if (siteNav?.classList.contains("open")) {
    siteNav.classList.remove("open");
    navToggle?.setAttribute("aria-expanded", "false");
  }
  history.pushState(null, "", hash);
  scrollToAnchorTarget(target);
});

window.addEventListener("load", () => {
  if (!window.location.hash) return;
  const target = document.getElementById(window.location.hash.slice(1));
  if (target) {
    setTimeout(() => scrollToAnchorTarget(target), 80);
  }
});

window.addEventListener("popstate", () => {
  if (!window.location.hash) return;
  const target = document.getElementById(window.location.hash.slice(1));
  if (target) scrollToAnchorTarget(target);
});

document.addEventListener("click", (event) => {
  const previewButton = event.target.closest("[data-play-clip]");
  if (previewButton) {
    playClipPreview(previewButton);
  }
});

const analyticsConfig = {
  googleMeasurementId: "",
  googleEnabled: false,
  localEnabled: true
};

const consentStorageKey = "kritixConsent";

function readConsent() {
  try {
    const stored = JSON.parse(localStorage.getItem(consentStorageKey) || "{}");
    return {
      necessary: true,
      analytics: Boolean(stored.analytics),
      marketing: Boolean(stored.marketing),
      decided: Boolean(stored.decided)
    };
  } catch {
    return { necessary: true, analytics: false, marketing: false, decided: false };
  }
}

function saveConsent(nextConsent) {
  const consent = {
    necessary: true,
    analytics: Boolean(nextConsent.analytics),
    marketing: Boolean(nextConsent.marketing),
    decided: true,
    updatedAt: new Date().toISOString()
  };
  localStorage.setItem(consentStorageKey, JSON.stringify(consent));
  document.body.classList.remove("consent-open");
  document.querySelector("[data-consent-banner]")?.remove();
  if (consent.analytics) {
    trackCurrentPage();
  }
  return consent;
}

function hasAnalyticsConsent() {
  return readConsent().analytics;
}

function analyticsPagePath() {
  return `${window.location.pathname || "/"}${window.location.hash || ""}`;
}

function sendAnalyticsEvent(eventName, details = {}) {
  if (!analyticsConfig.localEnabled || !hasAnalyticsConsent()) return;
  const payload = {
    eventName,
    pagePath: analyticsPagePath(),
    targetType: details.targetType || "",
    targetLabel: details.targetLabel || "",
    targetUrl: details.targetUrl || "",
    metadata: details.metadata || {}
  };
  const body = JSON.stringify(payload);
  if (navigator.sendBeacon) {
    navigator.sendBeacon("/api/analytics/events", new Blob([body], { type: "application/json" }));
    return;
  }
  fetch("/api/analytics/events", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body,
    keepalive: true
  }).catch(() => {});
}

function trackCurrentPage(targetType = "page", targetLabel = document.title) {
  sendAnalyticsEvent("page_view", { targetType, targetLabel });
}

window.addEventListener("hashchange", () => {
  trackCurrentPage("section", window.location.hash || "page");
});

function renderConsentBanner(force = false) {
  const consent = readConsent();
  if (consent.decided && !force) return;
  document.querySelector("[data-consent-banner]")?.remove();
  const banner = document.createElement("section");
  banner.className = "consent-banner";
  banner.dataset.consentBanner = "";
  banner.innerHTML = `
    <div>
      <span>Privacy settings</span>
      <strong>Choose how KriTix tracks site improvement signals.</strong>
      <p>Necessary cookies keep the site working. Analytics helps improve pages and clicks. Marketing is reserved for future ads/affiliate tools.</p>
    </div>
    <div class="consent-options">
      <label><input type="checkbox" checked disabled> Necessary</label>
      <label><input type="checkbox" data-consent-analytics${consent.analytics ? " checked" : ""}> Analytics</label>
      <label><input type="checkbox" data-consent-marketing${consent.marketing ? " checked" : ""}> Marketing</label>
    </div>
    <div class="consent-actions">
      <button class="button ghost" type="button" data-consent-reject>Necessary only</button>
      <button class="button ghost" type="button" data-consent-save>Save</button>
      <button class="button primary" type="button" data-consent-accept>Accept all</button>
    </div>
  `;
  document.body.appendChild(banner);
  document.body.classList.add("consent-open");
}

document.addEventListener("click", (event) => {
  if (event.target.closest("[data-open-consent]")) {
    event.preventDefault();
    renderConsentBanner(true);
    return;
  }
  if (event.target.closest("[data-consent-reject]")) {
    saveConsent({ analytics: false, marketing: false });
    return;
  }
  if (event.target.closest("[data-consent-accept]")) {
    saveConsent({ analytics: true, marketing: true });
    return;
  }
  if (event.target.closest("[data-consent-save]")) {
    const banner = event.target.closest("[data-consent-banner]");
    saveConsent({
      analytics: Boolean(banner?.querySelector("[data-consent-analytics]")?.checked),
      marketing: Boolean(banner?.querySelector("[data-consent-marketing]")?.checked)
    });
  }
});

renderConsentBanner();
if (hasAnalyticsConsent()) trackCurrentPage();

document.addEventListener("click", (event) => {
  const target = event.target.closest("a, button");
  if (!target) return;
  const href = target.getAttribute("href") || "";
  const label = target.getAttribute("aria-label") || target.textContent?.trim() || href || target.dataset.tier || "interaction";
  const targetUrl = target.href || href;
  let eventName = href.startsWith("http") ? "outbound_click" : "internal_click";
  let targetType = "navigation";

  if (target.matches("[data-open-support], .tier-action, .access-button")) {
    eventName = "support_intent";
    targetType = "support";
  } else if (targetUrl.includes("creator-spring.com")) {
    eventName = "store_intent";
    targetType = "store";
  } else if (targetUrl.includes("discord.gg") || href === "#discord") {
    eventName = "discord_intent";
    targetType = "discord";
  } else if (targetUrl.includes("facebook.com") || targetUrl.includes("youtube.com") || targetUrl.includes("tiktok.com") || targetUrl.includes("instagram.com") || targetUrl.includes("x.com") || targetUrl.includes("twitch.tv") || targetUrl.includes("kick.com") || targetUrl.includes("rumble.com")) {
    eventName = "social_intent";
    targetType = "social";
  } else if (href.includes("#join") || target.closest("[data-join-form], [data-login-form]")) {
    eventName = "signup_intent";
    targetType = "account";
  }

  sendAnalyticsEvent(eventName, {
    targetType,
    targetLabel: label,
    targetUrl,
    metadata: {
      element: target.tagName.toLowerCase(),
      tier: target.dataset.tier || "",
      price: target.dataset.price || ""
    }
  });
}, true);

document.addEventListener("click", async (event) => {
  const likeButton = event.target.closest("[data-like-upload]");
  if (!likeButton) return;
  likeButton.disabled = true;
  const originalText = likeButton.textContent;
  likeButton.textContent = "Saving...";
  try {
    const response = await fetch("/api/reactions", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        targetType: "upload",
        targetId: likeButton.dataset.likeUpload,
        reaction: "like"
      })
    });
    const result = await response.json();
    if (!response.ok) throw new Error(result.error || "Like failed.");
    likeButton.textContent = `Liked (${result.count})`;
    await loadCommunityClips();
  } catch (error) {
    likeButton.textContent = error.message.includes("Log in") ? "Sign in to like" : originalText;
  } finally {
    setTimeout(() => {
      likeButton.disabled = false;
      if (likeButton.textContent === "Saving...") likeButton.textContent = originalText;
    }, 700);
  }
});

document.querySelectorAll("[data-open-post]").forEach((button) => button.addEventListener("click", openPostModal));
document.querySelectorAll("[data-close-post]").forEach((button) => button.addEventListener("click", closePostModal));
document.querySelectorAll("[data-open-support]").forEach((button) => {
  button.addEventListener("click", () => openSupportModal(button));
});
document.querySelectorAll("[data-close-support]").forEach((button) => button.addEventListener("click", closeSupportModal));
document.querySelectorAll(".support-payment-grid a").forEach((link) => {
  link.addEventListener("click", (event) => {
    const ok = window.confirm("Before paying, use a clear payment reference: your gamertag + tier/product, for example KriTix Loadout or KriTix Prestige. Continue to payment?");
    if (!ok) {
      event.preventDefault();
      return;
    }
    queueNotification("tier-payment-link-opened", {
      tier: activeSupportRequest.tier,
      price: activeSupportRequest.price,
      platform: link.querySelector("span")?.textContent || link.href
    });
  });
});

document.querySelectorAll('a[href*="paypal.com"], a[href*="streamlabs.com"]').forEach((link) => {
  if (link.closest(".support-payment-grid")) return;
  link.addEventListener("click", (event) => {
    const ok = window.confirm("Before paying, use a clear payment reference: your gamertag + tier/product, for example KriTix Loadout or KriTix Prestige. Continue to payment?");
    if (!ok) event.preventDefault();
  });
});

const fileInput = document.querySelector("[data-file-input]");
if (fileInput) {
  fileInput.addEventListener("change", (event) => {
    const file = event.target.files[0];
    document.querySelector("[data-file-label]").textContent = file ? `${file.name} selected` : "Select file";
  });
}

const clipInput = document.querySelector("[data-clip-input]");
if (clipInput) {
  clipInput.addEventListener("change", async (event) => {
    const files = [...event.target.files];
    if (!files.length) return;

    const consent = getUploadConsent();
    clearUploadConfirmation();
    if (!consent.owner || !consent.website) {
      setUploadStatus("Confirm ownership and website display consent before choosing clips.", "error");
      event.target.value = "";
      return;
    }

    setUploadStatus("Checking clip format, size, and resolution...");
    const results = await Promise.all(files.map(validateClipFile));
    const accepted = results.filter((result) => result.ok).map((result) => result.clip);
    const rejected = results.filter((result) => !result.ok);

    if (accepted.length) {
      try {
        const response = await fetch("/api/uploads", {
          method: "POST",
          body: (() => {
            const formData = new FormData();
            formData.append("ownerConsent", String(consent.owner));
            formData.append("websiteConsent", String(consent.website));
            formData.append("socialConsent", String(consent.social));
            accepted.forEach((clip) => formData.append("files", clip.file, clip.filename || clip.title));
            return formData;
          })()
        });
        const result = await response.json();
        if (!response.ok) throw new Error(result.error || "Upload request failed.");
        queueNotification("upload-request", {
          count: accepted.length,
          files: accepted.map((clip) => clip.title),
          websiteConsent: consent.website,
          socialConsent: consent.social
        });
        showUploadConfirmation(result.uploads || accepted);
        await loadMemberProfile();
        await loadCommunityClips();
      } catch (error) {
        setUploadStatus(error.message, "error");
        event.target.value = "";
        return;
      }
    }

    if (rejected.length) {
      setUploadStatus(`${accepted.length} accepted. ${rejected[0].reason}`, accepted.length ? "warning" : "error");
    } else {
      const clipLabel = accepted.length === 1 ? "clip request is" : "clip requests are";
      setUploadStatus(`${accepted.length} ${clipLabel} saved for moderation. Approved clips appear publicly after review.`, "success");
    }
    event.target.value = "";
  });
}

const clipUrlForm = document.querySelector("[data-clip-url-form]");
if (clipUrlForm) {
  clipUrlForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const consent = getUploadConsent();
    clearUploadConfirmation();

    if (!consent.owner || !consent.website) {
      setUploadStatus("Confirm ownership and website display consent before submitting a clip URL.", "error");
      return;
    }

    const payload = {
      sourceUrl: String(data.get("sourceUrl") || "").trim(),
      title: String(data.get("title") || "").trim(),
      platform: String(data.get("platform") || "").trim(),
      game: String(data.get("game") || "").trim(),
      notes: String(data.get("notes") || "").trim(),
      ownerConsent: consent.owner,
      websiteConsent: consent.website,
      socialConsent: consent.social
    };

    if (!payload.sourceUrl || !payload.title) {
      setUploadStatus("Add the clip URL and a short title before submitting.", "error");
      return;
    }

    setUploadStatus("Submitting clip URL for moderation...");
    try {
      const response = await fetch("/api/uploads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Clip URL request failed.");
      queueNotification("upload-url-request", {
        title: payload.title,
        platform: payload.platform,
        game: payload.game,
        sourceUrl: payload.sourceUrl,
        websiteConsent: consent.website,
        socialConsent: consent.social
      });
      showUploadConfirmation(result.uploads || []);
      setUploadStatus("Clip URL saved for moderation.", "success");
      form.reset();
      await loadMemberProfile();
      await loadCommunityClips();
    } catch (error) {
      setUploadStatus(error.message, "error");
    }
  });
}

if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    setTheme(document.body.classList.contains("light-theme") ? "dark" : "light");
  });
}

const joinForm = document.querySelector("[data-join-form]");
if (joinForm) {
  joinForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const name = data.get("gamertag");
    const platform = data.get("supportPlatform");
    const status = document.querySelector("[data-form-status]");
    status.textContent = "Creating your Spawn account...";
    try {
      const response = await fetch("/api/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          gamertag: name,
          email: data.get("email"),
          password: data.get("password"),
          discord: data.get("discord"),
          supportPlatform: platform,
          rulesConsent: data.has("rulesConsent"),
          marketingConsent: data.has("marketingConsent")
        })
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Signup failed.");
      const platformText = platform ? ` ${platform} can be added as a profile badge after verification.` : "";
      status.textContent = `${result.user.gamertag}, your ${result.user.tier} account is live.${platformText}`;
      form.reset();
      updateAuthStatus(result.user);
    } catch (error) {
      status.textContent = error.message;
    }
  });
}

function updateAuthStatus(user) {
  actualUser = user || null;
  applyPreviewMode();
  const status = document.querySelector("[data-auth-status]");
  if (!status) return;
  if (user) {
    status.textContent = `Logged in as ${user.gamertag}. Tier: ${user.tier}. Role: ${user.role}.`;
  } else {
    status.textContent = "Not logged in.";
  }
}

async function loadCurrentUser() {
  try {
    const response = await fetch("/api/me", { cache: "no-store" });
    const result = await response.json();
    authResolved = true;
    updateAuthStatus(result.user || null);
  } catch {
    authResolved = true;
    updateAuthStatus(null);
  }
}

const loginForm = document.querySelector("[data-login-form]");
if (loginForm) {
  loginForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const status = document.querySelector("[data-auth-status]");
    status.textContent = "Logging in...";
    try {
      const response = await fetch("/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: data.get("email"),
          password: data.get("password")
        })
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Login failed.");
      if (result.needsTwoFactor) {
        status.textContent = "2FA required. Enter the token from the queued email notification.";
        if (result.devToken) {
          document.querySelector('[data-token-form] input[name="token"]').value = result.devToken;
        }
        return;
      }
      updateAuthStatus(result.user);
      form.reset();
      returnToHomeTop();
    } catch (error) {
      status.textContent = error.message;
    }
  });
}

function tokenFormData() {
  const form = document.querySelector("[data-token-form]");
  return form ? new FormData(form) : new FormData();
}

function setTokenStatus(message) {
  const status = document.querySelector("[data-token-status]");
  if (status) status.textContent = message;
}

document.querySelector("[data-request-verification]")?.addEventListener("click", async () => {
  try {
    const response = await fetch("/api/request-email-verification", { method: "POST" });
    const result = await response.json();
    if (!response.ok) throw new Error(result.error || "Verification failed.");
    setTokenStatus(result.devToken ? `${result.message} Dev token: ${result.devToken}` : result.message);
  } catch (error) {
    setTokenStatus(error.message);
  }
});

document.querySelector("[data-request-reset]")?.addEventListener("click", async () => {
  const email = document.querySelector('[data-login-form] input[name="email"]')?.value || "";
  try {
    const response = await fetch("/api/request-password-reset", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email })
    });
    const result = await response.json();
    if (!response.ok) throw new Error(result.error || "Reset failed.");
    setTokenStatus(result.message);
  } catch (error) {
    setTokenStatus(error.message);
  }
});

document.querySelector("[data-toggle-2fa]")?.addEventListener("click", async () => {
  if (!actualUser) {
    setTokenStatus("Log in before changing 2FA.");
    return;
  }
  try {
    const response = await fetch("/api/2fa", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ enabled: !actualUser.twoFactorEnabled })
    });
    const result = await response.json();
    if (!response.ok) throw new Error(result.error || "2FA update failed.");
    setTokenStatus(result.message);
    loadCurrentUser();
  } catch (error) {
    setTokenStatus(error.message);
  }
});

document.querySelector("[data-verify-token]")?.addEventListener("click", async () => {
  const data = tokenFormData();
  try {
    const response = await fetch("/api/verify-email", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ token: data.get("token") })
    });
    const result = await response.json();
    if (!response.ok) throw new Error(result.error || "Verification failed.");
    setTokenStatus(result.message);
    loadCurrentUser();
  } catch (error) {
    setTokenStatus(error.message);
  }
});

document.querySelector("[data-reset-token]")?.addEventListener("click", async () => {
  const data = tokenFormData();
  try {
    const response = await fetch("/api/reset-password", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ token: data.get("token"), password: data.get("password") })
    });
    const result = await response.json();
    if (!response.ok) throw new Error(result.error || "Reset failed.");
    setTokenStatus(result.message);
    updateAuthStatus(null);
  } catch (error) {
    setTokenStatus(error.message);
  }
});

document.querySelector("[data-2fa-token]")?.addEventListener("click", async () => {
  const data = tokenFormData();
  try {
    const response = await fetch("/api/2fa/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ token: data.get("token") })
    });
    const result = await response.json();
    if (!response.ok) throw new Error(result.error || "2FA failed.");
    updateAuthStatus(result.user);
    setTokenStatus(result.message);
    returnToHomeTop();
  } catch (error) {
    setTokenStatus(error.message);
  }
});

const logoutButton = document.querySelector("[data-logout-button]");
if (logoutButton) {
  logoutButton.addEventListener("click", async () => {
    await fetch("/api/logout", { method: "POST" });
    updateAuthStatus(null);
  });
}

document.querySelectorAll("[data-header-logout]").forEach((button) => {
  button.addEventListener("click", async () => {
    button.disabled = true;
    await fetch("/api/logout", { method: "POST" });
    updateAuthStatus(null);
    const page = window.location.pathname.split("/").pop() || "index.html";
    if (pageAccessRules[page]) {
      window.location.href = "index.html#home";
    }
    button.disabled = false;
  });
});

const tierOptions = ["Spawn", "Loadout", "Killstreak", "Prestige"];
const roleOptions = ["member", "moderator", "admin", "owner"];

function setControlMetric(selector, value) {
  const element = document.querySelector(selector);
  if (element) element.textContent = String(value ?? "--");
}

function optionList(options, selected) {
  return options.map((option) => `<option value="${option}"${option === selected ? " selected" : ""}>${option}</option>`).join("");
}

function tierCheckboxList(selected = []) {
  const selectedSet = new Set(Array.isArray(selected) ? selected : []);
  return tierOptions.map((tier) => `
    <label class="tier-check">
      <input type="checkbox" value="${escapeHtml(tier)}" data-user-tier-badge${selectedSet.has(tier) ? " checked" : ""}>
      <span>${escapeHtml(tier)}</span>
    </label>
  `).join("");
}

async function loadAdminUsers() {
  const container = document.querySelector("[data-admin-users]");
  const status = document.querySelector("[data-admin-status]");
  if (!container || !status) return;
  status.textContent = "Loading admin data...";
  try {
    const response = await fetch("/api/admin/users", { cache: "no-store" });
    const result = await response.json();
    if (!response.ok) throw new Error(result.error || "Could not load admin data.");
    if (!result.users.length) {
      container.innerHTML = "<p>No members yet.</p>";
      status.textContent = "No members yet.";
      setControlMetric("[data-admin-kpi-users]", 0);
      return;
    }
    setControlMetric("[data-admin-kpi-users]", result.users.length);
    window.kritixAdminUsers = result.users;
    populatePaymentUsers(result.users);
    const canManageRoles = result.actor?.role === "owner";
    container.innerHTML = result.users.map((user) => {
      const ownerLocked = user.role === "owner";
      const roleDisabled = !canManageRoles || ownerLocked;
      return `
      <article class="admin-user-card" data-admin-user="${escapeHtml(user.id)}">
        <div>
          <div class="admin-tier-badges">${tierBadgeList(user.tierBadges || [user.tier], "admin")}</div>
          <strong>${escapeHtml(user.gamertag)}</strong>
          <span>${escapeHtml(user.email)}</span>
          ${ownerLocked ? "<small>Protected owner account</small>" : ""}
        </div>
        <label>
          <span>Access tier</span>
          <select data-user-tier>${optionList(tierOptions, user.tier)}</select>
        </label>
        <div class="admin-tier-checks">
          <span>Display badges</span>
          <div>${tierCheckboxList(user.tierBadges || [user.tier])}</div>
        </div>
        <label>
          <span>Role</span>
          <select data-user-role${roleDisabled ? " disabled" : ""}>${optionList(roleOptions, user.role)}</select>
        </label>
        <button class="button primary" type="button" data-save-user>Save</button>
      </article>
    `;
    }).join("");
    status.textContent = `Loaded ${result.users.length} member${result.users.length === 1 ? "" : "s"}.`;
  } catch (error) {
    status.textContent = error.message;
    container.innerHTML = `<p>${escapeHtml(error.message)}</p>`;
  }
}

function populatePaymentUsers(users = window.kritixAdminUsers || []) {
  const select = document.querySelector("[data-payment-user]");
  if (!select) return;
  select.innerHTML = `<option value="">No linked member</option>${users.map((user) => `<option value="${escapeHtml(user.id)}">${escapeHtml(user.gamertag)} / ${escapeHtml(user.email)}</option>`).join("")}`;
}

document.addEventListener("click", async (event) => {
  const saveButton = event.target.closest("[data-save-user]");
  if (!saveButton) return;
  const card = saveButton.closest("[data-admin-user]");
  const status = document.querySelector("[data-admin-status]");
  const userId = card?.dataset.adminUser;
  if (!userId) return;
  saveButton.disabled = true;
  status.textContent = "Saving member changes...";
  try {
    const response = await fetch(`/api/admin/users/${encodeURIComponent(userId)}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        tier: card.querySelector("[data-user-tier]").value,
        tierBadges: [...card.querySelectorAll("[data-user-tier-badge]:checked")].map((input) => input.value),
        role: card.querySelector("[data-user-role]")?.disabled ? undefined : card.querySelector("[data-user-role]")?.value
      })
    });
    const result = await response.json();
    if (!response.ok) throw new Error(result.error || "Save failed.");
    status.textContent = `${result.user.gamertag} updated to ${result.user.tier} / ${result.user.role}.`;
  } catch (error) {
    status.textContent = error.message;
  } finally {
    saveButton.disabled = false;
  }
});

document.querySelector("[data-refresh-users]")?.addEventListener("click", loadAdminUsers);

async function loadAuditLogs() {
  const container = document.querySelector("[data-audit-logs]");
  const status = document.querySelector("[data-audit-status]");
  if (!container || !status) return;
  status.textContent = "Loading audit logs...";
  try {
    const response = await fetch("/api/admin/audit-logs", { cache: "no-store" });
    const result = await response.json();
    if (!response.ok) throw new Error(result.error || "Could not load audit logs.");
    setControlMetric("[data-admin-kpi-audit]", (result.logs || []).length);
    container.innerHTML = (result.logs || []).map((log) => `
      <article class="audit-item">
        <strong>${escapeHtml(log.action)}</strong>
        <span>${escapeHtml(log.actor)}${log.email ? ` | ${escapeHtml(log.email)}` : ""} | ${escapeHtml(new Date(log.createdAt).toLocaleString())}</span>
        <code>${escapeHtml(JSON.stringify(log.payload))}</code>
      </article>
    `).join("") || "<p>No audit logs yet.</p>";
    status.textContent = `Loaded ${(result.logs || []).length} audit log${(result.logs || []).length === 1 ? "" : "s"}.`;
  } catch (error) {
    status.textContent = error.message;
    container.innerHTML = `<p>${escapeHtml(error.message)}</p>`;
  }
}

function renderPaymentList(payments = []) {
  if (!payments.length) return "<p>No payment records yet.</p>";
  return payments.map((payment) => `
    <article class="compact-item">
      <strong>${escapeHtml(payment.member)}${payment.tier ? ` / ${escapeHtml(payment.tier)}` : ""}</strong>
      <span>${escapeHtml(payment.provider)} / ${formatPrice(Number(payment.amount || 0), "$")} / ${escapeHtml(payment.status)}</span>
      <small>${escapeHtml(payment.reference || "No reference")} / ${escapeHtml(new Date(payment.createdAt).toLocaleString())}</small>
    </article>
  `).join("");
}

async function loadAdminPayments() {
  const list = document.querySelector("[data-payment-list]");
  const status = document.querySelector("[data-payment-status]");
  if (!list || !status) return;
  status.textContent = "Loading payment records...";
  try {
    const response = await fetch("/api/admin/payments", { cache: "no-store" });
    const result = await response.json();
    if (!response.ok) throw new Error(result.error || "Could not load payment records.");
    setControlMetric("[data-admin-kpi-payments]", (result.payments || []).length);
    list.innerHTML = renderPaymentList(result.payments || []);
    status.textContent = `Loaded ${(result.payments || []).length} payment record${(result.payments || []).length === 1 ? "" : "s"}.`;
  } catch (error) {
    status.textContent = error.message;
    list.innerHTML = `<p>${escapeHtml(error.message)}</p>`;
  }
}

async function loadAdminNotifications() {
  const list = document.querySelector("[data-notification-list]");
  const status = document.querySelector("[data-notification-status]");
  if (!list || !status) return;
  status.textContent = "Loading notifications...";
  try {
    const response = await fetch("/api/admin/notifications", { cache: "no-store" });
    const result = await response.json();
    if (!response.ok) throw new Error(result.error || "Could not load notifications.");
    const notifications = result.notifications || [];
    list.innerHTML = notifications.length ? notifications.map((notification) => `
      <article class="audit-item">
        <strong>${escapeHtml(notification.subject || notification.type)}</strong>
        <span>${escapeHtml(notification.category || "general")} / ${escapeHtml(notification.emailTo)} / ${escapeHtml(notification.status)} / ${escapeHtml(new Date(notification.createdAt).toLocaleString())}</span>
        ${notification.sentAt ? `<span>Sent ${escapeHtml(new Date(notification.sentAt).toLocaleString())}</span>` : ""}
        ${notification.error ? `<span class="status-error">${escapeHtml(notification.error)}</span>` : ""}
        <code>${escapeHtml(JSON.stringify(notification.payload))}</code>
      </article>
    `).join("") : "<p>No queued notifications yet.</p>";
    const sender = result.emailSender?.configured ? `Resend active from ${result.emailSender.from}` : "Resend not configured; dev queue active.";
    status.textContent = `Loaded ${notifications.length} notification${notifications.length === 1 ? "" : "s"}. ${sender}`;
  } catch (error) {
    status.textContent = error.message;
    list.innerHTML = `<p>${escapeHtml(error.message)}</p>`;
  }
}

async function loadLaunchChecklist() {
  const list = document.querySelector("[data-launch-checklist]");
  const status = document.querySelector("[data-launch-checklist-status]");
  if (!list || !status) return;
  status.textContent = "Loading launch readiness...";
  try {
    const response = await fetch("/api/admin/launch-checklist", { cache: "no-store" });
    const result = await response.json();
    if (!response.ok) throw new Error(result.error || "Could not load launch checklist.");
    const checks = result.checks || [];
    list.innerHTML = checks.map((check) => `
      <article class="launch-check" data-launch-status="${escapeHtml(check.status)}">
        <span>${escapeHtml(String(check.status || "unknown").replaceAll("_", " "))}</span>
        <strong>${escapeHtml(check.label || "Launch check")}</strong>
        <p>${escapeHtml(check.detail || "")}</p>
      </article>
    `).join("");
    const blocked = checks.filter((check) => check.status === "needs_setup").length;
    const manual = checks.filter((check) => check.status === "manual_check").length;
    const sender = result.emailSender?.configured ? "Resend configured." : "Resend not configured.";
    status.textContent = `${checks.length} checks loaded. ${blocked} need setup, ${manual} need manual confirmation. ${sender}`;
  } catch (error) {
    status.textContent = error.message;
    list.innerHTML = `<p>${escapeHtml(error.message)}</p>`;
  }
}

function renderAnalyticsList(items = [], keyName = "name") {
  if (!items.length) return "<p>No analytics events yet.</p>";
  return items.map((item) => `
    <article class="compact-item">
      <strong>${escapeHtml(item[keyName] || item.target || item.page || "Unknown")}</strong>
      <span>${escapeHtml(item.type || "")}</span>
      <small>${Number(item.count || 0)} event${Number(item.count || 0) === 1 ? "" : "s"}</small>
    </article>
  `).join("");
}

async function loadOwnerAnalytics() {
  const section = document.querySelector("[data-owner-analytics-section]");
  const status = document.querySelector("[data-analytics-status]");
  const summary = document.querySelector("[data-analytics-summary]");
  const pages = document.querySelector("[data-analytics-pages]");
  const targets = document.querySelector("[data-analytics-targets]");
  const recent = document.querySelector("[data-analytics-recent]");
  if (!section || !status || !summary || !pages || !targets || !recent) return;

  status.textContent = "Loading owner analytics...";
  try {
    const response = await fetch("/api/admin/analytics", { cache: "no-store" });
    const result = await response.json();
    if (response.status === 403 || response.status === 401) {
      section.hidden = true;
      return;
    }
    if (!response.ok) throw new Error(result.error || "Could not load analytics.");
    section.hidden = false;
    summary.innerHTML = `
      <article><span>Window</span><strong>${escapeHtml(result.window)}</strong></article>
      <article><span>Total events</span><strong>${Number(result.totalEvents || 0)}</strong></article>
      <article><span>Known members</span><strong>${Number(result.uniqueMembers || 0)}</strong></article>
      <article><span>GA4</span><strong>${escapeHtml(result.integrations?.googleAnalytics || "Not connected")}</strong></article>
      <article><span>Search Console</span><strong>${escapeHtml(result.integrations?.searchConsole || "Not connected")}</strong></article>
      <article><span>Ads</span><strong>${escapeHtml(result.integrations?.ads || "Not enabled")}</strong></article>
    `;
    pages.innerHTML = renderAnalyticsList(result.topPages || [], "page");
    targets.innerHTML = renderAnalyticsList(result.topTargets || [], "target");
    recent.innerHTML = (result.recent || []).map((item) => `
      <article class="audit-item">
        <strong>${escapeHtml(item.eventName)}</strong>
        <span>${escapeHtml(item.member)} / ${escapeHtml(item.pagePath || "")} / ${escapeHtml(new Date(item.createdAt).toLocaleString())}</span>
        <code>${escapeHtml(JSON.stringify({
          targetType: item.targetType,
          targetLabel: item.targetLabel,
          targetUrl: item.targetUrl
        }))}</code>
      </article>
    `).join("") || "<p>No recent analytics events.</p>";
    status.textContent = `Loaded owner analytics for ${escapeHtml(result.window)}.`;
  } catch (error) {
    section.hidden = false;
    status.textContent = error.message;
    summary.innerHTML = "";
    pages.innerHTML = "";
    targets.innerHTML = "";
    recent.innerHTML = `<p>${escapeHtml(error.message)}</p>`;
  }
}

function fillOwnerSettingsForm(settings = {}) {
  const form = document.querySelector("[data-owner-settings-form]");
  if (!form) return;
  form.elements.analyticsEnabled.checked = Boolean(settings.analyticsEnabled);
  form.elements.googleAnalyticsEnabled.checked = Boolean(settings.googleAnalyticsEnabled);
  form.elements.ga4MeasurementId.value = settings.ga4MeasurementId || "";
  form.elements.searchConsoleStatus.value = settings.searchConsoleStatus || "Not connected";
  form.elements.adsEnabled.checked = Boolean(settings.adsEnabled);
  form.elements.adsensePublisherId.value = settings.adsensePublisherId || "";
  form.elements.affiliateDisclosureEnabled.checked = Boolean(settings.affiliateDisclosureEnabled);
}

async function loadOwnerSettings() {
  const section = document.querySelector("[data-owner-settings-section]");
  const status = document.querySelector("[data-owner-settings-status]");
  if (!section || !status) return;
  status.textContent = "Loading owner settings...";
  try {
    const response = await fetch("/api/admin/settings", { cache: "no-store" });
    const result = await response.json();
    if (response.status === 403 || response.status === 401) {
      section.hidden = true;
      return;
    }
    if (!response.ok) throw new Error(result.error || "Could not load owner settings.");
    section.hidden = false;
    fillOwnerSettingsForm(result.settings || {});
    status.textContent = "Owner settings loaded.";
  } catch (error) {
    section.hidden = false;
    status.textContent = error.message;
  }
}

function formatMetric(value) {
  return Number(value || 0).toLocaleString("en-ZA");
}

function formatModeLabel(value = "manual") {
  const labels = {
    manual: "Manual",
    api_pending: "API pending",
    connected: "Connected",
    disabled: "Disabled"
  };
  return labels[value] || value;
}

function setSocialDateDefault() {
  const dateInput = document.querySelector("[data-owner-social-form] input[name='recordedAt']");
  if (dateInput && !dateInput.value) dateInput.value = new Date().toISOString().slice(0, 10);
}

function renderSocialSummary(records = []) {
  if (!records.length) return "<p>No platform stats saved yet.</p>";
  return records.map((record) => `
    <article>
      <span>${escapeHtml(record.platform)}</span>
      <strong>${formatMetric(record.followers)}</strong>
      <small>${escapeHtml(formatModeLabel(record.mode))} / ${formatMetric(record.views)} views</small>
    </article>
  `).join("");
}

function engagementRate(record) {
  const views = Number(record.views || 0);
  const engagements = Number(record.engagements || 0);
  if (!views || !engagements) return 0;
  return (engagements / views) * 100;
}

function renderSocialGrowthDashboard(records = []) {
  if (!records.length) return "<p>No platform stats saved yet.</p>";
  const totalFollowers = records.reduce((sum, record) => sum + Number(record.followers || 0), 0);
  const totalViews = records.reduce((sum, record) => sum + Number(record.views || 0), 0);
  const totalEngagements = records.reduce((sum, record) => sum + Number(record.engagements || 0), 0);
  const topViews = [...records].sort((a, b) => Number(b.views || 0) - Number(a.views || 0))[0];
  const topEngagement = [...records].sort((a, b) => engagementRate(b) - engagementRate(a))[0];
  const strongestFollowerBase = [...records].sort((a, b) => Number(b.followers || 0) - Number(a.followers || 0))[0];
  const totalEngagementRate = totalViews ? ((totalEngagements / totalViews) * 100).toFixed(1) : "0.0";

  return `
    <div class="growth-kpi-row">
      <article>
        <span>Total audience</span>
        <strong>${formatMetric(totalFollowers)}</strong>
        <small>Followers / subs across saved platforms</small>
      </article>
      <article>
        <span>Total views</span>
        <strong>${formatMetric(totalViews)}</strong>
        <small>Latest saved reporting windows</small>
      </article>
      <article>
        <span>Engagements</span>
        <strong>${formatMetric(totalEngagements)}</strong>
        <small>${totalEngagementRate}% engagement per view</small>
      </article>
      <article>
        <span>Best reach</span>
        <strong>${escapeHtml(topViews?.platform || "--")}</strong>
        <small>${formatMetric(topViews?.views || 0)} views</small>
      </article>
    </div>
    <div class="platform-radar">
      ${records.map((record) => {
        const rate = engagementRate(record);
        const maxViews = Math.max(...records.map((item) => Number(item.views || 0)), 1);
        const reachWidth = Math.max(4, Math.round((Number(record.views || 0) / maxViews) * 100));
        const isTopViews = topViews?.platform === record.platform;
        const isTopRate = topEngagement?.platform === record.platform && rate > 0;
        const isTopAudience = strongestFollowerBase?.platform === record.platform;
        return `
          <article class="platform-radar-card">
            <div>
              <span>${escapeHtml(record.platform)}</span>
              <strong>${formatMetric(record.views)} views</strong>
            </div>
            <div class="platform-mini-stats">
              <span>${formatMetric(record.followers)} audience</span>
              <span>${formatMetric(record.engagements)} engagements</span>
              <span>${rate ? `${rate.toFixed(1)}% rate` : "Rate n/a"}</span>
            </div>
            <div class="platform-reach-bar"><i style="width:${reachWidth}%"></i></div>
            <div class="platform-tags">
              ${isTopViews ? "<em>Reach leader</em>" : ""}
              ${isTopRate ? "<em>Best reaction</em>" : ""}
              ${isTopAudience ? "<em>Audience base</em>" : ""}
              ${record.watchTime ? `<em>${escapeHtml(record.watchTime)}</em>` : ""}
            </div>
          </article>
        `;
      }).join("")}
    </div>
  `;
}

function renderSocialRecords(records = []) {
  if (!records.length) return "<p>No manual platform records yet.</p>";
  return records.map((record) => `
    <article class="audit-item" data-social-stat="${escapeHtml(record.id)}">
      <strong>${escapeHtml(record.platform)} / ${escapeHtml(formatModeLabel(record.mode))}</strong>
      <span>${formatMetric(record.followers)} followers / ${formatMetric(record.views)} views / ${formatMetric(record.engagements)} engagements / ${escapeHtml(new Date(record.recordedAt).toLocaleDateString())}</span>
      <code>${escapeHtml(JSON.stringify({
        watchTime: record.watchTime || "",
        bestUrl: record.bestUrl || "",
        notes: record.notes || ""
      }))}</code>
      <div class="social-record-actions">
        ${record.bestUrl ? `<a class="button ghost" href="${escapeHtml(record.bestUrl)}" target="_blank" rel="noopener">Open best post</a>` : ""}
        <button class="button ghost" type="button" data-delete-social-stat="${escapeHtml(record.id)}">Delete</button>
      </div>
    </article>
  `).join("");
}

async function loadOwnerSocialStats() {
  const section = document.querySelector("[data-owner-social-section]");
  const status = document.querySelector("[data-owner-social-status]");
  const summary = document.querySelector("[data-social-summary]");
  const growthDashboard = document.querySelector("[data-social-growth-dashboard]");
  const records = document.querySelector("[data-social-records]");
  if (!section || !status || !summary || !growthDashboard || !records) return;

  status.textContent = "Loading platform stats...";
  try {
    const response = await fetch("/api/admin/social-stats", { cache: "no-store" });
    const result = await response.json();
    if (response.status === 403 || response.status === 401) {
      section.hidden = true;
      return;
    }
    if (!response.ok) throw new Error(result.error || "Could not load platform stats.");
    section.hidden = false;
    summary.innerHTML = renderSocialSummary(result.summary || []);
    growthDashboard.innerHTML = renderSocialGrowthDashboard(result.summary || []);
    records.innerHTML = renderSocialRecords(result.records || []);
    status.textContent = `Loaded ${(result.records || []).length} platform record${(result.records || []).length === 1 ? "" : "s"}.`;
    setSocialDateDefault();
  } catch (error) {
    section.hidden = false;
    status.textContent = error.message;
    summary.innerHTML = "";
    records.innerHTML = `<p>${escapeHtml(error.message)}</p>`;
  }
}

document.querySelector("[data-refresh-audit]")?.addEventListener("click", loadAuditLogs);
document.querySelector("[data-refresh-payments]")?.addEventListener("click", loadAdminPayments);
document.querySelector("[data-refresh-notifications]")?.addEventListener("click", loadAdminNotifications);
document.querySelector("[data-refresh-analytics]")?.addEventListener("click", loadOwnerAnalytics);
document.querySelector("[data-refresh-social-stats]")?.addEventListener("click", loadOwnerSocialStats);
document.querySelector("[data-refresh-launch-checklist]")?.addEventListener("click", loadLaunchChecklist);

function activateAdminPanel(panelName = "platforms") {
  const panels = Array.from(document.querySelectorAll("[data-admin-panel]"));
  const buttons = Array.from(document.querySelectorAll("[data-admin-panel-button]"));
  if (!panels.length || !buttons.length) return;
  const requested = panels.find((panel) => panel.dataset.adminPanel === panelName && !panel.hidden);
  const nextPanel = requested || panels.find((panel) => !panel.hidden) || panels[0];
  if (!nextPanel) return;
  const activeName = nextPanel.dataset.adminPanel;
  panels.forEach((panel) => {
    const active = panel === nextPanel;
    panel.classList.toggle("admin-panel-inactive", !active);
    if (active) {
      panel.setAttribute("open", "");
    } else {
      panel.removeAttribute("open");
    }
  });
  buttons.forEach((button) => {
    const active = button.dataset.adminPanelButton === activeName;
    button.classList.toggle("is-active", active);
    button.setAttribute("aria-pressed", String(active));
  });
}

document.querySelector("[data-admin-page]")?.addEventListener("click", (event) => {
  const button = event.target.closest("[data-admin-panel-button]");
  if (!button) return;
  activateAdminPanel(button.dataset.adminPanelButton);
});

document.querySelector("[data-owner-settings-form]")?.addEventListener("submit", async (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  const status = document.querySelector("[data-owner-settings-status]");
  if (status) status.textContent = "Saving owner settings...";
  try {
    const response = await fetch("/api/admin/settings", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        analyticsEnabled: form.elements.analyticsEnabled.checked,
        googleAnalyticsEnabled: form.elements.googleAnalyticsEnabled.checked,
        ga4MeasurementId: form.elements.ga4MeasurementId.value,
        searchConsoleStatus: form.elements.searchConsoleStatus.value,
        adsEnabled: form.elements.adsEnabled.checked,
        adsensePublisherId: form.elements.adsensePublisherId.value,
        affiliateDisclosureEnabled: form.elements.affiliateDisclosureEnabled.checked
      })
    });
    const result = await response.json();
    if (!response.ok) throw new Error(result.error || "Owner settings save failed.");
    fillOwnerSettingsForm(result.settings || {});
    if (status) status.textContent = result.message || "Owner settings saved.";
    await loadOwnerAnalytics();
  } catch (error) {
    if (status) status.textContent = error.message;
  }
});

document.querySelector("[data-owner-social-form]")?.addEventListener("submit", async (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  const status = document.querySelector("[data-owner-social-status]");
  if (status) status.textContent = "Saving platform stat...";
  try {
    const response = await fetch("/api/admin/social-stats", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        platform: form.elements.platform.value,
        mode: form.elements.mode.value,
        followers: form.elements.followers.value,
        views: form.elements.views.value,
        engagements: form.elements.engagements.value,
        watchTime: form.elements.watchTime.value,
        bestUrl: form.elements.bestUrl.value,
        recordedAt: form.elements.recordedAt.value,
        notes: form.elements.notes.value
      })
    });
    const result = await response.json();
    if (!response.ok) throw new Error(result.error || "Platform stat save failed.");
    form.reset();
    setSocialDateDefault();
    if (status) status.textContent = result.message || "Platform stat saved.";
    await loadOwnerSocialStats();
  } catch (error) {
    if (status) status.textContent = error.message;
  }
});

document.querySelector("[data-social-records]")?.addEventListener("click", async (event) => {
  const deleteButton = event.target.closest("[data-delete-social-stat]");
  if (!deleteButton) return;
  const status = document.querySelector("[data-owner-social-status]");
  if (status) status.textContent = "Deleting platform stat...";
  try {
    const response = await fetch(`/api/admin/social-stats/${encodeURIComponent(deleteButton.dataset.deleteSocialStat)}`, {
      method: "DELETE"
    });
    const result = await response.json();
    if (!response.ok) throw new Error(result.error || "Delete failed.");
    if (status) status.textContent = result.message || "Platform stat deleted.";
    await loadOwnerSocialStats();
  } catch (error) {
    if (status) status.textContent = error.message;
  }
});

document.querySelector("[data-payment-form]")?.addEventListener("submit", async (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  const status = document.querySelector("[data-payment-status]");
  const data = new FormData(form);
  if (status) status.textContent = "Saving payment record...";
  try {
    const response = await fetch("/api/admin/payments", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        userId: data.get("userId"),
        provider: data.get("provider"),
        amount: data.get("amount"),
        tier: data.get("tier"),
        status: data.get("status"),
        reference: data.get("reference")
      })
    });
    const result = await response.json();
    if (!response.ok) throw new Error(result.error || "Payment save failed.");
    if (status) status.textContent = result.message;
    form.reset();
    await loadAdminUsers();
    await loadAdminPayments();
    await loadAdminNotifications();
  } catch (error) {
    if (status) status.textContent = error.message;
  }
});

const viewAsSelect = document.querySelector("[data-view-as]");
if (viewAsSelect) {
  const savedView = localStorage.getItem("kritixViewAs") || "Actual";
  viewAsSelect.value = savedView;
  applyPreviewMode();
  viewAsSelect.addEventListener("change", () => {
    localStorage.setItem("kritixViewAs", viewAsSelect.value);
    applyPreviewMode();
  });
}

if (document.querySelector("[data-admin-page]")) {
  loadAdminUsers();
  loadAuditLogs();
  loadAdminPayments();
  loadAdminNotifications();
  loadOwnerAnalytics();
  loadOwnerSettings();
  loadOwnerSocialStats();
  loadLaunchChecklist();
}

const uploadStatusOptions = [
  { value: "pending_review", label: "Pending review" },
  { value: "approved", label: "Approved" },
  { value: "rejected", label: "Rejected" },
  { value: "hidden", label: "Hidden" }
];

const uploadStatusMeta = {
  pending_review: {
    label: "Pending",
    detail: "Waiting for moderator review.",
    tone: "pending"
  },
  approved: {
    label: "Live",
    detail: "Approved and eligible for public display.",
    tone: "live"
  },
  rejected: {
    label: "Rejected",
    detail: "Not approved for the website.",
    tone: "rejected"
  },
  hidden: {
    label: "Hidden",
    detail: "Approved before, but currently not public.",
    tone: "hidden"
  }
};

const commentStatusOptions = [
  { value: "published", label: "Published" },
  { value: "hidden", label: "Hidden" },
  { value: "removed", label: "Removed" }
];

function moderationOptionList(options, selected) {
  return options.map((option) => `<option value="${escapeHtml(option.value)}"${option.value === selected ? " selected" : ""}>${escapeHtml(option.label)}</option>`).join("");
}

function uploadStatusPill(status) {
  const meta = uploadStatusMeta[status] || {
    label: status || "Unknown",
    detail: "Status unavailable.",
    tone: "unknown"
  };
  return `<span class="upload-status-pill" data-status="${escapeHtml(meta.tone)}" title="${escapeHtml(meta.detail)}">${escapeHtml(meta.label)}</span>`;
}

function renderModerationUploadCard(upload) {
  const media = upload.sourceType === "url"
    ? `<a class="moderation-preview moderation-url-preview" href="${escapeHtml(upload.sourceUrl)}" target="_blank" rel="noopener"><span>${escapeHtml(upload.platform || "Clip URL")}</span><strong>Open source</strong></a>`
    : upload.stored
    ? `<video class="moderation-preview" src="/api/moderation/uploads/${encodeURIComponent(upload.id)}/media" controls playsinline preload="metadata"></video>`
    : `<div class="moderation-preview-placeholder">No file</div>`;
  const actions = [
    { status: "approved", label: "Approve" },
    { status: "rejected", label: "Reject" },
    { status: "hidden", label: "Hide" },
    { status: "pending_review", label: "Reopen" }
  ].filter((action) => action.status !== upload.status);

  return `
    <article class="moderation-item moderation-upload-card" data-moderation-upload="${escapeHtml(upload.id)}">
      <div class="moderation-preview-wrap">${media}</div>
      <div class="moderation-copy">
        <div class="moderation-title-row">
          <p class="eyebrow">U P L O A D</p>
          ${uploadStatusPill(upload.status)}
        </div>
        <h3>${escapeHtml(upload.title || upload.filename)}</h3>
        <p>${escapeHtml(upload.filename)}</p>
        <p>${escapeHtml(upload.member)}${upload.email ? ` | ${escapeHtml(upload.email)}` : ""}</p>
        <p>${upload.sourceType === "url" ? `${escapeHtml(upload.platform || "URL")} submission` : upload.stored ? "Stored privately" : "Metadata only"}${upload.game ? ` | ${escapeHtml(upload.game)}` : ""} | ${upload.fileSize ? `${Math.round(upload.fileSize / 1024 / 1024)}MB` : "No storage used"}</p>
        <p>Website consent: ${upload.websiteConsent ? "Yes" : "No"} | Social consent: ${upload.socialConsent ? "Yes" : "No"}</p>
      </div>
      <div class="moderation-actions" aria-label="Upload moderation actions">
        ${actions.map((action) => `<button class="button ${action.status === "approved" ? "primary" : "ghost"}" type="button" data-set-moderation-status="${escapeHtml(action.status)}">${escapeHtml(action.label)}</button>`).join("")}
        <button class="button danger" type="button" data-delete-moderation-upload>Delete</button>
      </div>
    </article>
  `;
}

function renderModerationUploads(uploads) {
  const groups = [
    { status: "pending_review", title: "Pending" },
    { status: "approved", title: "Live" },
    { status: "rejected", title: "Rejected" },
    { status: "hidden", title: "Hidden" }
  ];
  return groups.map((group) => {
    const groupUploads = uploads.filter((upload) => upload.status === group.status);
    return `
      <section class="moderation-upload-group" data-upload-group="${escapeHtml(group.status)}">
        <div class="moderation-group-header">
          <h4>${escapeHtml(group.title)}</h4>
          <span>${groupUploads.length}</span>
        </div>
        ${groupUploads.length ? groupUploads.map(renderModerationUploadCard).join("") : `<p class="moderation-empty">No ${escapeHtml(group.title.toLowerCase())} uploads.</p>`}
      </section>
    `;
  }).join("");
}

function renderModerationComments(comments) {
  if (!comments.length) {
    return "<p>No comments in moderation yet.</p>";
  }
  return comments.map((comment) => `
    <article class="moderation-item" data-moderation-comment="${escapeHtml(comment.id)}">
      <div>
        <p class="eyebrow">C O M M E N T</p>
        <h3>${escapeHtml(comment.member)}</h3>
        <p>${escapeHtml(comment.body)}</p>
        <p>${escapeHtml(comment.targetType)}: ${escapeHtml(comment.targetId)}</p>
      </div>
      <label>
        <span>Status</span>
        <select data-moderation-status>${moderationOptionList(commentStatusOptions, comment.status)}</select>
      </label>
      <button class="button primary" type="button" data-save-moderation="comment">Save</button>
    </article>
  `).join("");
}

async function loadModerationQueue() {
  const uploadsContainer = document.querySelector("[data-moderation-uploads]");
  const commentsContainer = document.querySelector("[data-moderation-comments]");
  const status = document.querySelector("[data-moderation-status]");
  if (!uploadsContainer || !commentsContainer || !status) return;
  status.textContent = "Loading moderation queue...";
  try {
    const response = await fetch("/api/moderation/queue", { cache: "no-store" });
    const result = await response.json();
    if (!response.ok) throw new Error(result.error || "Could not load moderation queue.");
    const uploads = result.uploads || [];
    const comments = result.comments || [];
    const pendingUploads = uploads.filter((upload) => upload.status === "pending_review").length;
    setControlMetric("[data-mod-kpi-uploads]", uploads.length);
    setControlMetric("[data-mod-kpi-comments]", comments.length);
    setControlMetric("[data-mod-kpi-pending]", pendingUploads);
    uploadsContainer.innerHTML = renderModerationUploads(uploads);
    commentsContainer.innerHTML = renderModerationComments(comments);
    status.textContent = `Loaded ${uploads.length} upload${uploads.length === 1 ? "" : "s"} and ${comments.length} comment${comments.length === 1 ? "" : "s"}.`;
  } catch (error) {
    status.textContent = error.message;
    uploadsContainer.innerHTML = `<p>${escapeHtml(error.message)}</p>`;
    commentsContainer.innerHTML = "";
  }
}

document.addEventListener("click", async (event) => {
  const deleteButton = event.target.closest("[data-delete-moderation-upload]");
  if (deleteButton) {
    const card = deleteButton.closest("[data-moderation-upload]");
    const id = card?.dataset.moderationUpload;
    const pageStatus = document.querySelector("[data-moderation-status]");
    if (!id || !pageStatus) return;
    const confirmed = window.confirm("Delete this clip request permanently? This cannot be undone.");
    if (!confirmed) return;
    deleteButton.disabled = true;
    pageStatus.textContent = "Deleting clip request...";
    try {
      const response = await fetch(`/api/moderation/uploads/${encodeURIComponent(id)}`, { method: "DELETE" });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Delete failed.");
      pageStatus.textContent = result.message;
      await loadModerationQueue();
      await loadCommunityClips();
    } catch (error) {
      pageStatus.textContent = error.message;
    } finally {
      deleteButton.disabled = false;
    }
    return;
  }

  const saveButton = event.target.closest("[data-save-moderation], [data-set-moderation-status]");
  if (!saveButton) return;
  const type = saveButton.dataset.saveModeration || "upload";
  const card = saveButton.closest(type === "upload" ? "[data-moderation-upload]" : "[data-moderation-comment]");
  const id = type === "upload" ? card?.dataset.moderationUpload : card?.dataset.moderationComment;
  const statusSelect = card?.querySelector("[data-moderation-status]");
  const nextStatus = saveButton.dataset.setModerationStatus || statusSelect?.value;
  const pageStatus = document.querySelector("[data-moderation-status]");
  if (!id || !nextStatus || !pageStatus) return;

  saveButton.disabled = true;
  pageStatus.textContent = "Saving moderation change...";
  try {
    const response = await fetch(`/api/moderation/${type === "upload" ? "uploads" : "comments"}/${encodeURIComponent(id)}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: nextStatus })
    });
    const result = await response.json();
    if (!response.ok) throw new Error(result.error || "Moderation save failed.");
    pageStatus.textContent = result.message;
    if (type === "upload") {
      await loadModerationQueue();
      await loadCommunityClips();
    }
  } catch (error) {
    pageStatus.textContent = error.message;
  } finally {
    saveButton.disabled = false;
  }
});

document.querySelector("[data-refresh-moderation]")?.addEventListener("click", loadModerationQueue);

if (document.querySelector("[data-moderation-page]")) {
  loadModerationQueue();
}

function formatBytes(value) {
  const size = Number(value || 0);
  if (!size) return "Size unknown";
  if (size < 1024 * 1024) return `${Math.round(size / 1024)}KB`;
  return `${Math.round(size / 1024 / 1024)}MB`;
}

function formatShortDate(value) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "Unknown date";
  return date.toLocaleDateString(undefined, { day: "2-digit", month: "short", year: "numeric" });
}

function uploadLiveUntil(upload) {
  const created = new Date(upload.createdAt);
  if (Number.isNaN(created.getTime())) return null;
  return new Date(created.getTime() + 14 * 24 * 60 * 60 * 1000);
}

function isUploadLive(upload) {
  const liveUntil = uploadLiveUntil(upload);
  return Boolean(
    upload.status === "approved"
    && upload.websiteConsent
    && (upload.stored || upload.sourceUrl)
    && liveUntil
    && liveUntil.getTime() > Date.now()
  );
}

function uploadWeeklyLimit(user) {
  if (["admin", "owner"].includes(user?.role)) return "Unlimited";
  if (user?.tier === "Prestige") return 10;
  if (user?.tier === "Killstreak") return 5;
  return 2;
}

function updateFileShareDashboard(profile) {
  const tierTarget = document.querySelector("[data-file-share-tier]");
  const quotaTarget = document.querySelector("[data-file-share-quota]");
  const usedTarget = document.querySelector("[data-file-share-used]");
  const statusTarget = document.querySelector("[data-file-share-status]");
  if (!tierTarget && !quotaTarget && !usedTarget && !statusTarget) return;

  const user = profile.user || {};
  const sevenDaysAgo = Date.now() - 7 * 24 * 60 * 60 * 1000;
  const usedThisWeek = (profile.uploads || []).filter((upload) => {
    const created = new Date(upload.createdAt).getTime();
    return !Number.isNaN(created) && created > sevenDaysAgo;
  }).length;
  const limit = uploadWeeklyLimit(user);

  if (tierTarget) tierTarget.textContent = user.tier || "Loadout";
  if (quotaTarget) quotaTarget.textContent = String(limit);
  if (usedTarget) usedTarget.textContent = limit === "Unlimited" ? `${usedThisWeek}` : `${usedThisWeek}/${limit}`;
  if (statusTarget && !statusTarget.dataset.state) {
    statusTarget.textContent = limit === "Unlimited"
      ? "Owner/admin account can upload without the weekly cap."
      : `${Math.max(Number(limit) - usedThisWeek, 0)} upload slot${Number(limit) - usedThisWeek === 1 ? "" : "s"} left in this 7-day window.`;
  }
}

function memberAccessItems(user) {
  return [
    { title: "Members", tier: "Spawn", href: "members.html", description: "Private profile hub, badges, account security, and upload history." },
    { title: "Groups", tier: "Loadout", href: "groups.html", description: "Squads, event spaces, votes, reactions, and private channels." },
    { title: "File Share", tier: "Loadout", href: "file-share.html", description: "Submit clip URLs now. File storage can be added later." },
    { title: "Forum", tier: "Killstreak", href: "forum.html", description: "Discussion, clip feedback, announcements, and stronger community access." },
    { title: "Prestige", tier: "Prestige", href: "support.html", description: "All tabs, priority access, and full support profile features." }
  ].map((item) => ({ ...item, unlocked: hasTier(user, item.tier) }));
}

function renderStatusValue(label, active, activeText, inactiveText) {
  return `
    <div class="member-status-value" data-active="${active ? "true" : "false"}">
      <span>${escapeHtml(label)}</span>
      <strong>${escapeHtml(active ? activeText : inactiveText)}</strong>
    </div>
  `;
}

function setMemberActionStatus(message, state = "info") {
  const target = document.querySelector("[data-member-action-status]");
  if (!target) return;
  target.textContent = message;
  target.dataset.state = state;
}

function renderMemberProfile(profile) {
  const panel = document.querySelector("[data-member-profile]");
  const uploads = document.querySelector("[data-member-uploads]");
  const status = document.querySelector("[data-member-status]");
  if (!panel || !uploads || !status) return;
  const user = profile.user;
  const accessPanel = document.querySelector("[data-member-access]");
  const securityPanel = document.querySelector("[data-member-security]");
  const connectedPanel = document.querySelector("[data-member-connected]");
  updateFileShareDashboard(profile);
  const badges = [
    user.emailVerified ? "Email verified" : "Email pending",
    user.twoFactorEnabled ? "2FA on" : "2FA off",
    user.discord ? "Discord linked" : "",
    user.supportPlatform ? `${user.supportPlatform} linked` : ""
  ].filter(Boolean);

  panel.innerHTML = `
    <p class="eyebrow">P R O F I L E</p>
    <div class="member-profile-head">
      <div>
        <div class="profile-tier-badges">${tierBadgeList(user.tierBadges || [user.tier], "profile")}</div>
        <h2>${escapeHtml(user.gamertag)}</h2>
        <p>${escapeHtml(user.email)}</p>
      </div>
      <div class="member-command-rank">
        <span>Highest tier</span>
        <strong>${escapeHtml(highestTier(user.tierBadges, user.tier))}</strong>
        ${roleBadge(user.role)}
      </div>
    </div>
    <div class="member-badge-row">${badges.map((badge) => `<span>${escapeHtml(badge)}</span>`).join("")}</div>
    <div class="member-stat-grid">
      <div><span>Uploads</span><strong>${profile.stats.uploads}</strong></div>
      <div><span>Comments</span><strong>${profile.stats.comments}</strong></div>
      <div><span>Reactions</span><strong>${profile.stats.reactions}</strong></div>
    </div>
    <p>Support total: ${formatPrice(Number(user.supportTotal || 0), "$")} <span class="member-locked-note">Admin controlled</span></p>
    <form class="member-edit-form" data-member-profile-form>
      <label>
        <span>Gamertag</span>
        <input name="gamertag" type="text" value="${escapeHtml(user.gamertag || "")}" minlength="2" maxlength="40" required>
      </label>
      <label>
        <span>Discord username / ID</span>
        <input name="discord" type="text" value="${escapeHtml(user.discord || "")}" maxlength="80" placeholder="Optional">
      </label>
      <label>
        <span>Support platform</span>
        <input name="supportPlatform" type="text" value="${escapeHtml(user.supportPlatform || "")}" maxlength="60" placeholder="YouTube, TikTok, Twitch, PayPal...">
      </label>
      <label class="member-checkline">
        <input name="marketingConsent" type="checkbox" ${user.marketingConsent ? "checked" : ""}>
        <span>Send me discount, merch, and community emails.</span>
      </label>
      <button class="button primary" type="submit">Save profile</button>
      <p class="member-action-status" data-member-action-status role="status"></p>
    </form>
  `;

  if (accessPanel) {
    accessPanel.innerHTML = `
      <p class="eyebrow">A C C E S S</p>
      <div class="board-header compact">
        <div>
          <h2>Unlocked pages</h2>
          <p>Your visible member areas are based on tier. Email, roles, support total, and badges stay admin-controlled.</p>
        </div>
      </div>
      <div class="member-access-grid">
        ${memberAccessItems(user).map((item) => `
          <a class="member-access-card" data-unlocked="${item.unlocked ? "true" : "false"}" href="${item.unlocked ? item.href : "support.html"}">
            <span>${escapeHtml(item.tier)}</span>
            <strong>${escapeHtml(item.title)}</strong>
            <small>${escapeHtml(item.unlocked ? "Unlocked" : `Access locked. Get ${item.tier} to enter.`)}</small>
            <p>${escapeHtml(item.description)}</p>
          </a>
        `).join("")}
      </div>
    `;
  }

  if (securityPanel) {
    securityPanel.innerHTML = `
      <p class="eyebrow">S E C U R I T Y</p>
      <h2>Account security</h2>
      <div class="member-security-grid">
        ${renderStatusValue("Email", user.emailVerified, "Verified", "Needs verification")}
        ${renderStatusValue("Email-code 2FA", user.twoFactorEnabled, "Enabled", "Off")}
      </div>
      <div class="member-command-actions">
        <button class="button ghost" type="button" data-member-request-verification>${user.emailVerified ? "Request new token" : "Verify email"}</button>
        <button class="button ghost" type="button" data-member-toggle-2fa>${user.twoFactorEnabled ? "Disable 2FA" : "Enable 2FA"}</button>
        <button class="button ghost" type="button" data-member-request-reset>Request password reset</button>
      </div>
      <p class="member-locked-note">Security emails send through Resend when configured; local dev uses a private token queue.</p>
    `;
  }

  if (connectedPanel) {
    connectedPanel.innerHTML = `
      <p class="eyebrow">C O N N E C T E D</p>
      <h2>Private details</h2>
      <dl class="member-detail-list">
        <div><dt>Discord</dt><dd>${escapeHtml(user.discord || "Not connected")}</dd></div>
        <div><dt>Support platform</dt><dd>${escapeHtml(user.supportPlatform || "Not set")}</dd></div>
        <div><dt>Marketing emails</dt><dd>${user.marketingConsent ? "Opted in" : "Opted out"}</dd></div>
        <div><dt>Role</dt><dd>${escapeHtml(user.role || "member")}</dd></div>
      </dl>
      <p class="member-locked-note">Only you and admin tools should see these account details.</p>
    `;
  }

  if (!profile.uploads.length) {
    uploads.innerHTML = "<p>No upload requests yet.</p>";
    status.textContent = "No upload history yet.";
    return;
  }

  uploads.innerHTML = profile.uploads.map((upload) => {
    const statusMeta = uploadStatusMeta[upload.status] || { detail: "Status unavailable." };
    const liveUntil = uploadLiveUntil(upload);
    const liveNote = upload.status === "approved"
      ? isUploadLive(upload)
        ? `Live until ${formatShortDate(liveUntil)}.`
        : "Approved, but the public 14-day homepage window is closed."
      : statusMeta.detail;
    const uploadLink = upload.sourceUrl || `/api/uploads/${encodeURIComponent(upload.id)}/media`;
    const action = isUploadLive(upload)
      ? `<a class="button ghost member-upload-action" href="${escapeHtml(uploadLink)}" target="_blank" rel="noopener">View live clip</a>`
      : "";
    const sourceLabel = upload.sourceType === "url"
      ? `${upload.platform || "URL"} submission`
      : upload.stored ? "Stored privately" : "Metadata only";
    const gameLabel = upload.game ? ` | ${upload.game}` : "";
    return `
    <article class="member-upload-card" data-upload-status="${escapeHtml(upload.status)}">
      <div>
        <h3>${escapeHtml(upload.title || upload.filename)}</h3>
        <p>${escapeHtml(upload.filename)} | ${upload.sourceType === "url" ? "No storage used" : formatBytes(upload.fileSize)} | ${escapeHtml(sourceLabel)}${escapeHtml(gameLabel)}</p>
        <p>Approval: ${escapeHtml(upload.status)} | Website consent: ${upload.websiteConsent ? "Yes" : "No"} | Social consent: ${upload.socialConsent ? "Yes" : "No"}</p>
        <p>${escapeHtml(liveNote)} Uploaded ${formatShortDate(upload.createdAt)}.</p>
      </div>
      <div class="member-upload-side">
        ${uploadStatusPill(upload.status)}
        ${action}
      </div>
    </article>
  `;
  }).join("");
  status.textContent = `Loaded ${profile.uploads.length} upload request${profile.uploads.length === 1 ? "" : "s"}.`;
}

async function loadMemberProfile() {
  const panel = document.querySelector("[data-member-profile]");
  const uploads = document.querySelector("[data-member-uploads]");
  const status = document.querySelector("[data-member-status]");
  if (!panel || !uploads || !status) return;
  try {
    const response = await fetch("/api/profile", { cache: "no-store" });
    const result = await response.json();
    if (!response.ok) throw new Error(result.error || "Could not load profile.");
    renderMemberProfile(result);
  } catch (error) {
    panel.innerHTML = `
      <p class="eyebrow">P R O F I L E</p>
      <h2>Locked</h2>
      <p>${escapeHtml(error.message)}</p>
      <a class="button primary" href="index.html#join">Sign in</a>
    `;
    uploads.innerHTML = "";
    status.textContent = error.message;
  }
}

if (document.querySelector("[data-member-profile]")) {
  loadMemberProfile();
}

document.addEventListener("submit", async (event) => {
  const form = event.target.closest("[data-member-profile-form]");
  if (!form) return;
  event.preventDefault();
  const data = new FormData(form);
  setMemberActionStatus("Saving profile...");
  try {
    const response = await fetch("/api/profile", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        gamertag: data.get("gamertag"),
        discord: data.get("discord"),
        supportPlatform: data.get("supportPlatform"),
        marketingConsent: data.get("marketingConsent") === "on"
      })
    });
    const result = await response.json();
    if (!response.ok) throw new Error(result.error || "Profile update failed.");
    setMemberActionStatus(result.message, "success");
    await loadCurrentUser();
    await loadMemberProfile();
  } catch (error) {
    setMemberActionStatus(error.message, "error");
  }
});

document.addEventListener("click", async (event) => {
  const verificationButton = event.target.closest("[data-member-request-verification]");
  const twoFactorButton = event.target.closest("[data-member-toggle-2fa]");
  const resetButton = event.target.closest("[data-member-request-reset]");
  if (!verificationButton && !twoFactorButton && !resetButton) return;

  try {
    if (verificationButton) {
      setMemberActionStatus("Requesting verification token...");
      const response = await fetch("/api/request-email-verification", { method: "POST" });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Verification request failed.");
      setMemberActionStatus(result.devToken ? `${result.message} Dev token: ${result.devToken}` : result.message, "success");
      return;
    }

    if (twoFactorButton) {
      const enabled = !actualUser?.twoFactorEnabled;
      setMemberActionStatus(enabled ? "Enabling email-code 2FA..." : "Disabling 2FA...");
      const response = await fetch("/api/2fa", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ enabled })
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "2FA update failed.");
      setMemberActionStatus(result.message, "success");
      await loadCurrentUser();
      await loadMemberProfile();
      return;
    }

    if (resetButton) {
      setMemberActionStatus("Requesting password reset token...");
      const response = await fetch("/api/request-password-reset", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: actualUser?.email || "" })
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Password reset request failed.");
      setMemberActionStatus(result.message, "success");
    }
  } catch (error) {
    setMemberActionStatus(error.message, "error");
  }
});

const postForm = document.querySelector("[data-post-form]");
if (postForm) {
  postForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const status = form.querySelector("[data-post-status]");
    const title = data.get("title");
    const message = data.get("message");
    if (containsBlockedLanguage(`${title} ${message}`)) {
      if (status) {
        status.textContent = "Blocked by the KriTix community filter. Clean it up and try again.";
        status.dataset.state = "error";
      }
      return;
    }
    try {
      const response = await fetch("/api/comments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          targetType: "forum",
          targetId: data.get("category") || "General",
          body: `${title}\n\n${message}`
        })
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Post failed.");
    } catch (error) {
      if (status) {
        status.textContent = error.message;
        status.dataset.state = "error";
      }
      return;
    }
    state.threads.unshift({
      title,
      category: data.get("category"),
      replies: 0,
      body: message
    });
    localStorage.setItem("kritixThreads", JSON.stringify(state.threads));
    queueNotification("member-post", {
      title,
      category: data.get("category")
    });
    renderThreads();
    form.reset();
    if (status) {
      status.textContent = "";
      delete status.dataset.state;
    }
    closePostModal();
  });
}

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.14 });

document.querySelectorAll(".reveal").forEach((element) => revealObserver.observe(element));

const navLinks = [...document.querySelectorAll(".site-nav a")];
const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    navLinks.forEach((link) => {
      link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`);
    });
  });
}, { rootMargin: "-42% 0px -52% 0px" });

document.querySelectorAll("main section[id]").forEach((section) => sectionObserver.observe(section));

renderProducts();
renderAffiliatePicks();
renderThreads();
renderClips();
loadCommunityClips();
renderDiscord();
setupParticles();
setupBioVideoAutoplay();
setTheme(localStorage.getItem("kritixTheme") || "dark");
loadCurrentUser();
