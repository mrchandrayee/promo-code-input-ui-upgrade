(() => {
  const validCodes = Object.freeze({ SAVE20: 20 });
  const basicForm = document.getElementById("basic-form");
  const basicInput = document.getElementById("basic-code");
  const basicFeedback = document.getElementById("basic-feedback");

  const premiumForm = document.getElementById("premium-form");
  const premiumInput = document.getElementById("premium-code");
  const clearButton = document.getElementById("clear-code");
  const successMessage = document.getElementById("success-message");
  const premiumFeedback = document.getElementById("premium-feedback");

  function checkCode(rawCode) {
    const code = rawCode.trim().toUpperCase();
    return { code, discount: validCodes[code] || 0 };
  }

  function applyCode(rawCode, feedback, successElement) {
    const result = checkCode(rawCode);
    feedback.textContent = "";
    feedback.className = feedback.className.replace(/\berror\b|\bsuccess\b/g, "").trim();

    if (!result.code) {
      successElement.hidden = true;
      feedback.textContent = "Please enter a promo code.";
      feedback.classList.add("error");
      return false;
    }

    if (!result.discount) {
      successElement.hidden = true;
      feedback.textContent = "Invalid promo code. Try SAVE20.";
      feedback.classList.add("error");
      return false;
    }

    successElement.hidden = false;
    successElement.querySelector("strong").textContent = `${result.discount}% OFF`;
    feedback.textContent = "";
    return true;
  }

  basicForm.addEventListener("submit", event => {
    event.preventDefault();
    const ok = applyCode(basicInput.value, basicFeedback, {
      set hidden(value) { basicFeedback.dataset.success = value ? "hidden" : "shown"; },
      querySelector() { return { textContent: "20% OFF" }; }
    });
    if (ok) {
      basicFeedback.textContent = "✓ Awesome! 20% OFF applied successfully.";
      basicFeedback.classList.add("success");
    }
  });

  function updateClearButton() {
    clearButton.hidden = premiumInput.value.length === 0;
  }

  premiumInput.addEventListener("input", () => {
    updateClearButton();
    successMessage.hidden = true;
    premiumFeedback.textContent = "";
    premiumFeedback.classList.remove("error");
  });

  clearButton.addEventListener("click", () => {
    premiumInput.value = "";
    updateClearButton();
    successMessage.hidden = true;
    premiumFeedback.textContent = "";
    premiumInput.focus();
  });

  premiumForm.addEventListener("submit", event => {
    event.preventDefault();
    const result = checkCode(premiumInput.value);
    if (!result.code || !result.discount) {
      successMessage.hidden = true;
      premiumFeedback.textContent = result.code
        ? "Invalid promo code. Try SAVE20."
        : "Please enter a promo code.";
      premiumFeedback.classList.add("error");
      return;
    }
    premiumFeedback.textContent = "";
    premiumFeedback.classList.remove("error");
    successMessage.hidden = false;
    successMessage.querySelector("strong").textContent = `${result.discount}% OFF`;
  });

  updateClearButton();
})();
