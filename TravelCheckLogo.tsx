import { MapPin, Smartphone } from "lucide-react";

export function TravelCheckLogo() {
  return (
    <div className="flex items-center gap-3">
      <div className="relative">
        {/* Map background with blue route line */}
        <div className="w-10 h-10 bg-gradient-to-br from-blue-100 to-blue-200 dark:from-blue-900 dark:to-blue-800 rounded-lg flex items-center justify-center relative overflow-hidden">
          {/* Route line */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-8 h-0.5 bg-blue-500 transform rotate-45"></div>
          </div>
          
          {/* Points A and B */}
          <MapPin className="absolute top-1 left-1 w-3 h-3 text-blue-600" />
          <MapPin className="absolute bottom-1 right-1 w-3 h-3 text-blue-600" />
          
          {/* Stylized phone overlay */}
          <div className="absolute inset-0 flex items-center justify-center">
            <Smartphone className="w-5 h-5 text-blue-700 opacity-80" />
          </div>
        </div>
      </div>
      
      <div className="flex flex-col">
        <h1 className="text-xl font-bold text-foreground">TravelCheck</h1>
        <p className="text-xs text-muted-foreground">Global Travel Analytics</p>
      </div>
    </div>
  );
}