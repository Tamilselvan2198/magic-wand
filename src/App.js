import React, { useState } from "react";
import "./App.css";
import MagicWand from "./components/MagicWand";
import VoiceRecognition from "./components/VoiceRecognition";
import SpellEffects from "./components/SpellEffects";

function App() {
  const [currentSpell, setCurrentSpell] = useState(null);
  const [spellHistory, setSpellHistory] = useState([]);

  const handleSpellCast = (spell) => {
    setCurrentSpell(spell);
    setSpellHistory((prev) => [...prev.slice(-4), spell]);

    // Play spell sound (you'll need to add audio files)
    // playSpellSound(spell);
  };

  return (
    <div className="App">
      <header className="app-header">
        <h1>Hogwarts Magic Wand</h1>
        <p>Speak a spell to cast magic!</p>
      </header>

      <div className="main-content">
        <SpellEffects currentSpell={currentSpell} />

        <div className="wand-section">
          <MagicWand currentSpell={currentSpell} />
        </div>

        <div className="controls-section">
          <VoiceRecognition onSpellCast={handleSpellCast} />
        </div>

        <div className="spell-history">
          <h3>Recent Spells:</h3>
          <div className="history-list">
            {spellHistory.map((spell, index) => (
              <span key={index} className="spell-tag">
                {spell}
              </span>
            ))}
          </div>
        </div>

        <div className="spell-guide">
          <h3>Available Spells:</h3>
          <ul>
            <li>"Lumos" - Creates light</li>
            <li>"Nox" - Extinguishes light</li>
            <li>"Wingardium Leviosa" - Levitates objects</li>
            <li>"Expelliarmus" - Disarming charm</li>
            <li>"Expecto Patronum" - Patronus charm</li>
            <li>"Accio" - Summoning charm</li>
            <li>"Stupify" - Stunning spell</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default App;
