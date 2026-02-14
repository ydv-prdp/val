"use client";

import React, { useEffect, useState } from 'react';
import styles from './HeartCanvas.module.css';

const HeartCanvas: React.FC = () => {
    const [hearts, setHearts] = useState<{ id: number; left: string; delay: string; duration: string; size: string; opacity: number }[]>([]);

    useEffect(() => {
        const newHearts = Array.from({ length: 40 }).map((_, i) => ({
            id: i,
            left: `${Math.random() * 100}%`,
            delay: `${Math.random() * 10}s`,
            duration: `${7 + Math.random() * 8}s`,
            size: `${10 + Math.random() * 30}px`,
            opacity: 0.2 + Math.random() * 0.6
        }));
        setHearts(newHearts);
    }, []);

    return (
        <div className={styles.container}>
            {hearts.map((heart) => (
                <div
                    key={heart.id}
                    className="floating-heart"
                    style={{
                        left: heart.left,
                        animationDelay: heart.delay,
                        animationDuration: heart.duration,
                        fontSize: heart.size,
                        opacity: heart.opacity,
                    }}
                >
                    ❤️
                </div>
            ))}
        </div>
    );
};

export default HeartCanvas;
