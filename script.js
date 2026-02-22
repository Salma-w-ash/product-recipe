/* ===== GALLERY ===== */
const mainImage = document.getElementById("mainImage");
const thumbButtons = document.querySelectorAll(".thumb");
let currentIndex = 0;
const srcs = Array.from(thumbButtons).map((btn) => btn.dataset.src);

function setImage(index) {
  currentIndex = (index + srcs.length) % srcs.length;
  mainImage.style.opacity = "0";
  setTimeout(() => {
    mainImage.src = srcs[currentIndex];
    mainImage.style.opacity = "1";
  }, 200);
  thumbButtons.forEach((btn, i) =>
    btn.classList.toggle("active", i === currentIndex),
  );
}

thumbButtons.forEach((btn, i) => {
  btn.addEventListener("click", () => setImage(i));
});

document
  .getElementById("prevBtn")
  .addEventListener("click", () => setImage(currentIndex - 1));
document
  .getElementById("nextBtn")
  .addEventListener("click", () => setImage(currentIndex + 1));

// Keyboard navigation
document.addEventListener("keydown", (e) => {
  if (e.key === "ArrowLeft") setImage(currentIndex - 1);
  if (e.key === "ArrowRight") setImage(currentIndex + 1);
});

// Touch/swipe support
let touchStartX = 0;
const mainWrap = document.querySelector(".main-image-wrap");
mainWrap.addEventListener("touchstart", (e) => {
  touchStartX = e.touches[0].clientX;
});
mainWrap.addEventListener("touchend", (e) => {
  const diff = touchStartX - e.changedTouches[0].clientX;
  if (Math.abs(diff) > 40)
    setImage(diff > 0 ? currentIndex + 1 : currentIndex - 1);
});

/* ===== TABS ===== */
const tabs = document.querySelectorAll(".tab");
const tabContents = {
  ingredients: document.getElementById("tab-ingredients"),
  ways: document.getElementById("tab-ways"),
};

tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    tabs.forEach((t) => t.classList.remove("active"));
    tab.classList.add("active");
    Object.keys(tabContents).forEach((key) => {
      tabContents[key].classList.toggle("hidden", key !== tab.dataset.tab);
    });
  });
});

/* ===== QUANTITY & ADD TO BAG ===== */
let qty = 1;
const qtyDisplay = document.getElementById("qtyDisplay");
const decreaseBtn = document.getElementById("decreaseQty");
const increaseBtn = document.getElementById("increaseQty");

decreaseBtn.addEventListener("click", () => {
  if (qty > 1) {
    qty--;
    qtyDisplay.textContent = qty;
    animateQty();
  }
});

increaseBtn.addEventListener("click", () => {
  qty++;
  qtyDisplay.textContent = qty;
  animateQty();
});

function animateQty() {
  qtyDisplay.style.transform = "scale(1.4)";
  setTimeout(() => {
    qtyDisplay.style.transform = "scale(1)";
  }, 200);
}
qtyDisplay.style.display = "inline-block";
qtyDisplay.style.transition =
  "transform 0.2s cubic-bezier(0.34, 1.56, 0.64, 1)";

/* ===== ADD TO BAG TOAST ===== */
const toast = document.getElementById("toast");
document.getElementById("addToBag").addEventListener("click", () => {
  toast.classList.add("show");
  toast.textContent = `${qty} × Cinnamon Spiced added to bag!`;
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => toast.classList.remove("show"), 2800);
});
