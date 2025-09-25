import React from 'react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { 
  Trophy, 
  Calendar, 
  Users, 
  Target, 
  BarChart3, 
  FolderOpen, 
  Settings, 
  Bell,
  Search,
  User
} from 'lucide-react';

interface NavigationProps {
  currentView: string;
  onViewChange: (view: string) => void;
  userType: 'participant' | 'organizer' | 'judge';
}

export function Navigation({ currentView, onViewChange, userType }: NavigationProps) {
  const getNavItems = () => {
    const commonItems = [
      { id: 'home', label: 'Home', icon: Trophy },
      { id: 'discovery', label: 'Discover', icon: Search },
      { id: 'mock-hackathons', label: 'Practice', icon: Target },
      { id: 'projects', label: 'Projects', icon: FolderOpen },
    ];

    if (userType === 'organizer') {
      commonItems.push({ id: 'organizer-dashboard', label: 'Dashboard', icon: Settings });
    } else if (userType === 'judge') {
      commonItems.push({ id: 'judge-dashboard', label: 'Judge Panel', icon: Users });
    }

    return commonItems;
  };

  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur-lg">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-r from-emerald-400 to-teal-500">
              <Trophy className="h-6 w-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
                Eventure
              </h1>
              <p className="text-xs text-muted-foreground -mt-1">Level Up</p>
            </div>
          </div>

          {/* Navigation Items */}
          <div className="hidden md:flex items-center space-x-1">
            {getNavItems().map((item) => {
              const Icon = item.icon;
              return (
                <Button
                  key={item.id}
                  variant={currentView === item.id ? "default" : "ghost"}
                  size="sm"
                  onClick={() => onViewChange(item.id)}
                  className={`relative ${
                    currentView === item.id
                      ? "bg-gradient-to-r from-emerald-500 to-teal-500 text-white"
                      : "hover:bg-emerald-50"
                  }`}
                >
                  <Icon className="h-4 w-4 mr-2" />
                  {item.label}
                </Button>
              );
            })}
          </div>

          {/* Right Side */}
          <div className="flex items-center space-x-2">
            <Button variant="ghost" size="icon" className="relative">
              <Bell className="h-5 w-5" />
              <div className="absolute -top-1 -right-1 h-3 w-3 bg-red-500 rounded-full flex items-center justify-center">
                <span className="text-xs text-white">3</span>
              </div>
            </Button>
            
            <div className="flex items-center space-x-2 bg-gradient-to-r from-emerald-50 to-teal-50 rounded-full px-3 py-2">
              <div className="h-8 w-8 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-full flex items-center justify-center">
                <User className="h-4 w-4 text-white" />
              </div>
              <div className="hidden sm:block">
                <p className="text-sm font-medium">Alex Chen</p>
                <div className="flex items-center space-x-1">
                  <div className="h-2 w-2 bg-green-500 rounded-full"></div>
                  <span className="text-xs text-muted-foreground">Level 12</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}