import { useState } from "react";
import { 
  Shield, 
  AlertTriangle, 
  Navigation, 
  Clock,
  Car,
  MapPin,
  TrendingDown,
  TrendingUp,
  Route,
  Zap
} from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { Alert, AlertDescription } from "@/components/ui/alert";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar
} from "recharts";

// Mock safety data
const accidentTrends = [
  { month: "Jan", accidents: 45, severity: 2.3 },
  { month: "Feb", accidents: 38, severity: 2.1 },
  { month: "Mar", accidents: 52, severity: 2.8 },
  { month: "Apr", accidents: 41, severity: 2.2 },
  { month: "May", accidents: 49, severity: 2.5 },
  { month: "Jun", accidents: 55, severity: 2.9 }
];

const routeOptions = [
  {
    id: 1,
    name: "Fastest Route",
    distance: "12.5 km",
    duration: "18 min",
    safetyScore: 78,
    accidentRisk: "Low",
    congestionLevel: "High",
    recommendedTime: "Avoid 8-9 AM",
    highlights: ["Major highways", "Well-lit roads", "Emergency services nearby"]
  },
  {
    id: 2,
    name: "Safest Route",
    distance: "14.2 km", 
    duration: "22 min",
    safetyScore: 94,
    accidentRisk: "Very Low",
    congestionLevel: "Medium",
    recommendedTime: "Best choice all day",
    highlights: ["Residential areas", "Lower speed limits", "Recent road improvements"]
  },
  {
    id: 3,
    name: "Scenic Route",
    distance: "16.8 km",
    duration: "28 min", 
    safetyScore: 85,
    accidentRisk: "Low",
    congestionLevel: "Low",
    recommendedTime: "Ideal for weekends",
    highlights: ["Park routes", "Less traffic", "Good visibility"]
  }
];

const dangerZones = [
  {
    location: "Highway 101 & Oak Street",
    riskLevel: "High",
    incidentType: "Intersection collisions",
    peakDanger: "7-9 AM, 5-7 PM",
    recommendation: "Use alternative route during peak hours"
  },
  {
    location: "Downtown Bridge",
    riskLevel: "Medium",
    incidentType: "Weather-related incidents",
    peakDanger: "During rain/snow",
    recommendation: "Reduce speed, increase following distance"
  },
  {
    location: "Industrial District",
    riskLevel: "Medium",
    incidentType: "Heavy vehicle interactions",
    peakDanger: "Weekday mornings",
    recommendation: "Maintain extra distance from trucks"
  }
];

