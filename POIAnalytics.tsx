import { useState } from "react";
import { 
  Users, 
  Clock, 
  Car, 
  Train, 
  TrendingUp, 
  Calendar,
  MapPin,
  BarChart3
} from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line
} from "recharts";

// Mock analytics data
const visitPatterns = [
  { hour: "6AM", visitors: 12 },
  { hour: "8AM", visitors: 45 },
  { hour: "10AM", visitors: 78 },
  { hour: "12PM", visitors: 120 },
  { hour: "2PM", visitors: 95 },
  { hour: "4PM", visitors: 110 },
  { hour: "6PM", visitors: 85 },
  { hour: "8PM", visitors: 55 },
  { hour: "10PM", visitors: 25 }
];

const demographics = [
  { name: "18-25", value: 25, color: "#8884d8" },
  { name: "26-35", value: 35, color: "#82ca9d" },
  { name: "36-45", value: 20, color: "#ffc658" },
  { name: "46-55", value: 15, color: "#ff7300" },
  { name: "55+", value: 5, color: "#00ff00" }
];

const transportModes = [
  { mode: "Walking", percentage: 45, icon: Users },
  { mode: "Car", percentage: 30, icon: Car },
  { mode: "Public Transit", percentage: 20, icon: Train },
  { mode: "Cycling", percentage: 5, icon: Users }
];

const weeklyTrends = [
  { day: "Mon", visitors: 850 },
  { day: "Tue", visitors: 920 },
  { day: "Wed", visitors: 880 },
  { day: "Thu", visitors: 950 },
  { day: "Fri", visitors: 1200 },
  { day: "Sat", visitors: 1800 },
  { day: "Sun", visitors: 1600 }
];

