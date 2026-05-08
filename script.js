const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

const scoreText = document.getElementById("score");

const tileSize = 30;
const rows = 14;
const cols = 14;

let score = 0;

// Maze
const maze = [
    [1,1,1,1,1,1,1,1,1,1,1,1,1,1],
    [1,0,0,0,0,0,0,0,0,0,0,0,0,1],
    [1,0,1,1,0,1,1,1,1,0,1,1,0,1],
    [1,0,0,0,0,0,0,0,1,0,0,0,0,1],
    [1,0,1,1,1,1,0,0,1,1,1,1,0,1],
    [1,0,0,0,0,1,0,0,0,0,0,1,0,1],
    [1,1,1,1,0,1,1,1,1,1,0,1,0,1],
    [1,0,0,1,0,0,0,0,0,1,0,0,0,1],
    [1,0,0,1,1,1,0,1,0,1,1,1,0,1],
    [1,0,0,0,0,1,0,1,0,0,0,1,0,1],
    [1,1,1,1,0,1,0,1,1,1,0,1,0,1],
    [1,0,0,0,0,0,0,0,0,1,0,0,0,1],
    [1,0,0,0,0,0,0,0,0,0,0,0,0,1],
    [1,1,1,1,1,1,1,1,1,1,1,1,1,1]
];

// Pacman
let pacman = {
    x: 1,
    y: 1
};

// Ghost
let ghost = {
    x: 12,
    y: 12
};

// Food
let foods = [];

function createFoods() {
    for(let y = 0; y < rows; y++) {
        for(let x = 0; x < cols; x++) {
            if(maze[y][x] === 0) {
                foods.push({x, y});
            }
        }
    }
}

createFoods();

// Draw Maze
function drawMaze() {
    for(let y = 0; y < rows; y++) {
        for(let x = 0; x < cols; x++) {

            if(maze[y][x] === 1) {
                ctx.fillStyle = "blue";
                ctx.fillRect(x * tileSize, y * tileSize, tileSize, tileSize);
            }
        }
    }
}

// Draw Food
function drawFoods() {
    ctx.fillStyle = "white";

    foods.forEach(food => {
        ctx.beginPath();
        ctx.arc(
            food.x * tileSize + tileSize / 2,
            food.y * tileSize + tileSize / 2,
            4,
            0,
            Math.PI * 2
        );
        ctx.fill();
    });
}

// Draw Pacman
function drawPacman() {
    ctx.fillStyle = "yellow";

    ctx.beginPath();
    ctx.arc(
        pacman.x * tileSize + tileSize / 2,
        pacman.y * tileSize + tileSize / 2,
        tileSize / 2 - 2,
        0.2 * Math.PI,
        1.8 * Math.PI
    );
    ctx.lineTo(
        pacman.x * tileSize + tileSize / 2,
        pacman.y * tileSize + tileSize / 2
    );
    ctx.fill();
}

// Draw Ghost
function drawGhost() {
    ctx.fillStyle = "red";

    ctx.beginPath();
    ctx.arc(
        ghost.x * tileSize + tileSize / 2,
        ghost.y * tileSize + tileSize / 2,
        tileSize / 2 - 2,
        0,
        Math.PI * 2
    );
    ctx.fill();
}

// Move Pacman
document.addEventListener("keydown", (e) => {

    let newX = pacman.x;
    let newY = pacman.y;

    if(e.key === "ArrowUp") newY--;
    if(e.key === "ArrowDown") newY++;
    if(e.key === "ArrowLeft") newX--;
    if(e.key === "ArrowRight") newX++;

    if(maze[newY][newX] !== 1) {
        pacman.x = newX;
        pacman.y = newY;
    }

    eatFood();
});

// Eat Food
function eatFood() {

    foods = foods.filter(food => {

        if(food.x === pacman.x && food.y === pacman.y) {
            score++;
            scoreText.textContent = score;
            return false;
        }

        return true;
    });
}

// Greedy Algorithm for Ghost
function moveGhost() {

    let directions = [
        {x: 0, y: -1}, // up
        {x: 0, y: 1},  // down
        {x: -1, y: 0}, // left
        {x: 1, y: 0}   // right
    ];

    let bestMove = null;
    let shortestDistance = Infinity;

    directions.forEach(dir => {

        let newX = ghost.x + dir.x;
        let newY = ghost.y + dir.y;

        // Check wall
        if(maze[newY][newX] === 1) {
            return;
        }

        // Manhattan Distance
        let distance =
            Math.abs(pacman.x - newX) +
            Math.abs(pacman.y - newY);

        if(distance < shortestDistance) {
            shortestDistance = distance;
            bestMove = dir;
        }
    });

    if(bestMove) {
        ghost.x += bestMove.x;
        ghost.y += bestMove.y;
    }
}

// Collision
function checkCollision() {

    if(pacman.x === ghost.x && pacman.y === ghost.y) {
        alert("Game Over!");

        pacman.x = 1;
        pacman.y = 1;

        ghost.x = 12;
        ghost.y = 12;

        score = 0;
        scoreText.textContent = score;

        foods = [];
        createFoods();
    }
}

// Draw Game
function draw() {

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    drawMaze();
    drawFoods();
    drawPacman();
    drawGhost();

    checkCollision();
}

// Game Loop
function gameLoop() {

    moveGhost();
    draw();
}

setInterval(gameLoop, 300);

draw();