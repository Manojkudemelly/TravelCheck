import { useState } from "react";
import { 
  Globe, 
  MapPin, 
  Users, 
  TrendingUp, 
  Zap,
  ArrowRight,
  Search,
  Filter
} from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";

// Mock data for regional resemblance
const similarRegions = [
  {
    id: 1,
    primaryRegion: "Manhattan, New York",
    similarTo: "Central London, UK",
    similarityScore: 94,
    commonalities: [
      "High pedestrian density (95% match)",
      "Premium retail districts (92% match)", 
      "Extensive public transit (89% match)",
      "Tourist concentration (96% match)",
      "Cultural attractions (88% match)"
    ],
    differences: [
      "Grid vs organic street layout",
      "Tipping culture variations", 
      "Different peak hours"
    ],
    category: "Urban Centers",
    continent: "Cross-Continental"
  },
  {
    id: 2,
    primaryRegion: "Tokyo, Japan",
    similarTo: "Seoul, South Korea",
    similarityScore: 89,
    commonalities: [
      "24/7 transportation systems (94% match)",
      "High-tech integration (91% match)",
      "Dense urban planning (87% match)",
      "Food culture emphasis (93% match)",
      "Safety standards (95% match)"
    ],
    differences: [
      "Language barrier levels",
      "Bowing vs handshake customs",
      "Dining etiquette nuances"
    ],
    category: "Asian Megacities",
    continent: "Asia"
  },
  {
    id: 3,
    primaryRegion: "Amsterdam, Netherlands",
    similarTo: "Copenhagen, Denmark",
    similarityScore: 87,
    commonalities: [
      "Bicycle infrastructure (96% match)",
      "Environmental consciousness (89% match)",
      "Work-life balance culture (91% match)",
      "Waterway integration (85% match)",
      "Progressive social policies (88% match)"
    ],
    differences: [
      "Canal vs harbor prominence",
      "Coffee shop culture",
      "Language accessibility"
    ],
    category: "Nordic-Style Cities",
    continent: "Europe"
  }
];

const anthropologicalInsights = [
  {
    pattern: "Commuter Behavior",
    regions: ["London", "New York", "Hong Kong"],
    description: "All three exhibit similar morning rush patterns with 7-9 AM peaks and preference for mobile device usage during transit.",
    confidence: 92
  },
  {
    pattern: "Social Gathering Spaces",
    regions: ["Paris", "Rome", "Barcelona"],
    description: "Mediterranean-style outdoor dining cultures with extended evening social hours and plaza-centric community life.",
    confidence: 88
  },
  {
    pattern: "Technology Adoption",
    regions: ["Singapore", "Stockholm", "San Francisco"],
    description: "Early adopters of smart city technologies with high mobile payment usage and digital service integration.",
    confidence: 95
  }
];

