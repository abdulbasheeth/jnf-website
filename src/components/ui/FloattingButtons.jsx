import { MessageCircle } from "lucide-react";

const FloatingButtons = () => (
  <a
    href="https://wa.me/1234567890"
    target="_blank"
    rel="noopener noreferrer"
    className="fixed bottom-6 right-6 flex items-center justify-center w-14 h-14 rounded-full shadow-xl transition-transform z-50 hover:scale-105 bg-[#25D366] text-white"
    aria-label="Chat on WhatsApp"
  >
    <MessageCircle size={28} />
  </a>
);

export default FloatingButtons;