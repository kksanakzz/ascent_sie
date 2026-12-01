// Страница с повторяющимися блоками: данные читаются из data/heroes.json
document.addEventListener("DOMContentLoaded", async () => {
  const box = document.getElementById("heroes");
  try {
    const list = await loadJSON("./data/heroes.json");
    box.innerHTML = list.map(h => `
      <article class="card">
        <div class="card-photo"${h.photo ? ` style="background-image:url('${h.photo}')"` : ""}></div>
        <div class="card-body">
          <h3>${h.name}</h3>
          <p class="card-role">${h.role}${h.actor ? " — " + h.actor : ""}</p>
          <p>${h.text}</p>
        </div>
      </article>`).join("");
  } catch (e) { showError(box, e); }
});
