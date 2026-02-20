import React, { useEffect, useRef, useState } from 'react';

export function PixelatedCanvas({
    src,
    width,
    height,
    cellSize = 4,
    dotScale = 1,
    shape = 'square',
    backgroundColor = '#000000',
    dropoutStrength = 0,
    interactive = false,
    distortionStrength = 0,
    distortionRadius = 0,
    distortionMode = 'repel',
    followSpeed = 0.1,
    jitterStrength = 0,
    jitterSpeed = 1,
    sampleAverage = false,
    className,
    ...props
}) {
    const canvasRef = useRef(null);
    const [image, setImage] = useState(null);
    const mouseRef = useRef({ x: -1000, y: -1000 });
    const particlesRef = useRef([]);
    const animationRef = useRef(null);

    useEffect(() => {
        const img = new Image();
        img.crossOrigin = "Anonymous";
        img.src = src;
        img.onload = () => setImage(img);
    }, [src]);

    useEffect(() => {
        if (!image || !canvasRef.current) return;

        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d');

        // Create offscreen canvas for pixel data
        const offscreen = document.createElement('canvas');
        const offCtx = offscreen.getContext('2d');

        const cols = Math.ceil(width / cellSize);
        const rows = Math.ceil(height / cellSize);

        offscreen.width = cols;
        offscreen.height = rows;

        // Draw image to offscreen canvas to get pixel data
        offCtx.drawImage(image, 0, 0, cols, rows);
        const imgData = offCtx.getImageData(0, 0, cols, rows).data;

        // Initialize particles
        particlesRef.current = [];
        for (let y = 0; y < rows; y++) {
            for (let x = 0; x < cols; x++) {
                const i = (y * cols + x) * 4;

                // Skip transparent pixels or based on dropout
                if (imgData[i + 3] < 128 || Math.random() < dropoutStrength) continue;

                const color = `rgba(${imgData[i]}, ${imgData[i + 1]}, ${imgData[i + 2]}, ${imgData[i + 3] / 255})`;

                particlesRef.current.push({
                    x: x * cellSize, // Target x
                    y: y * cellSize, // Target y
                    currentX: x * cellSize,
                    currentY: y * cellSize,
                    color,
                    originX: x * cellSize,
                    originY: y * cellSize,
                    jitterPhase: Math.random() * Math.PI * 2
                });
            }
        }

        const animate = () => {
            ctx.fillStyle = backgroundColor;
            ctx.fillRect(0, 0, width, height);

            particlesRef.current.forEach(particle => {
                let targetX = particle.originX;
                let targetY = particle.originY;

                // Apply interaction
                if (interactive) {
                    const dx = mouseRef.current.x - particle.currentX;
                    const dy = mouseRef.current.y - particle.currentY;
                    const distance = Math.sqrt(dx * dx + dy * dy);

                    if (distance < distortionRadius) {
                        const force = (distortionRadius - distance) / distortionRadius;
                        const angle = Math.atan2(dy, dx);

                        if (distortionMode === 'repel') {
                            targetX -= Math.cos(angle) * force * distortionStrength * 50;
                            targetY -= Math.sin(angle) * force * distortionStrength * 50;
                        } else if (distortionMode === 'attract') {
                            targetX += Math.cos(angle) * force * distortionStrength * 50;
                            targetY += Math.sin(angle) * force * distortionStrength * 50;
                        }
                    }
                }

                // Apply jitter
                if (jitterStrength > 0) {
                    particle.jitterPhase += jitterSpeed * 0.1;
                    targetX += Math.sin(particle.jitterPhase) * jitterStrength;
                    targetY += Math.cos(particle.jitterPhase) * jitterStrength;
                }

                // Smooth follow
                particle.currentX += (targetX - particle.currentX) * followSpeed;
                particle.currentY += (targetY - particle.currentY) * followSpeed;

                // Draw
                ctx.fillStyle = particle.color;
                const size = cellSize * dotScale;

                if (shape === 'circle') {
                    ctx.beginPath();
                    ctx.arc(particle.currentX + cellSize / 2, particle.currentY + cellSize / 2, size / 2, 0, Math.PI * 2);
                    ctx.fill();
                } else {
                    ctx.fillRect(particle.currentX + (cellSize - size) / 2, particle.currentY + (cellSize - size) / 2, size, size);
                }
            });

            animationRef.current = requestAnimationFrame(animate);
        };

        animate();

        return () => {
            if (animationRef.current) cancelAnimationFrame(animationRef.current);
        };
    }, [image, width, height, cellSize, dotScale, shape, backgroundColor, dropoutStrength, interactive, distortionStrength, distortionRadius, distortionMode, followSpeed, jitterStrength, jitterSpeed]);

    const handleMouseMove = (e) => {
        if (!interactive || !canvasRef.current) return;
        const rect = canvasRef.current.getBoundingClientRect();
        mouseRef.current = {
            x: e.clientX - rect.left,
            y: e.clientY - rect.top
        };
    };

    const handleMouseLeave = () => {
        mouseRef.current = { x: -1000, y: -1000 };
    };

    return (
        <canvas
            ref={canvasRef}
            width={width}
            height={height}
            className={className}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{ width, height, cursor: interactive ? 'none' : 'default' }}
            {...props}
        />
    );
}
