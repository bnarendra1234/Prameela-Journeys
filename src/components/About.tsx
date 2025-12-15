import { Shield, Users, Award, Clock } from "lucide-react";

const About = () => {
  const features = [
    {
      icon: Shield,
      title: "Safety First",
      description: "Well-maintained vehicles with verified, professional drivers"
    },
    {
      icon: Users,
      title: "Customer Focused",
      description: "24/7 customer support for a seamless travel experience"
    },
    {
      icon: Award,
      title: "Quality Service",
      description: "Years of excellence in transportation services"
    },
    {
      icon: Clock,
      title: "Always On Time",
      description: "Punctual service ensuring you never miss a moment"
    }
  ];

  return (
    <section id="about" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gradient">
            About Prameela Travels
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Your trusted partner for safe, comfortable, and reliable travel solutions across India
          </p>
        </div>

        <div className="max-w-4xl mx-auto mb-16">
          <div className="bg-card rounded-2xl p-8 md:p-12 shadow-smooth">
            <p className="text-lg text-card-foreground leading-relaxed mb-6">
              At <span className="font-semibold text-primary">Prameela Travels</span>, we believe that every journey should be comfortable, safe, and memorable. With years of experience in the transportation industry, we have built a reputation for excellence and reliability.
            </p>
            <p className="text-lg text-card-foreground leading-relaxed mb-6">
              Our fleet of well-maintained vehicles and team of professional drivers are dedicated to providing you with the best travel experience. Whether it's a quick airport transfer, a family vacation, or a corporate event, we ensure every ride meets our high standards of comfort and safety.
            </p>
            <p className="text-lg text-card-foreground leading-relaxed">
              We take pride in our customer-first approach, offering flexible booking options, transparent pricing, and 24/7 support. Your satisfaction and safety are our top priorities, making us the preferred choice for thousands of travelers.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                className="bg-card rounded-xl p-6 shadow-md hover:shadow-lg transition-smooth text-center"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full gradient-primary mb-4">
                  <Icon className="w-8 h-8 text-primary-foreground" />
                </div>
                <h3 className="text-xl font-semibold mb-2 text-card-foreground">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default About;
