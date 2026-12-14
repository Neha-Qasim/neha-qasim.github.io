
// Mobile Navigation

const menuBtn = document.getElementById("menuBtn");
const navigation = document.getElementById("navigation");
const navLinks = document.querySelectorAll(".nav-link");

menuBtn.addEventListener("click", function () {
    navigation.classList.toggle("show");
});

// Close menu after clicking a navigation link

navLinks.forEach(function (link) {

    link.addEventListener("click", function () {

        navigation.classList.remove("show");

        navLinks.forEach(function (item) {
            item.classList.remove("active");
        });

        link.classList.add("active");

    });

});

// Highlight navigation link according to visible section

const sections = document.querySelectorAll("main section");

window.addEventListener("scroll", function () {

    let currentSection = "";

    sections.forEach(function (section) {

        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;

        if (window.scrollY >= sectionTop - 150) {
            currentSection = section.getAttribute("id");
        }

    });

    navLinks.forEach(function (link) {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + currentSection) {
            link.classList.add("active");
        }

    });

});

// Automatically update footer year

document.getElementById("year").textContent = new Date().getFullYear();
