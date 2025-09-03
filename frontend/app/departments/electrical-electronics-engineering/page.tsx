import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { 
  Zap,
  Users,
  BookOpen,
  GraduationCap,
  Award,
  CheckCircle,
  ArrowLeft,
  ExternalLink,
  Building2,
  Calendar,
  Mail,
  Phone
} from 'lucide-react'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Electrical & Electronics Engineering | Sri Vasavi Engineering College',
  description: 'Explore the EEE department at SVEC. Discover our NBA-accredited program, faculty, laboratories, and electrical engineering opportunities.',
  keywords: 'EEE, Electrical Engineering, Electronics Engineering, NBA accredited, Sri Vasavi Engineering College',
}

const facultyMembers = [
  {
    name: 'Dr. K. Rama Rao',
    position: 'Head of Department',
    qualification: 'Ph.D. in Electrical Engineering',
    specialization: 'Power Systems, Electrical Machines',
    experience: '17+ years',
    email: 'hodeee@srivasaviengg.ac.in',
    phone: '+91-8818-284355'
  },
  {
    name: 'Dr. S. Venkata Subbaiah',
    position: 'Associate Professor',
    qualification: 'Ph.D. in Electronics Engineering',
    specialization: 'Control Systems, Power Electronics',
    experience: '14+ years',
    email: 'venkata.eee@srivasaviengg.ac.in',
    phone: '+91-8818-284355'
  },
  {
    name: 'Dr. M. Siva Prasad',
    position: 'Assistant Professor',
    qualification: 'Ph.D. in Electrical Engineering',
    specialization: 'Renewable Energy, Smart Grid',
    experience: '10+ years',
    email: 'sivaprasad.eee@srivasaviengg.ac.in',
    phone: '+91-8818-284355'
  }
]

const laboratories = [
  {
    name: 'Electrical Machines Lab',
    description: 'Testing and analysis of electrical machines',
    equipment: 'DC motors, AC motors, Transformers, Load testing equipment',
    capacity: '35 students'
  },
  {
    name: 'Power Systems Lab',
    description: 'Power system analysis and protection',
    equipment: 'Power system simulators, Protection relays, Fault analysis tools',
    capacity: '30 students'
  },
  {
    name: 'Power Electronics Lab',
    description: 'Power electronic devices and circuits',
    equipment: 'Thyristors, IGBTs, Converters, Inverters, Control systems',
    capacity: '30 students'
  },
  {
    name: 'Control Systems Lab',
    description: 'Control system design and analysis',
    equipment: 'PID controllers, PLC systems, SCADA, Automation tools',
    capacity: '25 students'
  }
]

const researchAreas = [
  'Power Systems & Protection',
  'Electrical Machines & Drives',
  'Power Electronics & Control',
  'Renewable Energy Systems',
  'Smart Grid Technology',
  'Control Systems & Automation',
  'High Voltage Engineering',
  'Energy Management'
]

const achievements = [
  'NBA Accredited Program (2012, 2019, 2022)',
  'Best Department Award 2022',
  '20+ Research Papers Published',
  'Industry Collaboration with Power Companies',
  'Student Projects Won National Recognition',
  '100% Placement Record in 2024'
]

