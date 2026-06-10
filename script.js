const sellerPhone = "916393409352";
const welcomeMessage = "Hi, I saw your Meowketplace listing and I am interested.";

const pets = [
  { image: "images/cat-1.jpg", quote: "This feature chased a laser pointer and forgot to come back." },
  { image: "images/cat-2.jpg", quote: "The button works emotionally, not technically." },
  { image: "images/cat-3.jpg", quote: "A cat reviewed this feature and marked it: needs more snacks." },
  { image: "images/cat-4.jpg", quote: "This corner of the website is still under a tiny blanket." },
  { image: "images/dog-1.jpg", quote: "The dog says this feature is almost ready, after one more nap." }
];

let currentImages = [];
let currentImageIndex = 0;
let touchStartX = 0;

const availableGrid = document.querySelector("#availableGrid");
const soldGrid = document.querySelector("#soldGrid");
const itemCount = document.querySelector("#itemCount");
const soldCount = document.querySelector("#soldCount");
const soldSection = document.querySelector("#soldSection");
const emptyAvailable = document.querySelector("#emptyAvailable");
const categoryFilter = document.querySelector("#categoryFilter");
const sortSelect = document.querySelector("#sortSelect");
const petDialog = document.querySelector("#petDialog");
const petDialogImage = document.querySelector("#petDialogImage");
const petDialogQuote = document.querySelector("#petDialogQuote");
const imageDialog = document.querySelector("#imageDialog");
const fullImage = document.querySelector("#fullImage");
const imageCaption = document.querySelector("#imageCaption");
const imageDots = document.querySelector("#imageDots");
const imageNavButtons = document.querySelectorAll(".image-nav");

function money(value) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0
  }).format(value);
}

function whatsappUrl(itemName) {
  const text = `${welcomeMessage} Item: ${itemName}`;
  return `https://wa.me/${sellerPhone}?text=${encodeURIComponent(text)}`;
}

function cardMarkup(item) {
  const originalIndex = items.indexOf(item);
  return `
    <article class="item-card${item.sold ? " sold" : ""}">
      <div class="photo-wrap">
        <button class="item-photo" data-image-index="${originalIndex}" aria-label="Open ${item.name} photos">
          <img src="${item.images[0]}" alt="${item.name}" loading="lazy" decoding="async">
        </button>
        ${item.images.length > 1 ? `
          <span class="card-photo-dots" aria-label="${item.images.length} photos">
            ${item.images.map(() => `<span></span>`).join("")}
          </span>
        ` : ""}
        ${item.sold ? `<span class="sold-badge">Sold</span>` : ""}
      </div>
      <div class="item-body">
        <div class="item-topline">
          <h4>${item.name}</h4>
          <span class="price${item.sold ? " sold-price" : ""}">${money(item.price)}</span>
        </div>
        <p class="item-description">${item.description}</p>
        <div class="item-meta">
          <span class="chip">${item.condition}</span>
          <span class="chip">${item.category}</span>
        </div>
        ${item.sold ? `<span class="contact-link sold-contact">Sold</span>` : `<a class="contact-link" href="${whatsappUrl(item.name)}" target="_blank" rel="noopener">Contact seller on WhatsApp</a>`}
      </div>
    </article>`;
}

function sortItems(list) {
  const sorted = [...list];
  if (sortSelect.value === "price-low") sorted.sort((a, b) => a.price - b.price);
  if (sortSelect.value === "price-high") sorted.sort((a, b) => b.price - a.price);
  if (sortSelect.value === "name") sorted.sort((a, b) => a.name.localeCompare(b.name));
  return sorted;
}

function renderItems() {
  const category = categoryFilter.value;
  const filtered = items.filter((item) => category === "All" || item.category === category);
  const available = sortItems(filtered.filter((item) => !item.sold));
  const sold = sortItems(filtered.filter((item) => item.sold));

  availableGrid.innerHTML = available.map(cardMarkup).join("");
  soldGrid.innerHTML = sold.map(cardMarkup).join("");
  emptyAvailable.hidden = available.length > 0;
  soldSection.hidden = sold.length === 0;
  soldCount.textContent = `${sold.length} item${sold.length === 1 ? "" : "s"}`;
  itemCount.textContent = `${available.length} available`;
}

function populateCategories() {
  const categories = [...new Set(items.map((item) => item.category))].sort();
  categoryFilter.insertAdjacentHTML("beforeend", categories.map((category) => `<option value="${category}">${category}</option>`).join(""));
}

function showPetPrompt(customQuote) {
  const pet = pets[Math.floor(Math.random() * pets.length)];
  petDialogImage.src = pet.image;
  petDialogQuote.textContent = customQuote || pet.quote;
  petDialog.showModal();
}

function showImage() {
  const item = currentImages[currentImageIndex];
  fullImage.src = item.src;
  fullImage.alt = item.name;
  imageCaption.textContent = `${item.name} (${currentImageIndex + 1}/${currentImages.length})`;
  imageNavButtons.forEach((button) => { button.hidden = currentImages.length < 2; });
  imageDots.hidden = currentImages.length < 2;
  imageDots.innerHTML = currentImages.map((image, index) => `
    <button
      class="image-dot${index === currentImageIndex ? " active" : ""}"
      data-image-dot="${index}"
      aria-label="Show photo ${index + 1}"
      aria-current="${index === currentImageIndex ? "true" : "false"}"
    ></button>
  `).join("");
}

function openImages(itemIndex) {
  const item = items[itemIndex];
  currentImages = item.images.map((src) => ({ src, name: item.name }));
  currentImageIndex = 0;
  showImage();
  imageDialog.showModal();
}

function moveImage(direction) {
  if (currentImages.length < 2) return;
  currentImageIndex = (currentImageIndex + direction + currentImages.length) % currentImages.length;
  showImage();
}

document.addEventListener("click", (event) => {
  const photoButton = event.target.closest("[data-image-index]");
  if (photoButton) openImages(Number(photoButton.dataset.imageIndex));

  const promptButton = event.target.closest("[data-pet-prompt]");
  if (promptButton) showPetPrompt(promptButton.dataset.petPrompt);

  const imageDot = event.target.closest("[data-image-dot]");
  if (imageDot) {
    currentImageIndex = Number(imageDot.dataset.imageDot);
    showImage();
  }

  if (event.target.closest("[data-close-dialog]")) petDialog.close();
  if (event.target.closest("[data-close-image]")) imageDialog.close();
  if (event.target.closest("[data-prev-image]")) moveImage(-1);
  if (event.target.closest("[data-next-image]")) moveImage(1);

  if (event.target === imageDialog) imageDialog.close();
  if (event.target === petDialog) petDialog.close();
});

document.addEventListener("keydown", (event) => {
  if (!imageDialog.open) return;
  if (event.key === "ArrowLeft") moveImage(-1);
  if (event.key === "ArrowRight") moveImage(1);
});

imageDialog.addEventListener("touchstart", (event) => {
  touchStartX = event.changedTouches[0].clientX;
}, { passive: true });

imageDialog.addEventListener("touchend", (event) => {
  const distance = event.changedTouches[0].clientX - touchStartX;
  if (Math.abs(distance) > 45) moveImage(distance > 0 ? -1 : 1);
}, { passive: true });

categoryFilter.addEventListener("change", renderItems);
sortSelect.addEventListener("change", renderItems);

populateCategories();
renderItems();
