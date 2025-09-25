import React, { useState } from 'react';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { 
  Calendar as CalendarIcon, 
  ChevronLeft, 
  ChevronRight,
  Clock,
  X
} from 'lucide-react';

export function MiniCalendarWidget() {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [isOpen, setIsOpen] = useState(false);
  
  const events = [
    { date: '2024-02-15', title: 'AI Challenge Deadline', type: 'deadline' },
    { date: '2024-02-18', title: 'Web3 Hackathon Start', type: 'start' },
    { date: '2024-02-22', title: 'Climate Tech Submission', type: 'deadline' },
    { date: '2024-02-25', title: 'FinTech Event', type: 'start' },
  ];

  const getDaysInMonth = (date: Date) => {
    return new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
  };

  const getFirstDayOfMonth = (date: Date) => {
    return new Date(date.getFullYear(), date.getMonth(), 1).getDay();
  };

  const hasEvent = (day: number) => {
    const dateString = `${currentDate.getFullYear()}-${String(currentDate.getMonth() + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    return events.find(event => event.date === dateString);
  };

  const navigateMonth = (direction: 'prev' | 'next') => {
    const newDate = new Date(currentDate);
    if (direction === 'prev') {
      newDate.setMonth(newDate.getMonth() - 1);
    } else {
      newDate.setMonth(newDate.getMonth() + 1);
    }
    setCurrentDate(newDate);
  };

  const daysInMonth = getDaysInMonth(currentDate);
  const firstDay = getFirstDayOfMonth(currentDate);
  const monthName = currentDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });

  return (
    <div className="fixed bottom-6 right-6 z-40">
      {/* Floating Calendar Button */}
      {!isOpen && (
        <Button
          onClick={() => setIsOpen(true)}
          className="h-14 w-14 rounded-full bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 shadow-lg hover:shadow-xl transition-all duration-200"
          size="icon"
        >
          <CalendarIcon className="h-6 w-6 text-white" />
        </Button>
      )}

      {/* Calendar Widget */}
      {isOpen && (
        <Card className="w-80 bg-white/95 backdrop-blur-lg border border-emerald-100 shadow-xl rounded-2xl">
          <CardContent className="p-4">
            {/* Header */}
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-2">
                <div className="p-2 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-lg">
                  <CalendarIcon className="h-4 w-4 text-white" />
                </div>
                <h3 className="font-semibold text-gray-800">Events Calendar</h3>
              </div>
              <div className="flex items-center space-x-2">
                <Badge variant="secondary" className="text-xs bg-orange-100 text-orange-700">
                  {events.length} events
                </Badge>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setIsOpen(false)}
                  className="h-6 w-6 p-0 hover:bg-red-50"
                >
                  <X className="h-4 w-4 text-gray-500 hover:text-red-500" />
                </Button>
              </div>
            </div>

          {/* Month Navigation */}
          <div className="flex items-center justify-between mb-3">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => navigateMonth('prev')}
              className="h-8 w-8 p-0 hover:bg-emerald-50"
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <span className="font-medium text-sm">{monthName}</span>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => navigateMonth('next')}
              className="h-8 w-8 p-0 hover:bg-emerald-50"
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>

          {/* Calendar Grid */}
          <div className="grid grid-cols-7 gap-1 mb-4">
            {['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map((day) => (
              <div key={day} className="text-center text-xs font-medium text-gray-500 py-1">
                {day}
              </div>
            ))}
            
            {/* Empty cells for days before month starts */}
            {Array.from({ length: firstDay }, (_, i) => (
              <div key={`empty-${i}`} className="h-8"></div>
            ))}
            
            {/* Days of the month */}
            {Array.from({ length: daysInMonth }, (_, i) => {
              const day = i + 1;
              const event = hasEvent(day);
              const isToday = new Date().getDate() === day && 
                             new Date().getMonth() === currentDate.getMonth() && 
                             new Date().getFullYear() === currentDate.getFullYear();
              
              return (
                <div
                  key={day}
                  className={`
                    h-8 flex items-center justify-center text-xs rounded-lg relative cursor-pointer transition-colors
                    ${isToday ? 'bg-emerald-100 text-emerald-700 font-semibold' : 'hover:bg-gray-50'}
                    ${event ? 'bg-orange-100 text-orange-700 font-medium' : ''}
                  `}
                >
                  {day}
                  {event && (
                    <div className={`absolute bottom-0.5 left-1/2 transform -translate-x-1/2 w-1 h-1 rounded-full ${
                      event.type === 'deadline' ? 'bg-red-500' : 'bg-green-500'
                    }`}></div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Upcoming Events */}
          <div className="space-y-2">
            <h4 className="text-xs font-medium text-gray-600 mb-2">Upcoming Events</h4>
            {events.slice(0, 3).map((event, index) => (
              <div key={index} className="flex items-center space-x-2 text-xs">
                <div className={`w-2 h-2 rounded-full ${
                  event.type === 'deadline' ? 'bg-red-500' : 'bg-green-500'
                }`}></div>
                <span className="flex-1 text-gray-700">{event.title}</span>
                <span className="text-gray-500">{event.date.slice(-2)}</span>
              </div>
            ))}
          </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}