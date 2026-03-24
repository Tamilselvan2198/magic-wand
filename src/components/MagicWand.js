import { useState, useEffect } from "react";
import "./MagicWand.css";

const MagicWand = ({ currentSpell }) => {
  const [wandGlow, setWandGlow] = useState(false);
  const [sparkles, setSparkles] = useState([]);

  useEffect(() => {
    if (currentSpell) {
      // Trigger wand effects when spell is cast
      setWandGlow(true);
      createSparkles();

      // Reset after animation
      const timer = setTimeout(() => {
        setWandGlow(false);
      }, 3000);

      return () => clearTimeout(timer);
    }
  }, [currentSpell]);

  const createSparkles = () => {
    const newSparkles = [];
    for (let i = 0; i < 20; i++) {
      newSparkles.push({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        delay: Math.random() * 2,
      });
    }
    setSparkles(newSparkles);

    setTimeout(() => setSparkles([]), 2000);
  };

  return (
    <div className="wand-container">
      <div className={`wand ${wandGlow ? "wand-glow" : ""}`}>
        <div className="wand-handle">
          <div className="wand-details"></div>
        </div>
        <div className="wand-core">
          {sparkles.map((sparkle) => (
            <div
              key={sparkle.id}
              className="sparkle"
              style={{
                left: `${sparkle.x}%`,
                top: `${sparkle.y}%`,
                animationDelay: `${sparkle.delay}s`,
              }}
            ></div>
          ))}
        </div>
      </div>
      {currentSpell && (
        <div className="spell-cast">
          Spell Cast: <strong>{currentSpell}</strong>
        </div>
      )}
    </div>
  );
};

export default MagicWand;
