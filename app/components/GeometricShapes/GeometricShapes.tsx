'use client';

import { motion } from 'framer-motion';

export default function GeometricShapes() {
  // Color palette
  const colors = ['#fea3d2', '#ffaa29', '#039278', '#bfb0f3'];
  
  // Generate random positions and sizes for shapes - mixed and spread out with random colors
  const shapes = [
    { type: 'circle', size: 100, x: '8%', y: '12%', delay: 0, color: '#fea3d2' },
    { type: 'triangle', size: 75, x: '25%', y: '8%', delay: 0.1, color: '#ffaa29' },
    { type: 'rectangle', size: 80, x: '45%', y: '15%', delay: 0.2, color: '#039278' },
    { type: 'polygon', size: 90, x: '65%', y: '10%', delay: 0.3, color: '#bfb0f3' },
    { type: 'circle', size: 60, x: '85%', y: '18%', delay: 0.4, color: '#fea3d2' },
    { type: 'triangle', size: 85, x: '12%', y: '35%', delay: 0.5, color: '#039278' },
    { type: 'rectangle', size: 70, x: '35%', y: '40%', delay: 0.6, color: '#bfb0f3' },
    { type: 'polygon', size: 95, x: '55%', y: '35%', delay: 0.7, color: '#ffaa29' },
    { type: 'circle', size: 110, x: '75%', y: '42%', delay: 0.8, color: '#039278' },
    { type: 'triangle', size: 65, x: '5%', y: '60%', delay: 0.9, color: '#bfb0f3' },
    { type: 'rectangle', size: 85, x: '28%', y: '65%', delay: 1.0, color: '#fea3d2' },
    { type: 'polygon', size: 75, x: '50%', y: '70%', delay: 1.1, color: '#ffaa29' },
    { type: 'circle', size: 80, x: '72%', y: '68%', delay: 1.2, color: '#039278' },
  ];

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {shapes.map((shape, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0.3, scale: 0.9 }}
          animate={{
            opacity: [0.3, 0.5, 0.3],
            scale: [1, 1.15, 1],
            x: [0, 20, 0],
            y: [0, 20, 0],
          }}
          transition={{
            duration: 6 + index * 0.5,
            delay: shape.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="absolute"
          style={{
            left: shape.x,
            top: shape.y,
            width: shape.size,
            height: shape.size,
          }}
        >
          {shape.type === 'circle' ? (
            <div className="w-full h-full rounded-full" style={{ backgroundColor: shape.color, opacity: 0.4 }} />
          ) : shape.type === 'triangle' ? (
            <div
              className="w-full h-full"
              style={{
                backgroundColor: shape.color,
                clipPath: 'polygon(50% 0%, 0% 100%, 100% 100%)',
                opacity: 0.4,
              }}
            />
          ) : shape.type === 'rectangle' ? (
            <div
              className="w-full h-full rounded-lg"
              style={{
                backgroundColor: shape.color,
                opacity: 0.4,
                transform: `rotate(${Math.random() * 45}deg)`,
              }}
            />
          ) : (
            <div
              className="w-full h-full"
              style={{
                backgroundColor: shape.color,
                clipPath: 'polygon(30% 0%, 70% 0%, 100% 30%, 100% 70%, 70% 100%, 30% 100%, 0% 70%, 0% 30%)',
                opacity: 0.4,
                transform: `rotate(${Math.random() * 360}deg)`,
              }}
            />
          )}
        </motion.div>
      ))}
    </div>
  );
}
