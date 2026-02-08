// main.js
import ExternalServices from './ExternalServices.mjs';
import CategoryManager from './CategoryManager.mjs';
import { loadHeaderFooter } from './utils.mjs';

loadHeaderFooter();

// Initialize category manager
const dataSource = new ExternalServices();
const categoryManager = new CategoryManager(dataSource);

// Make filterByCategory available globally for onclick handlers
window.filterByCategory = async (category) => await categoryManager.filterByCategory(category);

// Initialize the page
categoryManager.initialize();

const form = document.querySelector("#newsletter-form");
const message = document.querySelector("#newsletter-message");

if (form) {
  form.addEventListener("submit", (e) => {
    e.preventDefault();

    message.textContent = "Thanks for subscribing!";
    message.style.color = "green";
    form.reset();
  });
}

const registerBtn = document.querySelector("#register-btn");

if (registerBtn) {
  registerBtn.addEventListener("click", () => {
  alert("Registration coming soon! 🚀");
  });
}


