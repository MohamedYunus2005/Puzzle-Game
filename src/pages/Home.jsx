import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Layers } from 'lucide-react';
import Button from '../components/Button';

const levels = [
    { size: 3, label: 'Easy (3x3)', color: 'bg-green-600' },
    { size: 4, label: 'Medium (4x4)', color: 'bg-blue-600' },
    { size: 5, label: 'Hard (5x5)', color: 'bg-orange-600' },
    { size: 6, label: 'Expert (6x6)', color: 'bg-red-600' },
    { size: 7, label: 'Master (7x7)', color: 'bg-purple-600' },
];

const Home = () => {
    const navigate = useNavigate();

    return (
        <div className="min-h-screen flex flex-col items-center justify-center p-4 bg-wood-pattern">
            <div className="max-w-md w-full text-center space-y-8 wood-panel">
                <div className="space-y-2">
                    <Layers size={64} className="mx-auto text-wood-deep" />
                    <h1 className="text-4xl font-serif font-bold text-wood-deep drop-shadow-sm">
                        Puzzle Challenge
                    </h1>
                    <p className="text-wood-dark font-medium italic">
                        Slide the tiles to reveal the image
                    </p>
                </div>

                <div className="grid gap-4">
                    {levels.map((level) => (
                        <Button
                            key={level.size}
                            onClick={() => navigate(`/game/${level.size}`)}
                            className="w-full text-lg py-4 flex justify-between items-center group"
                        >
                            <span>{level.label}</span>
                            <span className="opacity-0 group-hover:opacity-100 transition-opacity">
                                →
                            </span>
                        </Button>
                    ))}
                </div>

                <div className="pt-4 text-sm text-wood-dark/70">
                    Select a difficulty to start
                </div>
            </div>
        </div>
    );
};

export default Home;
