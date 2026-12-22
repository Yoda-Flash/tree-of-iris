const tree = document.getElementById("tree");
const menuForm = document.querySelector(".menu-form");
const menuPrompt = document.querySelector(".menu-prompt");

const gift = document.getElementById("gift");
const submitButton = document.getElementById("submitButton");
const cancelButton = document.getElementById("cancelButton");

const canvasButton = document.getElementById("draw-your-own");
const pixelEditor = document.getElementById("pixel-editor");
const canvas = document.getElementById("pixelCanvas");
const ctx = canvas.getContext("2d");
const colorPicker = document.getElementById("colorPicker");
const eraserButton = document.getElementById("eraserButton");
const clearButton = document.getElementById("clearButton");
const downloadButton = document.getElementById("downloadButton");
const doneButton = document.getElementById("doneButton");
const customImageIcon = document.getElementById("customImage");

const gridSize = 16;
const pixelSize = canvas.width / gridSize;

let isDrawing = false;
let isErasing = false;

var isEditing = false;

menuForm.style.visibility = "hidden";
menuPrompt.style.visibility = "visible";

var drawPixel = (e) => {
    const rect = canvas.getBoundingClientRect();

    const mouseX = e.touches ? e.touches[0].clientX : e.clientX;
    const mouseY = e.touches ? e.touches[0].clientY : e.clientY;

    const x = Math.floor((mouseX - rect.left) / pixelSize);
    const y = Math.floor((mouseY - rect.top) / pixelSize);

    if (x >= 0 && x < gridSize && y >= 0 && y < gridSize) {
        if (isErasing) {
            ctx.clearRect(x * pixelSize, y * pixelSize, pixelSize, pixelSize);
        } else {
            ctx.fillStyle = colorPicker.value;
            ctx.fillRect(x * pixelSize, y * pixelSize, pixelSize, pixelSize);
        }
    }
}

tree.addEventListener("click", function (e) {
    const x = e.offsetX;
    const y = e.offsetY;

    if (!isEditing) {
        isEditing = true;
        menuPrompt.style.visibility = "hidden";
        menuForm.style.visibility = "visible";
    }
});

submitButton.addEventListener("click", function (e) {

    isEditing = false;
})

canvasButton.addEventListener("click", function (e) {
    pixelEditor.showModal();
});

canvas.addEventListener("pointerdown", function (e) {
    isDrawing = true;
    drawPixel(e);
});

canvas.addEventListener("pointermove", function (e) {
    if (isDrawing) drawPixel(e);
});

window.addEventListener("pointerup", function (e) {
    isDrawing = false;
});

colorPicker.addEventListener("input", function (e) {
    isErasing = false;
});

eraserButton.addEventListener("click", function (e) {
    isErasing = true;
});

clearButton.addEventListener("click", function (e) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
});

downloadButton.addEventListener("click", function (e) {
    const link = document.createElement("a");
    link.download = "pixel-art.png";
    link.href = canvas.toDataURL("image/png");
    link.click();
});

doneButton.addEventListener("click", function (e) {
    customImageIcon.src = canvas.toDataURL("image/png");

    const checkedRadio = gift.querySelector("input[type='radio']:checked");
    checkedRadio.checked = false;

    canvasButton.checked = true;

    pixelEditor.close();
});

gift.addEventListener("change", function (e) {
    if (e.target.type === 'radio' && e.target.checked) {
        gift.querySelectorAll('input[type="radio"]').forEach(radio => {
            if (radio !== e.target) {
                radio.checked = false;
            }
        });
    }
});
