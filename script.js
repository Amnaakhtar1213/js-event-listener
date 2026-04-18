const box = document.getElementById("myBox");
 const myBtn = document.getElementById("myBtn");


myBtn.addEventListener("click", event => {
   box.style.backgroundColor = "tomato";
  box.textContent = "OUCH 🤕";
});

myBtn.addEventListener("mouseover", event => {
  box.style.backgroundColor = "yellow";
  box.textContent = "DONT DO IT 🙄"
});

myBtn.addEventListener("mouseout", event => {
  box.style.backgroundColor = "lightgreen";
  box.textContent = "Click me 🤗"
});