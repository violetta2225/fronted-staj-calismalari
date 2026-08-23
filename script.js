const closeBtn = document.getElementById("form-kapat");
const menuKont = document.getElementById("menu-kont");
const girisLink = document.getElementById("giris-link");
const formekrani = document.querySelector(".form-ekrani");


const btn = document.getElementById("giris-link");
btn.addEventListener("click", function (event) {
  event.preventDefault();
  formekrani.style.display = "flex";
});

closeBtn.addEventListener("click", function (event) {
    event.preventDefault();
    formekrani.style.display = "none";


});
