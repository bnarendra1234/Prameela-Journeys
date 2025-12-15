"use client";

import { useState } from "react";
import { servicesData } from "@/data/fleetData";
import {
  Plane,
  MapPin,
  Camera,
  Heart,
  Briefcase,
  Clock,
  ChevronDown,
} from "lucide-react";

const iconMap = {
  Plane,
  MapPin,
  Camera,
  Heart,
  Briefcase,
  Clock,
};

const localIds = new Set([
  "hyd-airport",
  "hyd-local-trip",
  "hyd-yadagirigutta",
  "hyd-ramoji",
  "hyd-equality",
  "hyd-vemulawada",
]);

const localServices = servicesData.filter((s) => localIds.has(s.id));
const outstationServices = servicesData.filter(
  (s) => s.id.startsWith("hyd-") && !localIds.has(s.id)
);
const otherServices = servicesData.filter((s) => !s.id.startsWith("hyd-"));

type GroupKey = "local" | "outstation" | "other" | null;

const Services = () => {
  const [openGroup, setOpenGroup] = useState<GroupKey>("local");

  const toggleGroup = (group: GroupKey) => {
    setOpenGroup((prev) => (prev === group ? null : group));
  };

  const renderServiceButton = (id: string) => {
    const service = servicesData.find((s) => s.id === id);
    if (!service) return null;
    const Icon = iconMap[service.icon as keyof typeof iconMap];

    return (
      <button
        key={service.id}
        className="w-full flex items-center justify-between bg-card border border-border rounded-lg px-4 py-3 text-left hover:border-primary hover:shadow-md transition-smooth"
      >
        <div>
          <p className="font-semibold text-card-foreground">
            {service.title}
          </p>
          <p className="text-sm text-muted-foreground">
            {service.description}
          </p>
        </div>
        <Icon className="w-5 h-5 text-primary shrink-0 ml-3" />
      </button>
    );
  };

  return (
    <section id="services" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-10">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gradient">
            Our Services
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Choose from local trips, outstation routes, and more – all from
            Hyderabad.
          </p>
        </div>

        <div className="max-w-3xl mx-auto space-y-4">
          {/* Local & Airport Trips */}
          <div className="bg-muted/40 rounded-xl border border-border">
            <button
              onClick={() => toggleGroup("local")}
              className="w-full flex items-center justify-between px-5 py-4"
            >
              <span className="font-semibold text-lg">
                Local & Airport Trips
              </span>
              <ChevronDown
                className={`w-5 h-5 transition-transform ${
                  openGroup === "local" ? "rotate-180" : ""
                }`}
              />
            </button>
            {openGroup === "local" && (
              <div className="px-5 pb-4 space-y-3">
                {Array.from(localIds).map((id) => renderServiceButton(id))}
              </div>
            )}
          </div>

          {/* Outstation Trips */}
          <div className="bg-muted/40 rounded-xl border border-border">
            <button
              onClick={() => toggleGroup("outstation")}
              className="w-full flex items-center justify-between px-5 py-4"
            >
              <span className="font-semibold text-lg">Outstation Trips</span>
              <ChevronDown
                className={`w-5 h-5 transition-transform ${
                  openGroup === "outstation" ? "rotate-180" : ""
                }`}
              />
            </button>
            {openGroup === "outstation" && (
              <div className="px-5 pb-4 space-y-3">
                {outstationServices.map((s) => renderServiceButton(s.id))}
              </div>
            )}
          </div>

          {/* Other Services (wedding, corporate, hourly, generic outstation, etc.) */}
          <div className="bg-muted/40 rounded-xl border border-border">
            <button
              onClick={() => toggleGroup("other")}
              className="w-full flex items-center justify-between px-5 py-4"
            >
              <span className="font-semibold text-lg">Other Services</span>
              <ChevronDown
                className={`w-5 h-5 transition-transform ${
                  openGroup === "other" ? "rotate-180" : ""
                }`}
              />
            </button>
            {openGroup === "other" && (
              <div className="px-5 pb-4 space-y-3">
                {otherServices.map((s) => renderServiceButton(s.id))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
