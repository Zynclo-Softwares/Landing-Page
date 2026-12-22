import { Pause, Play } from "lucide-react";
import { useMotionPaused } from "@/hooks/use-preferences";

export default function MotionToggle({ className = "" }) {
  const [paused, toggle] = useMotionPaused();

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={paused ? "Play background animation" : "Pause background animation"}
      className={`icon-button motion-reduce:hidden ${className}`}
    >
      {paused ? <Play className="h-4 w-4" aria-hidden="true" /> : <Pause className="h-4 w-4" aria-hidden="true" />}
    </button>
  );
}
