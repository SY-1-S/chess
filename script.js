// \uFE0E потрібен, щоб символ не перетворювався на емодзі
const SYMBOLS = {
    king: "♚\uFE0E",
    queen: "♛\uFE0E",
    rook: "♜\uFE0E",
    bishop: "♝\uFE0E",
    knight: "♞\uFE0E",
    pawn: "♟\uFE0E",
};

const board = document.getElementById("board");
const pieceSelect = document.getElementById("piece");
const colorSelect = document.getElementById("color");
const info = document.getElementById("info");

let selected = null;

for (let i = 0; i < 64; i++) {
    const cell = document.createElement("button");

    cell.onclick = () => {
        selected = i;
        draw();
    };

    board.appendChild(cell);
}

pieceSelect.onchange = draw;
colorSelect.onchange = draw;

draw();

function canMove(piece, color, row, col, r, c) {
    const dy = Math.abs(r - row);
    const dx = Math.abs(c - col);

    if (dx === 0 && dy === 0) return false;

    const straight = dx === 0 || dy === 0;
    const diagonal = dx === dy;

    if (piece === "king") return dx <= 1 && dy <= 1;
    if (piece === "queen") return straight || diagonal;
    if (piece === "rook") return straight;
    if (piece === "bishop") return diagonal;
    if (piece === "knight") return dx * dy === 2;

    const direction = color === "white" ? -1 : 1;
    const startRow = color === "white" ? 6 : 1;
    const oneStep = r - row === direction;
    const twoSteps = row === startRow && r - row === 2 * direction;

    return dx === 0 && (oneStep || twoSteps);
}

function draw() {
    const piece = pieceSelect.value;
    const color = colorSelect.value;

    const row = Math.floor(selected / 8);
    const col = selected % 8;

    for (let i = 0; i < 64; i++) {
        const isLight = (Math.floor(i / 8) + (i % 8)) % 2 === 0;

        board.children[i].className = isLight ? "cell light" : "cell dark";
        board.children[i].textContent = "";
    }

    info.textContent = "Оберіть фігуру та натисніть на клітину.";

    if (selected === null) return;

    if (piece === "pawn" && (row === 0 || row === 7)) {
        info.textContent = "Пішак не може стояти на 1-й чи 8-й горизонталі.";
        return;
    }

    board.children[selected].textContent = SYMBOLS[piece];
    board.children[selected].classList.add("selected", color);

    for (let i = 0; i < 64; i++) {
        if (canMove(piece, color, row, col, Math.floor(i / 8), i % 8)) {
            board.children[i].classList.add("move");
        }
    }

    info.textContent = "Жовтим позначено можливі ходи.";
}