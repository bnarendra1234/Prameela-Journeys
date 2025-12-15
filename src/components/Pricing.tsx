import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";

const Pricing = () => {
  const pricingPlans = [
    {
      name: "Sedan",
      price: "₹13",
      unit: "per km",
      features: [
        "4+1 Comfortable Seating",
        "Air Conditioning",
        "Professional Driver",
        "Fuel Included",
        "Clean & Well-maintained"
      ],
      popular: false
    },
    {
      name: "SUV",
      price: "₹16",
      unit: "per km",
      features: [
        "6+1 Spacious Seating",
        "Premium Air Conditioning",
        "Experienced Driver",
        "Fuel Included",
        "Extra Luggage Space",
        "Advanced Safety Features"
      ],
      popular: true
    },
    {
      name: "Innova Crysta",
      price: "₹19",
      unit: "per km",
      features: [
        "7+1 Luxury Seating",
        "Climate Control AC",
        "Expert Driver",
        "Fuel Included",
        "Entertainment System",
        "Push-back Seats",
        "Premium Comfort"
      ],
      popular: false
    },
    {
      name: "Tempo Traveller",
      price: "₹27",
      unit: "per km",
      features: [
        "12-17 Seater Capacity",
        "Full AC with Controls",
        "Skilled Group Driver",
        "Fuel Included",
        "Music System",
        "Ample Luggage Space",
        "Perfect for Groups"
      ],
      popular: false
    }
  ];

  const handleBooking = () => {
    const element = document.getElementById("booking");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="pricing" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gradient">
            Our Vehicles
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-2">
            Choose Your Perfect Car
          </p>
          <p className="text-muted-foreground">
            Transparent pricing with no hidden charges
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
          {pricingPlans.map((plan, index) => (
            <div
              key={index}
              className={`relative bg-card rounded-2xl p-8 shadow-md hover:shadow-xl transition-smooth border-2 ${
                plan.popular
                  ? "border-primary scale-105"
                  : "border-border hover:border-primary/50"
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <span className="gradient-primary text-primary-foreground px-4 py-1 rounded-full text-sm font-semibold">
                    Most Popular
                  </span>
                </div>
              )}

              <div className="text-center mb-6">
                <h3 className="text-2xl font-bold mb-2 text-card-foreground">{plan.name}</h3>
                <div className="flex items-end justify-center gap-1">
                  <span className="text-4xl font-bold text-primary">{plan.price}</span>
                  <span className="text-muted-foreground pb-1">/{plan.unit}</span>
                </div>
              </div>

              <ul className="space-y-3 mb-8">
                {plan.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <div className="flex-shrink-0 w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center mt-0.5">
                      <Check className="w-3 h-3 text-primary" />
                    </div>
                    <span className="text-sm text-muted-foreground">{feature}</span>
                  </li>
                ))}
              </ul>

              <Button
                onClick={handleBooking}
                className={`w-full transition-smooth ${
                  plan.popular
                    ? "bg-primary hover:bg-primary-dark"
                    : "bg-secondary hover:bg-secondary/90 text-secondary-foreground"
                }`}
              >
                Book Now
              </Button>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-muted-foreground mb-2">
            * Minimum billing: 300 km for outstation trips
          </p>
          <p className="text-muted-foreground">
            * Driver allowance: ₹400 per day for outstation trips
          </p>
        </div>
      </div>
    </section>
  );
};

export default Pricing;
