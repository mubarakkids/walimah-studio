const storageKey = "walimah-invitations";
const selectedKey = "walimah-selected";
const params = new URLSearchParams(location.search);
const id = params.get("id");
const guestFromUrl = params.get("to")?.trim() || "";
const demo = {
  bride: "Wirda Rahmadani", groom: "Muhammad Irham",
  brideShort: "Wirda", groomShort: "Irham",
  title: "Walimatul Ursy", guestName: "Bapak/Ibu/Saudara/i",
  theme: "sage", message: "Dengan memohon rahmat Allah SWT, kami mengundang Anda untuk menghadiri acara pernikahan kami."
};

function escapeHtml(value) {
  return String(value || "").replace(/[&<>"']/g, char => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;" }[char]));
}

function loadData() {
  let invitations = [];
  try { invitations = JSON.parse(localStorage.getItem(storageKey) || "[]"); } catch (_) {}
  const selected = invitations.find(item => item.id === id)
    || invitations.find(item => item.id === localStorage.getItem(selectedKey))
    || invitations[0]
    || demo;
  return selected;
}

function formatDate(value) {
  if (!value) return "";
  const date = new Date(value + "T00:00:00");
  return new Intl.DateTimeFormat("id-ID", { weekday:"long", day:"numeric", month:"long", year:"numeric" }).format(date);
}

function formatTime(value) {
  return value ? value + " WIB" : "";
}

const data = loadData();
if (data.active === false) {
  document.getElementById("app")?.remove();
  document.body.innerHTML = '<main style="min-height:100vh;display:grid;place-items:center;text-align:center;padding:24px"><div><h1>Undangan tidak aktif</h1><p>Undangan ini sedang dinonaktifkan oleh pemilik.</p></div></main>';
  throw new Error("Invitation inactive");
}
document.body.className = data.theme || "sage";
const typography = data.typography || "classic";
document.body.classList.add("layout-" + typography);
const frame = data.frame || "none";
const mainElement = document.querySelector("main");
if (frame === "manual:frame") {
  try {
    const assets = JSON.parse(localStorage.getItem("walimah-manual-assets") || "{}");
    if (assets.frame?.dataUrl) {
      mainElement.classList.add("frame-generated");
      mainElement.style.setProperty("--generated-frame", `url("${assets.frame.dataUrl}")`);
    }
  } catch (_) {}
} else if (frame && frame !== "none") {
  mainElement.classList.add("frame-generated");
  mainElement.style.setProperty("--generated-frame", `url("${frame}")`);
}
const titleFont = data.titleFont || "Cormorant Garamond";
const subtitleFont = data.subtitleFont || "Poppins";
const bodyFont = data.bodyFont || "Poppins";
const invitationMain = document.querySelector("main");
invitationMain.style.setProperty("--title-font", `"${titleFont}", serif`);
invitationMain.style.setProperty("--subtitle-font", `"${subtitleFont}", sans-serif`);
invitationMain.style.setProperty("--body-font", `"${bodyFont}", sans-serif`);
invitationMain.classList.add("custom-palette");
invitationMain.style.setProperty("--title-text-color", data.titleTextColor || "#52634d");
invitationMain.style.setProperty("--subtitle-text-color", data.subtitleTextColor || "#52634d");
invitationMain.style.setProperty("--body-text-color", data.bodyTextColor || "#52634d");
let backgroundUrl = data.background;
if (backgroundUrl === "manual:background") {
  try {
    const assets = JSON.parse(localStorage.getItem("walimah-manual-assets") || "{}");
    backgroundUrl = assets.background?.dataUrl || "";
  } catch (_) {}
}
if (backgroundUrl) {
  const invitationMain = document.querySelector("main");
  invitationMain.classList.add("with-background");
  invitationMain.style.setProperty("--invitation-background", `url("${backgroundUrl}")`);
}
const animations = String(data.animations || "fade,slide").split(",").filter(Boolean);
animations.forEach(animation => document.body.classList.add("animation-" + animation));
if (animations.includes("petals")) {
  for (let index = 0; index < 14; index++) {
    const petal = document.createElement("span");
    petal.className = "petal";
    petal.style.left = (Math.random() * 100) + "vw";
    petal.style.animationDuration = (7 + Math.random() * 5) + "s";
    petal.style.animationDelay = (-Math.random() * 12) + "s";
    petal.style.setProperty("--drift", ((Math.random() * 100) - 50) + "px");
    document.body.append(petal);
  }
}
document.title = data.title || "Undangan";

