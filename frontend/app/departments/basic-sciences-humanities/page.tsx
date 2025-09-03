import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { 
  FlaskConical,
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
  title: 'Basic Sciences & Humanities | Sri Vasavi Engineering College',
  description: 'Explore the BSH department at SVEC. Discover our foundation courses, faculty, and interdisciplinary learning opportunities.',
  keywords: 'BSH, Basic Sciences, Humanities, Sri Vasavi Engineering College, foundation courses',
}

const facultyMembers = [
  {
    name: 'Dr. P. Lakshmi Devi',
    position: 'Head of Department',
    qualification: 'Ph.D. in Mathematics',
    specialization: 'Applied Mathematics, Numerical Methods',
    experience: '18+ years',
    email: 'hodbsh@srivasaviengg.ac.in',
    phone: '+91-8818-284355'
  },
  {
    name: 'Dr. K. Venkata Ramana',
    position: 'Associate Professor',
    qualification: 'Ph.D. in Physics',
    specialization: 'Applied Physics, Materials Science',
    experience: '15+ years',
    email: 'ramana.bsh@srivasaviengg.ac.in',
    phone: '+91-8818-284355'
  },
  {
    name: 'Dr. S. Krishna Prasad',
    position: 'Assistant Professor',
    qualification: 'Ph.D. in Chemistry',
    specialization: 'Physical Chemistry, Analytical Chemistry',
    experience: '12+ years',
    email: 'krishna.bsh@srivasaviengg.ac.in',
    phone: '+91-8818-284355'
  }
]

const subjects = [
  {
    name: 'Mathematics',
    description: 'Foundation mathematics for engineering applications',
    courses: 'Calculus, Linear Algebra, Differential Equations, Probability & Statistics',
    applications: 'Engineering calculations, Data analysis, Modeling & simulation'
  },
  {
    name: 'Physics',
    description: 'Applied physics principles and laboratory work',
    courses: 'Mechanics, Electromagnetism, Optics, Modern Physics',
    applications: 'Engineering design, Material properties, Energy systems'
  },
  {
    name: 'Chemistry',
    description: 'Chemical principles and laboratory experiments',
    courses: 'Physical Chemistry, Organic Chemistry, Inorganic Chemistry',
    applications: 'Materials science, Environmental engineering, Chemical processes'
  },
  {
    name: 'English',
    description: 'Communication skills and technical writing',
    courses: 'Technical Communication, Business English, Presentation Skills',
    applications: 'Professional communication, Technical documentation, Research writing'
  }
]

const researchAreas = [
  'Applied Mathematics',
  'Materials Science',
  'Environmental Chemistry',
  'Technical Communication',
  'Interdisciplinary Studies',
  'Engineering Education',
  'Scientific Computing',
  'Sustainable Technologies'
]

const achievements = [
  'Best BSH Department Award 2023',
  '15+ Research Papers Published',
  'Interdisciplinary Project Success',
  'Student Innovation Awards',
  'Industry Collaboration Projects',
  'Academic Excellence Recognition'
]

export default function BSHDepartmentPage() {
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
              <Badge variant="outline">BSH</Badge>
            </div>
            <h1 className="text-4xl font-bold mb-4">Basic Sciences & Humanities</h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Building strong foundations through interdisciplinary learning, scientific inquiry, 
              and excellence in fundamental sciences and communication skills.
            </p>
          </div>
        </div>
      </div>

      {/* Department Overview */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-6">About BSH Department</h2>
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                The Basic Sciences & Humanities department at SVEC provides the fundamental 
                knowledge and skills that form the backbone of all engineering disciplines. 
                Our department ensures students develop strong analytical, problem-solving, 
                and communication abilities.
              </p>
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                With experienced faculty, well-equipped laboratories, and innovative teaching 
                methods, we prepare students for success in their engineering careers by 
                providing a solid foundation in mathematics, physics, chemistry, and English.
              </p>
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center p-4 bg-card rounded-lg border">
                  <div className="text-2xl font-bold text-primary">4</div>
                  <div className="text-sm text-muted-foreground">Core Subjects</div>
                </div>
                <div className="text-center p-4 bg-card rounded-lg border">
                  <div className="text-2xl font-bold text-primary">1000+</div>
                  <div className="text-sm text-muted-foreground">Students Taught</div>
                </div>
              </div>
            </div>
            <div className="bg-muted rounded-lg p-8 text-center">
              <div className="w-32 h-32 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <FlaskConical className="h-16 w-16 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-4">Department Highlights</h3>
              <div className="space-y-2 text-sm text-muted-foreground">
                <p>• Foundation Course Excellence</p>
                <p>• Interdisciplinary Approach</p>
                <p>• Modern Laboratory Facilities</p>
                <p>• Communication Skills Focus</p>
                <p>• Research & Innovation</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Subjects */}
      <section className="py-16 px-4 bg-muted/30">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-3xl font-bold text-center mb-12">Core Subjects</h2>
          <div className="grid md:grid-cols-2 gap-8">
            {subjects.map((subject, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <CardTitle className="text-lg">{subject.name}</CardTitle>
                  <CardDescription>{subject.description}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <h4 className="font-semibold text-sm mb-2">Key Courses</h4>
                    <p className="text-sm text-muted-foreground">{subject.courses}</p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-sm mb-2">Engineering Applications</h4>
                    <p className="text-sm text-muted-foreground">{subject.applications}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Faculty */}
      <section className="py-16 px-4">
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

      {/* Research Areas */}
      <section className="py-16 px-4 bg-muted/30">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-3xl font-bold text-center mb-12">Research Areas</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            {researchAreas.map((area, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-shadow">
                <CardContent className="pt-6">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4 mx-auto">
                    <FlaskConical className="h-6 w-6 text-primary" />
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
          <h2 className="text-3xl font-bold mb-6">Interested in Foundation Sciences?</h2>
          <p className="text-lg text-muted-foreground mb-8">
            Our BSH department provides the essential foundation for all engineering disciplines. 
            Learn more about how we support engineering education and research.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" asChild>
              <Link href="/contact">Contact Department</Link>
            </Button>
            <Button variant="outline" size="lg" asChild>
              <Link href="/departments">Explore Other Departments</Link>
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