export default function POIAnalytics() {
  const [selectedCategory, setSelectedCategory] = useState("area");

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="space-y-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">POI Deep Dive Analytics</h1>
          <p className="text-muted-foreground">
            Comprehensive "Where, When, Who, How" analysis for Points of Interest
          </p>
        </div>

        {/* Category Selector */}
        <div className="flex flex-wrap gap-2">
          {["area", "state", "country", "region"].map((category) => (
            <Badge
              key={category}
              variant={selectedCategory === category ? "default" : "outline"}
              className="cursor-pointer capitalize"
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </Badge>
          ))}
        </div>
      </div>

      <Tabs defaultValue="visitor-patterns" className="space-y-6">
        <TabsList className="grid grid-cols-4 w-full max-w-2xl">
          <TabsTrigger value="visitor-patterns">Visitor Patterns</TabsTrigger>
          <TabsTrigger value="demographics">Demographics</TabsTrigger>
          <TabsTrigger value="transport">Transport</TabsTrigger>
          <TabsTrigger value="predictive">Predictive</TabsTrigger>
        </TabsList>

        <TabsContent value="visitor-patterns" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Hourly Patterns */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Clock className="w-5 h-5" />
                  Hourly Visit Patterns
                </CardTitle>
                <CardDescription>Peak and off-peak hours analysis</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={visitPatterns}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="hour" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="visitors" fill="#8884d8" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Weekly Trends */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calendar className="w-5 h-5" />
                  Weekly Trends
                </CardTitle>
                <CardDescription>Day-of-week visitor distribution</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={weeklyTrends}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="day" />
                    <YAxis />
                    <Tooltip />
                    <Line type="monotone" dataKey="visitors" stroke="#82ca9d" strokeWidth={2} />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          {/* Key Insights */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center gap-3">
                  <TrendingUp className="w-8 h-8 text-green-500" />
                  <div>
                    <p className="text-2xl font-bold">12PM - 2PM</p>
                    <p className="text-sm text-muted-foreground">Peak Hours</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center gap-3">
                  <Calendar className="w-8 h-8 text-blue-500" />
                  <div>
                    <p className="text-2xl font-bold">Weekends</p>
                    <p className="text-sm text-muted-foreground">Busiest Days</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center gap-3">
                  <Users className="w-8 h-8 text-purple-500" />
                  <div>
                    <p className="text-2xl font-bold">2.3x</p>
                    <p className="text-sm text-muted-foreground">Weekend Multiplier</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="demographics" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Age Distribution */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Users className="w-5 h-5" />
                  Age Distribution
                </CardTitle>
                <CardDescription>Visitor demographics by age group</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={demographics}
                      cx="50%"
                      cy="50%"
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="value"
                      label
                    >
                      {demographics.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Gender & Other Demographics */}
            <Card>
              <CardHeader>
                <CardTitle>Demographic Insights</CardTitle>
                <CardDescription>Detailed visitor demographics</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <div className="flex justify-between mb-2">
                    <span>Female</span>
                    <span>58%</span>
                  </div>
                  <Progress value={58} className="h-2" />
                </div>

                <div>
                  <div className="flex justify-between mb-2">
                    <span>Male</span>
                    <span>42%</span>
                  </div>
                  <Progress value={42} className="h-2" />
                </div>

                <div>
                  <div className="flex justify-between mb-2">
                    <span>International Visitors</span>
                    <span>35%</span>
                  </div>
                  <Progress value={35} className="h-2" />
                </div>

                <div>
                  <div className="flex justify-between mb-2">
                    <span>First-time Visitors</span>
                    <span>67%</span>
                  </div>
                  <Progress value={67} className="h-2" />
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="transport" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Transport Modes */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Car className="w-5 h-5" />
                  Transportation Methods
                </CardTitle>
                <CardDescription>How visitors reach this destination</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {transportModes.map((transport, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <transport.icon className="w-5 h-5" />
                      <span>{transport.mode}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Progress value={transport.percentage} className="w-20 h-2" />
                      <span className="text-sm font-medium">{transport.percentage}%</span>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Transit Access */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Train className="w-5 h-5" />
                  Public Transit Access
                </CardTitle>
                <CardDescription>Nearby transportation infrastructure</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span>Metro Station</span>
                    <Badge variant="secondary">2 min walk</Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Bus Stops</span>
                    <Badge variant="secondary">3 nearby</Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Bike Share</span>
                    <Badge variant="secondary">50m away</Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Parking</span>
                    <Badge variant="outline">Limited</Badge>
                  </div>
                </div>

                <div className="pt-4 border-t">
                  <h4 className="font-medium mb-2">Average Travel Times</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span>From City Center</span>
                      <span>25 min</span>
                    </div>
                    <div className="flex justify-between">
                      <span>From Airport</span>
                      <span>45 min</span>
                    </div>
                    <div className="flex justify-between">
                      <span>From Main Station</span>
                      <span>15 min</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="predictive" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BarChart3 className="w-5 h-5" />
                  Predictive Analytics
                </CardTitle>
                <CardDescription>Future trends and forecasts</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div>
                    <div className="flex justify-between mb-1">
                      <span className="text-sm">Expected crowd level today</span>
                      <span className="text-sm font-medium">High</span>
                    </div>
                    <Progress value={85} className="h-2" />
                  </div>

                  <div>
                    <div className="flex justify-between mb-1">
                      <span className="text-sm">Weather impact</span>
                      <span className="text-sm font-medium">Moderate</span>
                    </div>
                    <Progress value={60} className="h-2" />
                  </div>

                  <div>
                    <div className="flex justify-between mb-1">
                      <span className="text-sm">Event influence</span>
                      <span className="text-sm font-medium">Low</span>
                    </div>
                    <Progress value={25} className="h-2" />
                  </div>
                </div>

                <div className="pt-4 border-t">
                  <h4 className="font-medium mb-2">Best Visit Times This Week</h4>
                  <div className="space-y-2">
                    <Badge className="mr-2">Tuesday 10AM</Badge>
                    <Badge className="mr-2">Wednesday 2PM</Badge>
                    <Badge className="mr-2">Thursday 11AM</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Seasonal Patterns</CardTitle>
                <CardDescription>Long-term trends and patterns</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <h4 className="font-medium mb-2">Peak Seasons</h4>
                    <div className="grid grid-cols-2 gap-2">
                      <Badge variant="outline">Summer (Jul-Aug)</Badge>
                      <Badge variant="outline">Holiday Season</Badge>
                      <Badge variant="outline">Spring Break</Badge>
                      <Badge variant="outline">Fall Foliage</Badge>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-medium mb-2">Growth Predictions</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span>Next Month</span>
                        <span className="text-green-600">+15%</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Next Quarter</span>
                        <span className="text-green-600">+22%</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Next Year</span>
                        <span className="text-blue-600">+8%</span>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}