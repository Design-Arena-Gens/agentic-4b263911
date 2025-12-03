'use client';
import { useEffect, useState } from 'react';
import './styles.css';

export default function Story() {
  const [scene, setScene] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const sceneTimer = setInterval(() => {
      setScene(prev => (prev + 1) % 6);
    }, 5000);

    return () => clearInterval(sceneTimer);
  }, []);

  useEffect(() => {
    setProgress(0);
    const progressTimer = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) return 100;
        return prev + 2;
      });
    }, 100);

    return () => clearInterval(progressTimer);
  }, [scene]);

  const scenes = [
    {
      title: "A Dark Night in the City",
      text: "Spider-Man swings through the city when suddenly, all the lights go out!",
      bgColor: "#1a1a2e",
      spiderman: { left: '60%', top: '40%', action: 'swing' },
      pikachu: { left: '-20%', top: '50%' }
    },
    {
      title: "A New Friend Appears",
      text: "Pikachu appears, sparking with electricity! 'Pika Pika!' he cries.",
      bgColor: "#16213e",
      spiderman: { left: '40%', top: '45%', action: 'stand' },
      pikachu: { left: '60%', top: '50%', spark: true }
    },
    {
      title: "Power Plant Problem",
      text: "Together they discover the power plant has been sabotaged!",
      bgColor: "#0f3460",
      spiderman: { left: '35%', top: '40%', action: 'point' },
      pikachu: { left: '55%', top: '48%' }
    },
    {
      title: "Teamwork Time",
      text: "Spider-Man's webs reconnect the circuits while Pikachu powers them up!",
      bgColor: "#1a508b",
      spiderman: { left: '30%', top: '35%', action: 'web' },
      pikachu: { left: '60%', top: '45%', spark: true, thunder: true }
    },
    {
      title: "Mission Success!",
      text: "The city lights up again! Everyone cheers for the unlikely heroes!",
      bgColor: "#2d4a7c",
      spiderman: { left: '40%', top: '40%', action: 'victory' },
      pikachu: { left: '55%', top: '48%', happy: true }
    },
    {
      title: "New Best Friends",
      text: "Spider-Man and Pikachu high-five as the sun rises. What a team!",
      bgColor: "#ff6b6b",
      spiderman: { left: '42%', top: '42%', action: 'highfive' },
      pikachu: { left: '53%', top: '47%', happy: true }
    }
  ];

  const currentScene = scenes[scene];

  return (
    <div className="story-container" style={{ backgroundColor: currentScene.bgColor }}>
      <div className="progress-bar">
        <div className="progress-fill" style={{ width: `${progress}%` }}></div>
      </div>

      <div className="scene-counter">Scene {scene + 1} of 6</div>

      <div className="characters">
        <div
          className={`spiderman ${currentScene.spiderman.action}`}
          style={{
            left: currentScene.spiderman.left,
            top: currentScene.spiderman.top
          }}
        >
          <div className="spiderman-head"></div>
          <div className="spiderman-body"></div>
          <div className="spiderman-arm-left"></div>
          <div className="spiderman-arm-right"></div>
          <div className="spiderman-leg-left"></div>
          <div className="spiderman-leg-right"></div>
          {currentScene.spiderman.action === 'web' && (
            <>
              <div className="web web-1"></div>
              <div className="web web-2"></div>
            </>
          )}
        </div>

        <div
          className={`pikachu ${currentScene.pikachu.happy ? 'happy' : ''}`}
          style={{
            left: currentScene.pikachu.left,
            top: currentScene.pikachu.top
          }}
        >
          <div className="pikachu-ear-left"></div>
          <div className="pikachu-ear-right"></div>
          <div className="pikachu-head"></div>
          <div className="pikachu-body"></div>
          <div className="pikachu-tail"></div>
          {currentScene.pikachu.spark && (
            <>
              <div className="spark spark-1">⚡</div>
              <div className="spark spark-2">⚡</div>
            </>
          )}
          {currentScene.pikachu.thunder && (
            <div className="thunder">⚡⚡⚡</div>
          )}
        </div>
      </div>

      <div className="text-container">
        <h1 className="scene-title">{currentScene.title}</h1>
        <p className="scene-text">{currentScene.text}</p>
      </div>

      <div className="stars">
        {[...Array(50)].map((_, i) => (
          <div
            key={i}
            className="star"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`
            }}
          ></div>
        ))}
      </div>
    </div>
  );
}
