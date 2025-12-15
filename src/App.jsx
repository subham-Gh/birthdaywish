import { useState, useRef } from "react";
import LockScreen from "./components/LockScreen";
import BirthdayPage from "./components/BirthdayPage";
import WrongPassword from "./components/WrongPassword";
import music from "./assets/music.mp3";

export default function App() {
  const [status, setStatus] = useState("locked"); 
  // locked | unlocked | wrong
  const audioRef = useRef(new Audio(music));

  const handleUnlock = () => {
    setStatus("unlocked");
    audioRef.current.loop = true;
    audioRef.current.play();
  };

  const handleWrong = () => {
    setStatus("wrong");
  };

  const retry = () => {
    setStatus("locked");
  };

  return (
    <div className="min-h-screen">
      {status === "locked" && (
        <LockScreen onUnlock={handleUnlock} onWrong={handleWrong} />
      )}

      {status === "wrong" && <WrongPassword onRetry={retry} />}

      {status === "unlocked" && <BirthdayPage />}
    </div>
  );
}
