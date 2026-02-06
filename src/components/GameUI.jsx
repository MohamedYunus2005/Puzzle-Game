import React from 'react';
import { Move, RefreshCw } from 'lucide-react';
import Button from './Button';

export const Moves = ({ count }) => (
    <div className="flex items-center gap-2 bg-wood-deep text-cream px-4 py-2 rounded-lg shadow-inner-wood font-mono text-xl">
        <Move size={20} />
        <span>{count}</span>
    </div>
);

export const Modal = ({ isOpen, time, moves, onRestart, onClose }) => {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-in fade-in duration-300">
            <div className="bg-wood lg:w-96 w-full p-1 rounded-xl shadow-2xl transform scale-100 transition-all">
                <div className="bg-cream rounded-lg p-6 text-center border-4 border-wood-light border-dashed">
                    <h2 className="text-3xl font-bold text-wood-deep mb-2 font-serif">Puzzle Solved!</h2>
                    <div className="my-6 space-y-2 text-wood-dark text-lg">
                        <p className="flex justify-between px-8"><span>Time:</span> <span className="font-bold">{time}</span></p>
                        <p className="flex justify-between px-8"><span>Moves:</span> <span className="font-bold">{moves}</span></p>
                    </div>

                    <div className="flex gap-4 justify-center mt-6">
                        <Button onClick={onRestart} className="flex items-center gap-2">
                            <RefreshCw size={18} /> Play Again
                        </Button>
                        <Button onClick={onClose} className="bg-wood-dark hover:bg-wood-deep">
                            Close
                        </Button>
                    </div>
                </div>
            </div>
        </div>
    );
};