export default function RegionalResemblance() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");

  const filteredRegions = similarRegions.filter(region => {
    const matchesSearch = region.primaryRegion.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         region.similarTo.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === "all" || region.category.toLowerCase().includes(selectedCategory.toLowerCase());
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="space-y-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Regional Resemblance</h1>
          <p className="text-muted-foreground">
            Discover global connections and anthropological patterns across regions
          </p>
        </div>

        {/* Search and Filters */}
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search regions..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
          
          <div className="flex gap-2">
            {["all", "urban", "european", "asian"].map((category) => (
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
      </div>

      <Tabs defaultValue="similar-regions" className="space-y-6">
        <TabsList className="grid grid-cols-3 w-full max-w-xl">
          <TabsTrigger value="similar-regions">Similar Regions</TabsTrigger>
          <TabsTrigger value="patterns">Global Patterns</TabsTrigger>
          <TabsTrigger value="insights">Deep Insights</TabsTrigger>
        </TabsList>

        <TabsContent value="similar-regions" className="space-y-6">
          <div className="grid gap-6">
            {filteredRegions.map((region) => (
              <Card key={region.id} className="overflow-hidden">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <Globe className="w-6 h-6 text-primary" />
                      <div>
                        <CardTitle className="text-xl">{region.primaryRegion}</CardTitle>
                        <CardDescription className="flex items-center gap-2">
                          <span>Similar to</span>
                          <ArrowRight className="w-4 h-4" />
                          <span className="font-medium">{region.similarTo}</span>
                        </CardDescription>
                      </div>
                    </div>
                    
                    <div className="text-right">
                      <div className="text-2xl font-bold text-primary">{region.similarityScore}%</div>
                      <div className="text-sm text-muted-foreground">Similarity</div>
                    </div>
                  </div>
                  
                  <div className="flex gap-2">
                    <Badge variant="outline">{region.category}</Badge>
                    <Badge variant="secondary">{region.continent}</Badge>
                  </div>
                </CardHeader>

                <CardContent className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    {/* Commonalities */}
                    <div>
                      <h4 className="font-semibold mb-3 flex items-center gap-2">
                        <Zap className="w-4 h-4 text-green-500" />
                        Key Commonalities
                      </h4>
                      <div className="space-y-2">
                        {region.commonalities.map((commonality, index) => (
                          <div key={index} className="flex items-start gap-2">
                            <div className="w-2 h-2 bg-green-500 rounded-full mt-2 shrink-0" />
                            <span className="text-sm">{commonality}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Differences */}
                    <div>
                      <h4 className="font-semibold mb-3 flex items-center gap-2">
                        <TrendingUp className="w-4 h-4 text-orange-500" />
                        Notable Differences
                      </h4>
                      <div className="space-y-2">
                        {region.differences.map((difference, index) => (
                          <div key={index} className="flex items-start gap-2">
                            <div className="w-2 h-2 bg-orange-500 rounded-full mt-2 shrink-0" />
                            <span className="text-sm">{difference}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="flex justify-between items-center pt-4 border-t">
                    <Button variant="outline" size="sm">
                      View Detailed Analysis
                    </Button>
                    <Button size="sm">
                      Compare More Regions
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="patterns" className="space-y-6">
          <div className="grid gap-6">
            {anthropologicalInsights.map((insight, index) => (
              <Card key={index}>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Users className="w-5 h-5 text-primary" />
                    {insight.pattern}
                  </CardTitle>
                  <CardDescription>
                    Observed across: {insight.regions.join(", ")}
                  </CardDescription>
                </CardHeader>
                
                <CardContent className="space-y-4">
                  <p className="text-sm leading-relaxed">{insight.description}</p>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium">Confidence Level:</span>
                      <Progress value={insight.confidence} className="w-20 h-2" />
                      <span className="text-sm font-bold">{insight.confidence}%</span>
                    </div>
                    
                    <Button variant="outline" size="sm">
                      Explore Pattern
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="insights" className="space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Globe className="w-5 h-5" />
                  Global Trends
                </CardTitle>
                <CardDescription>Worldwide patterns in travel behavior</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div>
                    <div className="flex justify-between mb-1">
                      <span className="text-sm">Urban density correlation</span>
                      <span className="text-sm font-medium">Strong</span>
                    </div>
                    <Progress value={87} className="h-2" />
                  </div>

                  <div>
                    <div className="flex justify-between mb-1">
                      <span className="text-sm">Cultural exchange influence</span>
                      <span className="text-sm font-medium">Moderate</span>
                    </div>
                    <Progress value={64} className="h-2" />
                  </div>

                  <div>
                    <div className="flex justify-between mb-1">
                      <span className="text-sm">Economic similarity impact</span>
                      <span className="text-sm font-medium">High</span>
                    </div>
                    <Progress value={92} className="h-2" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Prediction Accuracy</CardTitle>
                <CardDescription>AI model performance metrics</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-primary">94.2%</div>
                    <div className="text-sm text-muted-foreground">Pattern Recognition</div>
                  </div>
                  
                  <div className="text-center">
                    <div className="text-2xl font-bold text-primary">87.6%</div>
                    <div className="text-sm text-muted-foreground">Similarity Prediction</div>
                  </div>
                  
                  <div className="text-center">
                    <div className="text-2xl font-bold text-primary">91.3%</div>
                    <div className="text-sm text-muted-foreground">Cultural Matching</div>
                  </div>
                  
                  <div className="text-center">
                    <div className="text-2xl font-bold text-primary">89.1%</div>
                    <div className="text-sm text-muted-foreground">Behavioral Analysis</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="md:col-span-2">
              <CardHeader>
                <CardTitle>Anthropological Insights</CardTitle>
                <CardDescription>Deep cultural and behavioral analysis</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-3 gap-6">
                  <div>
                    <h4 className="font-semibold mb-2">Social Structures</h4>
                    <ul className="text-sm space-y-1 text-muted-foreground">
                      <li>• Hierarchical vs egalitarian societies</li>
                      <li>• Community gathering patterns</li>
                      <li>• Intergenerational interactions</li>
                    </ul>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold mb-2">Economic Behaviors</h4>
                    <ul className="text-sm space-y-1 text-muted-foreground">
                      <li>• Shopping and consumption patterns</li>
                      <li>• Tipping and service expectations</li>
                      <li>• Bargaining culture presence</li>
                    </ul>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold mb-2">Communication Styles</h4>
                    <ul className="text-sm space-y-1 text-muted-foreground">
                      <li>• Direct vs indirect communication</li>
                      <li>• Non-verbal communication norms</li>
                      <li>• Language accessibility levels</li>
                    </ul>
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