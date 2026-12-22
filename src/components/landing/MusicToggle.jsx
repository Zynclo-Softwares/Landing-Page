import { useEffect, useSyncExternalStore } from "react";
import { Volume2, VolumeX } from "lucide-react";
import { followSections, isMusicOn, subscribeMusic, toggleMusic } from "@/lib/section-music";

export default function MusicToggle() {
  const on = useSyncExternalStore(subscribeMusic, isMusicOn, () => false);
  useEffect(followSections, []);

  const Icon = on ? Volume2 : VolumeX;
  const label = on ? "Turn music off" : "Turn music on";

  return (
    <button type="button" onClick={toggleMusic} aria-label={label} title={label} className="icon-button">
      <Icon className="h-4 w-4" aria-hidden="true" />
    </button>
  );
}
