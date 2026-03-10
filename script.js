let drawingArea = document.querySelector(".drawingArea")
let canvas = document.querySelector("canvas")
let context = canvas.getContext("2d")

let toolbtn = document.querySelectorAll(".tool")
let btns = document.querySelector(".buttons")
let undoBtn = document.querySelector("#undo")
let redoBtn = document.querySelector("#redo")

let prevMouseX, prevMouseY, snapshot, isDrawing, selectedTool = "pencil", brushWidth = 10, selectedColor = "#000", backgroundColor = "#fff"
let history = []
let historyIndex = -1

let rect = canvas.getBoundingClientRect();


const setCanvasBackgroundColor = () => {
    context.fillStyle = backgroundColor
    context.fillRect(0, 0, canvas.width, canvas.height)
}

function resizeCanvas() {
    const rect = drawingArea.getBoundingClientRect();
    canvas.width = rect.width;
    canvas.height = rect.height - 4;
    setCanvasBackgroundColor();
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

toolbtn.forEach((element) => {
    element.addEventListener("click", function () {
        document.querySelector(".options .active").classList.remove("active")
        this.classList.add("active")
        selectedTool = this.id
    })
});

canvas.addEventListener("mousedown", start)
canvas.addEventListener("touchstart", start)

canvas.addEventListener("touchmove", draw)
canvas.addEventListener("mousemove", draw)

canvas.addEventListener("touchend", stop)
canvas.addEventListener("mouseup", stop)


function start(event) {
    event.preventDefault();
    if (selectedTool != "undo" && selectedTool != "redo") {
        isDrawing = true
        let x = event.clientX - rect.left;
        let y = event.clientY - rect.top;
        context.beginPath();
        context.lineTo(x, y)
    }


}

function draw(event) {
    event.preventDefault();
    if (!isDrawing) return;


    let x = event.clientX - rect.left;
    let y = event.clientY - rect.top;

    context.lineWidth = brushWidth
    context.lineCap = "round"
    context.lineJoin = "round"
    context.shadowBlur = 0

    if (selectedTool === "pencil") {
        context.lineTo(x, y)
    }
    else if (selectedTool === "brush") {
        drawBrush()
        context.lineTo(x, y)
    }
    else if (selectedTool === "rectangle") {
        drawRect(event)
    }
    else if (selectedTool === "circle") {
        drawCircle(e)
    }
    else if (selectedTool === "triangle") {
        drawTriangle(e)
    }
    else if (selectedTool === "square") {
        drawSquare(e)
    }
    else if (selectedTool === "hexagon") {
        drawHexagon()
    }
    else if (selectedTool === "pentagon") {
        drawPentagon(e)
    }
    else if (selectedTool === "line") {
        drawLine(e)
    }
    else if (selectedTool === "arrow") {
        drawArrow(e)
    }

    if (selectedTool === "eraser") {
        context.lineTo(x, y)
        context.strokeStyle = "#fff";
    }
    else {
        context.strokeStyle = selectedColor
    }
    context.stroke()

}

function stop(event) {
    event.preventDefault();
    isDrawing = false;
    context.closePath();

    history.push(context.getImageData(0, 0, canvas.width, canvas.height))
    historyIndex++;
}

function drawBrush() {
    // brush effect
    context.shadowBlur = brushWidth;
    context.shadowColor = selectedColor;
}

function drawRect(event) {

}


undoBtn.addEventListener("click", function () {
    if (historyIndex <= 0) {
        clearAll();
    }
    else {
        historyIndex--;
        context.putImageData(history[historyIndex], 0, 0);

    }

})

redoBtn.addEventListener("click", function () {
    if (historyIndex < history.length - 1) {
        historyIndex++;
        context.putImageData(history[historyIndex], 0, 0)
    }
})

function clearAll() {
    history = []
    historyIndex = -1

    context.clearRect(0, 0, canvas.width, canvas.height)
    context.fillStyle = backgroundColor
    context.fillRect(0, 0, canvas.width, canvas.height)
}


