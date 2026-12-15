const menu = {
  share: {
    label: "TO SHARE",
    description: "Best experienced across the table.",
    items: [
      ["Mezze board", "Hummus, baba ganoush, falafel, labneh and warm pita.", "₹945"],
      ["Tandoori platter", "A smoky mix of house favourites from the clay oven.", "₹1,195"],
      ["Soft shell tacos", "Two hands, a little crunch, plenty of flavour.", "₹595"],
      ["Loaded nachos", "Salsa, beans, cheese and a welcome amount of guacamole.", "₹699"]
    ]
  },
  mains: {
    label: "BIG PLATES",
    description: "Go on — make a meal of it.",
    items: [
      ["Sadda Punjab pizza", "Tandoori-spiced comfort on a crisp, hand-tossed base.", "₹795"],
      ["Immigrant club", "A towering, all-day answer to a sandwich craving.", "₹625"],
      ["Tahini herb chicken bowl", "Herbs, bright greens and a little Mediterranean warmth.", "₹725"],
      ["Penne in vodka sauce", "Creamy, tomato-rich and unequivocally worth the forkful.", "₹645"]
    ]
  },
  sips: {
    label: "SIPS",
    description: "Travel well, one glass at a time.",
    items: [
      ["Lavender lassi", "Greek yoghurt, cardamom, lemon, lavender and vodka.", "₹845"],
      ["Smoked Seoul", "A smoky, spice-led take on an old favourite.", "₹995"],
      ["Gir", "Basil, jalapeño, cucumber, lime, honey and soju.", "₹1,095"],
      ["Moroccan mint iced tea", "Fresh, aromatic and made for long conversations.", "₹395"]
    ]
  },
  sweet: {
    label: "SOMETHING SWEET",
    description: "The final stamp in your passport.",
    items: [
      ["Tiramisu", "A classic worth saving room for.", "₹425"],
      ["Chocolate brownie", "Warm, indulgent, and best with something cold.", "₹395"],
      ["Crème brûlée", "A crackling top and a softly set centre.", "₹425"],
      ["Seasonal cheesecake", "Ask the team what is making the journey today.", "₹425"]
    ]
  }
};

const itemsRoot = document.querySelector("#menu-items");
const menuKicker = document.querySelector("#menu-kicker");
const menuDescription = document.querySelector("#menu-description");
function showMenu(key) {
  const category = menu[key];
  menuKicker.textContent = category.label;
  menuDescription.textContent = category.description;
  itemsRoot.innerHTML = category.items.map(([name, description, price], index) => `
    <article class="menu-item" style="animation-delay: ${index * 55}ms">
      <h3>${name}</h3><p>${description}</p><b>${price}</b>
    </article>`).join("");
}
document.querySelectorAll(".menu-tab").forEach((tab) => {
  tab.addEventListener("click", () => {
    document.querySelectorAll(".menu-tab").forEach((item) => {
      item.classList.toggle("is-active", item === tab);
      item.setAttribute("aria-selected", item === tab ? "true" : "false");
    });
    showMenu(tab.dataset.menu);
  });
});
showMenu("share");

const dialog = document.querySelector(".booking-modal");
document.querySelectorAll("[data-booking]").forEach((button) => {
  button.addEventListener("click", () => dialog.showModal());
});
dialog.querySelector(".modal-close").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", (event) => {
  if (event.target === dialog) dialog.close();
});

const toggle = document.querySelector(".nav-toggle");
const nav = document.querySelector(".site-nav");
toggle.addEventListener("click", () => {
  const open = nav.classList.toggle("is-open");
  toggle.setAttribute("aria-expanded", open);
  toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
});
nav.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => nav.classList.remove("is-open")));
document.querySelector("#year").textContent = new Date().getFullYear();
