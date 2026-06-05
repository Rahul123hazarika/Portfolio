import ContactForm from "@/components/ContactForm";

export default function Contact() {

  return (
    <div className="min-h-screen flex items-center justify-center p-10">
      <div className="w-full max-w-md bg-card border border-border rounded-lg shadow-lg p-6">
        <h1 className="text-3xl font-bold text-foreground text-center mb-4">Contact Me</h1>

        <ContactForm />
      </div>
    </div>
  );
}
