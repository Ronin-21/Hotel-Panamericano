import PagesHero from "@/components/PagesHero";
import ContactForm from "./components/ContactForm";
import WhatsappButton from "@/components/WhatsappButton";

export default function ContactPage() {
  return (
    <main>
      <PagesHero bgUrl="/hotel-3.webp" />
      <div className="container flex flex-col items-center justify-center min-h-screen gap-10 mx-auto md:my-20 py-20 px-4">
        <h2 className="text-4xl md:text-5xl font-bold text-primary font-title text-shadow-sm text-shadow-dark/30 text-center md:text-left">
          Estamos acá para ayudarte
        </h2>
        <p className="text-center text-dark max-w-2xl md:mb-10 text-base md:text-lg">
          ¿Tenés preguntas, querés hacer una reserva o necesitás más
          información? Contactanos por cualquiera de estos medios y te
          responderemos lo antes posible:
        </p>
        <p className="text-center text-dark/75 max-w-2xl md:mb-10 text-base md:text-lg">
          Completa nuestro formulario y nos pondremos en contacto a la brevedad
        </p>
        {/* Contact Form Section */}
        <ContactForm />
        {/* Google Maps */}
        <div className="md:mt-20 mt-10 w-full h-[300px] md:h-[500px] rounded-lg overflow-hidden shadow-lg">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3539.02164741618!2d-64.86293432379068!3d-27.499702217986773!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94236e63d27f8ee9%3A0xebc5e163519e766e!2sHotel%20Panamericano!5e0!3m2!1ses!2sar!4v1756165321934!5m2!1ses!2sar"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Ubicación Hotel City"
          />
        </div>
      </div>
      <WhatsappButton />
    </main>
  );
}
