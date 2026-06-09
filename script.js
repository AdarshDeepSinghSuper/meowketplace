const sellerPhone = "916393409352";
const welcomeMessage = "Hi, I saw your Meowketplace listing and I am interested.";

const items = [
  { name: "65L Cooler", price: 9000, sold: true, condition: "Like new", category: "Appliances", description: "Crompton Optimus 65, used for only one season.", images: ["images/65l cooler.jpeg"] },
  { name: "100L Cooler", price: 9300, sold: true, condition: "Like new", category: "Appliances", description: "Crompton Optimus 100, spacious and clean.", images: ["images/100l cooler.jpeg"] },
  { name: "Fridge", price: 12500, sold: true, condition: "New", category: "Appliances", description: "Samsung Inverter 183L 3-Star, under warranty.", images: ["images/frigde.jpeg"] },
  { name: "Washing Machine", price: 2000, condition: "Good", category: "Appliances", description: "Onida 6.5kg washer, durable and working well.", images: ["images/washing machine.jpeg"] },
  { name: "Big Bed", price: 2500, sold: true, condition: "Good", category: "Furniture", description: "6 ft by 4 ft bed in good condition.", images: ["images/big bed.jpeg"] },
  { name: "Small Bed", price: 1700, sold: true, condition: "Good", category: "Furniture", description: "6 ft by 3 ft bed, simple and sturdy.", images: ["images/bed small.jpeg"] },
  { name: "Bed Box Set", price: 8000, condition: "Good", category: "Furniture", description: "Diwan bed box with mattress, made from Sheesham wood and plywood.", images: ["images/bed box cover.jpeg", "images/bed box room view.jpeg", "images/bed box 1.jpeg", "images/bed box 2.jpeg"] },
  { name: "Computer Table", price: 1800, sold: true, condition: "Good", category: "Furniture", description: "4 ft by 2 ft computer table for a compact setup.", images: ["images/table.jpeg"] },
  { name: "Folding Table", price: 500, sold: true, condition: "Good", category: "Furniture", description: "3 ft by 2 ft folding table, easy to store.", images: ["images/folding table.jpeg"] },
  { name: "Gas Stove", price: 1200, condition: "Good", category: "Kitchen", description: "2-burner glass top gas stove.", images: ["images/gas stove.jpeg"] },
  { name: "Bed Table", price: 300, sold: true, condition: "Like new", category: "Kitchen", description: "Study or laptop bed table with cup holder.", images: ["images/bed table.jpeg"] },
  { name: "Cloth Stand", price: 900, sold: true, condition: "Good", category: "Storage", description: "Large sturdy cloth stand with heavy quality build.", images: ["images/cloth stand.jpeg"] },
  { name: "Majesty Palm Plant", price: 600, condition: "Good", category: "Plants", description: "Majesty palm with a 12 inch pot.", images: ["images/palm plant.jpeg", "images/palm and spider 2.jpeg"] },
  { name: "Spider Plant", price: 500, condition: "Good", category: "Plants", description: "Spider plant with a wide decorative pot.", images: ["images/spider plant.jpeg", "images/palm and spider 2.jpeg"] },
  { name: "Mystery Plant", price: 400, condition: "Good", category: "Plants", description: "Healthy mystery plant in an 11 inch pot.", images: ["images/some plant 2.jpeg", "images/some plant.jpeg"] }
];

const pets = [
  { image: "images/cat-1.jpg", quote: "This feature chased a laser pointer and forgot to come back." },
  { image: "images/cat-2.jpg", quote: "The button works emotionally, not technically." },
  { image: "images/cat-3.jpg", quote: "A cat reviewed this feature and marked it: needs more snacks." },
  { image: "images/cat-4.jpg", quote: "This corner of the website is still under a tiny blanket." },
  { image: "images/dog-1.jpg", quote: "The dog says this feature is almost ready, after one more nap." }
];

let currentImages = [];
let currentImageIndex = 0;

const itemsGrid = document.querySelector("#itemsGrid");
const itemCount = document.querySelector("#itemCount");
const petDialog = document.querySelector("#petDialog");
const petDialogImage = document.querySelector("#petDialogImage");
const petDialogQuote = document.querySelector("#petDialogQuote");
const imageDialog = document.querySelector("#imageDialog");
const fullImage = document.querySelector("#fullImage");
const imageCaption = document.querySelector("#imageCaption");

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

function renderItems() {
  const soldCount = items.filter((item) => item.sold).length;
  const displayItems = [...items].sort((a, b) => Number(a.sold) - Number(b.sold));

  itemCount.textContent = `${items.length - soldCount} available · ${soldCount} sold`;
  itemsGrid.innerHTML = displayItems.map((item) => {
    const index = items.indexOf(item);
    return `
    <article class="item-card${item.sold ? " sold" : ""}">
      <div class="photo-wrap">
        <button class="item-photo" data-image-index="${index}" aria-label="Open ${item.name} photos">
          <img src="${item.images[0]}" alt="${item.name}" loading="lazy">
        </button>
        ${item.images.length > 1 ? `<span class="photo-count">${item.images.length} photos</span>` : ""}
        ${item.sold ? `<span class="sold-badge">Sold</span>` : ""}
      </div>
      <div class="item-body">
        <div class="item-topline">
          <h3>${item.name}</h3>
          <span class="price${item.sold ? " sold-price" : ""}">${money(item.price)}</span>
        </div>
        <p class="item-description">${item.description}</p>
        <div class="item-meta">
          <span class="chip">${item.condition}</span>
          <span class="chip">${item.category}</span>
        </div>
        ${item.sold ? `<span class="contact-link sold-contact">Sold</span>` : `<a class="contact-link" href="${whatsappUrl(item.name)}" target="_blank" rel="noopener">Contact seller</a>`}
      </div>
    </article>
    `;
  }).join("");
}

function setView(viewName) {
  document.querySelectorAll(".tab-button").forEach((button) => {
    button.classList.toggle("active", button.dataset.view === viewName);
  });
  document.querySelector("#stuffView").classList.toggle("active", viewName === "stuff");
  document.querySelector("#projectsView").classList.toggle("active", viewName === "projects");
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
}

function openImages(itemIndex) {
  const item = items[itemIndex];
  currentImages = item.images.map((src) => ({ src, name: item.name }));
  currentImageIndex = 0;
  showImage();
  imageDialog.showModal();
}

function moveImage(direction) {
  if (!currentImages.length) return;
  currentImageIndex = (currentImageIndex + direction + currentImages.length) % currentImages.length;
  showImage();
}

document.addEventListener("click", (event) => {
  const tab = event.target.closest("[data-view]");
  if (tab) setView(tab.dataset.view);

  const photoButton = event.target.closest("[data-image-index]");
  if (photoButton) openImages(Number(photoButton.dataset.imageIndex));

  const promptButton = event.target.closest("[data-pet-prompt]");
  if (promptButton) showPetPrompt(promptButton.dataset.petPrompt);

  if (event.target.closest("[data-close-dialog]")) petDialog.close();
  if (event.target.closest("[data-close-image]")) imageDialog.close();
  if (event.target.closest("[data-prev-image]")) moveImage(-1);
  if (event.target.closest("[data-next-image]")) moveImage(1);
});

document.addEventListener("keydown", (event) => {
  if (!imageDialog.open) return;
  if (event.key === "ArrowLeft") moveImage(-1);
  if (event.key === "ArrowRight") moveImage(1);
});

renderItems();



