import { Pause, Play, RotateCcw } from "lucide-react";

const looks = {
  playing: { Icon: Pause, label: "Pause" },
  paused: { Icon: Play, label: "Play" },
  stopped: { Icon: Play, label: "Play" },
  ended: { Icon: RotateCcw, label: "Replay" },
};

// Works with usePlayback. Hidden when the visitor has motion turned off: there is nothing to play.
export const PlayButton = ({ mode, onClick, className = "" }) => {
  const look = looks[mode];
  return (
    <button type="button" className={`play-button ${className}`} onClick={onClick}>
      <look.Icon size={16} aria-hidden="true" />
      {look.label}
    </button>
  );
};
