const storageKey = "walimah-invitations";
const selectedKey = "walimah-selected";
const manualAssetKey = "walimah-manual-assets";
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
  titleFont: "Cormorant Garamond",
  subtitleFont: "Poppins",
  bodyFont: "Poppins",
  titleTextColor: "#52634d",
  subtitleTextColor: "#52634d",
  bodyTextColor: "#52634d",
  message: "Dengan memohon rahmat Allah SWT, kami mengundang Anda untuk menghadiri acara pernikahan kami.",
  music: "assets/wedding-nasheed.mp3"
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
    if (name === "animations" && typeof value === "string") {
      const animations = value.split(",").filter(Boolean);
      form.querySelectorAll('input[name="animation"]').forEach(input => {
        input.checked = animations.includes(input.value);
      });
    } else if (form.elements[name] && typeof value !== "object") {
      form.elements[name].value = value;
    }
  });
  currentTheme = item.theme || "sage";
  const background = item.background || "assets/backgrounds/bg1.jpg";
  const backgroundInput = form.querySelector(`input[name="background"][value="${background}"]`);
  if (backgroundInput) backgroundInput.checked = true;
  const typography = item.typography || "classic";
  const typographyInput = form.querySelector(`input[name="typography"][value="${typography}"]`);
  if (typographyInput) typographyInput.checked = true;
  if (form.elements.backgroundUrl) form.elements.backgroundUrl.value = item.backgroundUrl || "";
  if (form.elements.frameUrl) form.elements.frameUrl.value = item.frameUrl || "";
  if (form.elements.titleTextColor) form.elements.titleTextColor.value = item.titleTextColor || defaults.titleTextColor;
  if (form.elements.subtitleTextColor) form.elements.subtitleTextColor.value = item.subtitleTextColor || defaults.subtitleTextColor;
  if (form.elements.bodyTextColor) form.elements.bodyTextColor.value = item.bodyTextColor || defaults.bodyTextColor;
  document.querySelectorAll(".theme-card").forEach(card => card.classList.toggle("active", card.dataset.theme === currentTheme));
  document.getElementById("editorTitle").textContent = item.title || "Undangan baru";
  refreshPreview();
  if (refreshList) renderList();
}

