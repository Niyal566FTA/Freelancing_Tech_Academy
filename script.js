// ==============================
// GET ELEMENTS
// ==============================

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

  // Collect registration information
  const formData =
    new FormData(form);

  const registrationData =
    Object.fromEntries(formData.entries());


  // Save information in browser
  localStorage.setItem(
    "fta_registration",
    JSON.stringify(registrationData)
  );


  // Hide registration page
  registrationPage.classList.remove("active");


  // Show video page
  videoPage.classList.add("active");


  // Scroll to top
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });

});


// ==============================
// VIDEO COMPLETED
// ==============================

video.addEventListener("ended", function() {

  // Show Continue button
  continueBtn.classList.remove("hidden");

  // Change message
  videoNote.textContent =
    "Video completed. You can continue.";

});


// ==============================
// CONTINUE BUTTON
// ==============================

continueBtn.addEventListener("click", function() {

  // Hide video page
  videoPage.classList.remove("active");

  // Show payment page
  paymentPage.classList.add("active");

  // Scroll to top
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });

});


// ==============================
// PREVENT NORMAL VIDEO SEEKING
// ==============================

let lastVideoTime = 0;


// Remember the furthest point reached
video.addEventListener("timeupdate", function() {

  if (!video.ended) {

    lastVideoTime =
      video.currentTime;

  }

});


// If someone tries to move backwards,
// return them to the furthest point reached.
video.addEventListener("seeking", function() {

  if (!video.ended) {

    if (video.currentTime < lastVideoTime) {

      video.currentTime =
        lastVideoTime;

    }

  }

});
