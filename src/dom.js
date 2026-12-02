function coordKey(x, y) {
  return `${x},${y}`;
}

function getCellElement(boardEl, [x, y]) {
  return boardEl.querySelector(`.cell[data-x="${x}"][data-y="${y}"]`);
}

function renderGrid(boardEl, board, { showShips = false } = {}) {
  boardEl.innerHTML = '';

  const attackedSet = new Set(
    (board.attackedCoords || []).map(([x, y]) => coordKey(x, y))
  );

  for (let y = 0; y < 10; y++) {
    for (let x = 0; x < 10; x++) {
      const cell = document.createElement('div');
      cell.classList.add('cell');
      cell.dataset.x = String(x);
      cell.dataset.y = String(y);

      const hasShip = board.grid?.[x]?.[y] !== null && board.grid?.[x]?.[y] !== undefined;
      const isAttacked = attackedSet.has(coordKey(x, y));

      if (showShips && hasShip) {
        cell.classList.add('cell--ship');
      }

      if (isAttacked) {
        cell.classList.add(hasShip ? 'cell--hit' : 'cell--miss');
        cell.dataset.attacked = 'true';
      }

      boardEl.appendChild(cell);
    }
  }
}

function paintAttackResult(cellEl, hit) {
  if (!cellEl) return;
  cellEl.classList.remove('cell--hit', 'cell--miss');
  cellEl.classList.add(hit ? 'cell--hit' : 'cell--miss');
  cellEl.dataset.attacked = 'true';
}

export function initUI(initialController, onRestart) {
  let controller = initialController;

  const playerBoardEl = document.getElementById('player-board');
  const enemyBoardEl = document.getElementById('enemy-board');
  const statusEl = document.getElementById('status-text');
  const restartBtn = document.getElementById('restart-btn');

  function setStatus(message) {
    if (statusEl) {
      statusEl.textContent = message;
    }
  }

  function renderAll() {
    renderGrid(playerBoardEl, controller.human.board, { showShips: true });
    renderGrid(enemyBoardEl, controller.computer.board, { showShips: false });
  }

  function finishGame(winner) {
    setStatus(`Game Over — ${winner.name} wins!`);
  }

  function handleEnemyClick(event) {
    const cellEl = event.target.closest('.cell');
    if (!cellEl || !enemyBoardEl.contains(cellEl)) return;

    if (controller.gameOver || controller.currentPlayer !== controller.human) {
      return;
    }

    if (cellEl.dataset.attacked === 'true') {
      setStatus('You already attacked this cell. Choose another one.');
      return;
    }

    const x = Number(cellEl.dataset.x);
    const y = Number(cellEl.dataset.y);

    let humanResult;
    try {
      humanResult = controller.playHumanTurn([x, y]);
    } catch (err) {
      setStatus(err.message);
      return;
    }

    paintAttackResult(cellEl, humanResult.hit);

    if (humanResult.gameOver) {
      finishGame(humanResult.winner);
      return;
    }

    setStatus(
      humanResult.hit
        ? `Hit at (${x}, ${y})! Computer's turn...`
        : `Miss at (${x}, ${y}). Computer's turn...`
    );

    const compResult = controller.playComputerTurn();
    const playerCellEl = getCellElement(playerBoardEl, compResult.coords);
    paintAttackResult(playerCellEl, compResult.hit);

    if (compResult.gameOver) {
      finishGame(compResult.winner);
      return;
    }

    const [cx, cy] = compResult.coords;
    setStatus(
      compResult.hit
        ? `Computer hit your ship at (${cx}, ${cy})! Your turn.`
        : `Computer missed at (${cx}, ${cy}). Your turn.`
    );
  }

  enemyBoardEl.addEventListener('click', handleEnemyClick);

  if (restartBtn && typeof onRestart === 'function') {
    restartBtn.addEventListener('click', () => {
      controller = onRestart();
      renderAll();
      setStatus('Your turn — click an enemy cell to attack.');
    });
  }

  renderAll();
  setStatus('Your turn — click an enemy cell to attack.');
}