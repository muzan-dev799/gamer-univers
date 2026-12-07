
const donationNumber = "789114246";

function contactShop(product) {
  alert(
    "Merci pour ton intérêt pour " + product +
    " ! Les commandes seront bientôt disponibles."
  );
}

function showDonationInfo() {
  const message =
    "❤️ MERCI DE SOUTENIR GAMER UNIVERS !\n\n" +
    "Tu peux choisir ton moyen de transfert :\n\n" +
    "WAVE : " + donationNumber + "\n" +
    "ORANGE MONEY : " + donationNumber + "\n\n" +
    "Choisis librement le montant de ton don.\n" +
    "Après le transfert, merci pour ton soutien !";

  alert(message);
}

document.addEventListener("DOMContentLoaded", function () {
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
  }
});