const text = (name, value) => { const el = document.getElementById(name); if (el) el.textContent = value || ""; };
text("title", data.title);
text("brideShort", data.brideShort || data.bride);
text("groomShort", data.groomShort || data.groom);
text("guestName", guestFromUrl || data.guestName);
text("message", data.message);
text("brideName", data.bride);
text("groomName", data.groom);
text("brideParents", data.brideParents);
text("groomParents", data.groomParents);
text("akadDate", data.akadDateText || formatDate(data.akadDate) || "Tanggal belum diisi");
text("akadTime", data.akadTimeText || formatTime(data.akadTime));
text("akadPlace", data.akadPlace);
text("receptionDate", data.receptionDateText || formatDate(data.receptionDate) || "Tanggal belum diisi");
text("receptionTime", data.receptionTimeText || formatTime(data.receptionTime));
text("receptionPlace", data.receptionPlace);

const additionalCard = document.getElementById("additionalCard");
if (data.additional) {
  additionalCard.hidden = false;
  text("additional", data.additional);
}
const inviteCard = document.getElementById("inviteCard");
if (data.turutP || data.turutL) {
  inviteCard.hidden = false;
  if (data.turutP) {
    document.getElementById("inviteWomanTitle").hidden = false;
    text("turutP", data.turutP);
  }
  if (data.turutL) {
    document.getElementById("inviteManTitle").hidden = false;
    text("turutL", data.turutL);
  }
}
const denahCard = document.getElementById("denahCard");
if (data.denah) {
  denahCard.hidden = false;
  const list = document.getElementById("denah");
  list.replaceChildren();
  data.denah.split("\n").map(line => line.trim().replace(/^\d+\.\s*/, "")).filter(Boolean).forEach(line => {
    const item = document.createElement("li");
    item.textContent = line;
    list.append(item);
  });
}

const photoSlot = document.getElementById("photoSlot");
if (data.photo) {
  const photo = document.createElement("img");
  photo.className = "photo";
  photo.src = data.photo;
  photo.alt = "Foto mempelai";
  photo.onerror = () => photo.remove();
  photoSlot.append(photo);
} else {
  const monogram = document.createElement("div");
  monogram.className = "monogram";
  monogram.textContent = (data.brideShort || data.bride || "W").charAt(0) + (data.groomShort || data.groom || "I").charAt(0);
  photoSlot.append(monogram);
}

const maps = document.getElementById("mapsLink");
if (data.maps) { maps.hidden = false; maps.href = data.maps; }
const whatsapp = document.getElementById("whatsappLink");
if (data.whatsapp) {
  whatsapp.hidden = false;
  whatsapp.href = "https://wa.me/" + String(data.whatsapp).replace(/\D/g, "");
}
document.getElementById("openInvitation").addEventListener("click", event => {
  event.currentTarget.remove();
  document.getElementById("invitationContent").classList.add("open");
  document.getElementById("invitationContent").scrollIntoView({ behavior:"smooth" });
});

const weddingMusic = document.getElementById("weddingMusic");
const musicControl = document.getElementById("musicControl");
if (data.music) weddingMusic.src = data.music;

async function toggleMusic() {
  if (weddingMusic.paused) {
    try {
      await weddingMusic.play();
      musicControl.textContent = "Ⅱ";
      musicControl.setAttribute("aria-label", "Jeda musik");
    } catch (_) {}
  } else {
    weddingMusic.pause();
    musicControl.textContent = "♪";
    musicControl.setAttribute("aria-label", "Putar musik");
  }
}

document.getElementById("openInvitation").addEventListener("click", () => {
  toggleMusic();
});
musicControl.addEventListener("click", toggleMusic);

const rsvpForm = document.getElementById("rsvpForm");
const rsvpStatus = document.getElementById("rsvpStatus");
const rsvpName = rsvpForm.elements.name;
if (guestFromUrl) rsvpName.value = guestFromUrl;

