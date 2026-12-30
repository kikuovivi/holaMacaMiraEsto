const imagen = document.getElementById("mimg");
let clics = 0;

imagen.addEventListener("click", () => {
  clics++;

  if (clics === 3) {
    window.location.href = "didytv.html";
  }
});