import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { 
  GraduationCap,
  Users,
  Award,
  CheckCircle,
  Building2,
  Target,
  Eye,
  Heart,
  Calendar,
  MapPin,
  Phone,
  Mail,
  ArrowRight,
  Trophy,
  Shield,
  BookOpen,
  Microscope
} from 'lucide-react'
import { collegeData } from '@/data/college'
import type { Metadata } from 'next'
import Header from '@/components/header'
import Footer from '@/components/footer'

export const metadata: Metadata = {
  title: 'About Us | Sri Vasavi Engineering College',
  description: 'Learn about Sri Vasavi Engineering College - our history, mission, vision, achievements, and commitment to academic excellence since 2001.',
  keywords: 'about SVEC, college history, mission vision, achievements, Sri Vasavi Engineering College, academic excellence',
}

const achievements = [
  {
    title: 'NAAC A Grade Accreditation',
    description: 'Re-accredited with A Grade for the period 2024-2029, recognizing our commitment to quality education.',
    icon: Award,
    year: '2024'
  },
  {
    title: 'NBA Accreditation',
    description: 'Multiple B.Tech programs accredited by National Board of Accreditation, ensuring high standards.',
    icon: Shield,
    year: '2019-2022'
  },
  {
    title: 'UGC Autonomous Status',
    description: 'Granted autonomous status by University Grants Commission for academic excellence.',
    icon: GraduationCap,
    year: '2018'
  },
  {
    title: 'Best Engineering College Award',
    description: 'Recognized as one of the top engineering colleges in Andhra Pradesh by various organizations.',
    icon: Trophy,
    year: '2023'
  }
]

const milestones = [
  {
    year: '2001',
    title: 'College Established',
    description: 'Sri Vasavi Engineering College was established with a vision to provide quality engineering education.'
  },
  {
    year: '2005',
    title: 'First Batch Graduated',
    description: 'First batch of students graduated with excellent placement records and industry recognition.'
  },
  {
    year: '2010',
    title: 'NBA Accreditation',
    description: 'Computer Science and Electronics departments received NBA accreditation for quality assurance.'
  },
  {
    year: '2015',
    title: 'Research Center Established',
    description: 'Established research centers in emerging technologies and innovation labs.'
  },
  {
    year: '2018',
    title: 'Autonomous Status',
    description: 'Granted autonomous status by UGC for academic excellence and innovation.'
  },
  {
    year: '2024',
    title: 'NAAC A Grade',
    description: 'Re-accredited with A Grade, reaffirming our commitment to quality education.'
  }
]

const facilities = [
  {
    name: 'Modern Laboratories',
    description: 'State-of-the-art laboratories equipped with latest technology and equipment',
    icon: Microscope,
    count: '25+'
  },
  {
    name: 'Digital Library',
    description: 'Extensive collection of books, journals, and digital resources',
    icon: BookOpen,
    count: '50,000+'
  },
  {
    name: 'Computer Centers',
    description: 'Multiple computer centers with high-speed internet and latest software',
    icon: Building2,
    count: '8'
  },
  {
    name: 'Sports Complex',
    description: 'Multi-sport facilities including indoor and outdoor sports areas',
    icon: Trophy,
    count: '10+'
  },
  {
    name: 'Hostel Facilities',
    description: 'Separate hostels for boys and girls with modern amenities',
    icon: Users,
    count: '2'
  },
  {
    name: 'Transportation',
    description: 'College buses covering major routes for student convenience',
    icon: MapPin,
    count: '15'
  }
]

