import React, { useEffect } from 'react';
import { Clock } from 'lucide-react';

const Timer = ({ time, isRunning }) => {
    const formatTime = (seconds) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    };

    return (
        <div className="flex items-center gap-2 bg-wood-deep text-cream px-4 py-2 rounded-lg shadow-inner-wood font-mono text-xl">
            <Clock size={20} />
            <span>{formatTime(time)}</span>
        </div>
    );
};

export default Timer;
