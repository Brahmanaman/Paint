let drawingArea = document.querySelector(".drawingArea")
let canvas = document.querySelector("canvas")
let context = canvas.getContext("2d")

let toolbtn = document.querySelectorAll(".tool")
let btns = document.querySelector(".buttons")
let undoBtn = document.querySelector("#undo")
let redoBtn = document.querySelector("#redo")
let fillColor = document.querySelector("#fillcolor")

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
        prevMouseX = event.clientX - rect.left;
        prevMouseY = event.clientY - rect.top;

        snapshot = context.getImageData(0, 0, canvas.width, canvas.height);
        context.beginPath();
        context.moveTo(prevMouseX, prevMouseY)
    }

}

function draw(event) {
    event.preventDefault();
    if (!isDrawing) return;


    let x = event.clientX - rect.left;
    let y = event.clientY - rect.top;

    context.lineWidth = brushWidth
    context.strokeStyle = selectedColor;
    context.fillStyle = selectedColor;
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
        drawCircle(event)
    }
    else if (selectedTool === "triangle") {
        drawTriangle(event)
    }
    else if (selectedTool === "square") {
        drawSquare(event)
    }
    else if (selectedTool === "pentagon") {
        drawPentagon(event)
    }
    else if (selectedTool === "hexagon") {
        drawHexagon(event)
    }
    else if (selectedTool === "line") {
        drawLine(event)
    }
    else if (selectedTool === "arrow") {
        drawArrow(event)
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
    let x = event.clientX - rect.left
    let y = event.clientY - rect.top

    context.putImageData(snapshot, 0, 0);
    context.beginPath();
    if (!fillColor.checked) {
        return context.strokeRect(prevMouseX, prevMouseY, x - prevMouseX, y - prevMouseY)
    }
    else {
        return context.fillRect(prevMouseX, prevMouseY, x - prevMouseX, y - prevMouseY)
    }
}

function drawCircle(event) {
    let x = event.clientX - rect.left
    let y = event.clientY - rect.top

    context.putImageData(snapshot, 0, 0);
    let radius = Math.sqrt(
        Math.pow(x - prevMouseX, 2) + Math.pow(y - prevMouseY, 2)
    );

    context.beginPath();
    context.arc(prevMouseX, prevMouseY, radius, 0, Math.PI * 2);
    if (fillColor.checked) {
        context.fill();
    }
    return context
}

function drawTriangle(event) {
    let x = event.clientX - rect.left
    let y = event.clientY - rect.top
    context.putImageData(snapshot, 0, 0);
    context.beginPath();
    context.moveTo(prevMouseX, prevMouseY)
    context.lineTo(x, y);
    context.lineTo(prevMouseX * 2 - x, y)
    context.closePath()
    if (fillColor.checked) {
        context.fill()
    }
    return context
}

function drawSquare(event) {
    let x = event.clientX - rect.left
    let y = event.clientY - rect.top;
    context.putImageData(snapshot, 0, 0);
    let dx = x - prevMouseX
    let dy = y - prevMouseY
    let side = Math.min(Math.abs(dx), Math.abs(dy))
    context.beginPath()
    context.rect(prevMouseX, prevMouseY,
        dx < 0 ? -side : side,
        dy < 0 ? -side : side)
    if (fillColor.checked) {
        context.fill()
    }
    return context
}

function drawPentagon(event) {
    let x = event.clientX - rect.left
    let y = event.clientY - rect.top;
    context.putImageData(snapshot, 0, 0);
    let dx = x - prevMouseX
    let dy = y - prevMouseY
    let radius = Math.min(Math.abs(dx), Math.abs(dy))
    context.beginPath()
    for (let i = 0; i < 5; i++) {
        const theta = ((2 * Math.PI) / 5) * i - Math.PI / 2
        const newX = prevMouseX + radius * (Math.cos(theta))
        const newY = prevMouseY + radius * (Math.sin(theta))
        if (i == 0) {
            context.moveTo(newX, newY)
        }
        else {
            context.lineTo(newX, newY)
        }
    }
    context.closePath();
    if (fillColor.checked) {
        context.fill()
    }
    return context
}

function drawHexagon(event) {
    let x = event.clientX - rect.left
    let y = event.clientY - rect.top;
    context.putImageData(snapshot, 0, 0);
    let dx = x - prevMouseX
    let dy = y - prevMouseY
    let radius = Math.min(Math.abs(dx), Math.abs(dy))
    context.beginPath()
    for (let i = 0; i < 6; i++) {
        const theta = ((2 * Math.PI) / 6) * i - Math.PI / 2
        const newX = prevMouseX + radius * (Math.cos(theta))
        const newY = prevMouseY + radius * (Math.sin(theta))
        if (i == 0) {
            context.moveTo(newX, newY)
        }
        else {
            context.lineTo(newX, newY)
        }
    }
    context.closePath();
    if (fillColor.checked) {
        context.fill()
    }
    return context
}

function drawLine(event) {
    let x = event.clientX - rect.left
    let y = event.clientY - rect.top
    context.putImageData(snapshot, 0, 0);
    context.beginPath()
    context.moveTo(prevMouseX, prevMouseY)
    context.lineTo(x, y)
    return context
}

function drawArrow(event) {

    let x = event.clientX - rect.left
    let y = event.clientY - rect.top

    context.putImageData(snapshot, 0, 0)

    let headLength = 20

    let angle = Math.atan2(y - prevMouseY, x - prevMouseX)

    context.beginPath()

    // main line
    context.moveTo(prevMouseX, prevMouseY)
    context.lineTo(x, y)

    // arrow head
    context.lineTo(
        x - headLength * Math.cos(angle - Math.PI / 6),
        y - headLength * Math.sin(angle - Math.PI / 6)
    )

    context.moveTo(x, y)

    context.lineTo(
        x - headLength * Math.cos(angle + Math.PI / 6),
        y - headLength * Math.sin(angle + Math.PI / 6)
    )

    context.stroke()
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

function change_color(element) {
    document.querySelector(".colors .options .selected").classList.remove("selected")
    element.classList.add("selected");
    selectedColor = getComputedStyle(element).backgroundColor
}

function clearCanvas() {
    clearAll();
}

function save() {
    const a = document.createElement("a")
    a.href = canvas.toDataURL();
    a.download = `${Date.now()}.jpg`
    a.click();
}

