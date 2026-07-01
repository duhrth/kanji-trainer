import { useEffect, useState } from "react";
import * as wanakana from "wanakana";
import { n5Kanji } from "./data/n5";

const kanji = n5Kanji.map((item) => ({
  character: item.kanji,
  answer: item.kunyomi[0],
  reading: item.kunyomi.join(" / "),
  level: item.jlpt,
}));

export default function App() {
  const [index, setIndex] = useState(0);
  const [input, setInput] = useState("");
  const [status, setStatus] = useState<null | "correct" | "wrong">(null);

  const card = kanji[index];
  const progress = ((index + 1) / kanji.length) * 100;
const total = kanji.length;

  function nextCard() {
    setInput("");
    setStatus(null);
    setIndex((prev) => (prev + 1) % kanji.length);
  }

  function checkAnswer() {
    const user = input.trim();
    const correct = card.answer;

    if (user === correct) {
      setStatus("correct");
      setTimeout(nextCard, 400);
    } else {
      setStatus("wrong");
    }
  }

  useEffect(() => {
    function handleKey(e: KeyboardEvent) {
      if (e.code === "Enter") {
        checkAnswer();
      }
    }

    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [input, index]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-zinc-950 text-white">

      <div className="text-sm text-zinc-400 mb-2">
  {card.level}
</div>

<div className="w-80 mb-6">
  <div className="flex justify-between text-xs text-zinc-400 mb-1">
    <span>{index + 1} / {total} · {Math.round(progress)}%</span>
  </div>

  <div className="w-full bg-zinc-800 rounded-full h-2">
    <div
      className="bg-green-500 h-2 rounded-full transition-all duration-300"
      style={{ width: `${progress}%` }}
    />
  </div>
</div>

<div className="text-6xl mb-6">
  {card.character}
</div>

      <input
  className="px-4 py-2 rounded bg-zinc-800 text-white outline-none text-center"
  value={input}
  onChange={(e) => {
  const hira = wanakana.toHiragana(e.target.value, { IMEMode: true });
  setInput(hira);

  if (hira.trim() === card.answer) {
    setStatus("correct");
    setTimeout(nextCard, 400);
  }
}}
  placeholder="type romaji (mi → み)"
/>

      <button
        onClick={checkAnswer}
        className="mt-4 px-4 py-2 bg-white text-black rounded"
      >
        Check
      </button>

      {status === "correct" && (
        <div className="mt-4 text-green-400">Correct ✓</div>
      )}

      {status === "wrong" && (
        <div className="mt-4 text-red-400">Try again</div>
      )}

      <div className="mt-4 text-xs text-zinc-500">
        Press Enter
      </div>
    </div>
  );
}