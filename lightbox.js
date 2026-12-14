
const overlay = document.createElement("div");
overlay.className = "lightbox";
overlay.innerHTML = '<figure><img alt=""><figcaption></figcaption></figure>';
document.body.appendChild(overlay);

const bigImage = overlay.querySelector("img");
const bigCaption = overlay.querySelector("figcaption");
let lastClicked = null;

function openLightbox(img) {
    const figure = img.closest("figure");
    const caption = figure ? figure.querySelector("figcaption") : null;

    bigImage.src = img.src;
    bigImage.alt = img.alt;
    bigCaption.innerHTML = caption ? caption.innerHTML : img.alt;

    lastClicked = img;
    overlay.classList.add("open");
    document.body.style.overflow = "hidden"; 
}

function closeLightbox() {
    overlay.classList.remove("open");
    document.body.style.overflow = "";
    if (lastClicked) lastClicked.focus(); 
}

// Make every image clickable, except ones inside links (like the project cards)
document.querySelectorAll("main img").forEach(function (img) {
    if (img.closest("a")) return;

    img.classList.add("zoomable");
    img.tabIndex = 0; // lets keyboard users tab to it

    img.addEventListener("click", function () {
        openLightbox(img);
    });

    img.addEventListener("keydown", function (event) {
        if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            openLightbox(img);
        }
    });
});

// Clicking the overlay closes it, but clicking a link in the caption still works
overlay.addEventListener("click", function (event) {
    if (event.target.closest("a")) return;
    closeLightbox();
});

document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && overlay.classList.contains("open")) {
        closeLightbox();
    }
});
