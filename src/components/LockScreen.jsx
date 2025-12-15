import { useState } from "react";

export default function LockScreen({ onUnlock, onWrong }) {
  const [code, setCode] = useState("");
  const PASSCODE = "1219"; // 🎂 MMDD (Her Birthday)

  const submit = () => {
    if (code === PASSCODE) {
      onUnlock();
    } else {
      onWrong();
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-pink-600 via-purple-700 to-indigo-900 px-4">
      <div className="bg-white/15 backdrop-blur-xl p-8 rounded-3xl text-center w-full max-w-sm shadow-2xl">

        <h1 className="text-white text-3xl font-extrabold mb-2">
          Hey Birthday Girl 🎂
        </h1>

        <p className="text-white/80 text-sm mb-6">
          A tiny lock before your surprise 😌
        </p>

        <input
          type="password"
          maxLength="4"
          value={code}
          onChange={(e) => setCode(e.target.value)}
          placeholder="****"
          className="w-full p-3 rounded-xl text-center text-lg tracking-widest mb-4 outline-none"
        />

        <div className="text-white/90 text-sm space-y-2 mb-6">
          <p>💡 Hint #1: Four digits that matter more than your phone PIN 😉</p>
          <p>💡 Hint #2: You celebrate it every year like a festival 🎉</p>
          <p>💡 Hint #3: Month first, day next — because rules exist 🙄</p>
          <p className="italic text-pink-200">
            (It’s literally your moment, remember? 💖)
          </p>
        </div>

        <button
          onClick={submit}
          className="w-full bg-pink-500 hover:bg-pink-600 text-white py-3 rounded-xl font-bold text-lg transition hover:scale-105"
        >
          Unlock 💖
        </button>
      </div>
    </div>
  );
}
