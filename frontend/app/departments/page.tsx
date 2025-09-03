import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { 
  GraduationCap, 
  BookOpen, 
  Users, 
  Building2,
  Microscope,
  Zap,
  Cog,
  Shield,
  CheckCircle,
  ArrowRight
} from 'lucide-react'
import { collegeData } from '@/data/college'
import type { Metadata } from 'next'
import Header from '@/components/header'
import Footer from '@/components/footer'

export const metadata: Metadata = {
  title: 'Departments & Programs | Sri Vasavi Engineering College',
  description: 'Explore undergraduate and postgraduate programs at Sri Vasavi Engineering College. Discover our NBA-accredited B.Tech programs, MBA, MCA, and Basic Sciences departments with strong industry linkage.',
  keywords: 'engineering departments, B.Tech programs, MBA, MCA, computer science, electronics, mechanical, civil engineering, Sri Vasavi Engineering College',
}

const departmentData = [
  {
    name: 'Computer Science & Engineering',
    shortName: 'CSE',
    description: 'Computer Science & Engineering focuses on software development, algorithms, data structures, and computer systems.',
    icon: Microscope,
    color: 'from-blue-500 to-blue-600',
    features: [
      'Software Engineering & Development',
      'Artificial Intelligence & Machine Learning',
      'Database Management Systems',
      'Computer Networks & Security',
      'Web Technologies & Mobile Apps'
    ],
    nbaAccredited: true,
    accreditationYear: '2019, 2022',
    hod: 'Dr. K. Venkateswara Rao',
    email: 'hodcse@srivasaviengg.ac.in',
    phone: '+91-8818-284355',
    labs: ['Programming Lab', 'Database Lab', 'Network Lab', 'AI/ML Lab'],
    slug: 'cse'
  },
  {
    name: 'Electronics & Communication Engineering',
    shortName: 'ECE',
    description: 'Electronics & Communication Engineering covers analog and digital electronics, communication systems, and signal processing.',
    icon: Zap,
    color: 'from-purple-500 to-purple-600',
    features: [
      'Analog & Digital Electronics',
      'Communication Systems',
      'Signal Processing',
      'VLSI Design',
      'Wireless Communication'
    ],
    nbaAccredited: true,
    accreditationYear: '2012, 2019, 2022',
    hod: 'Dr. M. Siva Kumar',
    email: 'hodece@srivasaviengg.ac.in',
    phone: '+91-8818-284344',
    labs: ['Electronics Lab', 'Communication Lab', 'VLSI Lab', 'DSP Lab'],
    slug: 'ece'
  },
  {
    name: 'Electrical & Electronics Engineering',
    shortName: 'EEE',
    description: 'Electrical & Electronics Engineering focuses on power systems, electrical machines, and control systems.',
    icon: Zap,
    color: 'from-orange-500 to-orange-600',
    features: [
      'Power Systems & Protection',
      'Electrical Machines',
      'Control Systems',
      'Power Electronics',
      'Renewable Energy'
    ],
    nbaAccredited: true,
    accreditationYear: '2019, 2022',
    hod: 'Dr. P. Ramesh Kumar',
    email: 'hodeee@srivasaviengg.ac.in',
    phone: '+91-8818-284544',
    labs: ['Electrical Machines Lab', 'Power Systems Lab', 'Control Lab', 'Power Electronics Lab'],
    slug: 'eee'
  },
  {
    name: 'Mechanical Engineering',
    shortName: 'ME',
    description: 'Mechanical Engineering covers design, manufacturing, thermal systems, and mechanical systems.',
    icon: Cog,
    color: 'from-red-500 to-red-600',
    features: [
      'Machine Design',
      'Manufacturing Processes',
      'Thermal Engineering',
      'Automobile Engineering',
      'CAD/CAM'
    ],
    nbaAccredited: true,
    accreditationYear: '2019, 2022',
    hod: 'Dr. K. Srinivasa Rao',
    email: 'hodme@srivasaviengg.ac.in',
    phone: '+91-8818-284355',
    labs: ['Machine Shop', 'Thermal Lab', 'CAD/CAM Lab', 'Automobile Lab'],
    slug: 'mechanical-engineering'
  },
  {
    name: 'Civil Engineering',
    shortName: 'CE',
    description: 'Civil Engineering focuses on structural design, construction, transportation, and environmental engineering.',
    icon: Building2,
    color: 'from-green-500 to-green-600',
    features: [
      'Structural Analysis & Design',
      'Construction Technology',
      'Transportation Engineering',
      'Environmental Engineering',
      'Surveying & Geomatics'
    ],
    nbaAccredited: false,
    accreditationYear: null,
    hod: 'Dr. S. Venkata Rao',
    email: 'hodce@srivasaviengg.ac.in',
    phone: '+91-8818-284355',
    labs: ['Structural Lab', 'Surveying Lab', 'Transportation Lab', 'Environmental Lab'],
    slug: 'civil-engineering'
  },
  {
    name: 'Information Technology',
    shortName: 'IT',
    description: 'Information Technology focuses on information systems, software development, and IT infrastructure.',
    icon: BookOpen,
    color: 'from-indigo-500 to-indigo-600',
    features: [
      'Information Systems',
      'Software Development',
      'Database Management',
      'Web Technologies',
      'IT Infrastructure'
    ],
    nbaAccredited: false,
    accreditationYear: null,
    hod: 'Dr. R. Suresh Kumar',
    email: 'hodit@srivasaviengg.ac.in',
    phone: '+91-8818-284355',
    labs: ['Programming Lab', 'Database Lab', 'Web Technologies Lab', 'Networks Lab'],
    slug: 'information-technology'
  },
  {
    name: 'Master of Business Administration',
    shortName: 'MBA',
    description: 'MBA program focuses on business management, marketing, finance, and human resources.',
    icon: GraduationCap,
    color: 'from-teal-500 to-teal-600',
    features: [
      'Business Management',
      'Marketing Management',
      'Financial Management',
      'Human Resource Management',
      'Operations Management'
    ],
    nbaAccredited: false,
    accreditationYear: null,
    hod: 'Dr. K. Lakshmi Narayana',
    email: 'hodmba@srivasaviengg.ac.in',
    phone: '+91-8818-284355',
    labs: ['Computer Lab', 'Management Lab', 'Case Study Room'],
    slug: 'mba'
  },
  {
    name: 'Master of Computer Applications',
    shortName: 'MCA',
    description: 'MCA program focuses on advanced computer applications, software development, and system administration.',
    icon: BookOpen,
    color: 'from-pink-500 to-pink-600',
    features: [
      'Advanced Programming',
      'Software Engineering',
      'Database Systems',
      'Computer Networks',
      'System Administration'
    ],
    nbaAccredited: false,
    accreditationYear: null,
    hod: 'Dr. M. Krishna Rao',
    email: 'hodmca@srivasaviengg.ac.in',
    phone: '+91-8818-284355',
    labs: ['Programming Lab', 'Database Lab', 'Network Lab', 'Project Lab'],
    slug: 'mca'
  },
  {
    name: 'Basic Sciences & Humanities',
    shortName: 'BSH',
    description: 'Basic Sciences & Humanities provides foundation courses in mathematics, physics, chemistry, and English.',
    icon: BookOpen,
    color: 'from-gray-500 to-gray-600',
    features: [
      'Engineering Mathematics',
      'Engineering Physics',
      'Engineering Chemistry',
      'English Communication',
      'Technical Writing'
    ],
    nbaAccredited: false,
    accreditationYear: null,
    hod: 'Dr. P. Satyanarayana',
    email: 'hodbsh@srivasaviengg.ac.in',
    phone: '+91-8818-284355',
    labs: ['Physics Lab', 'Chemistry Lab', 'Language Lab', 'Mathematics Lab'],
    slug: 'basic-sciences-humanities'
  }
]

