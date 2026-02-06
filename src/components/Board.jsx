import React from 'react';
import Tile from './Tile';

const Board = ({ board, size, imageSrc, onMove }) => {
    return (
        <div className="board-container w-full max-w-lg aspect-square relative mx-auto my-4 bg-wood-dark border-4 border-wood-deep rounded-xl overflow-hidden shadow-2xl">
            {/* Grid Background (optional for empty slot visualization) */}
            <div
                className="absolute inset-0 grid w-full h-full opacity-20 pointer-events-none"
                style={{ gridTemplateColumns: `repeat(${size}, 1fr)` }}
            >
                {Array.from({ length: size * size }).map((_, i) => (
                    <div key={i} className="border border-wood-light/50"></div>
                ))}
            </div>

            <div className="relative w-full h-full">
                {board.map((value, index) => (
                    <Tile
                        key={`${value}-${size}`} // Key by value so React diffs them correctly for animation? No, key by value keeps the DOM element same for the "piece", enabling transition.
                        index={index}            // Current position
                        value={value}           // Content (Image slice)
                        size={size}
                        imageSrc={imageSrc}
                        isEmpty={value === size * size - 1} // Last value is empty
                        onClick={() => onMove(index)}
                    />
                ))}
            </div>
        </div>
    );
};

export default Board;
