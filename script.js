const form = document.getElementById("registrationForm");

const registrationPage =
  document.getElementById("registration");

const videoPage =
  document.getElementById("videoPage");

const paymentPage =
  document.getElementById("paymentPage");

const video =
  document.getElementById("webinarVideo");

const continueBtn =
  document.getElementById("continueBtn");

const videoNote =
  document.getElementById("videoNote");


// ==============================
// REGISTRATION
// ==============================

form.addEventListener("submit", function(event) {

  event.preventDefault();

  const formData = new FormData(form);

  const registrationData =
    Object.fromEntries(formData.entries());

  localStorage.setItem(
    "fta_registration",
    JSON.stringify(registrationData)
  );

  registrationPage.classList.remove("active");

  videoPage.classList.add("active");

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });

});


// ==============================
// VIDEO SECURITY
// ==============================

// Furthest point the viewer has legitimately watched
let watchedUntil = 0;

// Prevent tiny browser timing differences
const tolerance = 0.5;


// Update the furthest watched position
video.addEventListener("timeupdate", function() {

  if (!video.seeking && !video.ended) {

    if (video.currentTime > watchedUntil) {
      watchedUntil = video.currentTime;
    }

  }

});


// Detect attempts to skip forward
video.addEventListener("seeking", function() {

  if (video.ended) {
    return;
  }

  // If user tries to jump ahead
  if (video.currentTime > watchedUntil + tolerance) {

    video.currentTime = watchedUntil;

  }

});


// Also protect against keyboard/browser seeking
video.addEventListener("ratechange", function() {

  // Keep normal playback speed
  if (video.playbackRate !== 1) {
    video.playbackRate = 1;
  }

});


// ==============================
// VIDEO FINISHED
// ==============================

video.addEventListener("ended", function() {

  continueBtn.classList.remove("hidden");

  videoNote.textContent =
    "Video completed. You can continue.";

});


// ==============================
// CONTINUE
// ==============================

continueBtn.addEventListener("click", function() {

  videoPage.classList.remove("active");

  paymentPage.classList.add("active");

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });

});
