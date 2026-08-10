// Welcome message in the browser console

console.log("Welcome to Deem's Personal Website!");


// Update the footer year automatically

const footerText = document.querySelector("footer p");

const currentYear = new Date().getFullYear();

footerText.textContent = `© ${currentYear} Deem. All rights reserved.`;


// Smooth navigation

const navigationLinks = document.querySelectorAll("nav a");

navigationLinks.forEach(function (link) {

    link.addEventListener("click", function () {

        console.log("You selected: " + link.textContent);

    });

});