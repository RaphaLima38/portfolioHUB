const yearSlot = document.getElementById("current-year");

if (yearSlot) {
  yearSlot.textContent = new Date().getFullYear();
}