export default function EEEDepartmentPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50">
        <div className="container flex h-16 items-center justify-between px-4 md:px-6">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
              <GraduationCap className="h-6 w-6 text-primary-foreground" />
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-lg leading-tight">Sri Vasavi Engineering College</span>
              <span className="text-xs text-muted-foreground leading-tight">(Autonomous)</span>
            </div>
          </div>
          <nav className="hidden lg:flex items-center space-x-1">
            <Button variant="ghost" asChild>
              <Link href="/">Home</Link>
            </Button>
            <Button variant="ghost" asChild>
              <Link href="/departments">Departments</Link>
            </Button>
            <Button variant="ghost" asChild>
              <Link href="/events">Events</Link>
            </Button>
            <Button variant="ghost" asChild>
              <Link href="/projects">Projects</Link>
            </Button>
            <Button variant="ghost" asChild>
              <Link href="/contact">Contact</Link>
            </Button>
          </nav>
          <div className="flex items-center space-x-4">
            <Button variant="outline" asChild>
              <Link href="/auth/login">Student Portal</Link>
            </Button>
          </div>
        </div>
      </header>

      {/* Department Header */}
      <div className="border-b border-border bg-muted/30">
        <div className="container mx-auto px-4 py-8">
          <div className="flex items-center space-x-4 mb-4">
            <Button variant="outline" size="sm" asChild>
              <Link href="/departments">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Departments
              </Link>
            </Button>
          </div>
          <div className="text-center">
            <div className="flex items-center justify-center space-x-2 mb-4">
              <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
                NBA Accredited
              </Badge>
              <Badge variant="outline">EEE</Badge>
            </div>
            <h1 className="text-4xl font-bold mb-4">Electrical & Electronics Engineering</h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Powering the future through innovative electrical solutions, smart grid technology, 
              and excellence in power systems engineering.
            </p>
          </div>
        </div>
      </div>

      {/* Department Overview */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-6">About EEE Department</h2>
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                The Electrical & Electronics Engineering department at SVEC is dedicated to 
                excellence in power systems, electrical machines, and control systems. Our 
                NBA-accredited program combines theoretical knowledge with practical applications 
                in modern electrical engineering.
              </p>
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                With state-of-the-art laboratories, experienced faculty, and strong industry 
                partnerships, we prepare students for successful careers in power generation, 
                transmission, distribution, and renewable energy sectors.
              </p>
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center p-4 bg-card rounded-lg border">
                  <div className="text-2xl font-bold text-primary">4</div>
                  <div className="text-sm text-muted-foreground">Years Program</div>
                </div>
                <div className="text-center p-4 bg-card rounded-lg border">
                  <div className="text-2xl font-bold text-primary">120</div>
                  <div className="text-sm text-muted-foreground">Students per Year</div>
                </div>
              </div>
            </div>
            <div className="bg-muted rounded-lg p-8 text-center">
              <div className="w-32 h-32 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <Zap className="h-16 w-16 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-4">Program Highlights</h3>
              <div className="space-y-2 text-sm text-muted-foreground">
                <p>• NBA Accredited (2012, 2019, 2022)</p>
                <p>• Industry-aligned Curriculum</p>
                <p>• Advanced Laboratory Facilities</p>
                <p>• 100% Placement Support</p>
                <p>• Renewable Energy Focus</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Faculty */}
      <section className="py-16 px-4 bg-muted/30">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-3xl font-bold text-center mb-12">Faculty Members</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {facultyMembers.map((faculty, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardHeader className="text-center">
                  <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Users className="h-10 w-10 text-primary" />
                  </div>
                  <CardTitle className="text-lg">{faculty.name}</CardTitle>
                  <CardDescription className="font-semibold text-primary">{faculty.position}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="text-sm text-muted-foreground">
                    <p><strong>Qualification:</strong> {faculty.qualification}</p>
                    <p><strong>Specialization:</strong> {faculty.specialization}</p>
                    <p><strong>Experience:</strong> {faculty.experience}</p>
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center space-x-2 text-sm">
                      <Mail className="h-4 w-4 text-muted-foreground" />
                      <span>{faculty.email}</span>
                    </div>
                    <div className="flex items-center space-x-2 text-sm">
                      <Phone className="h-4 w-4 text-muted-foreground" />
                      <span>{faculty.phone}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Laboratories */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-3xl font-bold text-center mb-12">Laboratories & Facilities</h2>
          <div className="grid md:grid-cols-2 gap-8">
            {laboratories.map((lab, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <CardTitle className="text-lg">{lab.name}</CardTitle>
                  <CardDescription>{lab.description}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <h4 className="font-semibold text-sm mb-2">Equipment & Software</h4>
                    <p className="text-sm text-muted-foreground">{lab.equipment}</p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-sm mb-2">Capacity</h4>
                    <p className="text-sm text-muted-foreground">{lab.capacity}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Research Areas */}
      <section className="py-16 px-4 bg-muted/30">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-3xl font-bold text-center mb-12">Research Areas</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            {researchAreas.map((area, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-shadow">
                <CardContent className="pt-6">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4 mx-auto">
                    <Zap className="h-6 w-6 text-primary" />
                  </div>
                  <p className="text-sm font-medium">{area}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Achievements */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-3xl font-bold text-center mb-12">Department Achievements</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {achievements.map((achievement, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardContent className="pt-6">
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Award className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <p className="font-medium">{achievement}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 bg-muted/30">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-3xl font-bold mb-6">Interested in Electrical Engineering?</h2>
          <p className="text-lg text-muted-foreground mb-8">
            Join our Electrical & Electronics Engineering program and become part of the power 
            systems revolution. Contact us for admissions and learn more about our curriculum.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" asChild>
              <Link href="/contact">Contact Admissions</Link>
            </Button>
            <Button variant="outline" size="lg" asChild>
              <Link href="/projects">View Student Projects</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-muted/30 py-12 px-4">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
            {/* College Info */}
            <div>
              <h3 className="font-semibold mb-4">Sri Vasavi Engineering College</h3>
              <p className="text-sm text-muted-foreground mb-4">
                A NAAC 'A' Grade, NBA-accredited institution permanently affiliated to JNTU Kakinada—delivering quality engineering education, research, and industry-ready talent since 2001.
              </p>
            </div>
            
            {/* Sitemap */}
            <div>
              <h4 className="font-semibold mb-4">Sitemap</h4>
              <ul className="space-y-2 text-sm">
                <li><Link href="/" className="hover:underline">Home</Link></li>
                <li><Link href="/departments" className="hover:underline">Departments</Link></li>
                <li><Link href="/events" className="hover:underline">Events</Link></li>
                <li><Link href="/projects" className="hover:underline">Projects</Link></li>
                <li><Link href="/publications" className="hover:underline">Publications</Link></li>
                <li><Link href="/placements" className="hover:underline">Placements</Link></li>
                <li><Link href="/about" className="hover:underline">About</Link></li>
                <li><Link href="/contact" className="hover:underline">Contact</Link></li>
              </ul>
            </div>
            
            {/* Quick Links */}
            <div>
              <h4 className="font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-sm">
                <li><Link href="/auth/login" className="hover:underline">Student Portal</Link></li>
                <li><Link href="/departments" className="hover:underline">Academic Programs</Link></li>
                <li><Link href="/events" className="hover:underline">Campus Events</Link></li>
                <li><Link href="/contact" className="hover:underline">Admissions</Link></li>
              </ul>
            </div>
            
            {/* Contact & Legal */}
            <div>
              <h4 className="font-semibold mb-4">Contact & Legal</h4>
              <div className="space-y-2 text-sm">
                <p>+91-8818-284355</p>
                <p>principal@srivasaviengg.ac.in</p>
                <div className="pt-2">
                  <Link href="/privacy" className="hover:underline block">Privacy Policy</Link>
                  <Link href="/terms" className="hover:underline block">Terms of Service</Link>
                </div>
              </div>
            </div>
          </div>
          
          <div className="border-t border-border pt-8 text-center text-muted-foreground">
            <p>&copy; {new Date().getFullYear()} Sri Vasavi Engineering College. All rights reserved.</p>
            <p className="text-xs mt-2">
              NAAC A Grade • NBA Accredited • AICTE Approved • JNTU Kakinada Affiliated
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}















