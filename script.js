const images = ["p1.png", "p2.png"];
let currentPlayer = 0; 
let boardState = Array(9).fill(null);
let gameOver = false;

const cells = document.querySelectorAll('.cell');
const resultEl = document.getElementById('res');
const restartBtn = document.getElementById('restart');
const wins = [
    [0,1,2], [3,4,5], [6,7,8],
    [0,3,6], [1,4,7], [2,5,8],
    [0,4,8], [2,4,6]
];

function renderCell(cell, value) {
    cell.innerHTML = '';
    if (value === 0) {
        const img = document.createElement('img');
        img.alt = 'X';
        img.width = 80;
        img.height = 80;
        img.src = images[0];
        img.onerror = () => { img.replaceWith(document.createTextNode('X')); };
        cell.appendChild(img);
    } else if (value === 1) {
        const img = document.createElement('img');
        img.alt = 'O';
        img.width = 80;
        img.height = 80;
        img.src = images[1];
        img.onerror = () => { img.replaceWith(document.createTextNode('O')); };
        cell.appendChild(img);
    }
}

function checkWin() {
    for (const combo of wins) {
        const [a,b,c] = combo;
        if (boardState[a] !== null && boardState[a] === boardState[b] && boardState[a] === boardState[c]) {
            return boardState[a];
        }
    }
    return null;
}

function checkTie() {
    return boardState.every(v => v !== null);
}

function handleMove(index, cellEl) {
    if (gameOver) return;
    if (boardState[index] !== null) return;

    boardState[index] = currentPlayer;
    renderCell(cellEl, currentPlayer);

    const winner = checkWin();
    if (winner !== null) {
        gameOver = true;
        resultEl.style.fontSize = '20px';
        resultEl.textContent = `Player ${winner + 1} wins!`;
        highlightWinningCells(winner);
        return;
    }

    if (checkTie()) {
        gameOver = true;
        resultEl.style.fontSize = '20px';
        resultEl.textContent = `It's a tie!`;
        return;
    }

    currentPlayer = (currentPlayer + 1) % 2;
    resultEl.style.fontSize = '14px';
    resultEl.textContent = `Player ${currentPlayer + 1}'s turn`;
}

function highlightWinningCells(winner) {
    for (const combo of wins) {
        const [a,b,c] = combo;
        if (boardState[a] === winner && boardState[b] === winner && boardState[c] === winner) {
            [a,b,c].forEach(i => cells[i].classList.add('win'));
            break;
        }
    }
}

function resetGame() {
    boardState.fill(null);
    gameOver = false;
    currentPlayer = 0;
    resultEl.style.fontSize = '14px';
    resultEl.textContent = `Player ${currentPlayer + 1}'s turn`;
    cells.forEach(c => { c.classList.remove('win'); c.innerHTML = ''; });
}

cells.forEach(cell => {
    const idx = Number(cell.dataset.index);
    cell.addEventListener('click', () => handleMove(idx, cell));
});

restartBtn.addEventListener('click', resetGame);
resultEl.textContent = `Player ${currentPlayer + 1}'s turn`;
