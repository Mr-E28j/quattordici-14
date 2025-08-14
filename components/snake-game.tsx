"use client"

import React, { useState, useEffect, useCallback } from 'react';

const GRID_SIZE = 20;

const SnakeGame = () => {
  const [snake, setSnake] = useState([{ x: 10, y: 10 }]);
  const [food, setFood] = useState({ x: 15, y: 15 });
  const [direction, setDirection] = useState('RIGHT');
  const [speed, setSpeed] = useState(200);
  const [gameOver, setGameOver] = useState(false);
  const [nextNumber, setNextNumber] = useState(1);

  const generateFood = useCallback(() => {
    setFood({
      x: Math.floor(Math.random() * GRID_SIZE),
      y: Math.floor(Math.random() * GRID_SIZE),
    });
  }, []);

  const moveSnake = useCallback(() => {
    if (gameOver) return;

    setSnake(prevSnake => {
      const newSnake = [...prevSnake];
      const head = { ...newSnake[0] };

      switch (direction) {
        case 'UP':
          head.y -= 1;
          break;
        case 'DOWN':
          head.y += 1;
          break;
        case 'LEFT':
          head.x -= 1;
          break;
        case 'RIGHT':
          head.x += 1;
          break;
      }

      newSnake.unshift(head);

      if (head.x === food.x && head.y === food.y) {
        if (nextNumber === 50) {
          setGameOver(true);
        } else {
          setNextNumber(prev => prev + 1);
          generateFood();
        }
      } else {
        newSnake.pop();
      }

      return newSnake;
    });
  }, [direction, food, gameOver, nextNumber, generateFood]);

  const checkCollision = useCallback(() => {
    const head = snake[0];

    if (
      head.x < 0 ||
      head.x >= GRID_SIZE ||
      head.y < 0 ||
      head.y >= GRID_SIZE
    ) {
      setGameOver(true);
      return;
    }

    for (let i = 1; i < snake.length; i++) {
      if (head.x === snake[i].x && head.y === snake[i].y) {
        setGameOver(true);
        return;
      }
    }
  }, [snake]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'ArrowUp':
          if (direction !== 'DOWN') setDirection('UP');
          break;
        case 'ArrowDown':
          if (direction !== 'UP') setDirection('DOWN');
          break;
        case 'ArrowLeft':
          if (direction !== 'RIGHT') setDirection('LEFT');
          break;
        case 'ArrowRight':
          if (direction !== 'LEFT') setDirection('RIGHT');
          break;
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [direction]);

  useEffect(() => {
    const gameInterval = setInterval(() => {
      moveSnake();
      checkCollision();
    }, speed);

    return () => clearInterval(gameInterval);
  }, [snake, moveSnake, checkCollision, speed]);

  return (
    <div className="game-board">
      {snake.map((segment, index) => (
        <div
          key={index}
          className="snake-segment"
          style={{ left: `${segment.x * 20}px`, top: `${segment.y * 20}px` }}
        />
      ))}
      <div
        className="food"
        style={{ left: `${food.x * 20}px`, top: `${food.y * 20}px` }}
      >
        {nextNumber}
      </div>
      {gameOver && <div className="game-over">Game Over</div>}
    </div>
  );
};

export default SnakeGame;
