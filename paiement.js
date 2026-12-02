const prices = {
  Essentiel: 49,
  Pro: 99,
  Premium: 199
};

// Colle ici tes liens Stripe réels après leur création.
// Laisse les valeurs vides pour conserver le mode démonstration.
const stripeLinks = {
  Essentiel: "",
  Pro: "",
  Premium: ""
};

const planSelect = document.getElementById("plan");
const summaryPlan = document.getElementById("summary-plan");
const summaryPrice = document.getElementById("summary-price");
const checkoutForm = document.getElementById("checkout-form");
const checkoutMessage = document.getElementById("checkout-message");

function updateSummary() {
  const plan = planSelect.value;
  summaryPlan.textContent = plan;
  summaryPrice.textContent = prices[plan] + " € / mois";
}

planSelect.addEventListener("change", updateSummary);

const params = new URLSearchParams(window.location.search);
const requestedPlan = params.get("plan");

if (requestedPlan && prices[requestedPlan]) {
  planSelect.value = requestedPlan;
}

updateSummary();

checkoutForm.addEventListener("submit", function(event) {
  event.preventDefault();

  const plan = planSelect.value;
  const name = document.getElementById("customer-name").value.trim();
  const email = document.getElementById("customer-email").value.trim();

  if (!name || !email || !document.getElementById("terms").checked) {
    checkoutMessage.textContent = "Veuillez compléter les informations demandées.";
    return;
  }

  const paymentLink = stripeLinks[plan];

  if (paymentLink) {
    // Stripe héberge la page de paiement sécurisée.
    window.location.href = paymentLink;
  } else {
    checkoutMessage.textContent =
      "Mode démonstration : aucun paiement n'a été effectué. Le pack " +
      plan + " est sélectionné. Configurez son lien Stripe pour activer le paiement réel.";
  }
});

// Animation du récapitulatif
const summaryCard = document.querySelector(".summary-card");

planSelect.addEventListener("change", () => {
  summaryCard.animate(
    [
      { opacity: 0.6, transform: "translateY(5px)" },
      { opacity: 1, transform: "translateY(0)" }
    ],
    { duration: 300, easing: "ease-out" }
  );
});


// Sélection automatique de l'abonnement depuis la section Tarifs
document.addEventListener("DOMContentLoaded", () => {
  const params = new URLSearchParams(window.location.search);
  const requestedPlan = params.get("plan");

  if (!requestedPlan) return;

  const select = document.querySelector(
    "#plan, #planSelect, select[name='plan'], select"
  );

  if (!select) return;

  const normalize = value =>
    value.normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()
      .replace(/[^a-z]/g, "");

  const wanted = normalize(requestedPlan);

  const option = Array.from(select.options).find(opt =>
    normalize(opt.value) === wanted ||
    normalize(opt.textContent).includes(wanted)
  );

  if (option) {
    select.value = option.value;
    select.dispatchEvent(new Event("change", { bubbles: true }));
  }
});
