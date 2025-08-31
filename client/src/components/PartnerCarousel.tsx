import { useEffect, useState } from "react";

interface Partner {
  name: string;
  logo?: string;
  type: "bank" | "telecom" | "government" | "ngo" | "fintech";
}

const partners: Partner[] = [
  { name: "Reserve Bank of Fiji", type: "bank" },
  { name: "ANZ Pacific", type: "bank" },
  { name: "Westpac Pacific", type: "bank" },
  { name: "Bank South Pacific", type: "bank" },
  { name: "Vodafone Fiji", type: "telecom" },
  { name: "Digicel Pacific", type: "telecom" },
  { name: "Fiji Government", type: "government" },
  { name: "Tonga Government", type: "government" },
  { name: "Samoa Ministry of Finance", type: "government" },
  { name: "Pacific Islands Forum", type: "ngo" },
  { name: "World Bank Pacific", type: "ngo" },
  { name: "PFIP Network", type: "ngo" },
  { name: "Konga Money", type: "fintech" },
  { name: "Pacific Remit", type: "fintech" },
  { name: "IslandPay", type: "fintech" },
];

export function PartnerCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prevIndex) => 
        prevIndex === partners.length - 6 ? 0 : prevIndex + 1
      );
    }, 3000);

    return () => clearInterval(timer);
  }, []);

  const getTypeColor = (type: Partner["type"]) => {
    switch (type) {
      case "bank":
        return "border-primary/30 bg-primary/5 text-primary";
      case "telecom":
        return "border-accent/30 bg-accent/5 text-accent";
      case "government":
        return "border-pacific-ocean/30 bg-pacific-ocean/5 text-pacific-ocean";
      case "ngo":
        return "border-pacific-teal/30 bg-pacific-teal/5 text-pacific-teal";
      case "fintech":
        return "border-pacific-coral/30 bg-pacific-coral/5 text-pacific-coral";
      default:
        return "border-border bg-muted text-muted-foreground";
    }
  };

  return (
    <div className="relative overflow-hidden">
      <div 
        className="flex transition-transform duration-1000 ease-in-out"
        style={{ 
          transform: `translateX(-${currentIndex * (100 / 6)}%)`,
          width: `${(partners.length * 100) / 6}%`
        }}
      >
        {partners.map((partner, index) => (
          <div
            key={`${partner.name}-${index}`}
            className={`partner-slide flex-shrink-0 mx-2 ${getTypeColor(partner.type)} transition-all duration-300 hover:scale-105 hover:shadow-md`}
            style={{ width: `${100 / partners.length}%` }}
            data-testid={`partner-${partner.name.toLowerCase().replace(/\s+/g, "-")}`}
          >
            <div className="text-center p-4">
              <div className="font-semibold text-sm mb-1">{partner.name}</div>
              <div className="text-xs capitalize opacity-70">{partner.type}</div>
            </div>
          </div>
        ))}
      </div>
      
      {/* Progress indicators */}
      <div className="flex justify-center space-x-2 mt-6">
        {Array.from({ length: Math.ceil(partners.length / 6) }).map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentIndex(index * 6)}
            className={`w-2 h-2 rounded-full transition-colors ${
              Math.floor(currentIndex / 6) === index
                ? "bg-primary"
                : "bg-muted-foreground/30"
            }`}
            data-testid={`carousel-indicator-${index}`}
          />
        ))}
      </div>
      
      {/* Partnership stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8 text-center">
        <div>
          <div className="text-2xl font-bold text-primary">15+</div>
          <div className="text-sm text-muted-foreground">Bank Partners</div>
        </div>
        <div>
          <div className="text-2xl font-bold text-accent">8</div>
          <div className="text-sm text-muted-foreground">Governments</div>
        </div>
        <div>
          <div className="text-2xl font-bold text-pacific-ocean">12</div>
          <div className="text-sm text-muted-foreground">NGO Partners</div>
        </div>
        <div>
          <div className="text-2xl font-bold text-pacific-teal">20+</div>
          <div className="text-sm text-muted-foreground">Tech Partners</div>
        </div>
      </div>
    </div>
  );
}
