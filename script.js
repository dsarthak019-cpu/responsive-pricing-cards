
// Get toggle buttons
const monthlyBtn = document.getElementById("monthly-btn");
const yearlyBtn = document.getElementById("yearly-btn");

// Get all price elements and labels
const prices = document.querySelectorAll(".price");
const labels = document.querySelectorAll(".price-label");

// Monthly pricing
function showMonthly() {

    monthlyBtn.classList.add("active");
    yearlyBtn.classList.remove("active");

    monthlyBtn.setAttribute("aria-pressed", "true");
    yearlyBtn.setAttribute("aria-pressed", "false");

    prices.forEach(function(price) {
        price.textContent = "₹" + price.dataset.monthly;
    });

    labels.forEach(function(label) {
        label.textContent = "per month";
    });
}

// Yearly pricing
function showYearly() {

    yearlyBtn.classList.add("active");
    monthlyBtn.classList.remove("active");

    yearlyBtn.setAttribute("aria-pressed", "true");
    monthlyBtn.setAttribute("aria-pressed", "false");

    prices.forEach(function(price) {
        price.textContent = "₹" + price.dataset.yearly;
    });

    labels.forEach(function(label) {
        label.textContent = "per year";
    });
}

// Button click events
monthlyBtn.addEventListener("click", showMonthly);
yearlyBtn.addEventListener("click", showYearly);
