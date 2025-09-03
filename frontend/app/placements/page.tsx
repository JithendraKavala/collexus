import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { 
  Briefcase,
  Users,
  TrendingUp,
  Award,
  Calendar,
  MapPin,
  Phone,
  Mail,
  ExternalLink,
  ArrowRight,
  CheckCircle,
  Building2,
  GraduationCap,
  Target,
  Zap,
  Code,
  FileText,
  Globe
} from 'lucide-react'
import { collegeData } from '@/data/college'
import type { Metadata } from 'next'
import Header from '@/components/header'
import Footer from '@/components/footer'

export const metadata: Metadata = {
  title: 'Placements & Training | Sri Vasavi Engineering College',
  description: 'Discover placement opportunities, training programs, and career development at Sri Vasavi Engineering College. Our Training & Placement Cell ensures excellent career prospects.',
  keywords: 'placements, training, career opportunities, job placement, training cell, Sri Vasavi Engineering College',
}

const placementStats = {
  overallPlacement: '85%+',
  highestPackage: '₹12 LPA',
  averagePackage: '₹6.5 LPA',
  totalCompanies: '200+',
  totalStudents: '1200+',
  internationalOffers: '15+',
  startupOffers: '50+'
}

const topRecruiters = [
  { name: 'TCS', logo: '/recruiters/tcs.png', visits: 5, offers: 45 },
  { name: 'Infosys', logo: '/recruiters/infosys.png', visits: 4, offers: 38 },
  { name: 'Wipro', logo: '/recruiters/wipro.png', visits: 4, offers: 32 },
  { name: 'Tech Mahindra', logo: '/recruiters/tech-mahindra.png', visits: 3, offers: 28 },
  { name: 'HCL', logo: '/recruiters/hcl.png', visits: 3, offers: 25 },
  { name: 'Cognizant', logo: '/recruiters/cognizant.png', visits: 3, offers: 22 },
  { name: 'Capgemini', logo: '/recruiters/capgemini.png', visits: 2, offers: 18 },
  { name: 'Accenture', logo: '/recruiters/accenture.png', visits: 2, offers: 15 }
]

const trainingPrograms = [
  {
    name: 'Technical Skills Training',
    description: 'Comprehensive training in programming languages, databases, and development tools',
    duration: '3 months',
    topics: ['Java', 'Python', 'C++', 'Database Management', 'Web Technologies'],
    icon: Code
  },
  {
    name: 'Aptitude & Reasoning',
    description: 'Quantitative aptitude, logical reasoning, and verbal ability training',
    duration: '2 months',
    topics: ['Quantitative Aptitude', 'Logical Reasoning', 'Verbal Ability', 'Data Interpretation'],
    icon: Target
  },
  {
    name: 'Group Discussion & Interview',
    description: 'Communication skills, GD techniques, and interview preparation',
    duration: '1 month',
    topics: ['Communication Skills', 'GD Techniques', 'Interview Preparation', 'Body Language'],
    icon: Users
  },
  {
    name: 'Soft Skills Development',
    description: 'Leadership, teamwork, and professional etiquette training',
    duration: '2 months',
    topics: ['Leadership Skills', 'Team Management', 'Professional Ethics', 'Time Management'],
    icon: GraduationCap
  }
]

const placementHighlights = [
  {
    year: '2024',
    totalStudents: 180,
    placedStudents: 153,
    placementRate: '85%',
    highestPackage: '₹12 LPA',
    averagePackage: '₹6.8 LPA',
    topRecruiters: ['TCS', 'Infosys', 'Wipro', 'Tech Mahindra']
  },
  {
    year: '2023',
    totalStudents: 165,
    placedStudents: 140,
    placementRate: '85%',
    highestPackage: '₹10.5 LPA',
    averagePackage: '₹6.2 LPA',
    topRecruiters: ['TCS', 'Infosys', 'Wipro', 'HCL']
  },
  {
    year: '2022',
    totalStudents: 150,
    placedStudents: 127,
    placementRate: '85%',
    highestPackage: '₹9.8 LPA',
    averagePackage: '₹5.9 LPA',
    topRecruiters: ['TCS', 'Infosys', 'Wipro', 'Cognizant']
  }
]

