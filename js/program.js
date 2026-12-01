// Страница о студенте и образовательной программе: данные из data/program.json
function personBlock(p, extra) {
  return `<div class="person">
    <img src="${p.photo}" alt="${p.name}">
    <div class="person-info">
      <h3>${p.name}</h3>
      <p>${p.role}</p>
      <p>E-mail: <a href="mailto:${p.email}">${p.email}</a></p>
      ${extra}
    </div></div>`;
}

document.addEventListener("DOMContentLoaded", async () => {
  const box = document.getElementById("program");
  try {
    const d = await loadJSON("./data/program.json");
    const kr = d.student.works.map(w => `<p><a href="${w.url}" target="_blank" rel="noopener">${w.title}</a></p>`).join("");
    box.innerHTML = `
      <h2 id="about">Образовательная программа</h2>
      <p><b>${d.program.name}</b></p>
      <p>${d.program.description}</p>
      <p><a href="${d.program.url}" target="_blank" rel="noopener">Сайт образовательной программы</a></p>
      <a class="to-top" href="#top">к началу страницы</a>

      <h2 id="student">Студент</h2>
      ${personBlock(d.student, kr)}
      <a class="to-top" href="#top">к началу страницы</a>

      <h2 id="head">Руководитель программы</h2>
      ${personBlock(d.head, `<p><a href="${d.head.url}" target="_blank" rel="noopener">Страница на сайте ВШЭ</a></p>`)}
      <a class="to-top" href="#top">к началу страницы</a>

      <h2 id="manager">Менеджер программы</h2>
      ${personBlock(d.manager, `<p><a href="${d.manager.url}" target="_blank" rel="noopener">Страница на сайте ВШЭ</a></p>`)}
      <a class="to-top" href="#top">к началу страницы</a>`;
  } catch (e) { showError(box, e); }
});
