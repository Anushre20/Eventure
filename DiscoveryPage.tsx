import React, { useState } from 'react';
import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Slider } from './ui/slider';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { 
  Search, 
  Filter, 
  Calendar, 
  MapPin, 
  Trophy, 
  Users, 
  Clock, 
  Grid3X3, 
  List,
  SlidersHorizontal,
  Globe,
  Building
} from 'lucide-react';

export function DiscoveryPage() {
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [showFilters, setShowFilters] = useState(false);
  const [prizeRange, setPrizeRange] = useState([0]);

  const hackathons = [
    {
      id: 1,
      title: "AI for Good Challenge",
      organizer: "TechForGood",
      description: "Build AI solutions that can make a positive impact on society and the environment.",
      prize: "$25,000",
      participants: 1247,
      deadline: "2024-02-15",
      daysLeft: 5,
      location: "Remote",
      type: "Virtual",
      difficulty: "Intermediate",
      tags: ["AI", "Social Impact", "Machine Learning"],
      image: "https://images.unsplash.com/photo-1623715537851-8bc15aa8c145?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjB0ZWNobm9sb2d5JTIwd29ya3NwYWNlfGVufDF8fHx8MTc1ODcxNzE3OHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      status: "Registration Open"
    },
    {
      id: 2,
      title: "Web3 Innovation Lab",
      organizer: "CryptoVentures",
      description: "Create the next generation of decentralized applications using blockchain technology.",
      prize: "$50,000",
      participants: 892,
      deadline: "2024-02-28",
      daysLeft: 18,
      location: "San Francisco, CA",
      type: "Hybrid",
      difficulty: "Advanced",
      tags: ["Blockchain", "DeFi", "NFT", "Smart Contracts"],
      image: "https://images.unsplash.com/photo-1562577309-87b9a3f86d15?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWFtJTIwY29sbGFib3JhdGlvbiUyMHByb2dyYW1taW5nfGVufDF8fHx8MTc1ODgxOTgwOHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      status: "Registration Open"
    },
    {
      id: 3,
      title: "Climate Tech Solutions",
      organizer: "GreenTech Inc",
      description: "Develop innovative solutions to combat climate change and promote sustainability.",
      prize: "$30,000",
      participants: 1456,
      deadline: "2024-02-22",
      daysLeft: 12,
      location: "Berlin, Germany",
      type: "In-Person",
      difficulty: "Beginner",
      tags: ["Climate", "Sustainability", "IoT", "Clean Energy"],
      image: "https://images.unsplash.com/photo-1704969723938-0c310608d6c1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbm5vdmF0aW9uJTIwY29tcGV0aXRpb24lMjB0ZWNofGVufDF8fHx8MTc1ODgxOTgwOXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      status: "Registration Open"
    },
    {
      id: 4,
      title: "FinTech Revolution",
      organizer: "Banking Innovators",
      description: "Revolutionize financial services with cutting-edge technology solutions.",
      prize: "$40,000",
      participants: 734,
      deadline: "2024-03-05",
      daysLeft: 25,
      location: "New York, NY",
      type: "Hybrid",
      difficulty: "Intermediate",
      tags: ["FinTech", "Banking", "Payments", "Security"],
      image: "https://images.unsplash.com/photo-1565687981296-535f09db714e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2RpbmclMjBoYWNrYXRob24lMjBkZXZlbG9wZXJzfGVufDF8fHx8MTc1ODcyNjcxMXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      status: "Registration Open"
    },
    {
      id: 5,
      title: "Healthcare Innovation Challenge",
      organizer: "MedTech Solutions",
      description: "Build technology solutions to improve healthcare accessibility and quality.",
      prize: "$35,000",
      participants: 1123,
      deadline: "2024-03-10",
      daysLeft: 30,
      location: "Boston, MA",
      type: "In-Person",
      difficulty: "Advanced",
      tags: ["Healthcare", "Telemedicine", "AI", "Diagnostics"],
      image: "https://images.unsplash.com/photo-1565687981296-535f09db714e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2RpbmclMjBoYWNrYXRob24lMjBkZXZlbG9wZXJzfGVufDF8fHx8MTc1ODcyNjcxMXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      status: "Coming Soon"
    },
    {
      id: 6,
      title: "EdTech Future",
      organizer: "Education First",
      description: "Transform education through innovative technology and learning platforms.",
      prize: "$20,000",
      participants: 956,
      deadline: "2024-03-15",
      daysLeft: 35,
      location: "Remote",
      type: "Virtual",
      difficulty: "Beginner",
      tags: ["EdTech", "E-Learning", "Gamification", "AR/VR"],
      image: "https://images.unsplash.com/photo-1623715537851-8bc15aa8c145?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjB0ZWNobm9sb2d5JTIwd29ya3NwYWNlfGVufDF8fHx8MTc1ODcxNzE3OHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      status: "Registration Open"
    }
  ];

  const HackathonCard = ({ hackathon }: { hackathon: typeof hackathons[0] }) => {
    if (viewMode === 'list') {
      return (
        <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-md hover:shadow-lg transition-all duration-300 rounded-2xl">
          <CardContent className="p-6">
            <div className="flex gap-6">
              <div className="relative">
                <ImageWithFallback 
                  src={hackathon.image}
                  alt={hackathon.title}
                  className="w-32 h-24 object-cover rounded-xl"
                />
                <Badge 
                  className={`absolute -top-2 -right-2 ${
                    hackathon.status === 'Registration Open' 
                      ? 'bg-green-500' 
                      : 'bg-orange-500'
                  } text-white text-xs`}
                >
                  {hackathon.daysLeft}d left
                </Badge>
              </div>
              
              <div className="flex-1 space-y-3">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="text-xl font-semibold">{hackathon.title}</h3>
                    <p className="text-muted-foreground">by {hackathon.organizer}</p>
                  </div>
                  <Badge 
                    variant={hackathon.status === 'Registration Open' ? 'default' : 'secondary'}
                    className="ml-4"
                  >
                    {hackathon.status}
                  </Badge>
                </div>
                
                <p className="text-muted-foreground line-clamp-2">{hackathon.description}</p>
                
                <div className="flex items-center gap-6 text-sm text-muted-foreground">
                  <span className="flex items-center">
                    <Trophy className="h-4 w-4 mr-1" />
                    {hackathon.prize}
                  </span>
                  <span className="flex items-center">
                    <Users className="h-4 w-4 mr-1" />
                    {hackathon.participants.toLocaleString()}
                  </span>
                  <span className="flex items-center">
                    {hackathon.type === 'Virtual' ? <Globe className="h-4 w-4 mr-1" /> : <Building className="h-4 w-4 mr-1" />}
                    {hackathon.location}
                  </span>
                  <span className="flex items-center">
                    <Clock className="h-4 w-4 mr-1" />
                    {hackathon.difficulty}
                  </span>
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="flex flex-wrap gap-2">
                    {hackathon.tags.slice(0, 3).map((tag, index) => (
                      <Badge key={index} variant="secondary" className="text-xs">
                        {tag}
                      </Badge>
                    ))}
                    {hackathon.tags.length > 3 && (
                      <Badge variant="secondary" className="text-xs">
                        +{hackathon.tags.length - 3}
                      </Badge>
                    )}
                  </div>
                  
                  <Button 
                    className="bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 rounded-xl"
                    disabled={hackathon.status !== 'Registration Open'}
                  >
                    {hackathon.status === 'Registration Open' ? 'Register' : 'Notify Me'}
                  </Button>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      );
    }

    return (
      <Card className="overflow-hidden bg-white/80 backdrop-blur-sm border-0 shadow-md hover:shadow-xl transition-all duration-300 rounded-2xl group">
        <div className="relative">
          <ImageWithFallback 
            src={hackathon.image}
            alt={hackathon.title}
            className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <Badge 
            className={`absolute top-4 right-4 ${
              hackathon.status === 'Registration Open' 
                ? 'bg-green-500' 
                : 'bg-orange-500'
            } text-white`}
          >
            {hackathon.daysLeft}d left
          </Badge>
          <Badge 
            variant={hackathon.status === 'Registration Open' ? 'default' : 'secondary'}
            className="absolute top-4 left-4"
          >
            {hackathon.status}
          </Badge>
        </div>
        
        <CardContent className="p-6">
          <h3 className="text-xl font-semibold mb-2">{hackathon.title}</h3>
          <p className="text-muted-foreground mb-2">by {hackathon.organizer}</p>
          <p className="text-sm text-muted-foreground mb-4 line-clamp-2">{hackathon.description}</p>
          
          <div className="grid grid-cols-2 gap-2 mb-4 text-sm text-muted-foreground">
            <span className="flex items-center">
              <Trophy className="h-4 w-4 mr-1" />
              {hackathon.prize}
            </span>
            <span className="flex items-center">
              <Users className="h-4 w-4 mr-1" />
              {hackathon.participants.toLocaleString()}
            </span>
            <span className="flex items-center">
              {hackathon.type === 'Virtual' ? <Globe className="h-4 w-4 mr-1" /> : <Building className="h-4 w-4 mr-1" />}
              {hackathon.type}
            </span>
            <span className="flex items-center">
              <Clock className="h-4 w-4 mr-1" />
              {hackathon.difficulty}
            </span>
          </div>

          <div className="flex flex-wrap gap-2 mb-4">
            {hackathon.tags.slice(0, 3).map((tag, index) => (
              <Badge key={index} variant="secondary" className="text-xs">
                {tag}
              </Badge>
            ))}
            {hackathon.tags.length > 3 && (
              <Badge variant="secondary" className="text-xs">
                +{hackathon.tags.length - 3}
              </Badge>
            )}
          </div>

          <Button 
            className="w-full bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 rounded-xl"
            disabled={hackathon.status !== 'Registration Open'}
          >
            {hackathon.status === 'Registration Open' ? 'Register Now' : 'Notify Me'}
          </Button>
        </CardContent>
      </Card>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-emerald-50">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-4 bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
            Discover Hackathons
          </h1>
          <p className="text-xl text-muted-foreground">
            Find the perfect competition to showcase your skills and win amazing prizes
          </p>
        </div>

        {/* Search and Filters */}
        <div className="space-y-4 mb-8">
          {/* Search Bar */}
          <div className="relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input 
              placeholder="Search by title, organizer, or technology..."
              className="pl-12 h-12 bg-white/80 backdrop-blur-sm border-2 border-violet-200 focus:border-violet-400 rounded-xl"
            />
          </div>

          {/* Filter Controls */}
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Button
                variant="outline"
                onClick={() => setShowFilters(!showFilters)}
                className="rounded-xl"
              >
                <SlidersHorizontal className="h-4 w-4 mr-2" />
                Filters
              </Button>
              
              <Select defaultValue="all">
                <SelectTrigger className="w-40 rounded-xl">
                  <SelectValue placeholder="Type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Types</SelectItem>
                  <SelectItem value="virtual">Virtual</SelectItem>
                  <SelectItem value="in-person">In-Person</SelectItem>
                  <SelectItem value="hybrid">Hybrid</SelectItem>
                </SelectContent>
              </Select>

              <Select defaultValue="all">
                <SelectTrigger className="w-40 rounded-xl">
                  <SelectValue placeholder="Difficulty" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Levels</SelectItem>
                  <SelectItem value="beginner">Beginner</SelectItem>
                  <SelectItem value="intermediate">Intermediate</SelectItem>
                  <SelectItem value="advanced">Advanced</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="flex items-center space-x-2">
              <span className="text-sm text-muted-foreground">View:</span>
              <div className="flex rounded-lg border">
                <Button
                  variant={viewMode === 'grid' ? 'default' : 'ghost'}
                  size="sm"
                  onClick={() => setViewMode('grid')}
                  className="rounded-l-lg rounded-r-none"
                >
                  <Grid3X3 className="h-4 w-4" />
                </Button>
                <Button
                  variant={viewMode === 'list' ? 'default' : 'ghost'}
                  size="sm"
                  onClick={() => setViewMode('list')}
                  className="rounded-r-lg rounded-l-none"
                >
                  <List className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>

          {/* Expanded Filters */}
          {showFilters && (
            <Card className="p-6 bg-white/80 backdrop-blur-sm border-0 shadow-lg rounded-2xl">
              <div className="grid md:grid-cols-3 gap-6">
                <div>
                  <label className="text-sm font-medium mb-2 block">Prize Range</label>
                  <div className="space-y-2">
                    <Slider
                      value={prizeRange}
                      onValueChange={setPrizeRange}
                      max={50000}
                      step={1000}
                      className="w-full"
                    />
                    <div className="flex justify-between text-sm text-muted-foreground">
                      <span>$0</span>
                      <span>${prizeRange[0].toLocaleString()}</span>
                      <span>$50,000+</span>
                    </div>
                  </div>
                </div>

                <div>
                  <label className="text-sm font-medium mb-2 block">Date Range</label>
                  <Select defaultValue="all">
                    <SelectTrigger className="rounded-xl">
                      <SelectValue placeholder="Select timeframe" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Dates</SelectItem>
                      <SelectItem value="this-week">This Week</SelectItem>
                      <SelectItem value="this-month">This Month</SelectItem>
                      <SelectItem value="next-month">Next Month</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <label className="text-sm font-medium mb-2 block">Location</label>
                  <Select defaultValue="all">
                    <SelectTrigger className="rounded-xl">
                      <SelectValue placeholder="Select location" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Locations</SelectItem>
                      <SelectItem value="remote">Remote</SelectItem>
                      <SelectItem value="north-america">North America</SelectItem>
                      <SelectItem value="europe">Europe</SelectItem>
                      <SelectItem value="asia">Asia</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </Card>
          )}
        </div>

        {/* Results Header */}
        <div className="flex items-center justify-between mb-6">
          <p className="text-muted-foreground">
            Showing {hackathons.length} hackathons
          </p>
          <Select defaultValue="deadline">
            <SelectTrigger className="w-48 rounded-xl">
              <SelectValue placeholder="Sort by" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="deadline">Deadline</SelectItem>
              <SelectItem value="prize">Prize Amount</SelectItem>
              <SelectItem value="participants">Participants</SelectItem>
              <SelectItem value="newest">Newest First</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Hackathons Grid/List */}
        <div className={viewMode === 'grid' ? 'grid md:grid-cols-2 lg:grid-cols-3 gap-6' : 'space-y-4'}>
          {hackathons.map((hackathon) => (
            <HackathonCard key={hackathon.id} hackathon={hackathon} />
          ))}
        </div>

        {/* Load More */}
        <div className="text-center mt-12">
          <Button 
            variant="outline" 
            size="lg"
            className="rounded-xl px-8"
          >
            Load More Hackathons
          </Button>
        </div>
      </div>
    </div>
  );
}