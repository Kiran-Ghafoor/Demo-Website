import { MessageCircle } from "lucide-react";

export default function WhatsAppFloat() {
  return (
    <a
      href="https://wa.me/923095421530?text=Hello%20Baig%20Tours%2C%20I%20would%20like%20more%20information%20about%20a%20tour%20package."
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Baig Tours on WhatsApp"
      className="fixed bottom-6 right-6 z-[60] flex h-[58px] w-[58px] items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_10px_26px_rgba(37,211,102,0.45)] transition-transform hover:scale-105"
    >
      <MessageCircle size={26} />
    </a>
  );
}