const leadership = [
  {
    name: 'Dr. K. Venkateswara Rao',
    position: 'Principal',
    qualification: 'Ph.D. in Computer Science',
    experience: '20+ years',
    email: 'principal@srivasaviengg.ac.in',
    phone: '+91-8818-284355'
  },
  {
    name: 'Dr. M. Siva Kumar',
    position: 'Vice Principal',
    qualification: 'Ph.D. in Electronics',
    experience: '18+ years',
    email: 'viceprincipal@srivasaviengg.ac.in',
    phone: '+91-8818-284344'
  },
  {
    name: 'Dr. P. Ramesh Kumar',
    position: 'Dean Academics',
    qualification: 'Ph.D. in Electrical Engineering',
    experience: '15+ years',
    email: 'dean@srivasaviengg.ac.in',
    phone: '+91-8818-284544'
  }
]

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      {/* Header */}
      <div className="border-b border-border bg-muted/30">
        <div className="container mx-auto px-4 py-8">
          <div className="text-center">
            <h1 className="text-4xl font-bold mb-4">About Sri Vasavi Engineering College</h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Discover our journey of excellence, commitment to quality education, and dedication to 
              nurturing future engineers and leaders since 2001.
            </p>
          </div>
        </div>
      </div>

      {/* College Overview */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-6">Our Story</h2>
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                Sri Vasavi Engineering College (SVEC) was established in 2001 with a vision to provide 
                world-class engineering education and create industry-ready professionals. Over the years, 
                we have grown from a small institution to one of the most respected engineering colleges 
                in Andhra Pradesh.
              </p>
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                Our commitment to academic excellence, innovation, and holistic development has earned us 
                recognition from prestigious accrediting bodies including NAAC, NBA, and UGC. We take pride 
                in our state-of-the-art infrastructure, experienced faculty, and strong industry connections.
              </p>
              <div className="flex items-center space-x-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary">{collegeData.established}</div>
                  <div className="text-sm text-muted-foreground">Years of Excellence</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary">{collegeData.departments.length}</div>
                  <div className="text-sm text-muted-foreground">Academic Departments</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary">{collegeData.placementRate}</div>
                  <div className="text-sm text-muted-foreground">Placement Rate</div>
                </div>
              </div>
            </div>
            <div className="bg-muted rounded-lg p-8 text-center">
              <div className="w-32 h-32 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <Building2 className="h-16 w-16 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-4">{collegeData.fullName}</h3>
              <div className="space-y-2 text-sm text-muted-foreground">
                <p>{collegeData.affiliation}</p>
                <p>{collegeData.approval}</p>
                <p>NAAC {collegeData.naacGrade} Grade Accredited</p>
                <p>NBA Accredited Programs</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission, Vision & Values */}
      <section className="py-16 px-4 bg-muted/30">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-3xl font-bold text-center mb-12">Mission, Vision & Values</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Target className="h-8 w-8 text-blue-600" />
                </div>
                <CardTitle className="text-xl">Our Mission</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  To provide quality engineering education, foster innovation and research, and develop 
                  ethical, industry-ready engineers who contribute to technological advancement and 
                  societal development.
                </p>
              </CardContent>
            </Card>
            
            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Eye className="h-8 w-8 text-green-600" />
                </div>
                <CardTitle className="text-xl">Our Vision</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  To be a globally recognized institution for excellence in engineering education, 
                  research, and innovation, producing leaders who drive technological transformation 
                  and sustainable development.
                </p>
              </CardContent>
            </Card>
            
            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Heart className="h-8 w-8 text-purple-600" />
                </div>
                <CardTitle className="text-xl">Our Values</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Excellence, Integrity, Innovation, Social Responsibility, and Continuous Learning 
                  form the core values that guide our institution in all endeavors.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Achievements */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-3xl font-bold text-center mb-12">Key Achievements</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {achievements.map((achievement, index) => {
              const IconComponent = achievement.icon
              return (
                <Card key={index} className="hover:shadow-lg transition-shadow">
                  <CardContent className="pt-6">
                    <div className="flex items-start space-x-4">
                      <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                        <IconComponent className="h-6 w-6 text-primary" />
                      </div>
                      <div>
                        <div className="flex items-center space-x-2 mb-2">
                          <h3 className="font-semibold">{achievement.title}</h3>
                          <Badge variant="outline">{achievement.year}</Badge>
                        </div>
                        <p className="text-sm text-muted-foreground">{achievement.description}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      {/* Milestones */}
      <section className="py-16 px-4 bg-muted/30">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-3xl font-bold text-center mb-12">Our Journey</h2>
          <div className="relative">
            <div className="absolute left-1/2 transform -translate-x-1/2 w-0.5 h-full bg-primary/20"></div>
            <div className="space-y-8">
              {milestones.map((milestone, index) => (
                <div key={index} className={`flex items-center ${index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}`}>
                  <div className={`w-1/2 ${index % 2 === 0 ? 'pr-8 text-right' : 'pl-8 text-left'}`}>
                    <Card className="hover:shadow-lg transition-shadow">
                      <CardContent className="pt-6">
                        <div className="flex items-center space-x-2 mb-2">
                          <Badge variant="outline">{milestone.year}</Badge>
                          <h3 className="font-semibold">{milestone.title}</h3>
                        </div>
                        <p className="text-sm text-muted-foreground">{milestone.description}</p>
                      </CardContent>
                    </Card>
                  </div>
                  <div className="w-4 h-4 bg-primary rounded-full border-4 border-background"></div>
                  <div className="w-1/2"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Facilities */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-7xl">
          <h2 className="text-3xl font-bold text-center mb-12">World-Class Facilities</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {facilities.map((facility, index) => {
              const IconComponent = facility.icon
              return (
                <Card key={index} className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                      <IconComponent className="h-6 w-6 text-primary" />
                    </div>
                    <CardTitle className="text-lg">{facility.name}</CardTitle>
                    <CardDescription>{facility.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Badge variant="outline" className="text-sm">
                      {facility.count}
                    </Badge>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      {/* Leadership */}
      <section className="py-16 px-4 bg-muted/30">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-3xl font-bold text-center mb-12">Leadership Team</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {leadership.map((leader, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Users className="h-10 w-10 text-primary" />
                  </div>
                  <CardTitle className="text-lg">{leader.name}</CardTitle>
                  <CardDescription className="font-semibold text-primary">{leader.position}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="text-sm text-muted-foreground">
                    <p><strong>Qualification:</strong> {leader.qualification}</p>
                    <p><strong>Experience:</strong> {leader.experience}</p>
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center justify-center space-x-2 text-sm">
                      <Mail className="h-4 w-4 text-muted-foreground" />
                      <span>{leader.email}</span>
                    </div>
                    <div className="flex items-center justify-center space-x-2 text-sm">
                      <Phone className="h-4 w-4 text-muted-foreground" />
                      <span>{leader.phone}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-3xl font-bold mb-6">Get in Touch</h2>
          <p className="text-lg text-muted-foreground mb-8">
            Want to learn more about Sri Vasavi Engineering College? 
            Contact us for admissions, collaborations, or any other inquiries.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" asChild>
              <Link href="/contact">Contact Us</Link>
            </Button>
            <Button variant="outline" size="lg" asChild>
              <Link href="/departments">Explore Departments</Link>
            </Button>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  )
}
