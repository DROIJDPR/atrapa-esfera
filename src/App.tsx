import { Canvas } from '@react-three/fiber';
import Player from './components/Player';
import Target from './components/Target';
import { useState, useEffect } from 'react';

export default function App() {

  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(60);
  
  const [targetPosition, setTargetPosition] = useState<[number, number, number]>([2, 0.5, 0]);

  const [playerPosition, setPlayerPosition] = useState<[number, number, number]>([0, 0.5, 0]);
  console.log(playerPosition);

  const distance = Math.sqrt(
    (playerPosition[0] - targetPosition[0]) ** 2 +
    (playerPosition[2] - targetPosition[2]) ** 2
  );

  useEffect(() => {

      const timer = setInterval(() => {
        setTimeLeft((currentTime) => {
          if (currentTime <= 1) {
            clearInterval(timer);
            return 0;
          }
          return currentTime - 1;
        });
      }, 1000);

      return () => clearInterval(timer);
  }, []);
  
  useEffect(() => {
    if (distance < 1 && timeLeft > 0) {
      setScore((currentScore) => currentScore + 1);

      setTargetPosition([
        Math.random() * 8 - 4,
        0.5,
        Math.random() * 8 - 4,
      ]);
    }
  }, [distance]);
  return (
    <>
    <div 
      style={{
        position: 'absolute',
        top: 20,
        left: 20,
        fontSize: 24,
        zIndex: 100,
      }}
    >
      <div>Score: {score}</div>
      <div>Tiempo: {timeLeft}</div>
    </div>

    {timeLeft === 0 && (
      <div 
        style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          fontSize: 48,
          fontWeight: 'bold',
          zIndex: 200,
        }}
        >
          Game Over
        </div>
    )}
    
    <Canvas 
    camera={{ position: [0, 10, 15] }}
    style={{
      width: '100vw',
      height: '100vh',
    }}
    >
    <ambientLight intensity={2} />

    {/* Piso */}
    <mesh rotation={[-Math.PI / 2, 0, 0]} >
      <planeGeometry args={[100, 100]} />
      <meshStandardMaterial />
    </mesh>
   
   <Player onPositionChange={setPlayerPosition} />
   
   <Target position={targetPosition} />
  </Canvas>
  </>
  )
}