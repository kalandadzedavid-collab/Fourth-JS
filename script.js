let firstName = "დავითი";
let age = 24;

function func1(fName) {
  console.log("გამარჯობა " + fName);
}

func1(firstName);

function funcName() {}

let func2 = () => {
  console.log("*****");
};

func2();

let box = document.querySelector(".box");

console.log(box);

// box.style.backgroundColor = "#000";

box.classList.add("hide");

box.classList.remove("hide");

let hideButton = document.querySelector(".hide-button");

let showButton = document.querySelector(".show");

console.log(hideButton)
console.log(showButton)

hideButton.addEventListener("click", () => {
  box.classList.add("hide");
});

showButton.addEventListener("click", () => {
  box.classList.remove("hide");
});

let yellow = document.querySelector(".yellow");
let green = document.querySelector(".green");
let removeColor = document.querySelector(".remove");

yellow.addEventListener("click", () => {
  box.classList.remove("greencolor");
  box.classList.add("yellowcolor");
});

green.addEventListener("click", () => {
  box.classList.remove("yellowcolor");
  box.classList.add("greencolor");
});

removeColor.addEventListener("click", () => {
  box.classList.remove("greencolor");
  box.classList.remove("yellowcolor");
});
