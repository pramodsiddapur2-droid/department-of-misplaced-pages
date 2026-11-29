"use strict";

document.querySelectorAll(".archive-open").forEach((button) => {
  button.addEventListener("click", () => {
    const card = button.closest(".archive-card");
    const detail = document.getElementById(button.getAttribute("aria-controls"));
    const isExpanded = button.getAttribute("aria-expanded") === "true";

    button.setAttribute("aria-expanded", String(!isExpanded));
    button.firstChild.textContent = isExpanded ? "Open File " : "Close File ";
    button.querySelector("span").textContent = isExpanded ? "+" : "−";
    detail.hidden = isExpanded;
    card.classList.toggle("is-open", !isExpanded);
  });
});
