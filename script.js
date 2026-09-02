const closeBtn = document.getElementById("form-kapat");
const menuKont = document.getElementById("menu-kont");
const girisLink = document.getElementById("giris-link");
const kayitLink = document.getElementById("kayit-link");
const formekrani = document.querySelector(".form-ekrani");


const btn = document.getElementById("giris-link");
btn.addEventListener("click", function (event) {
  event.preventDefault();
  formekrani.style.display = "flex";
});

const btnn = document.getElementById("kayit-link");
btnn.addEventListener("click", function (event) {
  event.preventDefault();
  formekrani.style.display = "flex";
});

closeBtn.addEventListener("click", function (event) {
    event.preventDefault();
    formekrani.style.display = "none";


});

const adminGirisKutusu = document.getElementById("admin-giris-kutusu");
const adminKayitKutusu = document.getElementById("admin-kayit-kutusu");
const adminKayitOlLink = document.getElementById("admin-kayit-ol-link");
const adminGirisYapLink = document.getElementById("admin-giris-yap-link");

const musteriGirisKutusu = document.getElementById ("musteri-giris-kutusu");
const musteriKayitKutusu = document.getElementById("musteri-kayit-kutusu");
const musteriKayitOlLink = document.getElementById("musteri-kayit-ol-link");
const musteriGirisYapLink = document.getElementById("musteri-giris-yap-link");


girisLink.addEventListener("click")