export default function RoadSafety() {
  const [origin, setOrigin] = useState("");
  const [destination, setDestination] = useState("");
  const [selectedRoute, setSelectedRoute] = useState(routeOptions[1]);

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="space-y-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Road Safety & Travel Optimization</h1>
          <p className="text-muted-foreground">
            Safe journeys through predictive analytics and real-time safety insights
          </p>
        </div>

        {/* Route Planner */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Navigation className="w-5 h-5" />
              Smart Route Planner
            </CardTitle>
            <CardDescription>Get personalized route recommendations with safety insights</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-3 gap-4">
              <div>
                <label className="text-sm font-medium mb-2 block">From</label>
                <Input
                  placeholder="Enter origin..."
                  value={origin}
                  onChange={(e) => setOrigin(e.target.value)}
                />
              </div>
              <div>
                <label className="text-sm font-medium mb-2 block">To</label>
                <Input
                  placeholder="Enter destination..."
                  value={destination}
                  onChange={(e) => setDestination(e.target.value)}
                />
              </div>
              <div className="flex items-end">
                <Button className="w-full">
                  <Route className="w-4 h-4 mr-2" />
                  Plan Route
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="route-options" className="space-y-6">
        <TabsList className="grid grid-cols-4 w-full max-w-2xl">
          <TabsTrigger value="route-options">Route Options</TabsTrigger>
          <TabsTrigger value="safety-trends">Safety Trends</TabsTrigger>
          <TabsTrigger value="danger-zones">Danger Zones</TabsTrigger>
          <TabsTrigger value="real-time">Real-time</TabsTrigger>
        </TabsList>

        <TabsContent value="route-options" className="space-y-6">
          <div className="grid gap-4">
            {routeOptions.map((route) => (
              <Card 
                key={route.id}
                className={`cursor-pointer transition-all hover:shadow-md ${
                  selectedRoute.id === route.id ? 'ring-2 ring-primary' : ''
                }`}
                onClick={() => setSelectedRoute(route)}
              >
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="text-xl font-semibold">{route.name}</h3>
                      <div className="flex items-center gap-4 mt-1 text-sm text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <MapPin className="w-4 h-4" />
                          {route.distance}
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="w-4 h-4" />
                          {route.duration}
                        </span>
                      </div>
                    </div>
                    
                    <div className="text-right">
                      <div className="text-2xl font-bold text-primary">{route.safetyScore}</div>
                      <div className="text-sm text-muted-foreground">Safety Score</div>
                    </div>
                  </div>

                  <div className="grid md:grid-cols-3 gap-4 mb-4">
                    <div>
                      <div className="text-sm font-medium mb-1">Accident Risk</div>
                      <Badge 
                        variant={route.accidentRisk === "Very Low" ? "default" : 
                               route.accidentRisk === "Low" ? "secondary" : "destructive"}
                      >
                        {route.accidentRisk}
                      </Badge>
                    </div>
                    
                    <div>
                      <div className="text-sm font-medium mb-1">Congestion</div>
                      <Badge variant="outline">{route.congestionLevel}</Badge>
                    </div>
                    
                    <div>
                      <div className="text-sm font-medium mb-1">Best Time</div>
                      <span className="text-sm">{route.recommendedTime}</span>
                    </div>
                  </div>

                  <div>
                    <div className="text-sm font-medium mb-2">Route Highlights</div>
                    <div className="flex flex-wrap gap-2">
                      {route.highlights.map((highlight, index) => (
                        <Badge key={index} variant="outline" className="text-xs">
                          {highlight}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="safety-trends" className="space-y-6">
          <div className="grid gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingDown className="w-5 h-5 text-green-500" />
                  Accident Trends Analysis
                </CardTitle>
                <CardDescription>Historical safety data and patterns</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <AreaChart data={accidentTrends}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Area
                      type="monotone"
                      dataKey="accidents"
                      stroke="#8884d8"
                      fill="#8884d8"
                      fillOpacity={0.6}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <div className="grid md:grid-cols-3 gap-4">
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center gap-3">
                    <TrendingDown className="w-8 h-8 text-green-500" />
                    <div>
                      <p className="text-2xl font-bold">-12%</p>
                      <p className="text-sm text-muted-foreground">Accidents vs Last Year</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center gap-3">
                    <Shield className="w-8 h-8 text-blue-500" />
                    <div>
                      <p className="text-2xl font-bold">2.4</p>
                      <p className="text-sm text-muted-foreground">Avg Severity Index</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center gap-3">
                    <AlertTriangle className="w-8 h-8 text-orange-500" />
                    <div>
                      <p className="text-2xl font-bold">8</p>
                      <p className="text-sm text-muted-foreground">High-Risk Zones</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="danger-zones" className="space-y-6">
          <div className="space-y-4">
            {dangerZones.map((zone, index) => (
              <Alert key={index} className={
                zone.riskLevel === "High" ? "border-red-200 dark:border-red-800" :
                "border-yellow-200 dark:border-yellow-800"
              }>
                <AlertTriangle className={`h-4 w-4 ${
                  zone.riskLevel === "High" ? "text-red-600" : "text-yellow-600"
                }`} />
                <AlertDescription>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <h4 className="font-semibold">{zone.location}</h4>
                      <Badge 
                        variant={zone.riskLevel === "High" ? "destructive" : "secondary"}
                      >
                        {zone.riskLevel} Risk
                      </Badge>
                    </div>
                    
                    <div className="grid md:grid-cols-3 gap-4 text-sm">
                      <div>
                        <span className="font-medium">Incident Type: </span>
                        {zone.incidentType}
                      </div>
                      <div>
                        <span className="font-medium">Peak Danger: </span>
                        {zone.peakDanger}
                      </div>
                      <div>
                        <span className="font-medium">Recommendation: </span>
                        {zone.recommendation}
                      </div>
                    </div>
                  </div>
                </AlertDescription>
              </Alert>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="real-time" className="space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Zap className="w-5 h-5 text-yellow-500" />
                  Live Safety Conditions
                </CardTitle>
                <CardDescription>Current road safety status</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div>
                    <div className="flex justify-between mb-1">
                      <span className="text-sm">Weather Impact</span>
                      <span className="text-sm font-medium">Minimal</span>
                    </div>
                    <Progress value={20} className="h-2" />
                  </div>

                  <div>
                    <div className="flex justify-between mb-1">
                      <span className="text-sm">Traffic Congestion</span>
                      <span className="text-sm font-medium">Moderate</span>
                    </div>
                    <Progress value={60} className="h-2" />
                  </div>

                  <div>
                    <div className="flex justify-between mb-1">
                      <span className="text-sm">Incident Activity</span>
                      <span className="text-sm font-medium">Low</span>
                    </div>
                    <Progress value={25} className="h-2" />
                  </div>

                  <div>
                    <div className="flex justify-between mb-1">
                      <span className="text-sm">Emergency Response</span>
                      <span className="text-sm font-medium">Ready</span>
                    </div>
                    <Progress value={95} className="h-2" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Safety Recommendations</CardTitle>
                <CardDescription>Personalized safety tips for current conditions</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="p-3 bg-green-50 dark:bg-green-950 rounded-lg">
                    <h4 className="font-medium text-green-800 dark:text-green-200 mb-1">
                      Good Travel Conditions
                    </h4>
                    <p className="text-sm text-green-700 dark:text-green-300">
                      Clear weather and normal traffic flow. Safe to travel on all recommended routes.
                    </p>
                  </div>

                  <div className="space-y-2">
                    <h4 className="font-medium">Current Recommendations:</h4>
                    <ul className="text-sm space-y-1">
                      <li className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-green-500 rounded-full" />
                        Use fastest route for efficiency
                      </li>
                      <li className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-blue-500 rounded-full" />
                        Maintain normal following distance
                      </li>
                      <li className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-orange-500 rounded-full" />
                        Watch for school zones (3-4 PM)
                      </li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Emergency Services Coverage</CardTitle>
              <CardDescription>Response time and coverage analysis for your route</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-4 gap-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary">4.2 min</div>
                  <div className="text-sm text-muted-foreground">Avg Response Time</div>
                </div>
                
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary">12</div>
                  <div className="text-sm text-muted-foreground">Hospitals Nearby</div>
                </div>
                
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary">95%</div>
                  <div className="text-sm text-muted-foreground">Coverage Area</div>
                </div>
                
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary">24/7</div>
                  <div className="text-sm text-muted-foreground">Service Availability</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}