const careerServices = [
  {
    name: 'Resume Building',
    description: 'Professional resume writing and optimization for different job profiles',
    icon: FileText
  },
  {
    name: 'Mock Interviews',
    description: 'Practice interviews with industry professionals and faculty members',
    icon: Users
  },
  {
    name: 'Career Counseling',
    description: 'One-on-one career guidance and industry insights',
    icon: Target
  },
  {
    name: 'Industry Connect',
    description: 'Networking events and industry expert sessions',
    icon: Building2
  }
]

export default function PlacementsPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      {/* Header */}
      <div className="border-b border-border bg-muted/30">
        <div className="container mx-auto px-4 py-8">
          <div className="text-center">
            <h1 className="text-4xl font-bold mb-4">Placements & Training</h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              {collegeData.trainingCell.description}
            </p>
          </div>
        </div>
      </div>

      {/* Placement Statistics */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-7xl">
          <h2 className="text-3xl font-bold text-center mb-12">Placement Statistics</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4">
            <div className="text-center p-6 bg-card rounded-lg border hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <TrendingUp className="h-6 w-6 text-green-600" />
              </div>
              <div className="text-2xl font-bold text-primary">{placementStats.overallPlacement}</div>
              <div className="text-sm text-muted-foreground">Overall Placement</div>
            </div>
            <div className="text-center p-6 bg-card rounded-lg border hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="h-6 w-6 text-blue-600" />
              </div>
              <div className="text-2xl font-bold text-primary">{placementStats.highestPackage}</div>
              <div className="text-sm text-muted-foreground">Highest Package</div>
            </div>
            <div className="text-center p-6 bg-card rounded-lg border hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Target className="h-6 w-6 text-purple-600" />
              </div>
              <div className="text-2xl font-bold text-primary">{placementStats.averagePackage}</div>
              <div className="text-sm text-muted-foreground">Average Package</div>
            </div>
            <div className="text-center p-6 bg-card rounded-lg border hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Building2 className="h-6 w-6 text-orange-600" />
              </div>
              <div className="text-2xl font-bold text-primary">{placementStats.totalCompanies}</div>
              <div className="text-sm text-muted-foreground">Total Companies</div>
            </div>
            <div className="text-center p-6 bg-card rounded-lg border hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="h-6 w-6 text-red-600" />
              </div>
              <div className="text-2xl font-bold text-primary">{placementStats.totalStudents}</div>
              <div className="text-sm text-muted-foreground">Total Students</div>
            </div>
            <div className="text-center p-6 bg-card rounded-lg border hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Globe className="h-6 w-6 text-indigo-600" />
              </div>
              <div className="text-2xl font-bold text-primary">{placementStats.internationalOffers}</div>
              <div className="text-sm text-muted-foreground">International Offers</div>
            </div>
            <div className="text-center p-6 bg-card rounded-lg border hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-pink-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Zap className="h-6 w-6 text-pink-600" />
              </div>
              <div className="text-2xl font-bold text-primary">{placementStats.startupOffers}</div>
              <div className="text-sm text-muted-foreground">Startup Offers</div>
            </div>
          </div>
        </div>
      </section>

      {/* Training Programs */}
      <section className="py-16 px-4 bg-muted/30">
        <div className="container mx-auto max-w-7xl">
          <h2 className="text-3xl font-bold text-center mb-12">Training Programs</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {trainingPrograms.map((program, index) => {
              const IconComponent = program.icon
              return (
                <Card key={index} className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                      <IconComponent className="h-6 w-6 text-primary" />
                    </div>
                    <CardTitle className="text-lg">{program.name}</CardTitle>
                    <CardDescription>{program.description}</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Duration:</span>
                      <span className="font-medium">{program.duration}</span>
                    </div>
                    <div>
                      <h4 className="font-semibold text-sm mb-2">Topics Covered:</h4>
                      <div className="space-y-1">
                        {program.topics.map((topic, idx) => (
                          <div key={idx} className="flex items-center space-x-2 text-xs text-muted-foreground">
                            <CheckCircle className="h-3 w-3 text-green-500 flex-shrink-0" />
                            <span>{topic}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      {/* Top Recruiters */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-7xl">
          <h2 className="text-3xl font-bold text-center mb-12">Top Recruiters</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {topRecruiters.map((recruiter, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-shadow">
                <CardContent className="pt-6">
                  <div className="w-16 h-16 bg-muted rounded-lg flex items-center justify-center mb-4 mx-auto">
                    <Building2 className="h-8 w-8 text-muted-foreground" />
                  </div>
                  <h3 className="font-semibold mb-2">{recruiter.name}</h3>
                  <div className="text-sm text-muted-foreground space-y-1">
                    <p>Campus Visits: {recruiter.visits}</p>
                    <p>Total Offers: {recruiter.offers}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Year-wise Placement Highlights */}
      <section className="py-16 px-4 bg-muted/30">
        <div className="container mx-auto max-w-7xl">
          <h2 className="text-3xl font-bold text-center mb-12">Year-wise Placement Highlights</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {placementHighlights.map((year, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-center justify-between mb-2">
                    <CardTitle className="text-xl">{year.year}</CardTitle>
                    <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
                      {year.placementRate}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="text-muted-foreground">Total Students:</span>
                      <p className="font-medium">{year.totalStudents}</p>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Placed Students:</span>
                      <p className="font-medium">{year.placedStudents}</p>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Highest Package:</span>
                      <p className="font-medium">{year.highestPackage}</p>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Average Package:</span>
                      <p className="font-medium">{year.averagePackage}</p>
                    </div>
                  </div>
                  <div>
                    <h4 className="font-semibold text-sm mb-2">Top Recruiters:</h4>
                    <div className="flex flex-wrap gap-1">
                      {year.topRecruiters.map((company, idx) => (
                        <Badge key={idx} variant="secondary" className="text-xs">
                          {company}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Career Services */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-7xl">
          <h2 className="text-3xl font-bold text-center mb-12">Career Services</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {careerServices.map((service, index) => {
              const IconComponent = service.icon
              return (
                <Card key={index} className="text-center hover:shadow-lg transition-shadow">
                  <CardContent className="pt-6">
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4 mx-auto">
                      <IconComponent className="h-6 w-6 text-primary" />
                    </div>
                    <h3 className="font-semibold mb-2">{service.name}</h3>
                    <p className="text-sm text-muted-foreground">{service.description}</p>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      {/* Training & Placement Cell */}
      <section className="py-16 px-4 bg-muted/30">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-3xl font-bold text-center mb-12">Training & Placement Cell</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-xl font-semibold mb-4">Contact Information</h3>
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <Users className="h-5 w-5 text-primary" />
                  <div>
                    <p className="font-medium">Training & Placement Officer</p>
                    <p className="text-sm text-muted-foreground">Dr. K. Venkateswara Rao</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <Phone className="h-5 w-5 text-primary" />
                  <div>
                    <p className="font-medium">Phone</p>
                    <p className="text-sm text-muted-foreground">+91-8818-284355</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <Mail className="h-5 w-5 text-primary" />
                  <div>
                    <p className="font-medium">Email</p>
                    <p className="text-sm text-muted-foreground">tpo@srivasaviengg.ac.in</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <MapPin className="h-5 w-5 text-primary" />
                  <div>
                    <p className="font-medium">Location</p>
                    <p className="text-sm text-muted-foreground">Training & Placement Cell, Main Block</p>
                  </div>
                </div>
              </div>
            </div>
            <div>
              <h3 className="text-xl font-semibold mb-4">Facilities</h3>
              <div className="space-y-3">
                <div className="flex items-center space-x-2">
                  <CheckCircle className="h-4 w-4 text-green-500" />
                  <span className="text-sm">400-seat Seminar Hall for PPTs</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle className="h-4 w-4 text-green-500" />
                  <span className="text-sm">Interview Rooms</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle className="h-4 w-4 text-green-500" />
                  <span className="text-sm">Computer Labs for Online Tests</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle className="h-4 w-4 text-green-500" />
                  <span className="text-sm">Career Counseling Center</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle className="h-4 w-4 text-green-500" />
                  <span className="text-sm">Mock Interview Facilities</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-3xl font-bold mb-6">Ready to Start Your Career?</h2>
          <p className="text-lg text-muted-foreground mb-8">
            Join our training programs, participate in placement drives, and secure your dream job 
            with leading companies worldwide.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" asChild>
              <Link href="/placements/notifications">View Placement Notifications</Link>
            </Button>
            <Button variant="outline" size="lg" asChild>
              <Link href="/contact">Contact TPO</Link>
            </Button>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  )
}
