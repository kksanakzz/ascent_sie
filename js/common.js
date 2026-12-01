// Единая шапка, навигация и подвал для всех страниц.
const PAGES = [
  {file: "index.html",   title: "О фильме"},
  {file: "history.html", title: "История создания"},
  {file: "heroes.html",  title: "Герои и актёры"},
  {file: "form.html",    title: "Отзыв"},
  {file: "program.html", title: "Я и моя программа"}
];

function currentFile() {
  const f = location.pathname.split("/").pop();
  return f === "" ? "index.html" : f;
}

function renderChrome() {
  const cur = currentFile();
  const links = PAGES.map(p =>
    `<li><a href="./${p.file}" class="${p.file === cur ? "active" : ""}"` +
    `${p.file === cur ? ' aria-current="page"' : ""}>${p.title}</a></li>`
  ).join("");
  document.getElementById("header").innerHTML =
    `<div class="wrap"><h1 class="site-title">Восхождение</h1>
     <p class="site-sub">Лариса Шепитько, 1976 — неофициальный фан-сайт для учебной работы</p>
     <nav><ul class="nav">${links}</ul></nav></div>`;
  document.getElementById("footer").innerHTML =
    `<div class="wrap">Контрольная работа 2 · НИУ ВШЭ · ${new Date().getFullYear()}</div>`;
}

async function loadJSON(path) {
  const r = await fetch(path);
  if (!r.ok) throw new Error("Не удалось загрузить " + path);
  return r.json();
}

function showError(el, e) {
  el.innerHTML = `<p class="msg err">${e.message}. Откройте сайт через сервер (GitHub Pages или Live Server), а не как файл.</p>`;
}

document.addEventListener("DOMContentLoaded", renderChrome);
