import React, { useState } from 'react';
import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Calendar } from './ui/calendar';
import { 
  ChevronLeft, 
  ChevronRight, 
  Calendar as CalendarIcon, 
  Clock, 
  Trophy, 
  Users,
  MapPin,
  Globe
} from 'lucide-react';

export function CalendarPage() {
  const [date, setDate] = useState<Date | undefined>(new Date());
  const [currentMonth, setCurrentMonth] = useState(new Date());
  
  // Mock events data
  const events = [
    {
      id: 1,
      title: "AI for Good Challenge",
      date: "2024-02-15",
      time: "09:00",
      duration: "48 hours",
      prize: "$25,000",
      participants: 1247,
      location: "Remote",
      type: "Registration Deadline",
      category: "AI",
      color: "bg-blue-500"
    },
    {
      id: 2,
      title: "Web3 Innovation Lab",
      date: "2024-02-18",
      time: "14:00",
      duration: "72 hours",
      prize: "$50,000",
      participants: 892,
      location: "San Francisco",
      type: "Event Start",
      category: "Blockchain",
      color: "bg-purple-500"
    },
    {
      id: 3,
      title: "Climate Tech Solutions",
      date: "2024-02-22",
      time: "10:00",
      duration: "36 hours",
      prize: "$30,000",
      participants: 1456,
      location: "Berlin",
      type: "Submission Deadline",
      category: "Climate",
      color: "bg-green-500"
    },
    {
      id: 4,
      title: "FinTech Revolution",
      date: "2024-02-25",
      time: "16:00",
      duration: "60 hours",
      prize: "$40,000",
      participants: 734,
      location: "New York",
      type: "Event Start",
      category: "FinTech",
      color: "bg-orange-500"
    },
    {
      id: 5,
      title: "Healthcare Innovation",
      date: "2024-03-01",
      time: "12:00",
      duration: "48 hours",
      prize: "$35,000",
      participants: 1123,
      location: "Boston",
      type: "Registration Open",
      category: "Healthcare",
      color: "bg-red-500"
    },
    {
      id: 6,
      title: "EdTech Future",
      date: "2024-03-05",
      time: "11:00",
      duration: "36 hours",
      prize: "$20,000",
      participants: 956,
      location: "Remote",
      type: "Event Start",
      category: "Education",
      color: "bg-indigo-500"
    }
  ];

  const getEventsForDate = (date: Date) => {
    const dateString = date.toISOString().split('T')[0];
    return events.filter(event => event.date === dateString);
  };

  const getEventsForMonth = (date: Date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    return events.filter(event => {
      const eventDate = new Date(event.date);
      return eventDate.getFullYear() === year && eventDate.getMonth() === month;
    });
  };

  const selectedDateEvents = date ? getEventsForDate(date) : [];
  const monthEvents = getEventsForMonth(currentMonth);

  const navigateMonth = (direction: 'prev' | 'next') => {
    const newDate = new Date(currentMonth);
    if (direction === 'prev') {
      newDate.setMonth(newDate.getMonth() - 1);
    } else {
      newDate.setMonth(newDate.getMonth() + 1);
    }
    setCurrentMonth(newDate);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'Registration Deadline':
        return 'bg-red-100 text-red-700';
      case 'Event Start':
        return 'bg-green-100 text-green-700';
      case 'Submission Deadline':
        return 'bg-orange-100 text-orange-700';
      case 'Registration Open':
        return 'bg-blue-100 text-blue-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-emerald-50">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-4 bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
            Hackathon Calendar
          </h1>
          <p className="text-xl text-muted-foreground">
            Stay updated with all upcoming hackathons, deadlines, and important dates
          </p>
        </div>

        {/* Calendar Navigation */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-4">
            <Button
              variant="outline"
              size="sm"
              onClick={() => navigateMonth('prev')}
              className="rounded-xl"
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <h2 className="text-2xl font-semibold">
              {currentMonth.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
            </h2>
            <Button
              variant="outline"
              size="sm"
              onClick={() => navigateMonth('next')}
              className="rounded-xl"
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>

          <div className="flex items-center space-x-2">
            <Badge className="bg-blue-100 text-blue-700">
              {monthEvents.length} events this month
            </Badge>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Calendar */}
          <div className="lg:col-span-2">
            <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg rounded-2xl overflow-hidden">
              <CardContent className="p-6">
                <Calendar
                  mode="single"
                  selected={date}
                  onSelect={setDate}
                  className="w-full"
                  month={currentMonth}
                  onMonthChange={setCurrentMonth}
                  components={{
                    Day: ({ date: dayDate, onClick, disabled, ...otherProps }) => {
                      const hasEvents = getEventsForDate(dayDate).length > 0;
                      return (
                        <div className="relative">
                          <button
                            onClick={onClick}
                            disabled={disabled}
                            className={`
                              w-full h-12 flex items-center justify-center rounded-lg transition-all duration-200
                              ${hasEvents ? 'bg-emerald-100 text-emerald-700 font-semibold' : ''}
                              ${date && dayDate.toDateString() === date.toDateString() 
                                ? 'bg-gradient-to-r from-emerald-500 to-teal-500 text-white' 
                                : 'hover:bg-emerald-50'
                              }
                              ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
                            `}
                          >
                            {dayDate.getDate()}
                          </button>
                          {hasEvents && (
                            <div className="absolute bottom-1 left-1/2 transform -translate-x-1/2">
                              <div className="w-2 h-2 bg-violet-500 rounded-full"></div>
                            </div>
                          )}
                        </div>
                      );
                    }
                  }}
                />
              </CardContent>
            </Card>

            {/* Monthly Overview */}
            <Card className="mt-6 bg-white/80 backdrop-blur-sm border-0 shadow-lg rounded-2xl">
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold mb-4">This Month's Events</h3>
                <div className="space-y-3">
                  {monthEvents.map((event) => (
                    <div key={event.id} className="flex items-center space-x-3 p-3 rounded-xl hover:bg-emerald-50 transition-colors">
                      <div className={`w-4 h-4 rounded-full ${event.color}`}></div>
                      <div className="flex-1">
                        <p className="font-medium">{event.title}</p>
                        <p className="text-sm text-muted-foreground">
                          {formatDate(event.date)} at {event.time}
                        </p>
                      </div>
                      <Badge className={getTypeColor(event.type)}>
                        {event.type}
                      </Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Event Details */}
          <div className="space-y-6">
            {/* Selected Date */}
            <Card className="bg-gradient-to-r from-emerald-500 to-teal-500 text-white border-0 shadow-lg rounded-2xl">
              <CardContent className="p-6">
                <div className="flex items-center space-x-2 mb-2">
                  <CalendarIcon className="h-5 w-5" />
                  <span className="font-medium">Selected Date</span>
                </div>
                <h3 className="text-2xl font-bold">
                  {date ? formatDate(date.toISOString().split('T')[0]) : 'Select a date'}
                </h3>
                <p className="text-white/80 mt-2">
                  {selectedDateEvents.length} event{selectedDateEvents.length !== 1 ? 's' : ''} scheduled
                </p>
              </CardContent>
            </Card>

            {/* Events for Selected Date */}
            {selectedDateEvents.length > 0 ? (
              <div className="space-y-4">
                {selectedDateEvents.map((event) => (
                  <Card key={event.id} className="bg-white/80 backdrop-blur-sm border-0 shadow-lg rounded-2xl overflow-hidden">
                    <div className={`h-2 ${event.color}`}></div>
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between mb-3">
                        <h4 className="text-lg font-semibold">{event.title}</h4>
                        <Badge className={getTypeColor(event.type)}>
                          {event.type}
                        </Badge>
                      </div>

                      <div className="space-y-3 text-sm">
                        <div className="flex items-center text-muted-foreground">
                          <Clock className="h-4 w-4 mr-2" />
                          {event.time} • {event.duration}
                        </div>

                        <div className="flex items-center text-muted-foreground">
                          {event.location === 'Remote' ? (
                            <Globe className="h-4 w-4 mr-2" />
                          ) : (
                            <MapPin className="h-4 w-4 mr-2" />
                          )}
                          {event.location}
                        </div>

                        <div className="flex items-center justify-between pt-3 border-t">
                          <div className="flex items-center space-x-4 text-muted-foreground">
                            <span className="flex items-center">
                              <Trophy className="h-4 w-4 mr-1" />
                              {event.prize}
                            </span>
                            <span className="flex items-center">
                              <Users className="h-4 w-4 mr-1" />
                              {event.participants}
                            </span>
                          </div>
                        </div>

                        <Badge variant="secondary" className="text-xs">
                          {event.category}
                        </Badge>
                      </div>

                      <Button 
                        className="w-full mt-4 bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 rounded-xl"
                        size="sm"
                      >
                        View Details
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : date ? (
              <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg rounded-2xl">
                <CardContent className="p-6 text-center">
                  <CalendarIcon className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                  <h4 className="font-semibold mb-2">No Events</h4>
                  <p className="text-muted-foreground text-sm">
                    No hackathons or deadlines scheduled for this date.
                  </p>
                </CardContent>
              </Card>
            ) : (
              <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg rounded-2xl">
                <CardContent className="p-6 text-center">
                  <CalendarIcon className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                  <h4 className="font-semibold mb-2">Select a Date</h4>
                  <p className="text-muted-foreground text-sm">
                    Click on a date to view events and deadlines.
                  </p>
                </CardContent>
              </Card>
            )}

            {/* Quick Stats */}
            <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg rounded-2xl">
              <CardContent className="p-6">
                <h4 className="font-semibold mb-4">Quick Stats</h4>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">Upcoming Events</span>
                    <span className="font-semibold">{events.length}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">Total Prize Pool</span>
                    <span className="font-semibold">$200,000</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">Participants</span>
                    <span className="font-semibold">6,408</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}