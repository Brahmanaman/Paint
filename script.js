let drawingArea = document.querySelector(".drawingArea")
let btns = document.querySelector(".buttons")
let canvas = document.querySelector("canvas")
let context = canvas.getContext("2d")

let default_background_color = "#fff";
canvas.style.backgroundColor = default_background_color;

function resizeCanvas() {
    const rect = drawingArea.getBoundingClientRect();
    canvas.width = rect.width;
    canvas.height = rect.height - 4;
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();
