import { useEffect, useState } from "react";
import "./SpellEffects.css";

const SpellEffects = ({ currentSpell }) => {
  const [effects, setEffects] = useState([]);

  useEffect(() => {
    if (currentSpell) {
      // Clear previous effects
      setEffects([]);

      // Add new effect based on spell
      setTimeout(() => {
        setEffects([{ type: currentSpell, id: Date.now() }]);
      }, 100);

      // Remove effect after animation
      const timer = setTimeout(() => {
        setEffects([]);
      }, 4000);

      return () => clearTimeout(timer);
    }
  }, [currentSpell]);

  const renderEffect = (effect) => {
    switch (effect.type) {
      case "lumos":
        return (
          <div key={effect.id} className="effect lumos-effect">
            <div className="light-beam"></div>
            <div className="glowing-orb"></div>
          </div>
        );
      case "nox":
        return (
          <div key={effect.id} className="effect nox-effect">
            <div className="dark-wave"></div>
          </div>
        );
      case "wingardium":
        return (
          <div key={effect.id} className="effect leviosa-effect">
            <div className="floating-objects">
              <div className="floating feather"></div>
              <div className="floating book"></div>
              <div className="floating quill"></div>
            </div>
          </div>
        );
      case "expelliarmus":
        return (
          <div key={effect.id} className="effect expelliarmus-effect">
            <div className="red-spark"></div>
            <div className="force-wave"></div>
          </div>
        );
      case "patronum":
        return (
          <div key={effect.id} className="effect patronum-effect">
            <div className="silver-mist"></div>
            <div className="sparkle-deer"></div>
          </div>
        );
      case "accio":
        return (
          <div key={effect.id} className="effect accio-effect">
            <div className="pulling-force"></div>
          </div>
        );
      case "stupify":
        return (
          <div key={effect.id} className="effect stupify-effect">
            <div className="red-blast"></div>
            <div className="shockwave"></div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="spell-effects-container">{effects.map(renderEffect)}</div>
  );
};

export default SpellEffects;
