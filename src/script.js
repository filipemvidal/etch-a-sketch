const screen = document.querySelector("#screen");
const input = document.querySelector("#resolution");
const cleanScreenBtn = document.querySelector("#changeSizeBtn");
const rainbowBtn = document.querySelector("#rainbowBtn")
const fadeBtn = document.querySelector("#fadeBtn")
let fade = false;
let rainbow = false;
let globalHue = 0;
let currentButton = null;

function setScreen(size) {
    screen.innerHTML = ``;
    for (let i = 0; i < size; i++) {
        const line = document.createElement("div");
        line.classList.add("line");
        for (let j = 0; j < size; j++) {
            const pixel = document.createElement("div");
            pixel.classList.add("pixel");
            line.appendChild(pixel);
        }
        screen.appendChild(line);
    }
}

function getInput() {
    const resolution = input.value;
    if (resolution > 100 || resolution < 1) {
        alert("Resolução inválida. Escolha um valor entre 1 e 100.");
        return;
    }
    setScreen(resolution);
}

function paintPixel(pixel) {
    if (fade && rainbow) {
        if (!pixel.dataset.hue) {
            pixel.dataset.hue = globalHue;
            globalHue = (globalHue + 10) % 360;
        }

        let hue = pixel.dataset.hue;

        let light = pixel.dataset.light
            ? parseFloat(pixel.dataset.light)
            : 100;

        light -= 10;

        if (light < 50) light = 50;

        pixel.dataset.light = light;

        pixel.style.backgroundColor = `hsl(${hue}, 100%, ${light}%)`;
    } else if (fade) {
        let currentOpacity = pixel.dataset.opacity;

        if (!currentOpacity) {
            currentOpacity = 0;
        }

        currentOpacity = parseFloat(currentOpacity) + 0.1;

        if (currentOpacity > 1) currentOpacity = 1;

        pixel.style.backgroundColor = `rgba(0, 0, 0, ${currentOpacity})`;
        pixel.dataset.opacity = currentOpacity;
    } else if (rainbow) {
        pixel.style.backgroundColor = `hsl(${globalHue}, 100%, 50%)`;

        globalHue = globalHue + 10;
        if (globalHue > 360) globalHue = 0;
    } else {
        pixel.style.backgroundColor = "black";
    }
}

function handleButton(pixel, button) 
{
    if (button === 0) {
        paintPixel(pixel);
    }

    if (button === 2) {
        pixel.style.backgroundColor = "white";
        delete pixel.dataset.light;
        delete pixel.dataset.hue;
        delete pixel.dataset.opacity;
    }
}

getInput();

cleanScreenBtn.addEventListener("click", () => {
    getInput();
});

input.addEventListener("change", () => {
    getInput();
});

screen.addEventListener("contextmenu", (e) => {
    e.preventDefault();
});

document.addEventListener("mousedown", (e) => {
    if (e.button === 0 || e.button === 2) {
        currentButton = e.button;
    }
});

document.addEventListener("mouseup", () => {
    currentButton = null;
});

screen.addEventListener("mouseover", (e) => {
    if (!e.target.classList.contains("pixel")) return;
    if (currentButton === null) return;

    handleButton(e.target, currentButton);
});

screen.addEventListener("mousedown", (e) => {
    if (!e.target.classList.contains("pixel")) return;

    handleButton(e.target, e.button);
});

fadeBtn.addEventListener("click", (e) => {
    e.target.classList.toggle("active");
    fade = !fade;
});

rainbowBtn.addEventListener("click", (e) => {
    e.target.classList.toggle("active");
    rainbow = !rainbow;
});