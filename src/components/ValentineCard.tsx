"use client";

import React, { useState, useEffect } from 'react';
import styles from './ValentineCard.module.css';

import SuccessHearts from './SuccessHearts';

const ValentineCard: React.FC = () => {
    const [noPosition, setNoPosition] = useState({ top: 'auto', left: 'auto' });
    const [isYes, setIsYes] = useState(false);
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    const moveNo = () => {
        const x = Math.random() * (window.innerWidth - 100);
        const y = Math.random() * (window.innerHeight - 100);
        setNoPosition({ top: `${y}px`, left: `${x}px` });
    };

    if (isYes) {
        return (
            <>
                <SuccessHearts />
                <div className={`${styles.card} glass-morphism animate-fade-in`}>
                    <h1 className={styles.title}>I knew you were going to say YES! ❤️</h1>
                    <p className={styles.text}>You've made you secc husband PRDP CHHVU YDV the happiest person</p>
                    <div className={styles.celebration}>🌹✨💖✨🌹</div>
                </div>
            </>
        );
    }

    return (
        <div className={`${styles.card} glass-morphism`}>
            <h1 className={styles.title}>Will you be my Valentine?</h1>
            <div className={styles.actions}>
                <button
                    className={`${styles.yesBtn} animate-heartbeat`}
                    onClick={() => setIsYes(true)}
                >
                    Yes
                </button>
                <button
                    className={styles.noBtn}
                    style={mounted && noPosition.top !== 'auto' ? { position: 'fixed', ...noPosition } : {}}
                    onMouseEnter={moveNo}
                    onClick={moveNo}
                >
                    No
                </button>
            </div>
        </div>
    );
};

export default ValentineCard;
