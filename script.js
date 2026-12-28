const products = {
  original: "The Coca-Cola you know, with its familiar cola flavor and a bubbly finish. Serve it chilled or pour it over ice.",
  zero: "A Coca-Cola with zero sugar, unmistakable fizz, and a bold cola finish.",
  diet: "A light, crisp cola with its own flavor. Look for the silver can.",
};

const dialog = document.querySelector(".product-dialog");
const productTitle = document.querySelector("#product-title");
const productImage = document.querySelector("#product-image");
const productDescription = document.querySelector("#product-description");

document.querySelectorAll("[data-product]").forEach((button) => {
  button.addEventListener("click", () => {
    const card = button.closest(".card");
    const cardImage = card.querySelector("img");

    productTitle.textContent = card.querySelector("h3").textContent;
    productImage.src = cardImage.src;
    productImage.alt = cardImage.alt;
    productDescription.textContent = products[button.dataset.product];
    dialog.showModal();
  });
});
