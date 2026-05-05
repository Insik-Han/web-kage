document.addEventListener("DOMContentLoaded", () => {
  const form = document.querySelector(".search-form");
  const input = document.querySelector(".search-input");

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const q = input.value.trim();
    if (q) {
      window.location.href = `https://www.google.com/search?q=${encodeURIComponent(q)}`;
    }
  });

  document.querySelector(".search-btn:last-child").addEventListener("click", () => {
    const q = input.value.trim();
    if (q) {
      window.location.href = `https://www.google.com/search?q=${encodeURIComponent(q)}&btnI=1`;
    }
  });
});
