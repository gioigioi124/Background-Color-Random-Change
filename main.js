const button = document.getElementById("btn");
// const h1 = document.getElementById("h1");

// function randomBackgroundColor() {
//   return `rgb(${String(Math.floor(Math.random() * 256)).padStart(
//     3,
//     "0"
//   )},${String(Math.floor(Math.random() * 256)).padStart(3, "0")},${String(
//     Math.floor(Math.random() * 256)
//   ).padStart(3, "0")})`;
// }

// button.addEventListener("click", () => {
//   h1.textContent = randomBackgroundColor();
//   document.body.style.backgroundColor = h1.textContent;
// });

button.addEventListener("click", function () {
  document.body.style.backgroundColor = changeColor();
  document.getElementById("h1").textContent =
    document.body.style.backgroundColor;
});

function changeColor() {
  let redChannel = String(Math.floor(Math.random() * 256)).padStart(3, "0");
  let greenChannel = String(Math.floor(Math.random() * 256)).padStart(3, "0");
  let blueChannel = String(Math.floor(Math.random() * 256)).padStart(3, "0");
  return `rgb(${redChannel},${greenChannel},${blueChannel})`;
}
