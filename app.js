
document.addEventListener("DOMContentLoaded", () => {
  const form = document.querySelector("[data-code-form]");
  if (form) {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const input = form.querySelector("input");
      const feedback = form.querySelector("[data-feedback]");
      const code = (input.value || "").trim().toLowerCase().replace(/\s+/g, "");
      // The clue is found by comparing the six-room interview with the personnel ledger.
      if (code === "room6" || code === "raum6" || code === "six") {
        feedback.textContent = "REFERENCE ACCEPTED. Opening recovered index…";
        setTimeout(() => { window.location.href = "../internal/entry-024.html"; }, 450);
      } else {
        feedback.textContent = "NO MATCH. Consult the interview transcript and personnel register.";
      }
    });
  }
});
