export default function WhatsAppButton() {
  const handleShare = () => {
    // 1️⃣ Force video download
    const videoUrl = "/birthday-video.mp4";
    const link = document.createElement("a");
    link.href = videoUrl;
    link.download = "Birthday-Surprise.mp4";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    // 2️⃣ Open WhatsApp with message + page URL
    const message = encodeURIComponent(
      "🎉 I made something special just for you 💖\n\n" +
      "Watch the video I just sent you 🎬\n\n" +
      "And see the full surprise here ✨👇\n" +
      window.location.href
    );

    setTimeout(() => {
      window.open(`https://wa.me/?text=${message}`, "_blank");
    }, 600); // slight delay so download triggers first
  };

  return (
    <button
      onClick={handleShare}
      className="bg-green-500 text-white px-8 py-4 rounded-full text-lg font-bold shadow-lg hover:scale-105 transition"
    >
      Share on WhatsApp 💬
    </button>
  );
}
