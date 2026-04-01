'use client';

import { useEffect, useRef, useCallback } from 'react';

interface HeatCell {
  value: number;
  targetValue: number;
}

interface HeatMapBackgroundProps {
  intensity?: number;
  speed?: number;
  interactive?: boolean;
}

export function HeatMapBackground({
  intensity = 0.7,
  speed = 0.02,
  interactive = true,
}: HeatMapBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number>();
  const cellsRef = useRef<HeatCell[][]>([]);
  const mouseRef = useRef({ x: -1000, y: -1000 });

  // Color palette - futuristic heat map
  const getHeatColor = useCallback((value: number, x: number, y: number) => {
    // Deep purple/black base
    const baseR = 15;
    const baseG = 5;
    const baseB = 30;

    // Heat colors
    const heatIntensity = value * intensity;

    // Add some variation based on position for texture
    const variation = Math.sin(x * 0.1) * Math.cos(y * 0.1) * 0.1;

    const r = Math.min(255, baseR + heatIntensity * 255 + variation * 50);
    const g = Math.min(255, baseG + heatIntensity * 180 * (1 - value) + variation * 30);
    const b = Math.min(255, baseB + heatIntensity * 100 + variation * 80);

    return `rgb(${Math.floor(r)}, ${Math.floor(g)}, ${Math.floor(b)})`;
  }, [intensity]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Set canvas size
    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      initCells();
    };

    // Initialize heat cells
    const initCells = () => {
      const cellSize = 20; // Pixel size
      const cols = Math.ceil(canvas.width / cellSize) + 2;
      const rows = Math.ceil(canvas.height / cellSize) + 2;

      cellsRef.current = [];
      for (let y = 0; y < rows; y++) {
        const row: HeatCell[] = [];
        for (let x = 0; x < cols; x++) {
          row.push({
            value: Math.random() * 0.3,
            targetValue: Math.random() * 0.5,
          });
        }
        cellsRef.current.push(row);
      }
    };

    // Update cells
    const updateCells = () => {
      const cells = cellsRef.current;
      const cellSize = 20;
      const cols = cells[0]?.length || 0;
      const rows = cells.length;

      for (let y = 1; y < rows - 1; y++) {
        for (let x = 1; x < cols - 1; x++) {
          const cell = cells[y][x];

          // Smooth transition to target
          cell.value += (cell.targetValue - cell.value) * speed;

          // Randomly change target
          if (Math.random() < 0.001) {
            cell.targetValue = Math.random() * 0.8;
          }

          // Heat diffusion - average with neighbors
          const neighbors = [
            cells[y - 1][x],
            cells[y + 1][x],
            cells[y][x - 1],
            cells[y][x + 1],
          ];
          const avgNeighbor = neighbors.reduce((sum, n) => sum + n.value, 0) / 4;
          cell.value = cell.value * 0.9 + avgNeighbor * 0.1;

          // Mouse interaction
          if (interactive) {
            const cellPixelX = x * cellSize;
            const cellPixelY = y * cellSize;
            const dx = cellPixelX - mouseRef.current.x;
            const dy = cellPixelY - mouseRef.current.y;
            const dist = Math.sqrt(dx * dx + dy * dy);

            if (dist < 150) {
              const influence = (1 - dist / 150) * 0.8;
              cell.targetValue = Math.min(1, cell.targetValue + influence);
            }
          }
        }
      }
    };

    // Render
    const render = () => {
      const cells = cellsRef.current;
      const cellSize = 20;

      for (let y = 0; y < cells.length; y++) {
        for (let x = 0; x < cells[0].length; x++) {
          const cell = cells[y][x];
          ctx.fillStyle = getHeatColor(cell.value, x, y);
          ctx.fillRect(x * cellSize, y * cellSize, cellSize + 1, cellSize + 1);
        }
      }
    };

    // Animation loop
    const animate = () => {
      updateCells();
      render();
      animationRef.current = requestAnimationFrame(animate);
    };

    // Mouse tracking
    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current = { x: e.clientX, y: e.clientY };
    };

    const handleMouseLeave = () => {
      mouseRef.current = { x: -1000, y: -1000 };
    };

    // Init
    resize();
    window.addEventListener('resize', resize);
    if (interactive) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseleave', handleMouseLeave);
    }

    // Start animation
    animate();

    // Cleanup
    return () => {
      window.removeEventListener('resize', resize);
      if (interactive) {
        window.removeEventListener('mousemove', handleMouseMove);
        window.removeEventListener('mouseleave', handleMouseLeave);
      }
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [intensity, speed, interactive, getHeatColor]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 -z-10"
      style={{ width: '100%', height: '100%' }}
    />
  );
}
