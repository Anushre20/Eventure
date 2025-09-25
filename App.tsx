import React, { useState } from 'react';
import { Navigation } from './components/Navigation';
import { HomePage } from './components/HomePage';
import { DiscoveryPage } from './components/DiscoveryPage';
import { MockHackathonsPage } from './components/MockHackathonsPage';
import { MiniCalendarWidget } from './components/MiniCalendarWidget';

export default function App() {
  const [currentView, setCurrentView] = useState('home');
  const [userType, setUserType] = useState<'participant' | 'organizer' | 'judge'>('participant');

  const renderCurrentView = () => {
    switch (currentView) {
      case 'home':
        return <HomePage onViewChange={setCurrentView} />;
      case 'discovery':
        return <DiscoveryPage />;
      case 'mock-hackathons':
        return <MockHackathonsPage />;
      case 'projects':
        return (
          <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-emerald-50 flex items-center justify-center">
            <div className="text-center">
              <h2 className="text-3xl font-bold mb-4 bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
                Projects Showcase
              </h2>
              <p className="text-muted-foreground">Coming soon - Browse all hackathon submissions and projects</p>
            </div>
          </div>
        );
      case 'organizer-dashboard':
        return (
          <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-emerald-50 flex items-center justify-center">
            <div className="text-center">
              <h2 className="text-3xl font-bold mb-4 bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
                Organizer Dashboard
              </h2>
              <p className="text-muted-foreground">Coming soon - Create and manage your hackathon events</p>
            </div>
          </div>
        );
      case 'judge-dashboard':
        return (
          <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-emerald-50 flex items-center justify-center">
            <div className="text-center">
              <h2 className="text-3xl font-bold mb-4 bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
                Judge Panel
              </h2>
              <p className="text-muted-foreground">Coming soon - Evaluate submissions and provide feedback</p>
            </div>
          </div>
        );
      default:
        return <HomePage onViewChange={setCurrentView} />;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation 
        currentView={currentView} 
        onViewChange={setCurrentView}
        userType={userType}
      />
      {renderCurrentView()}
      <MiniCalendarWidget />
    </div>
  );
}