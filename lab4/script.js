const firstIndex = 3;
const secondIndex = firstIndex + 1;

// 1-й елемент — getElementById
const firstElement = document.getElementById("el" + firstIndex);

// 2-й елемент — querySelector
const secondElement = document.querySelector("#el" + secondIndex);

firstElement.addEventListener("click", () => {
    firstElement.classList.toggle("active");
});

secondElement.addEventListener("click", () => {
    secondElement.classList.toggle("active");
});

// ================= ЗАВДАННЯ 2 =================

let image = document.getElementById("cityImage");

function addImage() {
    if (!image) {
        image = document.createElement("img");
        image.id = "cityImage";
        image.src = "https://upload.wikimedia.org/wikipedia/commons/6/6a/Lviv_panorama.jpg";
        image.width = 300;
        document.querySelector(".image-block").appendChild(image);
    }
}

function increaseImage() {
    if (image) {
        image.width += 50;
    }
}

function decreaseImage() {
    if (image && image.width > 100) {
        image.width -= 50;
    }
}

function removeImage() {
    if (image) {
        image.remove();
        image = null;
    }
}
