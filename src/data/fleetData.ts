export interface Vehicle {
  id: string;
  name: string;
  capacity: string;
  type: string;
  pricePerKm: string;
  image: string;
  features: string[];
}

export const fleetData: Vehicle[] = [
  {
    id: "sedan",
    name: "Sedan",
    capacity: "4+1 Seater",
    type: "AC",
    pricePerKm: "₹13/km",
    image: "sedan",
    features: ["Comfortable seating", "Air conditioning", "Professional driver", "Fuel included"]
  },
  {
    id: "suv",
    name: "SUV",
    capacity: "6+1 Seater",
    type: "AC",
    pricePerKm: "₹16/km",
    image: "suv",
    features: ["Spacious interior", "Premium comfort", "Advanced safety", "Luggage space"]
  },
  {
    id: "innova",
    name: "Innova Crysta",
    capacity: "7+1 Seater",
    type: "AC",
    pricePerKm: "₹19/km",
    image: "suv",
    features: ["Luxury travel", "Family friendly", "Extra legroom", "Entertainment system"]
  },
  {
    id: "tempo",
    name: "Tempo Traveller",
    capacity: "12-17 Seater",
    type: "AC",
    pricePerKm: "₹27/km",
    image: "tempo-traveller",
    features: ["Group travel", "Push back seats", "Music system", "Ample luggage space"]
  }
];

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export const servicesData: Service[] = [
  {
    id: "airport",
    title: "Airport Transfers",
    description: "Reliable and punctual airport pickup and drop services with professional drivers.",
    icon: "Plane"
  },
  {
    id: "outstation",
    title: "Outstation Trips",
    description: "Comfortable long-distance travel to your favorite destinations across India.",
    icon: "MapPin"
  },
  {
    id: "sightseeing",
    title: "Sightseeing Tours",
    description: "Explore local attractions with our guided sightseeing packages.",
    icon: "Camera"
  },
  {
    id: "wedding",
    title: "Wedding Cars",
    description: "Premium decorated vehicles for your special occasions and celebrations.",
    icon: "Heart"
  },
  {
    id: "corporate",
    title: "Corporate Travel",
    description: "Professional transportation solutions for business meetings and events.",
    icon: "Briefcase"
  },
  {
    id: "hourly",
    title: "Hourly Rentals",
    description: "Flexible hourly rental options for your local travel needs.",
    icon: "Clock"
  },
  {
    id: "hyd-airport",
    title: "Hyderabad Airport Pickup & Drop",
    description: "Fast and reliable airport pickup and drop anywhere in Hyderabad.",
    icon: "Plane",
  },
  {
    id: "hyd-local-trip",
    title: "Hyderabad Local Trip",
    description:
      "Charminar, Golconda, Zoo Park, Tank Bund, Birla Mandir, Chilkur Balaji Temple and more.",
    icon: "Camera",
  },
  {
    id: "hyd-yadagirigutta",
    title: "Hyderabad to Yadagirigutta",
    description: "Special temple trip cab service from Hyderabad to Yadagirigutta.",
    icon: "Heart",
  },
  {
    id: "hyd-ramoji",
    title: "Hyderabad to Ramoji Film City",
    description: "Full day cab service from Hyderabad to Ramoji Film City.",
    icon: "Camera",
  },
  {
    id: "hyd-equality",
    title: "Hyderabad to Statue of Equality",
    description: "Comfortable cab trip to the Statue of Equality.",
    icon: "MapPin",
  },
  {
    id: "hyd-vemulawada",
    title: "Hyderabad to Vemulawada",
    description: "Temple trip to Vemulawada from anywhere in Hyderabad.",
    icon: "Heart",
  },

  // ----------------------------------
  // Outstation Trips (New)
  // ----------------------------------
  {
    id: "hyd-vijayawada",
    title: "Hyderabad to Vijayawada",
    description: "Comfortable outstation cab service from Hyderabad to Vijayawada.",
    icon: "MapPin",
  },
  {
    id: "hyd-guntur",
    title: "Hyderabad to Guntur",
    description: "Affordable and safe cab service from Hyderabad to Guntur.",
    icon: "MapPin",
  },
  {
    id: "hyd-srisailam",
    title: "Hyderabad to Srisailam",
    description: "Temple tour from Hyderabad to Srisailam with experienced drivers.",
    icon: "Heart",
  },
  {
    id: "hyd-tirupati",
    title: "Hyderabad to Tirupati",
    description: "Premium cab service for Tirupati darshan trips.",
    icon: "Heart",
  },
  {
    id: "hyd-vizag",
    title: "Hyderabad to Vizag",
    description: "Long-distance comfortable cab service from Hyderabad to Vizag.",
    icon: "MapPin",
  },
  {
    id: "hyd-chennai",
    title: "Hyderabad to Chennai",
    description: "Safe and convenient cab service from Hyderabad to Chennai.",
    icon: "MapPin",
  },
  {
    id: "hyd-bangalore",
    title: "Hyderabad to Bangalore",
    description: "Intercity cab service between Hyderabad and Bangalore.",
    icon: "Plane",
  },
  {
    id: "hyd-rajahmundry",
    title: "Hyderabad to Rajahmundry",
    description: "Comfortable outstation cab service from Hyderabad to Rajahmundry.",
    icon: "MapPin",
  },
  {
    id: "hyd-kakinada",
    title: "Hyderabad to Kakinada",
    description: "Reliable cab service from Hyderabad to Kakinada.",
    icon: "MapPin",
  },
  {
    id: "hyd-amalapuram",
    title: "Hyderabad to Amalapuram",
    description: "Smooth outstation cab ride from Hyderabad to Amalapuram.",
    icon: "MapPin",
  },
  {
    id: "hyd-nellore",
    title: "Hyderabad to Nellore",
    description: "Comfortable cab service from Hyderabad to Nellore.",
    icon: "MapPin",
  },
  {
    id: "hyd-ongole",
    title: "Hyderabad to Ongole",
    description: "Affordable cab service from Hyderabad to Ongole.",
    icon: "MapPin",
  },
  {
    id: "hyd-eluru",
    title: "Hyderabad to Eluru",
    description: "Reliable cab service for Hyderabad to Eluru.",
    icon: "MapPin",
  },
  {
    id: "hyd-warangal",
    title: "Hyderabad to Warangal",
    description: "Quick and safe cab service from Hyderabad to Warangal.",
    icon: "MapPin",
  },
  {
    id: "hyd-machilipatnam",
    title: "Hyderabad to Machilipatnam",
    description: "Comfortable long-distance travel from Hyderabad to Machilipatnam.",
    icon: "MapPin",
  },
  {
    id: "hyd-annavaram",
    title: "Hyderabad to Annavaram",
    description: "Temple trip cab service to Annavaram.",
    icon: "Heart",
  },
  {
    id: "hyd-bhadrachalam",
    title: "Hyderabad to Bhadrachalam",
    description: "Temple and pilgrimage trip cab service to Bhadrachalam.",
    icon: "Heart",
  },
  {
    id: "hyd-arunachalam",
    title: "Hyderabad to Arunachalam",
    description: "Spiritual travel service from Hyderabad to Arunachalam.",
    icon: "Heart",
  },
];
