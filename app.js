const storageKey = "walimah-invitations";
const selectedKey = "walimah-selected";
let invitations = [];
let selectedId = "";
let currentTheme = "sage";

const defaults = {
  title: "Walimatul Ursy",
  groom: "Muhammad Irham",
  groomShort: "Irham",
  bride: "Wirda Rahmadani",
  brideShort: "Wirda",
  guestName: "Bapak/Ibu/Saudara/i",
  theme: "sage",
  message: "Dengan memohon rahmat Allah SWT, kami mengundang Anda untuk menghadiri acara pernikahan kami."
};

function load() {
  try { invitations = JSON.parse(localStorage.getItem(storageKey) || "[]"); } catch (_) { invitations = []; }
  selectedId = localStorage.getItem(selectedKey) || invitations[0]?.id || "";
  if (!selectedId) createInvitation(false);
  else selectInvitation(selectedId, false);
  renderList();
}

function createInvitation(render = true) {
  const item = { id: crypto.randomUUID(), ...defaults };
  invitations.unshift(item);
  selectedId = item.id;
  localStorage.setItem(storageKey, JSON.stringify(invitations));
  localStorage.setItem(selectedKey, selectedId);
  if (render) { selectInvitation(selectedId); renderList(); showToast("Undangan baru dibuat"); }
}

function selectInvitation(id, refreshList = true) {
  const item = invitations.find(value => value.id === id);
  if (!item) return;
  selectedId = id;
  localStorage.setItem(selectedKey, id);
  const form = document.getElementById("editorForm");
  Object.entries(item).forEach(([name, value]) => {
    if (form.elements[name] && typeof value !== "object") form.elements[name].value = value;
  });
  currentTheme = item.theme || "sage";
  document.querySelectorAll(".theme-card").forEach(card => card.classList.toggle("active", card.dataset.theme === currentTheme));
  document.getElementById("editorTitle").textContent = item.title || "Undangan baru";
  refreshPreview();
  if (refreshList) renderList();
}

function collectForm() {
  const data = Object.fromEntries(new FormData(document.getElementById("editorForm")).entries());
  return { id:selectedId, ...defaults, ...data, theme:currentTheme };
}

function saveInvitation(showMessage = true, refresh = true) {
  const data = collectForm();
  const index = invitations.findIndex(item => item.id === selectedId);
  if (index >= 0) invitations[index] = data;
  else invitations.unshift(data);
  localStorage.setItem(storageKey, JSON.stringify(invitations));
  localStorage.setItem(selectedKey, selectedId);
  document.getElementById("editorTitle").textContent = data.title || "Undangan baru";
  renderList();
  if (refresh) refreshPreview();
  if (showMessage) showToast("Undangan disimpan");
}

function refreshPreview() {
  saveInvitation(false, false);
  const frame = document.getElementById("previewFrame");
  frame.src = "invitation.html?id=" + encodeURIComponent(selectedId) + "&t=" + Date.now();
}

function renderList() {
  const list = document.getElementById("invitationList");
  list.textContent = "";
  invitations.forEach(item => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "invitation-item" + (item.id === selectedId ? " active" : "");
    const title = item.bride && item.groom ? item.bride + " & " + item.groom : item.title || "Undangan baru";
    button.innerHTML = "<strong></strong><small>Disimpan di browser</small>";
    button.querySelector("strong").textContent = title;
    button.addEventListener("click", () => selectInvitation(item.id));
    list.append(button);
  });
}

function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => toast.classList.remove("show"), 2200);
}

document.querySelectorAll(".tab").forEach(tab => tab.addEventListener("click", () => {
  document.querySelectorAll(".tab").forEach(value => value.classList.remove("active"));
  document.querySelectorAll(".tab-panel").forEach(value => value.classList.remove("active"));
  tab.classList.add("active");
  document.querySelector(`[data-panel="${tab.dataset.tab}"]`).classList.add("active");
}));

document.querySelectorAll(".theme-card").forEach(card => card.addEventListener("click", () => {
  currentTheme = card.dataset.theme;
  document.querySelectorAll(".theme-card").forEach(value => value.classList.remove("active"));
  card.classList.add("active");
  refreshPreview();
}));

let debounce;
document.getElementById("editorForm").addEventListener("input", () => {
  clearTimeout(debounce);
  debounce = setTimeout(refreshPreview, 500);
});
document.getElementById("saveButton").addEventListener("click", () => saveInvitation());
document.getElementById("newInvitation").addEventListener("click", () => createInvitation());
document.getElementById("previewButton").addEventListener("click", () => window.open("invitation.html?id=" + encodeURIComponent(selectedId), "_blank"));

load();
