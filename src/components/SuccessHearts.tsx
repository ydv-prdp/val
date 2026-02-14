"use client";

import React, { useEffect, useState } from 'react';

const SuccessHearts: React.FC = () => {
    const [hearts, setHearts] = useState<{ id: number; x: string; y: string; color: string }[]>([]);

    useEffect(() => {
        const newHearts = Array.from({ length: 50 }).map((_, i) => ({
            id: i,
            x: `${(Math.random() - 0.5) * 800}px`,
            y: `${(Math.random() - 0.5) * 800}px`,
            color: ['#ff4d6d', '#ffb3c1', '#ff758f', '#ff8fa3'][Math.floor(Math.random() * 4)],
        }));
        setHearts(newHearts);
    }, []);

    return (
        <div className="fixed inset-0 flex items-center justify-center pointer-events-none z-50">
            {hearts.map((heart) => (
                <div
                    key={heart.id}
                    className="success-heart"
                    style={{
                        '--x': heart.x,
                        '--y': heart.y,
                        color: heart.color,
                    } as React.CSSProperties}
                >
                    ❤️
                </div>
            ))}
        </div>
    );
};

export default SuccessHearts;
