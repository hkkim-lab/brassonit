const canvas = document.getElementById('tetris');
const ctx = canvas.getContext('2d');
const scoreElement = document.getElementById('score');
const levelElement = document.getElementById('level');
const startBtn = document.getElementById('startBtn');

const BLOCK_SIZE = 20;
const BOARD_WIDTH = 12;
const BOARD_HEIGHT = 20;

let board = [];
let score = 0;
let level = 1;
let gameInterval = null;
let isPaused = false;
let gameStarted = false;

// 테트로미노 모양 정의
const SHAPES = [
    [[1, 1, 1, 1]], // I
    [[1, 1], [1, 1]], // O
    [[1, 1, 1], [0, 1, 0]], // T
    [[1, 1, 1], [1, 0, 0]], // L
    [[1, 1, 1], [0, 0, 1]], // J
    [[1, 1, 0], [0, 1, 1]], // S
    [[0, 1, 1], [1, 1, 0]]  // Z
];

const COLORS = [
    '#00f0f0', // I - 청록색
    '#f0f000', // O - 노란색
    '#a000f0', // T - 보라색
    '#f0a000', // L - 주황색
    '#0000f0', // J - 파란색
    '#00f000', // S - 초록색
    '#f00000'  // Z - 빨간색
];

let currentPiece = null;
let currentX = 0;
let currentY = 0;

// 게임 보드 초기화
function initBoard() {
    board = Array(BOARD_HEIGHT).fill().map(() => Array(BOARD_WIDTH).fill(0));
}

// 새로운 조각 생성
function createPiece() {
    const shapeIndex = Math.floor(Math.random() * SHAPES.length);
    currentPiece = {
        shape: SHAPES[shapeIndex],
        color: COLORS[shapeIndex]
    };
    currentX = Math.floor(BOARD_WIDTH / 2) - Math.floor(currentPiece.shape[0].length / 2);
    currentY = 0;

    if (collision()) {
        gameOver();
    }
}

// 충돌 감지
function collision() {
    for (let y = 0; y < currentPiece.shape.length; y++) {
        for (let x = 0; x < currentPiece.shape[y].length; x++) {
            if (currentPiece.shape[y][x]) {
                const newX = currentX + x;
                const newY = currentY + y;

                if (newX < 0 || newX >= BOARD_WIDTH || newY >= BOARD_HEIGHT) {
                    return true;
                }

                if (newY >= 0 && board[newY][newX]) {
                    return true;
                }
            }
        }
    }
    return false;
}

// 조각 고정
function lockPiece() {
    for (let y = 0; y < currentPiece.shape.length; y++) {
        for (let x = 0; x < currentPiece.shape[y].length; x++) {
            if (currentPiece.shape[y][x]) {
                const boardY = currentY + y;
                const boardX = currentX + x;
                if (boardY >= 0) {
                    board[boardY][boardX] = currentPiece.color;
                }
            }
        }
    }
    clearLines();
    createPiece();
}

// 라인 제거
function clearLines() {
    let linesCleared = 0;

    for (let y = BOARD_HEIGHT - 1; y >= 0; y--) {
        if (board[y].every(cell => cell !== 0)) {
            board.splice(y, 1);
            board.unshift(Array(BOARD_WIDTH).fill(0));
            linesCleared++;
            y++;
        }
    }

    if (linesCleared > 0) {
        score += linesCleared * 100 * level;
        scoreElement.textContent = score;

        // 레벨업
        level = Math.floor(score / 1000) + 1;
        levelElement.textContent = level;

        // 속도 조절
        if (gameInterval) {
            clearInterval(gameInterval);
            gameInterval = setInterval(gameLoop, Math.max(100, 500 - (level - 1) * 50));
        }
    }
}

// 조각 회전
function rotate() {
    const rotated = currentPiece.shape[0].map((_, i) =>
        currentPiece.shape.map(row => row[i]).reverse()
    );

    const previousShape = currentPiece.shape;
    currentPiece.shape = rotated;

    if (collision()) {
        currentPiece.shape = previousShape;
    }
}

// 그리기
function draw() {
    ctx.fillStyle = '#000';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // 보드 그리기
    for (let y = 0; y < BOARD_HEIGHT; y++) {
        for (let x = 0; x < BOARD_WIDTH; x++) {
            if (board[y][x]) {
                ctx.fillStyle = board[y][x];
                ctx.fillRect(x * BLOCK_SIZE, y * BLOCK_SIZE, BLOCK_SIZE - 1, BLOCK_SIZE - 1);
            }
        }
    }

    // 현재 조각 그리기
    if (currentPiece) {
        ctx.fillStyle = currentPiece.color;
        for (let y = 0; y < currentPiece.shape.length; y++) {
            for (let x = 0; x < currentPiece.shape[y].length; x++) {
                if (currentPiece.shape[y][x]) {
                    ctx.fillRect(
                        (currentX + x) * BLOCK_SIZE,
                        (currentY + y) * BLOCK_SIZE,
                        BLOCK_SIZE - 1,
                        BLOCK_SIZE - 1
                    );
                }
            }
        }
    }
}

// 게임 루프
function gameLoop() {
    if (isPaused) return;

    currentY++;

    if (collision()) {
        currentY--;
        lockPiece();
    }

    draw();
}

// 이동
function moveLeft() {
    currentX--;
    if (collision()) {
        currentX++;
    }
    draw();
}

function moveRight() {
    currentX++;
    if (collision()) {
        currentX--;
    }
    draw();
}

function moveDown() {
    currentY++;
    if (collision()) {
        currentY--;
        lockPiece();
    }
    draw();
}

// 게임 오버
function gameOver() {
    clearInterval(gameInterval);
    gameInterval = null;
    gameStarted = false;
    startBtn.textContent = '게임 시작';
    alert(`게임 오버!\n점수: ${score}`);
}

// 게임 시작/재시작
function startGame() {
    if (gameStarted) {
        isPaused = !isPaused;
        startBtn.textContent = isPaused ? '계속하기' : '일시정지';
        return;
    }

    initBoard();
    score = 0;
    level = 1;
    scoreElement.textContent = score;
    levelElement.textContent = level;

    createPiece();
    draw();

    if (gameInterval) {
        clearInterval(gameInterval);
    }

    gameInterval = setInterval(gameLoop, 500);
    gameStarted = true;
    startBtn.textContent = '일시정지';
}

// 키보드 이벤트
document.addEventListener('keydown', (e) => {
    if (!gameStarted || isPaused) return;

    switch(e.key) {
        case 'ArrowLeft':
            moveLeft();
            break;
        case 'ArrowRight':
            moveRight();
            break;
        case 'ArrowDown':
            moveDown();
            break;
        case 'ArrowUp':
            rotate();
            draw();
            break;
        case ' ':
            isPaused = !isPaused;
            startBtn.textContent = isPaused ? '계속하기' : '일시정지';
            break;
    }
});

startBtn.addEventListener('click', startGame);

// 초기 화면 그리기
initBoard();
draw();
