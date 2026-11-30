// Reveal the notes button only when JavaScript is available.
const notesButton = document.querySelector(".notes-toggle");
const projectNotes = document.getElementById("video-notes");

projectNotes.hidden = true;
notesButton.hidden = false;

notesButton.addEventListener("click", function () {
  const isExpanded = notesButton.getAttribute("aria-expanded") === "true";
  projectNotes.hidden = isExpanded;
  notesButton.setAttribute("aria-expanded", String(!isExpanded));
  notesButton.textContent = isExpanded ? "Show course connection" : "Hide course connection";
});
