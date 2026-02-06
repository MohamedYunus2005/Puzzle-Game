import React from 'react';
import classNames from 'classnames';

const Tile = ({ index, value, size, imageSrc, onClick, isEmpty }) => {
    // If it's the empty tile, don't render anything visible (or render placeholder)
    if (isEmpty) return null;

    // Current position in grid (where it is now)
    const currentRow = Math.floor(index / size);
    const currentCol = index % size;

    // Original position in image (what part of image to show)
    const originalRow = Math.floor(value / size);
    const originalCol = value % size;

    // Calculate percentages for positioning and background
    const posTop = `${currentRow * (100 / size)}%`;
    const posLeft = `${currentCol * (100 / size)}%`;

    const bgSize = `${size * 100}%`;
    const bgPosX = `${originalCol * (100 / (size - 1))}%`;
    const bgPosY = `${originalRow * (100 / (size - 1))}%`;

    return (
        <div
            onClick={onClick}
            style={{
                top: posTop,
                left: posLeft,
                width: `${100 / size}%`,
                height: `${100 / size}%`,
                backgroundImage: `url(${imageSrc})`,
                backgroundSize: bgSize,
                backgroundPosition: `${bgPosX} ${bgPosY}`,
            }}
            className={classNames(
                "absolute cursor-pointer transition-all duration-300 ease-in-out border border-wood-light/30 shadow-tile rounded-sm box-border hover:brightness-110 z-10",
                // Add a slight inset shadow for depth
            )}
        >
            {/* Optional: Number overlay for easier debugging/playing on hard levels */}
            {/* <span className="absolute top-1 left-1 text-xs text-white bg-black/50 px-1 rounded">{value + 1}</span> */}
        </div>
    );
};

export default Tile;
