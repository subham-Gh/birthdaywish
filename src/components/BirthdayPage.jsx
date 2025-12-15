import Slideshow from "./Slideshow";
import ConfettiBlast from "./ConfettiBlast";
import WhatsAppButton from "./WhatsAppButton";

export default function BirthdayPage({ confetti }) {
  return (
    <div className="relative min-h-screen bg-black overflow-hidden">

      {/* Confetti only on unlock */}
      {confetti && <ConfettiBlast />}

      {/* Full-screen slideshow with messages */}
      <Slideshow />

      {/* WhatsApp button only */}
      <div className="absolute bottom-8 w-full flex justify-center z-20">
        <WhatsAppButton />
      </div>
    </div>
  );
}