if (guestFromUrl) {
  setTimeout(() => {
    const guestElement = document.getElementById("guestName");
    const nameField = document.querySelector('#rsvpForm input[name="name"]');
    if (guestElement) guestElement.textContent = guestFromUrl;
    if (nameField) nameField.value = guestFromUrl;
  }, 0);
}
rsvpForm.addEventListener("submit", async event => {
  event.preventDefault();
  const submitButton = rsvpForm.querySelector('button[type="submit"]');
  submitButton.disabled = true;
  rsvpStatus.textContent = "Mengirim...";
  const payload = Object.fromEntries(new FormData(rsvpForm).entries());
  payload.invitationId = data.id || id || "";
  payload.invitationTitle = data.title || "";
  payload.submittedAt = new Date().toISOString();

  try {
    if (data.rsvpEndpoint) {
      await fetch(data.rsvpEndpoint, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify(payload)
      });
    }
  } catch (_) {}

  const key = "walimah-rsvp-" + (data.id || id || "default");
  let records = [];
  try { records = JSON.parse(localStorage.getItem(key) || "[]"); } catch (_) {}
  records.push(payload);
  localStorage.setItem(key, JSON.stringify(records));
  rsvpForm.reset();
  rsvpStatus.textContent = data.rsvpEndpoint
    ? "Terima kasih. Konfirmasi Anda sudah dikirim."
    : "Terima kasih. Konfirmasi tersimpan di browser ini.";
  renderGuestbook();
  submitButton.disabled = false;
});

function updateCountdown() {
  const targetValue = data.receptionDate || data.akadDate;
  if (!targetValue) return;
  const target = new Date(targetValue + "T00:00:00").getTime();
  const remaining = Math.max(0, target - Date.now());
  const day = Math.floor(remaining / 86400000);
  const hour = Math.floor((remaining % 86400000) / 3600000);
  const minute = Math.floor((remaining % 3600000) / 60000);
  const second = Math.floor((remaining % 60000) / 1000);
  text("countDay", String(day));
  text("countHour", String(hour).padStart(2,"0"));
  text("countMinute", String(minute).padStart(2,"0"));
  text("countSecond", String(second).padStart(2,"0"));
}
updateCountdown();
setInterval(updateCountdown, 1000);

if (data.gallery) {
  const galleryCard = document.getElementById("galleryCard");
  const galleryGrid = document.getElementById("galleryGrid");
  galleryCard.hidden = false;
  galleryGrid.replaceChildren();
  data.gallery.split(",").map(url => url.trim()).filter(Boolean).forEach(url => {
    const image = document.createElement("img");
    image.src = url;
    image.alt = "Galeri undangan";
    image.onerror = () => image.remove();
    galleryGrid.append(image);
  });
}

if (data.digitalEnvelope) {
  const envelopeCard = document.getElementById("envelopeCard");
  envelopeCard.hidden = false;
  text("envelopeValue", data.digitalEnvelope);
}

const visitorKey = "walimah-visitors";
let visitors = [];
try { visitors = JSON.parse(localStorage.getItem(visitorKey) || "[]"); } catch (_) {}
const visitorId = data.id || id || "demo";
const now = new Date().toISOString();
visitors.push({ invitationId:visitorId, timestamp:now, guest:guestFromUrl || "" });
if (visitors.length > 5000) visitors = visitors.slice(-5000);
localStorage.setItem(visitorKey, JSON.stringify(visitors));

function renderGuestbook() {
  const list = document.getElementById("guestbookList");
  list.replaceChildren();
  const keys = Object.keys(localStorage).filter(key => key.startsWith("walimah-rsvp"));
  const records = keys.flatMap(key => {
    try { return JSON.parse(localStorage.getItem(key) || "[]"); } catch (_) { return []; }
  }).filter(record => record.message && (!record.invitationId || record.invitationId === (data.id || id)));
  records.slice(-20).reverse().forEach(record => {
    const item = document.createElement("div");
    item.className = "guestbook-item";
    const name = document.createElement("strong");
    name.textContent = record.name || "Tamu";
    const message = document.createElement("span");
    message.textContent = record.message;
    item.append(name,message);
    list.append(item);
  });
}
renderGuestbook();
