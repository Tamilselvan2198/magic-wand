import { useState, useEffect } from "react";
import SpeechRecognition, {
  useSpeechRecognition,
} from "react-speech-recognition";

const VoiceRecognition = ({ onSpellCast }) => {
  const [isListening, setIsListening] = useState(false);

  const commands = [
    {
      command: ["lumos", "Lumos", "illuminato"],
      callback: () => onSpellCast("lumos"),
    },
    {
      command: ["nox", "KNox", "extinguish"],
      callback: () => onSpellCast("nox"),
    },
    {
      command: ["wingardium leviosa", "Wingardium Leviosa", "levitate"],
      callback: () => onSpellCast("wingardium"),
    },
    {
      command: ["expelliarmus", "Expelliarmus", "disarm"],
      callback: () => onSpellCast("expelliarmus"),
    },
    {
      command: ["expecto patronum", "Expecto Patronum", "patronus"],
      callback: () => onSpellCast("patronum"),
    },
    {
      command: ["accio", "Accio", "summon"],
      callback: () => onSpellCast("accio"),
    },
    {
      command: ["stupify", "Stupify", "stun"],
      callback: () => onSpellCast("stupify"),
    },
  ];

  const {
    transcript,
    listening,
    resetTranscript,
    browserSupportsSpeechRecognition,
  } = useSpeechRecognition({ commands });

  const startListening = () => {
    setIsListening(true);
    SpeechRecognition.startListening({ continuous: true });
  };

  const stopListening = () => {
    setIsListening(false);
    SpeechRecognition.stopListening();
    resetTranscript();
  };

  if (!browserSupportsSpeechRecognition) {
    return <div>Browser doesn't support speech recognition.</div>;
  }

  return (
    <div className="voice-controls">
      <button
        onClick={isListening ? stopListening : startListening}
        className={`listen-btn ${isListening ? "listening" : ""}`}
      >
        {isListening ? "🛑 Stop Listening" : "🎤 Start Magic"}
      </button>
      <p className="transcript">Heard: {transcript}</p>
      <p className="status">
        Status: {listening ? "🎤 Listening for spells..." : "⏸️ Ready"}
      </p>
    </div>
  );
};

export default VoiceRecognition;