function collectForm() {
  const data = Object.fromEntries(new FormData(document.getElementById("editorForm")).entries());
  data.animations = [...document.querySelectorAll('input[name="animation"]:checked')].map(input => input.value).join(",");
  data.typography = document.querySelector('input[name="typography"]:checked')?.value || "classic";
  data.titleFont = document.querySelector('select[name="titleFont"]')?.value || "Cormorant Garamond";
  data.subtitleFont = document.querySelector('select[name="subtitleFont"]')?.value || "Poppins";
  data.bodyFont = document.querySelector('select[name="bodyFont"]')?.value || "Poppins";
  let assets = {};
  try { assets = JSON.parse(localStorage.getItem(manualAssetKey) || "{}"); } catch (_) {}
  data.background = data.backgroundUrl?.trim() || (assets.background?.dataUrl ? "manual:background" : "");
  data.frame = data.frameUrl?.trim() || (assets.frame?.dataUrl ? "manual:frame" : "");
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

function readAssetFile(file) {
  return new Promise((resolve, reject) => {
    if (!file) return resolve("");
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(new Error("File tidak dapat dibaca"));
    reader.readAsDataURL(file);
  });
}

async function handleManualAsset(inputName, assetType) {
  const input = document.querySelector(`[name="${inputName}"]`);
  const file = input?.files?.[0];
  if (!file) return;

  const limit = assetType === "music" ? 8 * 1024 * 1024 : 6 * 1024 * 1024;
  if (file.size > limit) {
    showToast(assetType === "music" ? "Musik maksimal 8 MB" : "Asset gambar maksimal 6 MB");
    input.value = "";
    return;
  }

  const dataUrl = await readAssetFile(file);
  let assets = {};
  try { assets = JSON.parse(localStorage.getItem(manualAssetKey) || "{}"); } catch (_) {}
  assets[assetType] = { name:file.name, type:file.type, dataUrl };
  localStorage.setItem(manualAssetKey, JSON.stringify(assets));

  if (assetType === "background") {
    const field = document.querySelector('input[name="backgroundUrl"]');
    if (field) field.value = "manual:background";
  }

  if (assetType === "frame") {
    const field = document.querySelector('input[name="frameUrl"]');
    if (field) field.value = "manual:frame";
  }

  if (assetType === "photo") {
    const field = document.querySelector('input[name="photo"]');
    if (field) field.value = dataUrl;
  }

  if (assetType === "music") {
    let field = document.querySelector('input[name="music"]');
    if (!field) {
      field = document.createElement("input");
      field.type = "hidden";
      field.name = "music";
      document.getElementById("editorForm").append(field);
    }
    field.value = dataUrl;
  }

  refreshPreview();
  showToast("Asset manual ditambahkan");
}

function normalizeImportText(text) {
  return String(text || "")
    .replace(/\r/g, "")
    .replace(/^[\u200b\s]*[🔴•●]+\s*/gm, "")
    .replace(/^[\s]*[-•]\s*/gm, "")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

function inlineValue(text, labels) {
  const pattern = Array.isArray(labels) ? labels.join("|") : labels;
  const labelRe = new RegExp(pattern, "i");
  const line = text.split("\n").find(value => labelRe.test(value) && value.includes(":"));
  if (!line) return "";
  const labelMatch = line.match(labelRe);
  if (!labelMatch) return "";
  const valueStart = line.indexOf(":", labelMatch.index + labelMatch[0].length);
  return valueStart >= 0 ? line.slice(valueStart + 1).trim() : "";
}

function continuationValue(text, label) {
  const lines = text.split("\n");
  const index = lines.findIndex(line => new RegExp(label, "i").test(line) && line.includes(":"));
  if (index < 0) return "";
  const first = lines[index].split(/:\s*/).slice(1).join(":").trim();
  const stopPattern = /^(?:res(?:epsi)?|akad nikah|turut mengundang|pihak perempuan|pihak laki|keterangan tambahan|link lokasi|denah lokasi|tanggal|jam|alamat)\b/i;
  const values = [first];
  for (let i = index + 1; i < lines.length; i++) {
    const line = lines[i].trim();
    if (!line) break;
    if (stopPattern.test(line)) break;
    values.push(line);
  }
  return values.filter(Boolean).join("\n");
}

function sectionValue(text, startLabel, endLabels) {
  const lines = text.split("\n");
  const start = lines.findIndex(line => new RegExp(startLabel, "i").test(line));
  if (start < 0) return "";
  const values = [];
  for (let i = start + 1; i < lines.length; i++) {
    const line = lines[i].trim();
    if (!line) continue;
    if (endLabels.some(end => new RegExp(end, "i").test(line))) break;
    if (/^(?:Calon Mempelai|Akad Nikah|Resepsi|Turut Mengundang|Keterangan Tambahan|Link Lokasi|Denah Lokasi)/i.test(line)) break;
    values.push(line);
  }
  return values.join("\n").trim();
}

function indoDateToIso(value) {
  const months = {
    januari:"01", februari:"02", maret:"03", april:"04", mei:"05", juni:"06",
    juli:"07", agustus:"08", september:"09", oktober:"10", november:"11", desember:"12"
  };
  const match = value.match(/(\d{1,2})\s+[A-Za-z]+\s+(\d{4})/);
  if (!match) return "";
  const parts = value.match(/(\d{1,2})\s+([A-Za-z]+)\s+(\d{4})/);
  if (!parts) return "";
  const month = months[parts[2].toLowerCase()];
  return month ? parts[3] + "-" + month + "-" + parts[1].padStart(2, "0") : "";
}

function parseInvitationText(rawText) {
  const text = normalizeImportText(rawText);
  const akadDateText = inlineValue(text, "Tanggal(?:\\s*&\\s*Hari)?\\s+Akad");
  const receptionDateText = inlineValue(text, "Tanggal(?:\\s*&\\s*Hari)?\\s+Resepsi");
  const akadTimeText = inlineValue(text, "Jam(?:\\s+Nikah)?\\s+Akad");
  const receptionTimeText = inlineValue(text, "Jam(?:\\s+Nikah)?\\s+Resepsi");

  const result = {
    groom: inlineValue(text, "Nama\\s+Lengkap\\s+Pria"),
    groomShort: inlineValue(text, "Nama\\s+Panggilan\\s+Pria"),
    groomParents: inlineValue(text, "Putra\\s+Keberapa(?:\\s*&\\s*Nama\\s+Ortu|.*Ortu.*)"),
    bride: inlineValue(text, "Nama\\s+Lengkap\\s+Wanita"),
    brideShort: inlineValue(text, "Nama\\s+Panggilan\\s+Wanita"),
    brideParents: inlineValue(text, "Putri\\s+Keberapa(?:\\s*&\\s*Nama\\s+Ortu|.*Ortu.*)"),
    akadDateText,
    akadDate: indoDateToIso(akadDateText),
    akadTimeText,
    akadTime: "",
    akadPlace: continuationValue(text, "Alamat\\s+Akad"),
    receptionDateText,
    receptionDate: indoDateToIso(receptionDateText),
    receptionTimeText,
    receptionTime: "",
    receptionPlace: continuationValue(text, "Alamat\\s+Resepsi"),
    additional: inlineValue(text, "Keterangan\\s+Tambahan"),
    maps: inlineValue(text, "Link Lokasi"),
    denah: sectionValue(text, "Denah Lokasi", []),
    turutP: sectionValue(text, "Pihak Perempuan", ["Pihak laki-laki"]),
    turutL: sectionValue(text, "Pihak laki-laki", ["Keterangan Tambahan|Link Lokasi|Denah Lokasi"])
  };

  const akadTimeMatch = akadTimeText.match(/(\d{1,2}[:.]\d{2})/);
  const receptionTimeMatch = receptionTimeText.match(/(\d{1,2}[:.]\d{2})/);
  if (akadTimeMatch) result.akadTime = akadTimeMatch[1].replace(".", ":");
  if (receptionTimeMatch) result.receptionTime = receptionTimeMatch[1].replace(".", ":");
  return result;
}

function applyImportedData(parsed) {
  const form = document.getElementById("editorForm");
  Object.entries(parsed).forEach(([name, value]) => {
    if (form.elements[name] && value !== undefined && value !== null) form.elements[name].value = value;
  });
  saveInvitation(false);
  showToast("Data undangan berhasil diisi");
  document.querySelector('[data-tab="mempelai"]').click();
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

document.getElementById("resetColors")?.addEventListener("click", () => {
  document.querySelector('[name="titleTextColor"]').value = defaults.titleTextColor;
  document.querySelector('[name="subtitleTextColor"]').value = defaults.subtitleTextColor;
  document.querySelector('[name="bodyTextColor"]').value = defaults.bodyTextColor;
  refreshPreview();
  showToast("Warna dikembalikan");
});

document.querySelector('[name="manualBackground"]')?.addEventListener("change", () => handleManualAsset("manualBackground", "background"));
document.querySelector('[name="manualFrame"]')?.addEventListener("change", () => handleManualAsset("manualFrame", "frame"));
document.querySelector('[name="manualPhoto"]')?.addEventListener("change", () => handleManualAsset("manualPhoto", "photo"));
document.querySelector('[name="manualMusic"]')?.addEventListener("change", () => handleManualAsset("manualMusic", "music"));
document.getElementById("clearManualAssets")?.addEventListener("click", () => {
  localStorage.removeItem(manualAssetKey);
  document.querySelectorAll('.manual-assets input[type="file"]').forEach(input => input.value = "");
  const backgroundUrl = document.querySelector('[name="backgroundUrl"]');
  const frameUrl = document.querySelector('[name="frameUrl"]');
  if (backgroundUrl) backgroundUrl.value = "";
  if (frameUrl) frameUrl.value = "";
  showToast("Asset manual dihapus");
});


document.getElementById("importButton").addEventListener("click", () => {
  const rawText = document.getElementById("bulkImport").value;
  if (!rawText.trim()) {
    showToast("Tempel teks undangan terlebih dahulu");
    return;
  }
  applyImportedData(parseInvitationText(rawText));
});

load();
