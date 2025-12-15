import { Phone, Mail, MapPin, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

const Contact = () => {
  const contactInfo = [
    {
      icon: Phone,
      title: "Call Us",
      details: ["+91 8121226980", "+91 8143829890"],
      action: "tel:+918121226980"
    },
    {
      icon: MessageCircle,
      title: "WhatsApp",
      details: ["+91 8121226980"],
      action: "https://wa.me/918121226980"
    },
    {
      icon: Mail,
      title: "Email Us",
      details: ["info@prameelatravels.com"],
      action: "mailto:info@prameelatravels.com"
    },
    {
      icon: MapPin,
      title: "Location",
      details: ["Serving across India", "24/7 Available"],
      action: null
    }
  ];

  return (
    <section id="contact" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gradient">
            Contact Us
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Get in touch with us for bookings and inquiries
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto mb-12">
          {contactInfo.map((info, index) => {
            const Icon = info.icon;
            return (
              <div
                key={index}
                className="bg-card rounded-xl p-6 shadow-md hover:shadow-lg transition-smooth text-center border border-border hover:border-primary"
              >
                <div className="inline-flex items-center justify-center w-14 h-14 rounded-full gradient-primary mb-4">
                  <Icon className="w-7 h-7 text-primary-foreground" />
                </div>
                <h3 className="text-xl font-semibold mb-3 text-card-foreground">{info.title}</h3>
                {info.details.map((detail, idx) => (
                  <p key={idx} className="text-muted-foreground mb-1">
                    {detail}
                  </p>
                ))}
                {info.action && (
                  <Button
                    onClick={() => window.open(info.action as string, "_blank")}
                    variant="outline"
                    size="sm"
                    className="mt-4 border-primary text-primary hover:bg-primary hover:text-primary-foreground transition-smooth"
                  >
                    Connect
                  </Button>
                )}
              </div>
            );
          })}
        </div>

        <div className="max-w-2xl mx-auto bg-card rounded-2xl p-8 md:p-12 shadow-smooth text-center">
          <h3 className="text-2xl font-bold mb-4 text-card-foreground">Quick Booking</h3>
          <p className="text-muted-foreground mb-6">
            For instant booking and quick responses, reach out to us on WhatsApp
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              onClick={() => window.open("https://wa.me/918121226980", "_blank")}
              size="lg"
              className="bg-secondary hover:bg-secondary/90 text-secondary-foreground transition-smooth"
            >
              <MessageCircle className="w-5 h-5 mr-2" />
              Chat on WhatsApp
            </Button>
            <Button
              onClick={() => window.open("tel:+918121226980")}
              size="lg"
              variant="outline"
              className="border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground transition-smooth"
            >
              <Phone className="w-5 h-5 mr-2" />
              Call Now
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
