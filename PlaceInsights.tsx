import { useState } from "react";
import { Search, MapPin, Star, ThumbsUp, ThumbsDown, TrendingUp } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

// Mock data for demonstration
const mockPOIData = [
  {
    id: 1,
    name: "Central Park",
    location: "New York, NY, USA",
    rating: 4.6,
    reviewCount: 45621,
    positiveInsight: "A breathtaking urban oasis where nature's tranquility meets city energy perfectly.",
    negativeInsight: "Overcrowded weekends turn peaceful walks into frustrating crowd navigation.",
    category: "Park",
    trending: true
  },
  {
    id: 2,
    name: "Eiffel Tower",
    location: "Paris, France",
    rating: 4.5,
    reviewCount: 98234,
    positiveInsight: "Iconic architectural marvel that delivers unforgettable romantic moments and stunning views.",
    negativeInsight: "Tourist trap with exhausting queues and overpriced surroundings.",
    category: "Landmark",
    trending: false
  },
  {
    id: 3,
    name: "Tokyo Station",
    location: "Tokyo, Japan",
    rating: 4.3,
    reviewCount: 23456,
    positiveInsight: "Masterful transportation hub showcasing Japanese efficiency and architectural beauty.",
    negativeInsight: "Confusing maze-like layout creates stress for first-time visitors.",
    category: "Transportation",
    trending: true
  }
];

export default function PlaceInsights() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedPOI, setSelectedPOI] = useState(mockPOIData[0]);

  const filteredPOIs = mockPOIData.filter(poi =>
    poi.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    poi.location.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="p-6 space-y-6">
      {/* Header Section */}
      <div className="space-y-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Place Insights</h1>
          <p className="text-muted-foreground">
            At-a-glance feedback on Points of Interest worldwide
          </p>
        </div>

        {/* Search Bar */}
        <div className="relative max-w-md">
          <Search className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Search places, cities, landmarks..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* POI List */}
        <div className="lg:col-span-1 space-y-4">
          <h2 className="text-xl font-semibold">Popular Destinations</h2>
          <div className="space-y-3">
            {filteredPOIs.map((poi) => (
              <Card 
                key={poi.id}
                className={`cursor-pointer transition-all hover:shadow-md ${
                  selectedPOI.id === poi.id ? 'ring-2 ring-primary' : ''
                }`}
                onClick={() => setSelectedPOI(poi)}
              >
                <CardContent className="p-4">
                  <div className="flex items-start justify-between">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <h3 className="font-medium">{poi.name}</h3>
                        {poi.trending && (
                          <TrendingUp className="w-4 h-4 text-green-500" />
                        )}
                      </div>
                      <p className="text-sm text-muted-foreground">{poi.location}</p>
                      <div className="flex items-center gap-2">
                        <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                        <span className="text-sm font-medium">{poi.rating}</span>
                        <span className="text-sm text-muted-foreground">
                          ({poi.reviewCount.toLocaleString()} reviews)
                        </span>
                      </div>
                    </div>
                    <Badge variant="secondary">{poi.category}</Badge>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Detailed Insights */}
        <div className="lg:col-span-2 space-y-6">
          <div className="flex items-center gap-3">
            <MapPin className="w-6 h-6 text-primary" />
            <div>
              <h2 className="text-2xl font-bold">{selectedPOI.name}</h2>
              <p className="text-muted-foreground">{selectedPOI.location}</p>
            </div>
          </div>

          {/* Rating Overview */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                Overall Rating
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-4">
                <span className="text-3xl font-bold">{selectedPOI.rating}</span>
                <div className="text-sm text-muted-foreground">
                  Based on {selectedPOI.reviewCount.toLocaleString()} reviews
                </div>
              </div>
            </CardContent>
          </Card>

          {/* AI-Generated Insights */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="border-green-200 dark:border-green-800">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-green-700 dark:text-green-300">
                  <ThumbsUp className="w-5 h-5" />
                  Positive Insight
                </CardTitle>
                <CardDescription>AI-generated positive one-liner</CardDescription>
              </CardHeader>
              <CardContent>
                <blockquote className="text-lg italic font-medium text-green-800 dark:text-green-200">
                  "{selectedPOI.positiveInsight}"
                </blockquote>
              </CardContent>
            </Card>

            <Card className="border-red-200 dark:border-red-800">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-red-700 dark:text-red-300">
                  <ThumbsDown className="w-5 h-5" />
                  Negative Insight
                </CardTitle>
                <CardDescription>AI-generated constructive feedback</CardDescription>
              </CardHeader>
              <CardContent>
                <blockquote className="text-lg italic font-medium text-red-800 dark:text-red-200">
                  "{selectedPOI.negativeInsight}"
                </blockquote>
              </CardContent>
            </Card>
          </div>

          {/* Quick Actions */}
          <Card>
            <CardHeader>
              <CardTitle>Deep Dive Analysis</CardTitle>
              <CardDescription>Explore comprehensive analytics for this location</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-3">
                <Button variant="outline">
                  View Demographics
                </Button>
                <Button variant="outline">
                  Travel Patterns
                </Button>
                <Button variant="outline">
                  Safety Analysis
                </Button>
                <Button>
                  Full POI Report
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}