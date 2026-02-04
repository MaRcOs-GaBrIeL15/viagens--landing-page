const adviceImage = document.querySelector(".advice-image");
const adviceItems = document.querySelectorAll(".advice-list li");

adviceItems.forEach(item => {
  item.addEventListener("mouseenter", event => {
    const imagePath = `./static/conselho/${event.currentTarget.dataset.value}.jpg`;
    adviceImage.src = imagePath;
  });
});
