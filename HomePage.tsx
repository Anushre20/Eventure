import React from 'react';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { 
  Search, 
  Calendar, 
  Users, 
  Trophy, 
  Zap, 
  Target, 
  Star, 
  TrendingUp,
  Github,
  Figma,
  HardDrive,
  Award,
  Flame,
  Crown,
  BarChart3
} from 'lucide-react';

interface HomePageProps {
  onViewChange: (view: string) => void;
}

export function HomePage({ onViewChange }: HomePageProps) {
  const stats = [
    { label: 'Active Hackathons', value: '47', icon: Calendar, color: 'text-blue-600' },
    { label: 'Total Participants', value: '12.4K', icon: Users, color: 'text-green-600' },
    { label: 'Projects Submitted', value: '3.2K', icon: Trophy, color: 'text-purple-600' },
    { label: 'Success Rate', value: '89%', icon: TrendingUp, color: 'text-orange-600' },
  ];

  const quickActions = [
    { 
      title: 'GitHub Integration', 
      description: 'Connect your repositories', 
      icon: Github, 
      gradient: 'from-gray-600 to-gray-800' 
    },
    { 
      title: 'Figma Integration', 
      description: 'Link your design files', 
      icon: Figma, 
      gradient: 'from-pink-500 to-purple-600' 
    },
    { 
      title: 'Google Drive', 
      description: 'Sync your documents', 
      icon: HardDrive, 
      gradient: 'from-blue-500 to-blue-700' 
    },
  ];

  const achievements = [
    { name: 'First Win', icon: Trophy, color: 'bg-yellow-100 text-yellow-700' },
    { name: 'Team Player', icon: Users, color: 'bg-blue-100 text-blue-700' },
    { name: 'Innovation Master', icon: Zap, color: 'bg-purple-100 text-purple-700' },
    { name: 'Code Warrior', icon: Target, color: 'bg-green-100 text-green-700' },
    { name: 'Rising Star', icon: Star, color: 'bg-pink-100 text-pink-700' },
    { name: 'Hot Streak', icon: Flame, color: 'bg-red-100 text-red-700' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-emerald-50">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-emerald-400/10 via-blue-400/10 to-teal-400/10"></div>
        <div className="container mx-auto px-4 py-12 relative">
          <div className="text-center space-y-6 max-w-4xl mx-auto">
            <Badge className="bg-gradient-to-r from-emerald-500 to-teal-500 text-white border-0">
              🚀 Welcome to the Future of Hackathons
            </Badge>
            <h1 className="text-4xl lg:text-5xl font-bold bg-gradient-to-r from-emerald-600 via-teal-600 to-blue-600 bg-clip-text text-transparent leading-tight">
              Level Up Your Coding Journey
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Join the most engaging hackathon platform where innovation meets gamification. 
              Compete, learn, and build the future with fellow developers.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg" 
                onClick={() => onViewChange('organizer-dashboard')}
                className="bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-lg px-8 py-3 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <Calendar className="mr-2 h-5 w-5" />
                Host a Hackathon
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                onClick={() => onViewChange('discovery')}
                className="text-lg px-8 py-3 rounded-xl border-2 border-emerald-200 hover:border-emerald-400 hover:bg-emerald-50 transition-all duration-300"
              >
                <Search className="mr-2 h-5 w-5" />
                Discover Hackathons
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-8">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 max-w-4xl mx-auto">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <Card key={index} className="p-4 bg-white/70 backdrop-blur-sm border-0 shadow-md hover:shadow-lg transition-all duration-300 rounded-xl">
                  <CardContent className="p-0 text-center space-y-2">
                    <Icon className={`h-6 w-6 mx-auto ${stat.color}`} />
                    <div className="text-2xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
                      {stat.value}
                    </div>
                    <p className="text-xs text-muted-foreground">{stat.label}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Achievements & Analytics Section */}
      <section className="py-12 bg-gradient-to-r from-emerald-50 to-blue-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-8">
            <Badge className="bg-gradient-to-r from-orange-400 to-amber-500 text-white border-0 mb-4">
              🎮 Your Progress & Achievements
            </Badge>
            <h2 className="text-3xl font-bold mb-2">Unlock Your Potential</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Track your journey, earn badges, and see your growth over time
            </p>
          </div>

          <div className="max-w-6xl mx-auto space-y-8">
            {/* Achievements Grid */}
            <div className="space-y-4">
              <h3 className="text-xl font-bold text-center">Your Achievements</h3>
              <div className="grid grid-cols-3 md:grid-cols-6 gap-4">
                {achievements.map((achievement, index) => {
                  const Icon = achievement.icon;
                  return (
                    <Card key={index} className="p-3 bg-white/70 backdrop-blur-sm border-0 shadow-md hover:shadow-lg transition-all duration-300 rounded-xl">
                      <CardContent className="p-0 text-center space-y-2">
                        <div className={`p-2 rounded-lg ${achievement.color} mx-auto w-fit`}>
                          <Icon className="h-5 w-5" />
                        </div>
                        <span className="text-sm font-medium">{achievement.name}</span>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            </div>

            {/* Level Progress & Analytics */}
            <div className="grid md:grid-cols-2 gap-6">
              <Card className="p-6 bg-gradient-to-r from-emerald-500 to-teal-500 text-white border-0 rounded-xl">
                <CardContent className="p-0">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center space-x-2">
                      <Crown className="h-6 w-6" />
                      <span className="text-lg font-semibold">Level 12</span>
                    </div>
                    <span className="text-white/80">2,340 / 3,000 XP</span>
                  </div>
                  <div className="w-full bg-white/20 rounded-full h-3">
                    <div className="bg-white rounded-full h-3 w-4/5"></div>
                  </div>
                  <p className="text-white/80 mt-2">660 XP to Level 13</p>
                </CardContent>
              </Card>

              <Card className="p-6 bg-white/70 backdrop-blur-sm border-0 shadow-md rounded-xl">
                <CardContent className="p-0">
                  <h4 className="font-semibold mb-4 flex items-center">
                    <BarChart3 className="h-5 w-5 mr-2 text-emerald-600" />
                    Monthly Analytics
                  </h4>
                  <div className="space-y-3 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Hackathons Joined</span>
                      <span className="font-semibold">8</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Projects Submitted</span>
                      <span className="font-semibold">6</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Avg. Score</span>
                      <span className="font-semibold">87%</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Current Streak</span>
                      <span className="font-semibold text-orange-600">12 days</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Quick Integrations */}
            <div className="space-y-4">
              <h3 className="text-xl font-bold text-center">Quick Integrations</h3>
              <div className="grid md:grid-cols-3 gap-4">
                {quickActions.map((action, index) => {
                  const Icon = action.icon;
                  return (
                    <Card key={index} className="p-4 bg-white/70 backdrop-blur-sm border-0 shadow-md hover:shadow-lg transition-all duration-300 rounded-xl group cursor-pointer">
                      <CardContent className="p-0 flex items-center space-x-3">
                        <div className={`p-3 rounded-xl bg-gradient-to-r ${action.gradient} text-white group-hover:scale-110 transition-transform duration-300`}>
                          <Icon className="h-5 w-5" />
                        </div>
                        <div>
                          <h4 className="font-semibold text-sm">{action.title}</h4>
                          <p className="text-muted-foreground text-xs">{action.description}</p>
                        </div>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Hackathons */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold mb-2">Trending Hackathons</h2>
            <p className="text-muted-foreground mb-4">Join these popular competitions</p>
            <Button 
              variant="outline" 
              onClick={() => onViewChange('discovery')}
              className="rounded-xl border-emerald-200 hover:border-emerald-400 hover:bg-emerald-50"
            >
              View All Hackathons
            </Button>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {[
              {
                title: "AI for Good Challenge",
                organizer: "TechForGood",
                prize: "$25,000",
                participants: "1,247",
                deadline: "5 days left",
                tags: ["AI", "Social Impact", "Remote"]
              },
              {
                title: "Web3 Innovation Lab",
                organizer: "CryptoVentures",
                prize: "$50,000",
                participants: "892",
                deadline: "2 weeks left",
                tags: ["Blockchain", "DeFi", "NFT"]
              },
              {
                title: "Climate Tech Solutions",
                organizer: "GreenTech Inc",
                prize: "$30,000",
                participants: "1,456",
                deadline: "1 week left",
                tags: ["Climate", "Sustainability", "IoT"]
              }
            ].map((hackathon, index) => (
              <Card key={index} className="bg-white/70 backdrop-blur-sm border-0 shadow-md hover:shadow-lg transition-all duration-300 rounded-xl group">
                <CardContent className="p-5">
                  <div className="space-y-4">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <h3 className="text-lg font-semibold mb-1">{hackathon.title}</h3>
                        <p className="text-muted-foreground text-sm">by {hackathon.organizer}</p>
                      </div>
                      <Badge className="bg-orange-100 text-orange-700 text-xs">{hackathon.deadline}</Badge>
                    </div>
                    
                    <div className="flex items-center justify-between text-sm text-muted-foreground">
                      <span className="flex items-center">
                        <Trophy className="h-4 w-4 mr-1" />
                        {hackathon.prize}
                      </span>
                      <span className="flex items-center">
                        <Users className="h-4 w-4 mr-1" />
                        {hackathon.participants}
                      </span>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {hackathon.tags.map((tag, tagIndex) => (
                        <Badge key={tagIndex} variant="secondary" className="text-xs bg-emerald-100 text-emerald-700">
                          {tag}
                        </Badge>
                      ))}
                    </div>

                    <Button className="w-full bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 rounded-xl">
                      Register Now
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}