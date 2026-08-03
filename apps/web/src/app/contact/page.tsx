import ContactForm from "@/components/ui/ContactForm";

export const metadata = {
  title: "Contact | The Digital Flipbook & Frame",
  description: "Get in touch for full-stack engineering opportunities or 2D animation and digital art commissions.",
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-16">
      <ContactForm />
    </div>
  );
}
