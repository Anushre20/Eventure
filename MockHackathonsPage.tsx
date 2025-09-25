import React, { useState } from 'react';
import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { 
  Target, 
  Upload, 
  FileText, 
  Code, 
  Zap, 
  Trophy, 
  Star, 
  Clock, 
  Users, 
  Download,
  Play,
  CheckCircle,
  AlertCircle
} from 'lucide-react';

export function MockHackathonsPage() {
  const [selectedChallenge, setSelectedChallenge] = useState<number | null>(null);

  const mockChallenges = [
    {
      id: 1,
      title: "E-commerce Platform Challenge",
      difficulty: "Intermediate",
      timeLimit: "48 hours",
      category: "Full Stack",
      description: "Build a complete e-commerce platform with user authentication, product catalog, shopping cart, and payment integration.",
      requirements: [
        "User registration and authentication",
        "Product listing and search",
        "Shopping cart functionality",
        "Order management system",
        "Admin dashboard"
      ],
      techStack: ["React", "Node.js", "MongoDB", "Stripe API"],
      participants: 234,
      completions: 89,
      rating: 4.8,
      points: 150,
      status: "Available"
    },
    {
      id: 2,
      title: "AI Image Recognition App",
      difficulty: "Advanced",
      timeLimit: "36 hours",
      category: "AI/ML",
      description: "Create an AI-powered image recognition application that can classify objects, detect faces, and provide detailed analysis.",
      requirements: [
        "Image upload and preprocessing",
        "Object detection and classification",
        "Face recognition capabilities",
        "Results visualization",
        "Real-time processing"
      ],
      techStack: ["Python", "TensorFlow", "OpenCV", "React", "FastAPI"],
      participants: 156,
      completions: 43,
      rating: 4.9,
      points: 200,
      status: "Available"
    },
    {
      id: 3,
      title: "Social Media Dashboard",
      difficulty: "Beginner",
      timeLimit: "24 hours",
      category: "Frontend",
      description: "Design and build a responsive social media analytics dashboard with real-time data visualization.",
      requirements: [
        "Responsive dashboard layout",
        "Interactive charts and graphs",
        "Data filtering and sorting",
        "User engagement metrics",
        "Export functionality"
      ],
      techStack: ["React", "Chart.js", "Tailwind CSS", "Mock API"],
      participants: 312,
      completions: 187,
      rating: 4.6,
      points: 100,
      status: "Available"
    },
    {
      id: 4,
      title: "Blockchain Voting System",
      difficulty: "Advanced",
      timeLimit: "72 hours",
      category: "Blockchain",
      description: "Develop a secure, transparent voting system using blockchain technology with smart contracts.",
      requirements: [
        "Smart contract development",
        "Voter registration system",
        "Secure voting mechanism",
        "Result transparency",
        "Admin controls"
      ],
      techStack: ["Solidity", "Web3.js", "React", "MetaMask", "Ganache"],
      participants: 89,
      completions: 23,
      rating: 4.7,
      points: 250,
      status: "Available"
    }
  ];

  const submissions = [
    {
      id: 1,
      challengeTitle: "E-commerce Platform Challenge",
      submittedAt: "2024-01-15",
      score: 85,
      feedback: "Great implementation! Clean code structure and good UI/UX design. Consider adding more error handling.",
      status: "Evaluated",
      files: ["source-code.zip", "presentation.pptx", "demo-video.mp4"]
    },
    {
      id: 2,
      challengeTitle: "Social Media Dashboard",
      submittedAt: "2024-01-10",
      score: 92,
      feedback: "Excellent work! Beautiful design and smooth user experience. Outstanding data visualization.",
      status: "Evaluated",
      files: ["project.zip", "documentation.pdf"]
    },
    {
      id: 3,
      challengeTitle: "AI Image Recognition App",
      submittedAt: "2024-01-20",
      score: null,
      feedback: null,
      status: "Under Review",
      files: ["ai-app.zip", "model.h5", "demo.mp4"]
    }
  ];

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Beginner':
        return 'bg-green-100 text-green-700';
      case 'Intermediate':
        return 'bg-yellow-100 text-yellow-700';
      case 'Advanced':
        return 'bg-red-100 text-red-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Evaluated':
        return 'bg-green-100 text-green-700';
      case 'Under Review':
        return 'bg-yellow-100 text-yellow-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-emerald-50">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center space-x-3 mb-4">
            <div className="p-3 bg-gradient-to-r from-orange-400 to-amber-500 rounded-xl">
              <Target className="h-8 w-8 text-white" />
            </div>
            <div>
              <h1 className="text-4xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
                Mock Hackathons
              </h1>
              <p className="text-muted-foreground">Practice with archived challenges and get instant feedback</p>
            </div>
          </div>
          
          <div className="grid md:grid-cols-4 gap-4 mt-6">
            <Card className="p-4 bg-white/80 backdrop-blur-sm border-0 shadow-md rounded-xl">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-blue-100 rounded-lg">
                  <Target className="h-5 w-5 text-blue-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold">24</p>
                  <p className="text-sm text-muted-foreground">Challenges Completed</p>
                </div>
              </div>
            </Card>
            
            <Card className="p-4 bg-white/80 backdrop-blur-sm border-0 shadow-md rounded-xl">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-green-100 rounded-lg">
                  <Trophy className="h-5 w-5 text-green-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold">3,240</p>
                  <p className="text-sm text-muted-foreground">Total Points</p>
                </div>
              </div>
            </Card>
            
            <Card className="p-4 bg-white/80 backdrop-blur-sm border-0 shadow-md rounded-xl">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-purple-100 rounded-lg">
                  <Star className="h-5 w-5 text-purple-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold">87%</p>
                  <p className="text-sm text-muted-foreground">Average Score</p>
                </div>
              </div>
            </Card>
            
            <Card className="p-4 bg-white/80 backdrop-blur-sm border-0 shadow-md rounded-xl">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-orange-100 rounded-lg">
                  <Zap className="h-5 w-5 text-orange-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold">12</p>
                  <p className="text-sm text-muted-foreground">Day Streak</p>
                </div>
              </div>
            </Card>
          </div>
        </div>

        <Tabs defaultValue="challenges" className="w-full">
          <TabsList className="grid w-full grid-cols-2 bg-white/80 backdrop-blur-sm rounded-xl">
            <TabsTrigger value="challenges" className="rounded-lg">Available Challenges</TabsTrigger>
            <TabsTrigger value="submissions" className="rounded-lg">My Submissions</TabsTrigger>
          </TabsList>

          <TabsContent value="challenges" className="mt-6">
            <div className="grid lg:grid-cols-3 gap-6">
              {/* Challenge List */}
              <div className="lg:col-span-2 space-y-4">
                {mockChallenges.map((challenge) => (
                  <Card 
                    key={challenge.id} 
                    className={`bg-white/80 backdrop-blur-sm border-0 shadow-md hover:shadow-lg transition-all duration-300 rounded-2xl cursor-pointer ${
                      selectedChallenge === challenge.id ? 'ring-2 ring-violet-400' : ''
                    }`}
                    onClick={() => setSelectedChallenge(challenge.id)}
                  >
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between mb-4">
                        <div>
                          <h3 className="text-xl font-semibold mb-2">{challenge.title}</h3>
                          <p className="text-muted-foreground text-sm line-clamp-2">{challenge.description}</p>
                        </div>
                        <div className="flex flex-col items-end space-y-2">
                          <Badge className={getDifficultyColor(challenge.difficulty)}>
                            {challenge.difficulty}
                          </Badge>
                          <Badge variant="outline" className="text-xs">
                            {challenge.category}
                          </Badge>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4 text-sm">
                        <div className="flex items-center text-muted-foreground">
                          <Clock className="h-4 w-4 mr-1" />
                          {challenge.timeLimit}
                        </div>
                        <div className="flex items-center text-muted-foreground">
                          <Users className="h-4 w-4 mr-1" />
                          {challenge.participants}
                        </div>
                        <div className="flex items-center text-muted-foreground">
                          <Trophy className="h-4 w-4 mr-1" />
                          {challenge.points} pts
                        </div>
                        <div className="flex items-center text-muted-foreground">
                          <Star className="h-4 w-4 mr-1" />
                          {challenge.rating}
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-2 mb-4">
                        {challenge.techStack.slice(0, 4).map((tech, index) => (
                          <Badge key={index} variant="secondary" className="text-xs">
                            {tech}
                          </Badge>
                        ))}
                        {challenge.techStack.length > 4 && (
                          <Badge variant="secondary" className="text-xs">
                            +{challenge.techStack.length - 4}
                          </Badge>
                        )}
                      </div>

                      <div className="mb-4">
                        <div className="flex justify-between text-sm mb-2">
                          <span>Completion Rate</span>
                          <span>{Math.round((challenge.completions / challenge.participants) * 100)}%</span>
                        </div>
                        <Progress 
                          value={(challenge.completions / challenge.participants) * 100} 
                          className="h-2"
                        />
                      </div>

                      <Button 
                        className="w-full bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 rounded-xl"
                        size="sm"
                      >
                        <Play className="h-4 w-4 mr-2" />
                        Start Challenge
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {/* Challenge Details */}
              <div className="space-y-6">
                {selectedChallenge ? (
                  (() => {
                    const challenge = mockChallenges.find(c => c.id === selectedChallenge);
                    if (!challenge) return null;
                    
                    return (
                      <>
                        <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg rounded-2xl">
                          <CardContent className="p-6">
                            <h3 className="text-xl font-semibold mb-4">{challenge.title}</h3>
                            <p className="text-muted-foreground mb-6">{challenge.description}</p>
                            
                            <div className="space-y-4">
                              <div>
                                <h4 className="font-semibold mb-2">Requirements:</h4>
                                <ul className="space-y-2">
                                  {challenge.requirements.map((req, index) => (
                                    <li key={index} className="flex items-start space-x-2 text-sm">
                                      <div className="w-1.5 h-1.5 bg-violet-500 rounded-full mt-2 flex-shrink-0"></div>
                                      <span>{req}</span>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                              
                              <div>
                                <h4 className="font-semibold mb-2">Tech Stack:</h4>
                                <div className="flex flex-wrap gap-2">
                                  {challenge.techStack.map((tech, index) => (
                                    <Badge key={index} variant="outline" className="text-xs">
                                      {tech}
                                    </Badge>
                                  ))}
                                </div>
                              </div>
                            </div>
                          </CardContent>
                        </Card>

                        <Card className="bg-gradient-to-r from-emerald-500 to-teal-500 text-white border-0 shadow-lg rounded-2xl">
                          <CardContent className="p-6">
                            <h4 className="font-semibold mb-4">Submission Guidelines</h4>
                            <div className="space-y-3 text-sm">
                              <div className="flex items-center space-x-2">
                                <Code className="h-4 w-4" />
                                <span>Source code (ZIP file)</span>
                              </div>
                              <div className="flex items-center space-x-2">
                                <FileText className="h-4 w-4" />
                                <span>Project documentation</span>
                              </div>
                              <div className="flex items-center space-x-2">
                                <Upload className="h-4 w-4" />
                                <span>Demo video or presentation</span>
                              </div>
                            </div>
                            
                            <Button 
                              variant="secondary" 
                              className="w-full mt-4 bg-white text-emerald-600 hover:bg-gray-50 rounded-xl"
                            >
                              <Download className="h-4 w-4 mr-2" />
                              Download Starter Files
                            </Button>
                          </CardContent>
                        </Card>
                      </>
                    );
                  })()
                ) : (
                  <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg rounded-2xl">
                    <CardContent className="p-6 text-center">
                      <Target className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                      <h4 className="font-semibold mb-2">Select a Challenge</h4>
                      <p className="text-muted-foreground text-sm">
                        Click on a challenge to view detailed requirements and start practicing.
                      </p>
                    </CardContent>
                  </Card>
                )}
              </div>
            </div>
          </TabsContent>

          <TabsContent value="submissions" className="mt-6">
            <div className="space-y-6">
              {submissions.map((submission) => (
                <Card key={submission.id} className="bg-white/80 backdrop-blur-sm border-0 shadow-md hover:shadow-lg transition-all duration-300 rounded-2xl">
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="text-xl font-semibold mb-2">{submission.challengeTitle}</h3>
                        <p className="text-muted-foreground text-sm">
                          Submitted on {new Date(submission.submittedAt).toLocaleDateString()}
                        </p>
                      </div>
                      <div className="flex flex-col items-end space-y-2">
                        <Badge className={getStatusColor(submission.status)}>
                          {submission.status === 'Evaluated' ? (
                            <CheckCircle className="h-3 w-3 mr-1" />
                          ) : (
                            <AlertCircle className="h-3 w-3 mr-1" />
                          )}
                          {submission.status}
                        </Badge>
                        {submission.score && (
                          <div className="text-right">
                            <div className="text-2xl font-bold text-violet-600">{submission.score}/100</div>
                            <div className="text-xs text-muted-foreground">Score</div>
                          </div>
                        )}
                      </div>
                    </div>

                    {submission.feedback && (
                      <div className="mb-4 p-4 bg-emerald-50 rounded-xl">
                        <h4 className="font-semibold mb-2 text-emerald-800">Evaluator Feedback</h4>
                        <p className="text-sm text-emerald-700">{submission.feedback}</p>
                      </div>
                    )}

                    <div className="mb-4">
                      <h4 className="font-semibold mb-2">Submitted Files</h4>
                      <div className="flex flex-wrap gap-2">
                        {submission.files.map((file, index) => (
                          <Badge key={index} variant="outline" className="text-xs cursor-pointer hover:bg-emerald-50">
                            <FileText className="h-3 w-3 mr-1" />
                            {file}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    {submission.score && (
                      <div className="mb-4">
                        <div className="flex justify-between text-sm mb-2">
                          <span>Overall Performance</span>
                          <span>{submission.score}%</span>
                        </div>
                        <Progress value={submission.score} className="h-2" />
                      </div>
                    )}

                    <div className="flex space-x-2">
                      <Button variant="outline" size="sm" className="rounded-xl">
                        View Details
                      </Button>
                      <Button variant="outline" size="sm" className="rounded-xl">
                        Download Files
                      </Button>
                      {submission.status === 'Evaluated' && (
                        <Button 
                          size="sm" 
                          className="bg-gradient-to-r from-violet-500 to-purple-600 hover:from-violet-600 hover:to-purple-700 rounded-xl"
                        >
                          View Analysis
                        </Button>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}