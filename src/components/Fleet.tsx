import { fleetData } from "@/data/fleetData";
import { Button } from "@/components/ui/button";
import { MessageCircle, Users, Wind } from "lucide-react";
import sedanImage from "@/assets/dzire.jpg";
import suvImage from "@/assets/suv.jpg";
import tempoImage from "@/assets/tempo-traveller.jpg";

const imageMap = {
  sedan: sedanImage,
  suv: suvImage,
  "tempo-traveller": tempoImage
};

const Fleet = () => {
  const handleBookNow = (vehicleName: string) => {
    const message = `Hi Prameela  car Travels! I would like to book a ${vehicleName}. Please provide more details.`;
    const whatsappUrl = `https://wa.me/918121226980?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, "_blank");
  };

  return (
    <section id="fleet" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gradient">
            Choose Your Vehicle
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Select from our premium fleet of well-maintained vehicles
          </p>
        </div>

        {/* Desktop Table View */}
        <div className="hidden lg:block overflow-x-auto rounded-xl shadow-smooth">
          <table className="w-full bg-card">
            <thead>
              <tr className="gradient-primary text-primary-foreground">
                <th className="px-6 py-4 text-left font-semibold">Vehicle</th>
                <th className="px-6 py-4 text-left font-semibold">Image</th>
                <th className="px-6 py-4 text-center font-semibold">Capacity</th>
                <th className="px-6 py-4 text-center font-semibold">Type</th>
                <th className="px-6 py-4 text-center font-semibold">Price</th>
                <th className="px-6 py-4 text-center font-semibold">Action</th>
              </tr>
            </thead>
            <tbody>
              {fleetData.map((vehicle, index) => (
                <tr
                  key={vehicle.id}
                  className={`border-b border-border hover:bg-muted/50 transition-colors ${
                    index % 2 === 0 ? "bg-card" : "bg-muted/20"
                  }`}
                >
                  <td className="px-6 py-4">
                    <div className="font-semibold text-lg text-card-foreground">{vehicle.name}</div>
                  </td>
                  <td className="px-6 py-4">
                    <img
                      src={imageMap[vehicle.image as keyof typeof imageMap]}
                      alt={vehicle.name}
                      className="w-32 h-24 object-cover rounded-lg"
                    />
                  </td>
                  <td className="px-6 py-4 text-center">
                    <div className="flex items-center justify-center gap-2 text-muted-foreground">
                      <Users className="w-4 h-4" />
                      <span>{vehicle.capacity}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-center">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary">
                      <Wind className="w-4 h-4" />
                      <span className="font-medium">{vehicle.type}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-center">
                    <div className="text-xl font-bold text-primary">{vehicle.pricePerKm}</div>
                  </td>
                  <td className="px-6 py-4 text-center">
                    <Button
                      onClick={() => handleBookNow(vehicle.name)}
                      className="bg-secondary hover:bg-secondary/90 text-secondary-foreground transition-smooth"
                    >
                      <MessageCircle className="w-4 h-4 mr-2" />
                      Book Now
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile Card View */}
        <div className="lg:hidden grid grid-cols-1 md:grid-cols-2 gap-6">
          {fleetData.map((vehicle) => (
            <div key={vehicle.id} className="bg-card rounded-xl overflow-hidden shadow-md hover:shadow-lg transition-smooth">
              <img
                src={imageMap[vehicle.image as keyof typeof imageMap]}
                alt={vehicle.name}
                className="w-full h-48 object-cover"
              />
              <div className="p-6">
                <h3 className="text-2xl font-bold mb-3 text-card-foreground">{vehicle.name}</h3>
                <div className="space-y-2 mb-4">
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Capacity:</span>
                    <span className="flex items-center gap-1 font-medium">
                      <Users className="w-4 h-4" />
                      {vehicle.capacity}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Type:</span>
                    <span className="flex items-center gap-1 text-primary font-medium">
                      <Wind className="w-4 h-4" />
                      {vehicle.type}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Price:</span>
                    <span className="text-xl font-bold text-primary">{vehicle.pricePerKm}</span>
                  </div>
                </div>
                <Button
                  onClick={() => handleBookNow(vehicle.name)}
                  className="w-full bg-secondary hover:bg-secondary/90 text-secondary-foreground transition-smooth"
                >
                  <MessageCircle className="w-4 h-4 mr-2" />
                  Book Now on WhatsApp
                </Button>
              </div>
            </div>
          ))}
        </div>

        <div className="lg:hidden grid grid-cols-1 md:grid-cols-2 gap-6">
           {fleetData.map((vehicle) => (
            <div key={vehicle.id} className="bg-card rounded-xl overflow-hidden shadow-md hover:shadow-lg transition-smooth">
              <img
                src={imageMap[vehicle.image as keyof typeof imageMap]}
                alt={vehicle.name}
                className="w-full h-48 object-cover"
              />
              <div className="p-6">
                <h3 className="text-2xl font-bold mb-3 text-card-foreground">{vehicle.name}</h3>
                <div className="space-y-2 mb-4">
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Capacity:</span>
                    <span className="flex items-center gap-1 font-medium">
                      <Users className="w-4 h-4" />
                      {vehicle.capacity}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Type:</span>
                    <span className="flex items-center gap-1 text-primary font-medium">
                      <Wind className="w-4 h-4" />
                      {vehicle.type}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Price:</span>
                    <span className="text-xl font-bold text-primary">{vehicle.pricePerKm}</span>
                  </div>
                </div>
                <Button
                  onClick={() => handleBookNow(vehicle.name)}
                  className="w-full bg-secondary hover:bg-secondary/90 text-secondary-foreground transition-smooth"
                >
                  <MessageCircle className="w-4 h-4 mr-2" />
                  Book Now on WhatsApp
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
      
    </section>
  );
};

export default Fleet;
