import React, { CSSProperties } from 'react';
import './Fireworks.css';

interface Firework {
    left: number,
    top: number,
    size: number,
    color: string,
    duration: number,
    delay: number,
    /** The outer ring bursts once more, with sparks of this color mixed in */
    crackle?: string
}

// Positions are percent of the screen. The ones in the middle are kept high, above the text.
const fireworks: Firework[] = [
    { left: 20, top: 24, size: 230, color: '#f6c442', duration: 6.5, delay: 0, crackle: '#ffeebb' },
    { left: 80, top: 20, size: 250, color: '#e8618e', duration: 7.1, delay: 1.4, crackle: '#ffcfdd' },
    { left: 52, top: 11, size: 170, color: '#45c38f', duration: 7.7, delay: 2.9, crackle: '#cdf7e3' },
    { left: 8, top: 46, size: 170, color: '#bb69eb', duration: 8.3, delay: 4.1 },
    { left: 92, top: 48, size: 180, color: '#f6c442', duration: 8.9, delay: 5.2 },
    { left: 35, top: 13, size: 150, color: '#f16e45', duration: 9.5, delay: 6.3 },
    { left: 67, top: 12, size: 150, color: '#259ea3', duration: 10.1, delay: 3.6 },
];

const ring = (count: number, radius: number, turn = 0) => (
    Array.from({ length: count }, (_, i) => {
        const angle = (i / count + turn) * 2 * Math.PI;
        return { x: Math.cos(angle) * radius, y: Math.sin(angle) * radius };
    })
);

const outerSparks = ring(14, 88);
const innerSparks = ring(9, 50, 0.03);

// A small star around every spark in the outer ring. They go off slightly out of step.
const crackles = outerSparks.map((spark, i) => ({
    late: (i * 5 % 14) * 0.035,
    stars: ring(7, 17, i * 0.07).map(({ x, y }) => ({ from: spark, to: { x: spark.x + x, y: spark.y + y } })),
}));

const sparkStyle = ({ x, y }: { x: number, y: number }) => (
    { '--x': `${x.toFixed(1)}px`, '--y': `${y.toFixed(1)}px` } as CSSProperties
);

const Fireworks = () => (
    <div className="fireworks" aria-hidden="true">
        {fireworks.map(({ left, top, size, color, duration, delay, crackle }, i) => (
            <svg
                key={i}
                className="firework"
                viewBox="-100 -100 200 200"
                xmlns="http://www.w3.org/2000/svg"
                style={{
                    left: `${left}%`,
                    top: `${top}%`,
                    width: size,
                    '--duration': `${duration}s`,
                    '--delay': `${delay}s`
                } as CSSProperties}
            >
                <defs>
                    <radialGradient id={`firework-glow-${i}`}>
                        <stop offset={0} stopColor={color} stopOpacity={0.45} />
                        <stop offset={1} stopColor={color} stopOpacity={0} />
                    </radialGradient>
                </defs>
                <circle className="firework__glow" r={100} fill={`url(#firework-glow-${i})`} />
                <circle className="firework__rocket" r={3.5} fill="#4789ca" />
                {innerSparks.map((spark, n) => (
                    <circle key={`inner-${n}`} className="firework__spark" r={3.5} fill="#4789ca" style={sparkStyle(spark)} />
                ))}
                {outerSparks.map((spark, n) => (
                    <circle key={`outer-${n}`} className={`firework__spark ${crackle ? 'firework__spark--bursts' : ''}`} r={5} fill={color} style={sparkStyle(spark)} />
                ))}
                {crackle && crackles.map(({ late, stars }, n) => stars.map(({ from, to }, m) => (
                    <circle
                        key={`crackle-${n}-${m}`}
                        className="firework__crackle"
                        r={2.2}
                        fill={m % 2 ? color : crackle}
                        style={{
                            ...sparkStyle(from),
                            '--to-x': `${to.x.toFixed(1)}px`,
                            '--to-y': `${to.y.toFixed(1)}px`,
                            animationDelay: `${(delay + late).toFixed(3)}s`
                        } as CSSProperties}
                    />
                )))}
            </svg>
        ))}
    </div>
);

export default Fireworks;
