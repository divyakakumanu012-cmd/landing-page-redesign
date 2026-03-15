// Log to confirm JS loaded
console.log("Landing page loaded successfully");

document.addEventListener("DOMContentLoaded", () => {

  // ----- Header button alert -----
  const headerButton = document.querySelector("header .btn-primary");
  if (headerButton) {
    headerButton.addEventListener("click", () => {
      alert("Welcome to Music World! Enjoy unlimited songs and playlists.");
    });
  }

  // ----- Feature card click alerts -----
  const featureBoxes = document.querySelectorAll(".features div");
  featureBoxes.forEach(box => {
    box.addEventListener("click", () => {
      alert(`You clicked on "${box.textContent}" feature!`);
    });
  });

  // ----- Smooth scroll for navbar links -----
  const navLinks = document.querySelectorAll('nav a');
  navLinks.forEach(link => {
    link.addEventListener('click', e => {
      e.preventDefault();
      const target = document.querySelector(link.getAttribute('href'));
      if (target) target.scrollIntoView({ behavior: 'smooth' });
    });
  });

  // ----- Section fade-in on scroll -----
  const sections = document.querySelectorAll('section');
  const fadeInOnScroll = () => {
    const triggerBottom = window.innerHeight / 1.2;
    sections.forEach(section => {
      const sectionTop = section.getBoundingClientRect().top;
      if (sectionTop < triggerBottom) section.classList.add('visible');
    });
  };
  window.addEventListener('scroll', fadeInOnScroll);
  fadeInOnScroll(); // Run on page load

  // ----- Randomize floating music notes -----
  const floatingNotes = document.querySelectorAll('.floating-notes span');
  floatingNotes.forEach(note => {
    note.style.left = Math.random() * 100 + 'vw';
    note.style.animationDuration = 4 + Math.random() * 4 + 's';
    note.style.fontSize = 15 + Math.random() * 20 + 'px';
  });

  // ----- Background audio control -----
  const audio = document.getElementById('bg-audio');
  const audioToggle = document.getElementById('audio-toggle');

  if(audio && audioToggle) {
    audioToggle.addEventListener('click', () => {
      if(audio.paused) {
        audio.play();
        audioToggle.textContent = "Pause Music";
      } else {
        audio.pause();
        audioToggle.textContent = "Play Music";
      }
    });

    // Optional: attempt autoplay (may be blocked)
    audio.volume = 0.3; // softer background audio
    audio.play().catch(() => {
      console.log("Autoplay blocked. Click 'Play Music' button to start audio.");
    });
  }

});