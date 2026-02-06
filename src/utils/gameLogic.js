/**
 * Game Logic Utilities
 */

// Generate a solved board [0, 1, 2, ..., size*size - 1]
export const getSolvedBoard = (size) => {
    return Array.from({ length: size * size }, (_, i) => i);
};

// Check if the board is in the solved state
export const checkWin = (board) => {
    for (let i = 0; i < board.length; i++) {
        if (board[i] !== i) return false;
    }
    return true;
};

// Check if a move is valid
// emptyIndex is the current index of the empty tile (value size*size - 1)
// targetIndex is the index of the tile the user clicked
export const canMove = (targetIndex, emptyIndex, size) => {
    const row1 = Math.floor(targetIndex / size);
    const col1 = targetIndex % size;
    const row2 = Math.floor(emptyIndex / size);
    const col2 = emptyIndex % size;

    // Adjacent means abs(row1 - row2) + abs(col1 - col2) === 1
    return Math.abs(row1 - row2) + Math.abs(col1 - col2) === 1;
};

// Shuffle the board by performing random valid moves to ensure solvability
export const shuffleBoard = (size) => {
    let board = getSolvedBoard(size);
    let emptyIndex = size * size - 1; // Last tile is empty
    let previousIndex = -1; // Avoid immediate backtrack

    // Number of moves depends on difficulty, but 200 is plenty for chaos
    const moves = size * 50;

    for (let i = 0; i < moves; i++) {
        const possibleMoves = [];
        const row = Math.floor(emptyIndex / size);
        const col = emptyIndex % size;

        // Check neighbors: Up, Down, Left, Right
        if (row > 0) possibleMoves.push(emptyIndex - size); // Up
        if (row < size - 1) possibleMoves.push(emptyIndex + size); // Down
        if (col > 0) possibleMoves.push(emptyIndex - 1); // Left
        if (col < size - 1) possibleMoves.push(emptyIndex + 1); // Right

        // Filter out the move that undoes the previous move to encourage divergence
        const validMoves = possibleMoves.filter(idx => idx !== previousIndex);

        // Fallback if cornered (shouldn't happen often in grid but good safety)
        const nextIndex = validMoves.length > 0
            ? validMoves[Math.floor(Math.random() * validMoves.length)]
            : possibleMoves[Math.floor(Math.random() * possibleMoves.length)];

        // Swap
        [board[emptyIndex], board[nextIndex]] = [board[nextIndex], board[emptyIndex]];
        previousIndex = emptyIndex;
        emptyIndex = nextIndex;
    }

    // If by chance we ended up solvable (identical to solved), shuffle more?
    // Unlikely with 200 moves, but checkWin could return true theoretically.
    if (checkWin(board)) {
        return shuffleBoard(size);
    }

    return board;
};
