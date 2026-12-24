const firebaseConfig = {
    apiKey: "AIzaSyB-219pEvfX7MuHmjxZeo5Pw_RFA2US9-E",
    authDomain: "tree-of-iris.firebaseapp.com",
    databaseURL: "https://tree-of-iris-default-rtdb.firebaseio.com",
    projectId: "tree-of-iris",
    storageBucket: "tree-of-iris.firebasestorage.app",
    messagingSenderId: "646932645253",
    appId: "1:646932645253:web:181f7ab1a5bd9b966df0ec"
};

firebase.initializeApp(firebaseConfig);
const notebook = firebase.database().ref("gifts");

const tree = document.getElementById("tree");
const treeContainer = document.getElementById("treeContainer");
const menuForm = document.querySelector(".menu-form");
const menuPrompt = document.querySelector(".menu-prompt");

const nameInput = document.getElementById("nameInput");
const messageInput = document.getElementById("messageInput");
const count = document.getElementById("count");
let giftCount = 0;

let x, y;

const gift = document.getElementById("gift");
const submitButton = document.getElementById("submitButton");
const cancelButton = document.getElementById("cancelButton");

const readPanel = document.querySelector(".read");
readPanel.style.visibility = "hidden";
const nameText = document.getElementById("nameText");
const messageText = document.getElementById("messageText");

const canvasButton = document.getElementById("drawYourOwn");
const pixelEditor = document.getElementById("pixelEditor");
const canvas = document.getElementById("pixelCanvas");
const ctx = canvas.getContext("2d");
const colorPicker = document.getElementById("colorPicker");
const eraserButton = document.getElementById("eraserButton");
const clearButton = document.getElementById("clearButton");
const downloadButton = document.getElementById("downloadButton");
const doneButton = document.getElementById("doneButton");
const customImageIcon = document.getElementById("customImage");

const gridSize = 32;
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

const showGift = (gift) => {
    const image = document.createElement("img");
    if (gift.picture.startsWith("data:image")) {
        image.src = gift.picture;
    } else {
        image.src = gift.picture;
    }
    image.className = "gift";
    image.style.visibility = "visible";
    image.style.left = gift.x + "%";
    image.style.top = gift.y + "%";
    image.style.height = "auto";
    image.style.width = "12%";
    image.style.aspect = "1 / 1";
    image.style.transform = "translate(-50%, -50%)";
    image.style.position = "absolute";

    image.addEventListener("click", () => {
        if (readPanel.style.visibility === "visible") {
            if (messageText.textContent === gift.message) {
                readPanel.style.visibility = "hidden";
                if (isEditing) {
                    menuForm.style.visibility = "visible";
                } else {
                    menuPrompt.style.visibility = "visible";
                }
                return;
            }
        }
        menuPrompt.style.visibility = "hidden";
        menuForm.style.visibility = "hidden";
        readPanel.style.visibility = "visible";
        messageText.textContent = gift.message;
        nameText.textContent = "— " + gift.name;
    });

    treeContainer.appendChild(image);

    giftCount = giftCount + 1;
    count.textContent = "Current message count: " + giftCount;
}

tree.addEventListener("click", (e) => {
    const rect = tree.getBoundingClientRect();
    x = ((e.clientX - rect.left) / rect.width) * 100;
    y = ((e.clientY - rect.top) / rect.height) * 100;

    if (!isEditing) {
        isEditing = true;
    }
        menuPrompt.style.visibility = "hidden";
        readPanel.style.visibility = "hidden";
        menuForm.style.visibility = "visible";
});

notebook.on("child_added", (snapshot) => {
    showGift(snapshot.val());
});

submitButton.addEventListener("click", (e) => {
    if (nameInput.value.trim() === "" || messageInput.value.trim() === "") return;
    e.preventDefault();
    isEditing = false;

    notebook.push({
        name: nameInput.value.trim(),
        message: messageInput.value.trim(),
        picture: gift.querySelector("input[type='radio']:checked")?.closest("label")?.querySelector("img").src,
        x: x,
        y: y
    });
    console.log(gift.querySelector("input[type='radio']:checked")?.closest("label")?.querySelector("img").src);
    nameInput.value = "";
    messageInput.value = "";
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    customImageIcon.src = "assets/gift5.png";

    menuPrompt.style.visibility = "visible";
    menuForm.style.visibility = "hidden";
});

cancelButton.addEventListener("click", (e) => {
    menuPrompt.style.visibility = "visible";
    menuForm.style.visibility = "hidden";
    isEditing = false;
})

canvasButton.addEventListener("click", (e) => {
    pixelEditor.showModal();
});

canvas.addEventListener("pointerdown", (e) => {
    isDrawing = true;
    drawPixel(e);
});

canvas.addEventListener("pointermove", (e) => {
    if (isDrawing) drawPixel(e);
});

window.addEventListener("pointerup", (e) => {
    isDrawing = false;
});

colorPicker.addEventListener("input", (e) => {
    isErasing = false;
});

eraserButton.addEventListener("click", (e) => {
    isErasing = true;
});

clearButton.addEventListener("click", (e) => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
});

downloadButton.addEventListener("click", (e) => {
    const link = document.createElement("a");
    link.download = "pixel-art.png";
    link.href = canvas.toDataURL("image/png");
    link.click();
});

doneButton.addEventListener("click", (e) => {
    customImageIcon.src = canvas.toDataURL("image/png");

    const checkedRadio = gift.querySelector("input[type='radio']:checked");
    checkedRadio.checked = false;

    canvasButton.checked = true;

    pixelEditor.close();
});

gift.addEventListener("change", (e) => {
    if (e.target.type === 'radio' && e.target.checked) {
        gift.querySelectorAll('input[type="radio"]').forEach(radio => {
            if (radio !== e.target) {
                radio.checked = false;
            }
        });
    }
});
