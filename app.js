const $ = (id) => document.getElementById(id);

$("year").textContent = new Date().getFullYear();

// Mobile navigation
$("menuToggle").addEventListener("click", () => {
  const open = $("mainNav").classList.toggle("open");
  $("menuToggle").setAttribute("aria-expanded", String(open));
});

// Profile photo preview (local browser preview only)
$("profileUpload").addEventListener("change", (event) => {
  const file = event.target.files?.[0];
  if (!file) return;
  if (!file.type.startsWith("image/")) return;
  const reader = new FileReader();
  reader.onload = () => {
    $("profilePreview").innerHTML = "";
    const img = document.createElement("img");
    img.src = reader.result;
    img.alt = "Profile photo preview";
    $("profilePreview").appendChild(img);
    try { localStorage.setItem("aaqc-profile-photo", reader.result); } catch {}
  };
  reader.readAsDataURL(file);
});

// Restore locally saved profile photo
const savedPhoto = localStorage.getItem("aaqc-profile-photo");
if (savedPhoto) {
  const img = document.createElement("img");
  img.src = savedPhoto;
  img.alt = "Profile photo";
  $("profilePreview").replaceChildren(img);
}

// Notes editor controls
const editor = $("noteEditor");
const savedNote = localStorage.getItem("aaqc-note");
if (savedNote) editor.innerHTML = savedNote;

document.querySelectorAll("[data-command]").forEach((button) => {
  button.addEventListener("click", () => {
    editor.focus();
    document.execCommand(button.dataset.command, false, null);
  });
});
$("noteFont").addEventListener("change", (e) => {
  editor.focus(); document.execCommand("fontName", false, e.target.value);
});
$("noteSize").addEventListener("change", (e) => {
  editor.focus();
  const size = e.target.value;
  document.execCommand("fontSize", false, "7");
  editor.querySelectorAll('font[size="7"]').forEach(el => {
    el.removeAttribute("size"); el.style.fontSize = size;
  });
});
$("textColor").addEventListener("input", (e) => {
  editor.focus(); document.execCommand("foreColor", false, e.target.value);
});
$("noteBg").addEventListener("input", (e) => editor.style.backgroundColor = e.target.value);
$("saveNote").addEventListener("click", () => {
  localStorage.setItem("aaqc-note", editor.innerHTML);
  $("noteStatus").textContent = "Note এই browser-ত সংৰক্ষণ কৰা হৈছে।";
});

// Search shortcut
$("searchToggle").addEventListener("click", () => {
  const term = prompt("Search this page / এই পৃষ্ঠাত বিচাৰক:");
  if (!term) return;
  const found = [...document.querySelectorAll("h1,h2,h3,p,a")].find(el =>
    el.textContent.toLowerCase().includes(term.toLowerCase()));
  if (found) found.scrollIntoView({behavior:"smooth", block:"center"});
  else alert("No matching text found.");
});

// Login dialog is an honest placeholder until auth screens are implemented
$("loginButton").addEventListener("click", () => $("loginDialog").showModal());
$("closeDialog").addEventListener("click", () => $("loginDialog").close());
$("dialogOk").addEventListener("click", () => $("loginDialog").close());

// Language control placeholder: visible UI text is currently Assamese-first.
$("langToggle").addEventListener("click", () => {
  alert("English language content can be added in the next bilingual-content stage.");
});
