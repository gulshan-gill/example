/* ============ FiggyFresh · interactivity ============ */
(function () {
  "use strict";

  var PRICE_PER_BATCH = 15; // $15 per batch of 10 figs
  var FIGS_PER_BATCH = 10;
  var MAX_BATCHES = 50;

  var qty = 1;

  var minusBtn = document.getElementById("minus");
  var plusBtn = document.getElementById("plus");
  var qtyValue = document.getElementById("qtyValue");
  var figCount = document.getElementById("figCount");
  var totalAmount = document.getElementById("totalAmount");

  function render() {
    qtyValue.textContent = qty;
    figCount.textContent = qty * FIGS_PER_BATCH;
    totalAmount.textContent = "$" + qty * PRICE_PER_BATCH;
    minusBtn.disabled = qty <= 1;
    plusBtn.disabled = qty >= MAX_BATCHES;
  }

  minusBtn.addEventListener("click", function () {
    if (qty > 1) { qty--; render(); }
  });
  plusBtn.addEventListener("click", function () {
    if (qty < MAX_BATCHES) { qty++; render(); }
  });

  render();

  /* ---- order form ---- */
  var form = document.getElementById("orderForm");
  var confirm = document.getElementById("confirm");
  var confirmMsg = document.getElementById("confirmMsg");
  var resetBtn = document.getElementById("resetBtn");

  var required = ["name", "contact", "address"];

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var ok = true;

    required.forEach(function (id) {
      var field = document.getElementById(id);
      if (!field.value.trim()) {
        field.classList.add("invalid");
        ok = false;
      } else {
        field.classList.remove("invalid");
      }
    });

    if (!ok) return;

    var name = document.getElementById("name").value.trim();
    var figs = qty * FIGS_PER_BATCH;
    var total = qty * PRICE_PER_BATCH;

    confirmMsg.textContent =
      "Thanks, " + name + "! We've got you down for " + figs +
      " fresh figs ($" + total + ", free delivery). We'll reach out to confirm your Lower Mainland drop-off. 🍇";

    form.hidden = true;
    document.querySelector(".qty").hidden = true;
    confirm.hidden = false;
    confirm.scrollIntoView({ behavior: "smooth", block: "center" });
  });

  /* clear invalid state as the user types */
  required.forEach(function (id) {
    document.getElementById(id).addEventListener("input", function () {
      this.classList.remove("invalid");
    });
  });

  resetBtn.addEventListener("click", function () {
    form.reset();
    form.hidden = false;
    document.querySelector(".qty").hidden = false;
    confirm.hidden = true;
    qty = 1;
    render();
    form.scrollIntoView({ behavior: "smooth", block: "center" });
  });
})();
