let rotated = false;
function toggleDropdown() {
  const icon = document.getElementById('dropdown-icon');
  const htmlps = document.getElementsByClassName('htmlps')[0];
  const ddip = document.getElementById('ddip')[0];
  rotated = !rotated;
  if (rotated) {
    icon.classList.add('rotated');
    htmlps.classList.add('smoothfade')
    htmlps.classList.remove('displayed');
    var delayInMilliseconds = 300;
    setTimeout(function () {
      htmlps.classList.add('undisplayed');
    }, delayInMilliseconds);

  } else {
    icon.classList.remove('rotated');
    htmlps.setAttribute('class', 'displayed');
    htmlps.classList.remove('undisplayed');
    htmlps.classList.add('displayed');
    htmlps.classList.add('htmlps');
    setTimeout(function () {
      htmlps.classList.remove('smoothfade');
    }, delayInMilliseconds);
  }
}

function hambd() {
  document.getElementsByClassName('hbdr')[0].classList.toggle("hbgermenumi");
  document.getElementsByClassName('hbdr')[0].classList.toggle("hbgermenumo");
  document.getElementsByClassName('hbgerclosei')[0].classList.toggle("show");
  document.getElementsByClassName('hbgerclosei')[0].classList.toggle("hide");
  document.getElementsByClassName('hbgeropeni')[0].classList.toggle("show");
  document.getElementsByClassName('hbgeropeni')[0].classList.toggle("hide");

}

document.addEventListener("DOMContentLoaded", function () {
  // Get all popup buttons
  const popupButtons = document.querySelectorAll(".popup-button");
  const popupOverlay = document.getElementById("popup-overlay");
  const closeButtons = document.querySelectorAll(".close-popup");

  // Add click event to each button
  popupButtons.forEach((button) => {
    button.addEventListener("click", function () {
      // Get the popup ID from data attribute
      const popupId = this.getAttribute("data-popup-id");
      const popup = document.getElementById(popupId);

      // Close any open popups first
      closeAllPopups();

      // Show the selected popup and overlay
      popup.style.display = "block";
      popupOverlay.style.display = "block";
    });
  });

  // Close popup when clicking close button
  closeButtons.forEach((button) => {
    button.addEventListener("click", function () {
      closeAllPopups();
    });
  });

  // Close popup when clicking outside
  popupOverlay.addEventListener("click", function () {
    closeAllPopups();
  });

  // Function to close all popups
  function closeAllPopups() {
    const popups = document.querySelectorAll(".popup");
    popups.forEach((popup) => {
      popup.style.display = "none";
    });
    popupOverlay.style.display = "none";
  }

  // Close popup when pressing Escape key
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
      closeAllPopups();
    }
  });
});

function hideGoldAchievements() {
  const goldDivs = document.querySelectorAll(".ach-box-gold");
  goldDivs.forEach(div => {
    div.style.display = "none";
  });
}

function hideSilverAchievements() {
  const goldDivs = document.querySelectorAll(".ach-box-silv");
  goldDivs.forEach(div => {
    div.style.display = "none";
  });
}

function hideBronzeAchievements() {
  const goldDivs = document.querySelectorAll(".ach-box-bronze");
  goldDivs.forEach(div => {
    div.style.display = "none";
  });
}

function hideOtherAchievements() {
  const goldDivs = document.querySelectorAll(".ach-box-other");
  goldDivs.forEach(div => {
    div.style.display = "none";
  });
}

function showGoldAchievements() {
  const goldDivs = document.querySelectorAll(".ach-box-gold");
  goldDivs.forEach(div => {
    div.style.display = "flex";
  });
}

function showSilverAchievements() {
  const goldDivs = document.querySelectorAll(".ach-box-silv");
  goldDivs.forEach(div => {
    div.style.display = "flex";
  });
}

function showBronzeAchievements() {
  const goldDivs = document.querySelectorAll(".ach-box-bronze");
  goldDivs.forEach(div => {
    div.style.display = "flex";
  });
}

function showOtherAchievements() {
  const goldDivs = document.querySelectorAll(".ach-box-other");
  goldDivs.forEach(div => {
    div.style.display = "flex";
  });
}

let slideIndex = 1;
showSlides(slideIndex);

// Next/previous controls
function plusSlides(n) {
  showSlides(slideIndex += n);
}

// Thumbnail image controls
function currentSlide(n) {
  showSlides(slideIndex = n);
}

function showSlides(n) {
  let i;
  let slides = document.getElementsByClassName("mySlides");
  let dots = document.getElementsByClassName("dot");
  if (n > slides.length) { slideIndex = 1 }
  if (n < 1) { slideIndex = slides.length }
  for (i = 0; i < slides.length; i++) {
    slides[i].style.display = "none";
  }
  for (i = 0; i < dots.length; i++) {
    dots[i].className = dots[i].className.replace(" active", "");
  }
  slides[slideIndex - 1].style.display = "flex";
  dots[slideIndex - 1].className += " active";
}