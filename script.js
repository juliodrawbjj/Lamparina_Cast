const mobileBtn = document.querySelector('.btn-mobile');
const navLinks = document.getElementById('nav-links');
const icon = document.querySelector('.btn-mobile i');

mobileBtn.addEventListener('click', () => {
  navLinks.classList.toggle('show');
  icon.classList.toggle('fa-times');
  icon.classList.toggle('fa-bars');
});

const track = document.querySelector('.track');
const cards = document.querySelectorAll('.track a'); // cada card

cards.forEach(card => {
  card.addEventListener('mouseenter', () => {
    track.style.animationPlayState = 'paused';
  });

  card.addEventListener('mouseleave', () => {
    track.style.animationPlayState = 'running';
  });
});





const title = document.querySelector(".sobre h1");

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {


      title.style.animation = "typing 2.5s steps(30) forwards, blink 0.7s infinite";
      title.style.opacity = "1";

      observer.unobserve(title);
    }
  });
}, {
  threshold: 0.5
});

observer.observe(title);


document.addEventListener("DOMContentLoaded", () => {
  const Track = document.querySelector('.track');

  Track.addEventListener('mouseenter', () => {
    Track.style.animationPlayState = 'paused';
  });

  Track.addEventListener('mouseleave', () => {
    Track.style.animationPlayState = 'running';
  });
});






let isDragging = false;

/* PAUSE NO HOVER (DESKTOP) */
track.addEventListener('mouseenter', () => {
  if (!isDragging) {
    track.style.animationPlayState = 'paused';
  }
});

track.addEventListener('mouseleave', () => {
  if (!isDragging) {
    track.style.animationPlayState = 'running';
  }
});

/* DRAG / TOUCH */
track.addEventListener('pointerdown', (e) => {
  isDragging = true;
  track.setPointerCapture(e.pointerId);
  track.style.animationPlayState = 'paused';
});

track.addEventListener('pointerup', () => {
  isDragging = false;
  track.style.animationPlayState = 'running';
});

track.addEventListener('pointercancel', () => {
  isDragging = false;
  track.style.animationPlayState = 'running';
});



const elements = document.querySelectorAll('.animate');

const observe = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('show');
      observe.unobserve(entry.target);
    }
  });
}, { threshold: 0.2 });

elements.forEach(el => observe.observe(el));
