const donationNumber = "789114246";

function contactShop(product) {
  alert("Merci pour ton intérêt pour " + product +
    " ! Les commandes seront bientôt disponibles.");
}

function showDonationInfo() {
  let panel = document.getElementById("donation-panel");

  if (!panel) {
    panel = document.createElement("div");
    panel.id = "donation-panel";

    panel.style.cssText = `
      position:fixed;
      inset:0;
      z-index:9999;
      background:rgba(0,0,0,0.75);
      display:flex;
      align-items:center;
      justify-content:center;
      padding:20px;
    `;

    panel.innerHTML = `
      <div style="
        background:white;
        color:#173b28;
        width:100%;
        max-width:380px;
        padding:28px;
        border-radius:18px;
        text-align:center;
        font-family:Arial,sans-serif;
      ">
        <h2 style="color:#168044;">❤️ Soutenir GAMER UNIVERS</h2>
        <p>Choisis ton application et effectue librement le transfert.</p>

        <div style="
          background:#e9f8ee;
          padding:15px;
          border-radius:12px;
          margin:18px 0;
        ">
          <h3>WAVE</h3>
          <p style="font-size:22px;font-weight:bold;">${donationNumber}</p>
          <h3>ORANGE MONEY</h3>
          <p style="font-size:22px;font-weight:bold;">${donationNumber}</p>
          <button id="copy-donation-number" style="
            background:#168044;
            color:white;
            border:0;
            padding:12px 20px;
            border-radius:8px;
            font-weight:bold;
            cursor:pointer;
          ">Copier le numéro</button>
        </div>

        <p>Tu choisis le montant que tu souhaites offrir.</p>
        <p style="font-size:13px;">Merci pour ton soutien ! 💚</p>

        <button id="close-donation" style="
          background:#173b28;
          color:white;
          border:0;
          padding:12px 25px;
          border-radius:8px;
          cursor:pointer;
        ">Fermer</button>
      </div>
    `;

    document.body.appendChild(panel);

    document.getElementById("close-donation").onclick = function () {
      panel.remove();
    };

    document.getElementById("copy-donation-number").onclick = async function () {
      try {
        await navigator.clipboard.writeText(donationNumber);
        this.textContent = "Numéro copié !";
      } catch (error) {
        alert("Copie impossible. Voici le numéro : " + donationNumber);
      }
    };

    panel.addEventListener("click", function (event) {
      if (event.target === panel) {
        panel.remove();
      }
    });
  }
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
