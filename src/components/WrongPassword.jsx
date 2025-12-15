export default function WrongPassword({ onRetry }) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-purple-900 to-black px-4 text-center">
      <div className="bg-white/10 backdrop-blur-xl p-8 rounded-3xl max-w-sm w-full shadow-2xl">

        <h1 className="text-pink-400 text-4xl font-bold mb-4">
          Oops 😏
        </h1>

        <p className="text-white mb-4">
          That was… confidently wrong.
        </p>

        <p className="text-white/80 text-sm mb-6">
          I believed in you for a second there 💔  
          But it’s okay — love gives second chances 💖
        </p>

        <button
          onClick={onRetry}
          className="w-full bg-pink-500 hover:bg-pink-600 text-white py-3 rounded-xl font-bold transition hover:scale-105"
        >
          Okay okay, let me try again 😌
        </button>
      </div>
    </div>
  );
}
