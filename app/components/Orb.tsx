"use client";

import { WeatherState } from "@/lib/types";

const GRADIENTS: Record<WeatherState, string> = {
  sunny: "radial-gradient(circle at 35% 30%, #e8c98a, #d9a95e 60%, #b98a45)",
  focused: "radial-gradient(circle at 35% 30%, #8b99a6, #5d6b78 60%, #47525d)",
  foggy: "radial-gradient(circle at 35% 30%, #c4bad6, #a99cc0 60%, #8d80a6)",
  overloaded: "radial-gradient(circle at 35% 30%, #9fb1c2, #7d93a8 60%, #62778c)",
  storm: "radial-gradient(circle at 35% 30%, #48597a, #2b3a55 60%, #1f2b40)",
  recovery: "radial-gradient(circle at 35% 30%, #b0c4b3, #8fa892 60%, #718a75)",
  momentum: "radial-gradient(circle at 35% 30%, #86bfc1, #5f9ea0 60%, #4a8284)",
};

export default function Orb({
  weather,
  size = 132,
}: {
  weather: WeatherState;
  size?: number;
}) {
  return (
    <div
      className="orb"
      role="img"
      aria-label={`Psychological weather: ${weather}`}
      style={{ width: size, height: size, background: GRADIENTS[weather] }}
    />
  );
}
