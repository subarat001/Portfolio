let btn1 = document.querySelector("#arrow_changing");
let btn2 = document.querySelector("#arrow_changing1");

// btn1.addEventListener("mouseover", () => {
//   btn1.style.backgroundColor = "black";
//   document.querySelector("#arrow_changing i").style.color = "white";
// });

// btn1.addEventListener("mouseout", () => {
//   btn1.style.backgroundColor = ""; // apna original CSS color aa jayega
//   document.querySelector("#arrow_changing i").style.color = ""; // original color
// });

let button = [btn1, btn2];

button.forEach((val) => {
  val.addEventListener("mouseover", () => {
    val.style.backgroundColor = "black";
    val.querySelector("i").style.color = "white";
  });
  val.addEventListener("mouseout", () => {
    val.style.backgroundColor = "";
    val.querySelector("i").style.color = "";
  });
});
