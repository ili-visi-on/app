const overlay = document.querySelector(".overlay");
const openButton = document.querySelector("table .last td button");
const closeModal = document.querySelector(".closeButton");
const modal = document.querySelector(".modal");

function modalTrigger() {
  overlay.classList.toggle("closed");
  // modal.classList.toggle("modalClosed");
}

openButton.addEventListener("click", modalTrigger);
closeModal.addEventListener("click", modalTrigger);
