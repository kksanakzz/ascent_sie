// Форма отзыва: проверка на пустые значения и отправка на удалённый сервер
const ENDPOINT = "https://www.l.google.com/?hl=bg"; // замените на свой сервер при необходимости

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("review-form");
  const out = document.getElementById("result");
  form.addEventListener("submit", async ev => {
    ev.preventDefault();
    const data = new FormData(form);
    const name = (data.get("viewer_name") || "").trim();
    const rating = data.get("rating");
    const aspect = data.get("best_aspect");
    const text = (data.get("review_text") || "").trim();
    if (!name || !rating || !aspect || !text) {
      out.className = "msg err";
      out.textContent = "Заполните все поля: имя, оценку, что понравилось больше всего и отзыв.";
      return;
    }
    try {
      const r = await fetch(ENDPOINT, {method: "POST", body: data});
      if (!r.ok) throw new Error("Сервер ответил " + r.status);
      out.className = "msg ok";
      out.textContent = "Спасибо, отзыв отправлен на сервер.";
      form.reset();
    } catch (e) {
      out.className = "msg err";
      out.textContent = "Не удалось отправить: " + e.message;
    }
  });
});
