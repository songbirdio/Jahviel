

const section = document.querySelector(".media-section");
const video = section.querySelector(".bg-video");

let hasPlayed = false;
const PLAY_DURATION = 4; // 👈 seconds you want the video to stay

const observer = new IntersectionObserver(
  ([entry]) => {
    if (entry.isIntersecting && !hasPlayed) {
      hasPlayed = true;
      video.play();

      // Force switch after X seconds
      setTimeout(() => {
        section.classList.add("video-ended");
        video.pause();
      }, PLAY_DURATION * 1000);
    }
  },
  { threshold: 0.6 }
);

observer.observe(section);


// When video ends → swap to image permanently
video.addEventListener("ended", () => {
  section.classList.add("video-ended");
  video.pause();
});




// ✅ MOBILE MENU TOGGLE - FIXED FOR ANDROID
      const hamburger = document.querySelector(".hamburger");
      const navMenu = document.querySelector(".nav-menu");

      hamburger.addEventListener("click", () => {
        hamburger.classList.toggle("active");
        navMenu.classList.toggle("active");
      });

      // Close menu when clicking on a link (mobile)
      document.querySelectorAll(".nav-menu a").forEach((link) => {
        link.addEventListener("click", () => {
          hamburger.classList.remove("active");
          navMenu.classList.remove("active");
        });
      });

      document.addEventListener("DOMContentLoaded", () => {
        const aboutText = document.querySelector(".about-text");

        const observer = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                observer.unobserve(entry.target);
              }
            });
          },
          { threshold: 0.2 }
        );

        observer.observe(aboutText);
      });


// Select the button
function goToProducts() {
    // Show a confirmation prompt
    let userResponse = confirm("Welcome");

    // If user clicks "OK" (accept), go to Sankwins website
    if (userResponse) {
        window.location.href = "https://www.sankwins.com/";
    }
    // If user clicks "Cancel" (deny), stay on the current page
}