export default function DepartmentsPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      {/* Header */}
      <div className="border-b border-border bg-muted/30">
        <div className="container mx-auto px-4 py-8">
          <div className="text-center">
            <h1 className="text-4xl font-bold mb-4">Departments & Programs</h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Explore undergraduate and postgraduate programs with strong industry linkage and research culture at Sri Vasavi Engineering College.
            </p>
          </div>
        </div>
      </div>

      {/* Departments Grid */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-7xl">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {departmentData.map((dept) => {
              const IconComponent = dept.icon
              return (
                <Card key={dept.slug} className="hover:shadow-lg transition-all duration-300 group">
                  <CardHeader className="text-center">
                    <div className={`w-16 h-16 bg-gradient-to-r ${dept.color} rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform`}>
                      <IconComponent className="h-8 w-8 text-white" />
                    </div>
                    <CardTitle className="text-xl mb-2">{dept.name}</CardTitle>
                    <div className="flex items-center justify-center gap-2 mb-3">
                      {dept.nbaAccredited && (
                        <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
                          NBA Accredited
                        </Badge>
                      )}
                      <Badge variant="outline" className="text-xs">
                        {dept.shortName}
                      </Badge>
                    </div>
                    <CardDescription className="text-sm leading-relaxed">
                      {dept.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {/* Features */}
                    <div>
                      <h4 className="font-semibold text-sm mb-2 text-muted-foreground">Key Areas</h4>
                      <ul className="space-y-1">
                        {dept.features.slice(0, 3).map((feature, index) => (
                          <li key={index} className="text-xs text-muted-foreground flex items-center space-x-2">
                            <CheckCircle className="h-3 w-3 text-green-500 flex-shrink-0" />
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* HOD Info */}
                    <div className="border-t pt-3">
                      <div className="flex items-center space-x-2 mb-2">
                        <Users className="h-4 w-4 text-muted-foreground" />
                        <span className="text-sm font-medium">Head of Department</span>
                      </div>
                      <p className="text-sm text-muted-foreground">{dept.hod}</p>
                      <p className="text-xs text-muted-foreground">{dept.email}</p>
                    </div>

                    {/* Labs */}
                    <div>
                      <h4 className="font-semibold text-sm mb-2 text-muted-foreground">Laboratories</h4>
                      <div className="flex flex-wrap gap-1">
                        {dept.labs.slice(0, 3).map((lab, index) => (
                          <Badge key={index} variant="secondary" className="text-xs">
                            {lab}
                          </Badge>
                        ))}
                        {dept.labs.length > 3 && (
                          <Badge variant="secondary" className="text-xs">
                            +{dept.labs.length - 3} more
                          </Badge>
                        )}
                      </div>
                    </div>

                    {/* CTA */}
                    <Button variant="outline" size="sm" className="w-full group-hover:bg-primary group-hover:text-primary-foreground transition-colors" asChild>
                      <Link href={`/departments/${dept.slug}`}>
                        View Department Details
                        <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                      </Link>
                    </Button>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      {/* Accreditation Info */}
      <section className="py-16 px-4 bg-muted/30">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-3xl font-bold mb-6">Accreditation & Quality</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">NBA Accreditation</h3>
              <p className="text-muted-foreground">
                Our B.Tech programs in CSE, ECE, EEE, and ME are NBA accredited, 
                ensuring high-quality education standards.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="h-8 w-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Industry Linkage</h3>
              <p className="text-muted-foreground">
                Strong partnerships with leading industries for internships, 
                projects, and placement opportunities.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-3xl font-bold mb-6">Interested in Our Programs?</h2>
          <p className="text-lg text-muted-foreground mb-8">
            Get in touch with our admission team to learn more about our programs, 
            admission requirements, and application process.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" asChild>
              <Link href="/contact">Contact Admissions</Link>
            </Button>
            <Button variant="outline" size="lg" asChild>
              <Link href="/events">View Campus Events</Link>
            </Button>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  )
}
