import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { Calendar, MapPin, Phone, User, Car } from "lucide-react";

const BookingForm = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    mobile: "",
    pickup: "",
    drop: "",
    date: "",
    vehicleType: ""
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Validation
    if (!formData.name || !formData.mobile || !formData.pickup || !formData.drop || !formData.date || !formData.vehicleType) {
      toast({
        title: "Missing Information",
        description: "Please fill in all required fields.",
        variant: "destructive"
      });
      return;
    }

    // Validate mobile number (10 digits)
    if (!/^\d{10}$/.test(formData.mobile)) {
      toast({
        title: "Invalid Mobile Number",
        description: "Please enter a valid 10-digit mobile number.",
        variant: "destructive"
      });
      return;
    }

    // Create WhatsApp message
    const message = `*New Booking Request*\n\nName: ${formData.name}\nMobile: ${formData.mobile}\nPickup: ${formData.pickup}\nDrop: ${formData.drop}\nTravel Date: ${formData.date}\nVehicle Type: ${formData.vehicleType}`;
    const whatsappUrl = `https://wa.me/918121226980?text=${encodeURIComponent(message)}`;

    // Show success message
    toast({
      title: "Redirecting to WhatsApp",
      description: "Opening WhatsApp to complete your booking...",
    });

    // Redirect to WhatsApp
    setTimeout(() => {
      window.open(whatsappUrl, "_blank");
    }, 500);

    // Reset form
    setFormData({
      name: "",
      mobile: "",
      pickup: "",
      drop: "",
      date: "",
      vehicleType: ""
    });
  };

  return (
    <section id="booking" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gradient">
            Book Your Ride
          </h2>
          <p className="text-xl text-muted-foreground">
            Fill in your details and we'll get back to you shortly
          </p>
        </div>

        <div className="max-w-2xl mx-auto">
          <form onSubmit={handleSubmit} className="bg-card rounded-2xl p-8 md:p-12 shadow-smooth space-y-6">
            <div className="space-y-2">
              <Label htmlFor="name" className="text-card-foreground flex items-center gap-2">
                <User className="w-4 h-4" />
                Full Name *
              </Label>
              <Input
                id="name"
                name="name"
                type="text"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter your full name"
                className="h-12"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="mobile" className="text-card-foreground flex items-center gap-2">
                <Phone className="w-4 h-4" />
                Mobile Number *
              </Label>
              <Input
                id="mobile"
                name="mobile"
                type="tel"
                value={formData.mobile}
                onChange={handleChange}
                placeholder="10-digit mobile number"
                className="h-12"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="pickup" className="text-card-foreground flex items-center gap-2">
                <MapPin className="w-4 h-4" />
                Pickup Location *
              </Label>
              <Input
                id="pickup"
                name="pickup"
                type="text"
                value={formData.pickup}
                onChange={handleChange}
                placeholder="Enter pickup address"
                className="h-12"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="drop" className="text-card-foreground flex items-center gap-2">
                <MapPin className="w-4 h-4" />
                Drop Location *
              </Label>
              <Input
                id="drop"
                name="drop"
                type="text"
                value={formData.drop}
                onChange={handleChange}
                placeholder="Enter drop address"
                className="h-12"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="date" className="text-card-foreground flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                Travel Date *
              </Label>
              <Input
                id="date"
                name="date"
                type="date"
                value={formData.date}
                onChange={handleChange}
                className="h-12"
                min={new Date().toISOString().split("T")[0]}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="vehicleType" className="text-card-foreground flex items-center gap-2">
                <Car className="w-4 h-4" />
                Vehicle Type *
              </Label>
              <select
                id="vehicleType"
                name="vehicleType"
                value={formData.vehicleType}
                onChange={handleChange}
                className="w-full h-12 px-3 rounded-md border border-input bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                required
              >
                <option value="">Select vehicle type</option>
                <option value="Sedan">Sedan (4+1 Seater)</option>
                <option value="SUV">SUV (6+1 Seater)</option>
                <option value="Innova Crysta">Innova Crysta (7+1 Seater)</option>
                <option value="Tempo Traveller">Tempo Traveller (12-17 Seater)</option>
              </select>
            </div>

            <Button
              type="submit"
              className="w-full h-12 bg-primary hover:bg-primary-dark text-lg font-semibold transition-smooth"
            >
              Submit Booking Request
            </Button>

            <p className="text-sm text-muted-foreground text-center">
              * By submitting, you'll be redirected to WhatsApp to complete your booking
            </p>
          </form>
        </div>
      </div>
    </section>
  );
};

export default BookingForm;
