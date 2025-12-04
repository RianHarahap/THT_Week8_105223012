const form = document.getElementById("contactForm");

const namaInput = document.getElementById("nama");
const emailInput = document.getElementById("email");
const pesanInput = document.getElementById("pesan");

const errorNama = document.getElementById("errorNama");
const errorEmail = document.getElementById("errorEmail");
const errorPesan = document.getElementById("errorPesan");


const successMessage = document.getElementById("successMessage");

form.addEventListener("submit", function(e) {
  e.preventDefault(); 

  errorNama.innerHTML = "";
  errorEmail.innerHTML = "";
  errorPesan.innerHTML = "";
  successMessage.innerHTML = "";

  namaInput.classList.remove("error-border");
  emailInput.classList.remove("error-border");
  pesanInput.classList.remove("error-border");

  let isValid = true;

  if (namaInput.value.trim() === "") {
    errorNama.innerHTML = "Nama wajib diisi.";
    namaInput.classList.add("error-border");
    isValid = false;
  }

  if (emailInput.value.trim() === "") {
    errorEmail.innerHTML = "Email wajib diisi.";
    emailInput.classList.add("error-border");
    isValid = false;
  }

  if (pesanInput.value.trim() === "") {
    errorPesan.innerHTML = "Pesan wajib diisi.";
    pesanInput.classList.add("error-border");
    isValid = false;
  }

  if (!isValid) {
    return;
  }

  successMessage.innerHTML = "Pesan berhasil dikirim!";
  successMessage.className = "success-text";

  namaInput.value = "";
  emailInput.value = "";
  pesanInput.value = "";
});
