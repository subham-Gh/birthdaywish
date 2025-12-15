export default function ConfettiBlast() {
  return (
    <div className="absolute inset-0 pointer-events-none z-20">
      {[...Array(80)].map((_, i) => (
        <span
          key={i}
          className="absolute w-2 h-2 bg-pink-400 animate-confetti"
          style={{
            left: Math.random() * 100 + "%",
            animationDelay: Math.random() + "s",
          }}
        />
      ))}
    </div>
  );
}
