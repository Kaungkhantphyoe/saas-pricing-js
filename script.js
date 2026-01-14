const slider = document.getElementById("price-slider");
const priceDisplay = document.getElementById("price-display");
const viewDisplay = document.getElementById("view-count");
const billingToggle = document.getElementById("billing-toggle");
const toggleCircle = document.getElementById("toggle-circle");

let isYearly = false;

const pricingData = [
  { views: "10K", price: 8 },
  { views: "50K", price: 12 },
  { views: "100K", price: 16 },
  { views: "500K", price: 24 },
  { views: "1M", price: 36 },
];

function updatePrice() {
  const index = slider.value;
  let finalPrice = pricingData[index].price;

  if (isYearly) {
    finalPrice = finalPrice * 0.75; // 25% discount
  }

  viewDisplay.innerText = `${pricingData[index].views} PAGEVIEWS`;
  priceDisplay.innerText = `${finalPrice.toFixed(2)}`;

  // Dynamic slider track color
  const percentage = (index / slider.max) * 100;
  slider.style.background = `linear-gradient(to right, #6366f1 ${percentage}%, #e2e8f0 ${percentage}%)`;
}

slider.addEventListener("input", updatePrice);

billingToggle.addEventListener("click", () => {
  isYearly = !isYearly;

  // Toggle UI State
  billingToggle.classList.toggle("active");

  if (isYearly) {
    toggleCircle.style.transform = "translateX(24px)";
  } else {
    toggleCircle.style.transform = "translateX(0px)";
  }

  updatePrice();
});

// Initial call
updatePrice();
