import { FaWhatsapp } from "react-icons/fa";

export function WhatsAppButton() {
  return (
    <a
      href="https://wa.me/2290167728061?text=Bonjour,%20je%20souhaite%20en%20savoir%20plus%20sur%20vos%20services."
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 bg-[#25D366] text-white p-4 rounded-full shadow-xl hover:scale-110 transition-transform z-40 flex items-center justify-center group"
      title="Contactez-nous sur WhatsApp"
    >
      <FaWhatsapp size={28} />
      <span className="absolute right-full mr-4 bg-slate-900 text-white text-xs px-3 py-1.5 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
        Contactez-nous sur WhatsApp
      </span>
    </a>
  );
}
