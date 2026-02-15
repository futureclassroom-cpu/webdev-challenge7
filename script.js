const wrapper = document.querySelector('.wrapper');
const links = document.querySelectorAll('.nav-link');

let currentIndex = 0;
const totalSections = 5;

/* ========= NAV CLICK ========= */

links.forEach(link=>{
  link.addEventListener('click',()=>{
    const index = parseInt(link.getAttribute('data-index'));
    goToSection(index);
  });
});

/* ========= SCROLL WHEEL ========= */

let isScrolling = false;

window.addEventListener("wheel", (e)=>{
  if(isScrolling) return;

  if(e.deltaY > 0){
    // scroll down
    if(currentIndex < totalSections - 1){
      currentIndex++;
      goToSection(currentIndex);
    }
  } else {
    // scroll up
    if(currentIndex > 0){
      currentIndex--;
      goToSection(currentIndex);
    }
  }

  isScrolling = true;
  setTimeout(()=> isScrolling = false, 1000);
});

/* ========= GO TO FUNCTION ========= */

function goToSection(index){
  wrapper.style.transform = `translateX(-${index * 100}vw)`;
  currentIndex = index;

  links.forEach(l=>l.classList.remove('active'));
  links[index].classList.add('active');
}

/* ========= TYPEWRITER ========= */

const texts = [
  "Future Software Developer",
  "Frontend Engineer",
  "Backend Developer",
  "UI/UX Enthusiast"
];

let textIndex = 0;
let charIndex = 0;
let isDeleting = false;

const typingSpeed = 80;
const deletingSpeed = 40;
const delayAfterTyping = 1200;

const textElement = document.getElementById("changing-text");

function typeEffect() {
  const currentText = texts[textIndex];

  if (!isDeleting) {
    textElement.textContent = currentText.substring(0, charIndex + 1);
    charIndex++;

    if (charIndex === currentText.length) {
      setTimeout(() => isDeleting = true, delayAfterTyping);
    }
  } else {
    textElement.textContent = currentText.substring(0, charIndex - 1);
    charIndex--;

    if (charIndex === 0) {
      isDeleting = false;
      textIndex = (textIndex + 1) % texts.length;
    }
  }

  setTimeout(typeEffect, isDeleting ? deletingSpeed : typingSpeed);
}

document.addEventListener("DOMContentLoaded", typeEffect);
