export default function WhatsAppButton() {
  const pageUrl = encodeURIComponent(window.location.href);
  const message = encodeURIComponent(
    "🎉 A little birthday surprise made with love 💖\nCheck this out 👇"
  );

  return (
    <a
      href={`https://wa.me/?text=${message}%0A${pageUrl}`}
      target="_blank"
      rel="noopener noreferrer"
      className="bg-green-500 text-white px-8 py-4 rounded-full text-lg font-bold shadow-lg hover:scale-105 transition"
    >
      Share on WhatsApp 💬
    </a>
  );
}
