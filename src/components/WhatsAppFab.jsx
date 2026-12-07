import { business, whatsappLink } from '../config/business'
import WhatsAppIcon from './WhatsAppIcon'

// Floating WhatsApp button, bottom-right on every page.
export default function WhatsAppFab() {
  return (
    <a
      href={whatsappLink(`Hello ${business.name}, I'd like to enquire about decorations for my event.`)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="group fixed right-5 bottom-5 z-40 flex items-center gap-2 rounded-full bg-[#25D366] p-4 text-white shadow-[0_12px_30px_-8px_rgba(37,211,102,.6)] transition-transform hover:scale-105"
    >
      <WhatsAppIcon className="h-6 w-6" />
      <span className="sr-only">WhatsApp</span>
    </a>
  )
}
