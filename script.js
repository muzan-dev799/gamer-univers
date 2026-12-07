
// ======================================
// GAMER UNIVERS - JAVASCRIPT PRINCIPAL
// ======================================

// Menu mobile
document.addEventListener("DOMContentLoaded", function () {
  const navigation = document.querySelector("nav");

  if (navigation) {
    navigation.addEventListener("click", function (event) {
      if (event.target.tagName === "A") {
        navigation.classList.remove("menu-ouvert");
      }
    });
  }

  // Animation d'apparition des sections
  const sections = document.querySelectorAll("main section");

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    sections.forEach(function (section) {
      observer.observe(section);
    });
  } else {
    sections.forEach(function (section) {
      section.classList.add("visible");
    });
  }
});

// Message de commande boutique
function contactShop(product) {
  alert(
    "Merci pour ton intérêt pour " + product +
    " ! Les commandes GAMER UNIVERS seront bientôt disponibles."
  );
}
