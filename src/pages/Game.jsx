import React, { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, RotateCcw, ImageIcon } from 'lucide-react';
import Board from '../components/Board';
import Timer from '../components/Timer';
import Button from '../components/Button';
import { Moves, Modal } from '../components/GameUI';
import { shuffleBoard, canMove, checkWin } from '../utils/gameLogic';

const IMAGE_URL = "https://picsum.photos/800/800"; // Random high-res square image

const Game = () => {
    const { level } = useParams();
    const navigate = useNavigate();
    const size = parseInt(level) || 3;

    const [board, setBoard] = useState([]);
    const [moves, setMoves] = useState(0);
    const [time, setTime] = useState(0);
    const [isWon, setIsWon] = useState(false);
    const [isPlaying, setIsPlaying] = useState(false);
    const [showPreview, setShowPreview] = useState(false);

    const timerRef = useRef(null);

    // Initialize Game
    useEffect(() => {
        startNewGame();
        return () => stopTimer();
    }, [size]);

    const startNewGame = () => {
        stopTimer();
        setBoard(shuffleBoard(size));
        setMoves(0);
        setTime(0);
        setIsWon(false);
        setIsPlaying(true);
        startTimer();
    };

    const startTimer = () => {
        if (timerRef.current) clearInterval(timerRef.current);
        timerRef.current = setInterval(() => {
            setTime(prev => prev + 1);
        }, 1000);
    };

    const stopTimer = () => {
        if (timerRef.current) clearInterval(timerRef.current);
    };

    const handleMove = (index) => {
        if (isWon) return;

        // Find empty tile index
        // Note: board values are 0..N-1. Empty tile is the one with value `size*size - 1`
        // Wait, the Board component renders tiles based on the `board` array where `board[i]` is the value at position `i`.
        // The empty tile VALUE is `size*size - 1`.
        // We need to find `i` where `board[i] === size*size - 1`.

        const emptyDetails = board.findIndex(val => val === size * size - 1);

        if (canMove(index, emptyDetails, size)) {
            const newBoard = [...board];
            // Swap
            [newBoard[index], newBoard[emptyDetails]] = [newBoard[emptyDetails], newBoard[index]];

            setBoard(newBoard);
            setMoves(prev => prev + 1);

            if (checkWin(newBoard)) {
                setIsWon(true);
                setIsPlaying(false);
                stopTimer();
            }
        }
    };

    return (
        <div className="min-h-screen bg-wood-pattern p-4 flex flex-col items-center">
            {/* Header Controls */}
            <div className="w-full max-w-4xl flex justify-between items-center mb-6 wood-panel shadow-lg">
                <Button onClick={() => navigate('/')} className="!px-3 !py-1 text-sm">
                    <ArrowLeft size={18} className="mr-1 inline" /> Back
                </Button>
                <span className="font-serif font-bold text-xl hidden sm:block">Level {size}x{size}</span>
                <Button onClick={startNewGame} className="!px-3 !py-1 text-sm bg-wood-dark">
                    <RotateCcw size={18} className="mr-1 inline" /> Restart
                </Button>
            </div>

            <div className="w-full max-w-5xl flex flex-col lg:flex-row gap-8 items-start justify-center">

                {/* Left Stats Panel (Desktop) / Top (Mobile) */}
                <div className="wood-panel flex lg:flex-col flex-row gap-4 w-full lg:w-48 justify-center items-center">
                    <Timer time={time} isRunning={isPlaying} />
                    <Moves count={moves} />

                    <div className="relative group mt-0 lg:mt-4">
                        <Button
                            onMouseDown={() => setShowPreview(true)}
                            onMouseUp={() => setShowPreview(false)}
                            onTouchStart={() => setShowPreview(true)}
                            onTouchEnd={() => setShowPreview(false)}
                            className="w-full touch-none select-none"
                        >
                            <ImageIcon size={20} className="inline mr-2" /> Peek
                        </Button>
                        {/* Hover/Click Preview */}
                        {(showPreview) && (
                            <div className="absolute z-50 top-full mt-2 left-1/2 -translate-x-1/2 w-48 h-48 bg-white p-1 rounded shadow-2xl border-4 border-wood-deep">
                                <img src={IMAGE_URL} alt="Solution" className="w-full h-full object-cover" />
                            </div>
                        )}
                    </div>
                </div>

                {/* Game Area */}
                <div className="flex-1 flex justify-center w-full">
                    <Board
                        board={board}
                        size={size}
                        imageSrc={IMAGE_URL}
                        onMove={handleMove}
                    />
                </div>

                {/* Right Panel (Desktop) - Solution Reference */}
                <div className="hidden lg:block w-48 wood-panel text-center">
                    <h3 className="text-sm font-bold mb-2 text-wood-deep">Target</h3>
                    <div className="w-full aspect-square bg-wood-dark p-1 rounded overflow-hidden">
                        <img src={IMAGE_URL} alt="Solution" className="w-full h-full object-cover opacity-90" />
                    </div>
                </div>
            </div>

            <Modal
                isOpen={isWon}
                time={new Date(time * 1000).toISOString().substr(14, 5)}
                moves={moves}
                onRestart={startNewGame}
                onClose={() => setIsWon(false)}
            />
        </div>
    );
};

export default Game;
