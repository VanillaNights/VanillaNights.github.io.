function drop() {
  const menu = document.getElementById("myDropdown");
  const button = document.querySelector(".dropbtn");
  const isOpen = menu.classList.toggle("show");

  button.setAttribute("aria-expanded", isOpen);
}

window.onclick = function (event) {
  if (!event.target.closest(".dropdown")) {
    document.getElementById("myDropdown").classList.remove("show");
    document.querySelector(".dropbtn").setAttribute("aria-expanded", "false");
  }
};


function menu_bar_toggle() {
  const button = document.querySelector(".menu-button");
  const start = button.getBoundingClientRect();

  document.body.classList.toggle("menu_bar_change");

  requestAnimationFrame(() => {
    const end = button.getBoundingClientRect();

    button.animate(
      [
        {
          transform: `translate(${start.left - end.left}px, ${start.top - end.top}px)`
        },
        { transform: "translate(0, 0)" }
      ],
      { duration: 400, easing: "ease-out" }
    );
  });
}

//SLIDE SHOW -------------------------------------------------
let slideIndex = 0;
let slideTimer;
showSlides();

function showSlides() {
  slideIndex++;
  displaySlide();
  clearTimeout(slideTimer);
  slideTimer = setTimeout(showSlides, 4000);
}

function displaySlide() {
  const slides = document.getElementsByClassName("slide");
  const dots = document.getElementsByClassName("dot");

  if (slideIndex > slides.length) { slideIndex = 1; }
  if (slideIndex < 1) { slideIndex = slides.length; }

  for (let i = 0; i < slides.length; i++) {
    slides[i].style.display = "none";
  }
  slides[slideIndex-1].style.display = "block";

  for (let i = 0; i < dots.length; i++) {
    dots[i].classList.remove("active");
  }
  dots[slideIndex-1].classList.add("active");
}

function plusSlides(step) {
  clearTimeout(slideTimer);
  slideIndex += step;
  displaySlide();
  slideTimer = setTimeout(showSlides, 4000);
}

function currentSlide(index) {
  clearTimeout(slideTimer);
  slideIndex = index;
  displaySlide();
  slideTimer = setTimeout(showSlides, 4000);
}