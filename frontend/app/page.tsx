'use client'

import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { 
  GraduationCap, 
  Users, 
  BookOpen, 
  Shield, 
  MapPin, 
  Phone, 
  Mail, 
  Calendar,
  Award,
  CheckCircle,
  ArrowRight,
  ExternalLink,
  Menu,
  X,
  ChevronDown,
  Building2,
  Microscope,
  Briefcase,
  Users2,
  Image as ImageIcon
} from 'lucide-react'
import { collegeData, getFeaturedEvents } from '@/data/college'
import { useState } from 'react'

export default function HomePage() {
  const featuredEvents = getFeaturedEvents().slice(0, 3)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const navigationItems = [
    { name: 'Home', href: '/', current: true },
    { name: 'Departments', href: '/departments', hasDropdown: true },
    { name: 'Events', href: '/events' },
    { name: 'Projects', href: '/projects' },
    { name: 'Publications', href: '/publications' },
    { name: 'Placements', href: '/placements' },
    { name: 'About', href: '/about' },
    { name: 'Contact', href: '/contact' }
  ]

  const departmentItems = [
    { name: 'Computer Science & Engineering', url: '/departments/computer-science-engineering' },
    { name: 'Electronics & Communication Engineering', url: '/departments/electronics-communication-engineering' },
    { name: 'Electrical & Electronics Engineering', url: '/departments/electrical-electronics-engineering' },
    { name: 'Mechanical Engineering', url: '/departments/mechanical-engineering' },
    { name: 'Civil Engineering', url: '/departments/civil-engineering' },
    { name: 'Information Technology', url: '/departments/information-technology' },
    { name: 'MBA', url: '/departments/mba' },
    { name: 'MCA', url: '/departments/mca' },
    { name: 'Basic Sciences & Humanities (BSH)', url: '/departments/basic-sciences-humanities' }
  ]

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50">
        <div className="container flex h-16 items-center justify-between px-4 md:px-6">
          {/* Logo and College Name */}
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
              <GraduationCap className="h-6 w-6 text-primary-foreground" />
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-lg leading-tight">{collegeData.name}</span>
              <span className="text-xs text-muted-foreground leading-tight">(Autonomous)</span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-1">
            {navigationItems.map((item) => (
              <div key={item.name} className="relative group">
                {item.hasDropdown ? (
                  <div className="relative">
                    <Button variant="ghost" className="flex items-center space-x-1">
                      {item.name}
                      <ChevronDown className="h-4 w-4" />
                    </Button>
                    <div className="absolute top-full left-0 mt-1 w-64 bg-card border border-border rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                      <div className="p-4">
                        <h3 className="font-semibold text-sm mb-3 text-muted-foreground">Departments</h3>
                        <div className="grid grid-cols-1 gap-2">
                          {departmentItems.map((dept) => (
                            <Link
                              key={dept.name}
                              href={dept.url}
                              className="block px-3 py-2 text-sm rounded-md hover:bg-muted transition-colors"
                            >
                              {dept.name}
                            </Link>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                ) : (
                  <Button variant="ghost" asChild>
                    <Link href={item.href}>{item.name}</Link>
                  </Button>
                )}
              </div>
            ))}
          </nav>

          {/* Right side buttons */}
          <div className="flex items-center space-x-4">
            <Button variant="outline" asChild>
              <Link href="/auth/login">Student Portal</Link>
            </Button>
            
            {/* Mobile menu button */}
            <Button
              variant="ghost"
              size="sm"
              className="lg:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-border bg-background">
            <div className="px-4 py-2 space-y-1">
              {navigationItems.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="block px-3 py-2 text-sm rounded-md hover:bg-muted transition-colors"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item.name}
                </Link>
              ))}
            </div>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section className="py-20 px-4 text-center">
        <div className="container mx-auto max-w-6xl">
          {/* Trust Badges */}
          <div className="mb-8 flex flex-wrap justify-center gap-3">
            <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
              NAAC {collegeData.naacGrade} Grade
            </Badge>
            <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">
              NBA Accredited
            </Badge>
            <Badge variant="outline" className="bg-purple-50 text-purple-700 border-purple-200">
              {collegeData.approval}
            </Badge>
            <Badge variant="outline" className="bg-orange-50 text-orange-700 border-orange-200">
              JNTUK Affiliated
            </Badge>
          </div>
          
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            {collegeData.fullName}
          </h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto">
            {collegeData.description}
          </p>
          
          {/* Bulleted Highlights */}
          <div className="mb-8 max-w-2xl mx-auto">
            <ul className="text-left space-y-2 text-muted-foreground">
              <li className="flex items-center space-x-2">
                <CheckCircle className="h-4 w-4 text-green-500 flex-shrink-0" />
                <span>UGC-Autonomous; NAAC {collegeData.naacGrade} ({collegeData.naacCycle})</span>
              </li>
              <li className="flex items-center space-x-2">
                <CheckCircle className="h-4 w-4 text-green-500 flex-shrink-0" />
                <span>NBA-accredited B.Tech programs ({collegeData.nbaAccredited.join(', ')})</span>
              </li>
              <li className="flex items-center space-x-2">
                <CheckCircle className="h-4 w-4 text-green-500 flex-shrink-0" />
                <span>{collegeData.approval}; {collegeData.affiliation}</span>
              </li>
              <li className="flex items-center space-x-2">
                <CheckCircle className="h-4 w-4 text-green-500 flex-shrink-0" />
                <span>{collegeData.campusSize} campus at Pedatadepalli, Tadepalligudem</span>
              </li>
            </ul>
          </div>
          
          {/* Primary CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Button size="lg" asChild>
              <Link href="/events">Explore Events</Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link href="/projects">View Projects</Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link href="/contact">Contact Admissions</Link>
            </Button>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
            <div className="text-center">
              <div className="text-2xl font-bold text-primary">{collegeData.established}</div>
              <div className="text-sm text-muted-foreground">Established</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-primary">{collegeData.departments.length}</div>
              <div className="text-sm text-muted-foreground">Departments</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-primary">{collegeData.placementRate}</div>
              <div className="text-sm text-muted-foreground">Placement Rate</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-primary">{collegeData.campusSize}</div>
              <div className="text-sm text-muted-foreground">Campus Size</div>
            </div>
          </div>
        </div>
      </section>

      {/* About SVEC Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-3xl font-bold mb-6">About SVEC</h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-3xl mx-auto">
            Sri Vasavi Engineering College (SVEC) is committed to academic excellence and innovation, 
            nurturing ethical, industry-ready engineers. The institution holds NAAC "{collegeData.naacGrade}" 
            re-accreditation ({collegeData.naacCycle}) and NBA accreditations across key B.Tech programs, 
            with permanent affiliation to JNTU Kakinada and AICTE approval.
          </p>
          <Button variant="outline" asChild>
            <Link href="/about">Read more about SVEC</Link>
          </Button>
        </div>
      </section>

      {/* Accreditations & Approvals Section */}
      <section className="py-16 px-4 bg-muted/30">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-3xl font-bold text-center mb-12">Accreditations & Approvals</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Award className="h-8 w-8 text-green-600" />
                </div>
                <CardTitle className="text-lg">NAAC</CardTitle>
                <CardDescription>
                  Re-accredited {collegeData.naacGrade} Grade, {collegeData.naacCycle}
                </CardDescription>
              </CardHeader>
            </Card>
            
            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Shield className="h-8 w-8 text-blue-600" />
                </div>
                <CardTitle className="text-lg">NBA</CardTitle>
                <CardDescription>
                  B.Tech {collegeData.nbaAccredited.join(', ')}
                </CardDescription>
              </CardHeader>
            </Card>
            
            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Building2 className="h-8 w-8 text-purple-600" />
      </div>
                <CardTitle className="text-lg">Affiliation</CardTitle>
                <CardDescription>
                  JNTU Kakinada (permanent)
                </CardDescription>
              </CardHeader>
            </Card>
            
            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle className="h-8 w-8 text-orange-600" />
            </div>
                <CardTitle className="text-lg">Approval</CardTitle>
                <CardDescription>
                  {collegeData.approval}
                </CardDescription>
          </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      {/* Departments Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-3xl font-bold text-center mb-6">Departments & Programs</h2>
          <p className="text-center text-muted-foreground mb-12 max-w-3xl mx-auto">
            Explore undergraduate and postgraduate programs with strong industry linkage and research culture.
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {collegeData.departments.map((dept, index) => {
              // Map department names to correct URLs
              const getDepartmentUrl = (deptName: string) => {
                const urlMap: { [key: string]: string } = {
                  'Computer Science & Engineering': '/departments/computer-science-engineering',
                  'Electronics & Communication Engineering': '/departments/electronics-communication-engineering',
                  'Electrical & Electronics Engineering': '/departments/electrical-electronics-engineering',
                  'Mechanical Engineering': '/departments/mechanical-engineering',
                  'Civil Engineering': '/departments/civil-engineering',
                  'Information Technology': '/departments/information-technology',
                  'MBA': '/departments/mba',
                  'MCA': '/departments/mca',
                  'Basic Sciences & Humanities (BSH)': '/departments/basic-sciences-humanities'
                };
                return urlMap[deptName] || `/departments/${deptName.toLowerCase().replace(/\s+/g, '-')}`;
              };

              return (
                <Card key={index} className="hover:shadow-lg transition-shadow group">
                  <CardHeader>
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                      <BookOpen className="h-6 w-6 text-primary" />
                    </div>
                    <CardTitle className="text-lg">{dept}</CardTitle>
                    {collegeData.nbaAccredited.some(accredited => 
                      dept.toLowerCase().includes(accredited.toLowerCase())
                    ) && (
                      <Badge variant="outline" className="w-fit text-xs">
                        NBA Accredited
                      </Badge>
                    )}
                  </CardHeader>
                  <CardContent>
                    <Button variant="outline" size="sm" className="w-full" asChild>
                      <Link href={getDepartmentUrl(dept)}>
                        Learn More
                      </Link>
                    </Button>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-3xl font-bold text-center mb-12">
            Why Choose {collegeData.name}?
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {collegeData.features.map((feature, index) => (
              <Card key={index} className="text-center">
                <CardContent className="pt-6">
                  <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4 mx-auto">
                    <CheckCircle className="h-6 w-6 text-green-600" />
                  </div>
                  <p className="text-sm text-muted-foreground">{feature}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Events Section */}
      <section className="py-20 px-4 bg-muted/30">
        <div className="container mx-auto max-w-6xl">
          <div className="flex items-center justify-between mb-12">
            <h2 className="text-3xl font-bold">What's happening on campus</h2>
            <Button variant="outline" asChild>
              <Link href="/events">View All Events <ArrowRight className="ml-2 h-4 w-4" /></Link>
            </Button>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {featuredEvents.length > 0 ? (
              featuredEvents.map((event) => (
                <Card key={event.id} className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="flex items-center justify-between mb-2">
                      <Badge variant="outline">{event.category}</Badge>
                      <Calendar className="h-4 w-4 text-muted-foreground" />
                    </div>
                    <CardTitle className="text-lg">{event.title}</CardTitle>
                    <CardDescription className="line-clamp-2">
                      {event.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2 text-sm text-muted-foreground">
                      <div className="flex items-center space-x-2">
                        <MapPin className="h-4 w-4" />
                        <span>{event.location}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Calendar className="h-4 w-4" />
                        <span>{new Date(event.date).toLocaleDateString()}</span>
                      </div>
                    </div>
                    {event.registration && (
                      <Button size="sm" className="w-full mt-4">
                        Details & Guidelines
                      </Button>
                    )}
                  </CardContent>
                </Card>
              ))
            ) : (
              <div className="col-span-3 text-center py-12">
                <Calendar className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
                <h3 className="text-lg font-semibold mb-2">No upcoming events</h3>
                <p className="text-muted-foreground mb-4">See all past events for campus activities</p>
                <Button variant="outline" asChild>
                  <Link href="/events">View All Events</Link>
                </Button>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Projects & Research Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-3xl font-bold text-center mb-6">Student Projects & Faculty Research</h2>
          <p className="text-center text-muted-foreground mb-12 max-w-3xl mx-auto">
            From model expos to publications, SVEC fosters hands-on innovation across departments.
          </p>
          <div className="grid md:grid-cols-3 gap-6">
            {collegeData.projects.map((project) => (
              <Card key={project.id} className="hover:shadow-lg transition-shadow group">
                <CardHeader>
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                    <Microscope className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle className="text-lg">{project.title}</CardTitle>
                  <CardDescription>{project.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <Button variant="outline" size="sm" className="w-full" asChild>
                    <Link href={project.link}>Learn More</Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Placements & Training Section */}
      <section className="py-20 px-4 bg-muted/30">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-3xl font-bold text-center mb-6">Placements & Training</h2>
          <p className="text-center text-muted-foreground mb-12 max-w-4xl mx-auto">
            {collegeData.trainingCell.description}
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {collegeData.trainingCell.features.map((feature, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-shadow">
                <CardContent className="pt-6">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4 mx-auto group-hover:bg-primary/20 transition-colors">
                    <Briefcase className="h-6 w-6 text-primary" />
                  </div>
                  <p className="text-sm text-muted-foreground">{feature}</p>
                </CardContent>
              </Card>
            ))}
          </div>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="outline" asChild>
              <Link href="/placements">Placement Cell Overview</Link>
            </Button>
            <Button variant="outline" asChild>
              <Link href="/placements/notifications">Recent Notifications</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Campus Life Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-3xl font-bold text-center mb-6">Life at SVEC</h2>
          <p className="text-center text-muted-foreground mb-12 max-w-3xl mx-auto">
            {collegeData.campusLife.description}
          </p>
          
          {/* Image Strip Placeholder */}
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4 mb-8">
            {Array.from({ length: 6 }).map((_, index) => (
              <div key={index} className="aspect-square bg-muted rounded-lg flex items-center justify-center">
                <div className="text-center text-muted-foreground">
                  <ImageIcon className="h-8 w-8 mx-auto mb-2" />
                  <p className="text-xs">Campus Life</p>
                  <p className="text-xs">Image {index + 1}</p>
                </div>
              </div>
            ))}
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {collegeData.campusLife.highlights.map((highlight, index) => (
              <div key={index} className="text-center p-4">
                <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-2">
                  <Users2 className="h-4 w-4 text-primary" />
                </div>
                <p className="text-sm font-medium">{highlight}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact & Location Section */}
      <section className="py-20 px-4 bg-muted/30">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-3xl font-bold text-center mb-12">Contact & Location</h2>
          <div className="grid lg:grid-cols-2 gap-12">
            <div className="space-y-6">
              <div>
                <h3 className="text-xl font-semibold mb-4">Address</h3>
                <div className="flex items-start space-x-3">
                  <MapPin className="h-5 w-5 text-primary mt-1" />
                  <div className="space-y-1">
                    <p className="font-medium">{collegeData.name}</p>
                    <p>{collegeData.address.street}</p>
                    <p>{collegeData.address.city} – {collegeData.address.pincode}</p>
                    <p>{collegeData.address.district}, {collegeData.address.state}</p>
                    <p>{collegeData.address.country}</p>
                  </div>
                </div>
              </div>
              
              <div>
                <h3 className="text-xl font-semibold mb-4">Contact Details</h3>
                <div className="space-y-3">
                  <div className="flex items-center space-x-3">
                    <Phone className="h-5 w-5 text-primary" />
                    <div className="space-y-1">
                      {collegeData.contact.phone.map((phone, index) => (
                        <p key={index} className="text-sm">{phone}</p>
                      ))}
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Mail className="h-5 w-5 text-primary" />
                    <a href={`mailto:${collegeData.contact.email}`} className="text-sm text-primary hover:underline">
                      {collegeData.contact.email}
                    </a>
                  </div>
                </div>
              </div>
            </div>
            
            <div>
              <h3 className="text-xl font-semibold mb-4">Location</h3>
              <div className="bg-muted rounded-lg p-8 text-center">
                <MapPin className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
                <p className="text-muted-foreground">Map placeholder</p>
                <p className="text-sm text-muted-foreground mt-2">
                  Interactive map showing campus location in Tadepalligudem
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-muted/30 py-12 px-4">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
            {/* College Info */}
            <div>
              <h3 className="font-semibold mb-4">{collegeData.name}</h3>
              <p className="text-sm text-muted-foreground mb-4">
                {collegeData.description}
              </p>
              <div className="flex space-x-4">
                {collegeData.social.facebook && (
                  <a href={collegeData.social.facebook} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-foreground">
                    <ExternalLink className="h-4 w-4" />
                  </a>
                )}
                {collegeData.social.twitter && (
                  <a href={collegeData.social.twitter} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-foreground">
                    <ExternalLink className="h-4 w-4" />
                  </a>
                )}
                {collegeData.social.linkedin && (
                  <a href={collegeData.social.linkedin} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-foreground">
                    <ExternalLink className="h-4 w-4" />
                  </a>
                )}
                {collegeData.social.youtube && (
                  <a href={collegeData.social.youtube} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-foreground">
                    <ExternalLink className="h-4 w-4" />
                  </a>
                )}
              </div>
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
                <li><a href={collegeData.contact.website} target="_blank" rel="noopener noreferrer" className="hover:underline">Official Website</a></li>
                <li><Link href="/sitemap.xml" className="hover:underline">Sitemap</Link></li>
                <li><Link href="/robots.txt" className="hover:underline">Robots.txt</Link></li>
              </ul>
            </div>
            
            {/* Contact & Legal */}
            <div>
              <h4 className="font-semibold mb-4">Contact & Legal</h4>
              <div className="space-y-2 text-sm">
                <p>{collegeData.contact.phone[0]}</p>
                <p>{collegeData.contact.email}</p>
                <div className="pt-2">
                  <Link href="/privacy" className="hover:underline block">Privacy Policy</Link>
                  <Link href="/terms" className="hover:underline block">Terms of Service</Link>
                </div>
              </div>
            </div>
          </div>
          
          <div className="border-t border-border pt-8 text-center text-muted-foreground">
            <p>&copy; {new Date().getFullYear()} {collegeData.name}. All rights reserved.</p>
            <p className="text-xs mt-2">
              NAAC {collegeData.naacGrade} Grade • NBA Accredited • {collegeData.approval} • {collegeData.affiliation}
            </p>
          </div>
      </div>
      </footer>
    </div>
  )
}
