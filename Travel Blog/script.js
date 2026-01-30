const button = document.getElementById("tipBtn");
const tip = document.getElementById("travelTip");

button.addEventListener("click", function () {
  tip.classList.toggle("hidden");
});
