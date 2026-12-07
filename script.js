
const donationNumber = "789114246";

function contactShop(product) {
  alert(
    "Merci pour ton intérêt pour " + product +
    " ! Les commandes seront bientôt disponibles."
  );
}

function showDonationInfo() {
  const card = document.querySelector(".donation-card");
  if (!card) return;

  let panel = document.getElementById("donation-details");

  if (panel) {
    panel.hidden = !panel.hidden;
    return;
  }

  const style = document.createElement("style");
  style.textContent = `
    #donation-details {
      margin-top: 20px;
      padding: 20px;
      border-radius: 14px;
      background: #ffffff;
      color: #17452b;
      text-align: center;
    }
    #donation-details .payment-method {
      margin: 12px 0;
      padding: 14px;
      border: 1px solid #d6eadc;
      border-radius: 10px;
    }
    #donation-details button {
      margin-top: 10px;
      padding: 10px 16px;
      border: 0;
      border-radius: 8px;
      background: #087a3d;
      color: white;
      font-weight: bold;
      cursor: pointer;
    }
    #donation-details .copy-message {
      margin-top: 10px;
      font-size: 14px;
    }
  `;
  document.head.appendChild(style);

  panel = document.createElement("div");
  panel.id = "donation-details";

  panel.innerHTML = `
    <h3>❤️ Merci de soutenir GAMER UNIVERS !</h3>
    <p>Choisis ton moyen de transfert et le montant que tu souhaites offrir.</p>

    <div class="payment-method">
      <strong>WAVE</strong>
      <p class="donation-number">${donationNumber}</p>
    </div>

    <div class="payment-method">
      <strong>ORANGE MONEY</strong>
      <p class="donation-number">${donationNumber}</p>
    </div>

    <button type="button" id="copy-donation-number">
      Copier le numéro
    </button>

    <p class="copy-message" id="copy-message">
      Après avoir copié le numéro, ouvre ton application de paiement.
      Choisis librement le montant de ton don.
    </p>
  `;

  card.appendChild(panel);

  document.getElementById("copy-donation-number").addEventListener("click", async function () {
    const message = document.getElementById("copy-message");

    try {
      await navigator.clipboard.writeText(donationNumber);
      message.textContent = "Numéro copié ! Merci pour ton soutien ❤️";
    } catch (error) {
      const field = document.createElement("textarea");
      field.value = donationNumber;
      document.body.appendChild(field);
      field.select();

      const copied = document.execCommand("copy");
      field.remove();

      message.textContent = copied
        ? "Numéro copié ! Merci pour ton soutien ❤️"
        : "Copie manuellement le numéro affiché.";
    }
  });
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
