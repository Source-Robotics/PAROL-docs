/* Keep Material search local. Send the query to the documentation home only on request. */
(function () {
  const box = document.querySelector(".md-search__scrollwrap");
  const input = document.querySelector('[data-md-component="search-query"]');
  if (!box || !input || box.querySelector(".sr-all-manuals")) return;
  const link = document.createElement("a");
  link.className = "sr-all-manuals";
  link.textContent = "Search all manuals →";
  link.style.cssText = "display:block;padding:.52rem .8rem;font-size:.73rem;font-weight:700;" +
    "color:var(--md-typeset-a-color);background:var(--md-default-bg-color);border-bottom:1px solid var(--md-default-fg-color--lightest)";
  function update() {
    const url = new URL("https://docs.source-robotics.com/#manual-search");
    if (input.value.trim()) url.searchParams.set("q", input.value.trim().slice(0, 100));
    link.href = url.href;
  }
  input.addEventListener("input", update);
  input.form?.addEventListener("reset", () => setTimeout(update, 0));
  link.addEventListener("focus", update);
  link.addEventListener("click", update);
  update();
  box.prepend(link);
})();
