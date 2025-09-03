import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { 
  MapPin,
  Phone,
  Mail,
  Clock,
  Users,
  Building2,
  Send,
  ExternalLink,
  Navigation,
  MessageSquare
} from 'lucide-react'
import { collegeData } from '@/data/college'
import type { Metadata } from 'next'
import Header from '@/components/header'
import Footer from '@/components/footer'

export const metadata: Metadata = {
  title: 'Contact Us | Sri Vasavi Engineering College',
  description: 'Get in touch with Sri Vasavi Engineering College. Find our contact information, location, and send us your inquiries about admissions, programs, and more.',
  keywords: 'contact SVEC, college contact, admissions inquiry, Sri Vasavi Engineering College contact, location address',
}

const contactMethods = [
  {
    name: 'Phone',
    value: collegeData.contact.phone.join(', '),
    icon: Phone,
    description: 'Call us during office hours',
    action: 'Call Now',
    href: `tel:${collegeData.contact.phone[0]}`
  },
  {
    name: 'Email',
    value: collegeData.contact.email,
    icon: Mail,
    description: 'Send us an email anytime',
    action: 'Send Email',
    href: `mailto:${collegeData.contact.email}`
  },
  {
    name: 'Address',
    value: `${collegeData.address.street}, ${collegeData.address.city}`,
    icon: MapPin,
    description: 'Visit our campus',
    action: 'Get Directions',
    href: 'https://maps.google.com/?q=Sri+Vasavi+Engineering+College+Tadepalligudem'
  }
]

const officeHours = [
  { day: 'Monday - Friday', time: '8:00 AM - 5:00 PM' },
  { day: 'Saturday', time: '8:00 AM - 1:00 PM' },
  { day: 'Sunday', time: 'Closed' }
]

const departments = [
  { name: 'Computer Science & Engineering', value: 'computer-science-engineering' },
  { name: 'Electronics & Communication Engineering', value: 'electronics-communication-engineering' },
  { name: 'Electrical & Electronics Engineering', value: 'electrical-electronics-engineering' },
  { name: 'Mechanical Engineering', value: 'mechanical-engineering' },
  { name: 'Civil Engineering', value: 'civil-engineering' },
  { name: 'Information Technology', value: 'information-technology' },
  { name: 'MBA', value: 'mba' },
  { name: 'MCA', value: 'mca' },
  { name: 'Basic Sciences & Humanities', value: 'basic-sciences-humanities' }
]

const inquiryTypes = [
  'Admission Inquiry',
  'Academic Programs',
  'Placement & Training',
  'Research & Projects',
  'Student Life',
  'Facilities',
  'General Information',
  'Other'
]

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      {/* Header */}
      <div className="border-b border-border bg-muted/30">
        <div className="container mx-auto px-4 py-8">
          <div className="text-center">
            <h1 className="text-4xl font-bold mb-4">Contact Us</h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Get in touch with us for admissions, academic programs, or any other inquiries. 
              We're here to help you on your educational journey.
            </p>
          </div>
        </div>
      </div>

      {/* Contact Methods */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="grid md:grid-cols-3 gap-8">
            {contactMethods.map((method, index) => {
              const IconComponent = method.icon
              return (
                <Card key={index} className="text-center hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                      <IconComponent className="h-8 w-8 text-primary" />
                    </div>
                    <CardTitle className="text-xl">{method.name}</CardTitle>
                    <CardDescription>{method.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-lg font-medium mb-4">{method.value}</p>
                    <Button asChild className="w-full">
                      <Link href={method.href}>
                        {method.action}
                        <ExternalLink className="ml-2 h-4 w-4" />
                      </Link>
                    </Button>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      {/* Contact Form & Information */}
      <section className="py-16 px-4 bg-muted/30">
        <div className="container mx-auto max-w-7xl">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div>
              <h2 className="text-3xl font-bold mb-8">Send us a Message</h2>
              <Card>
                <CardContent className="pt-6">
                  <form className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="firstName">First Name *</Label>
                        <Input id="firstName" placeholder="Enter your first name" required />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="lastName">Last Name *</Label>
                        <Input id="lastName" placeholder="Enter your last name" required />
                      </div>
                    </div>
                    
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="email">Email *</Label>
                        <Input id="email" type="email" placeholder="Enter your email" required />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="phone">Phone Number</Label>
                        <Input id="phone" placeholder="Enter your phone number" />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="inquiryType">Inquiry Type *</Label>
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder="Select inquiry type" />
                        </SelectTrigger>
                        <SelectContent>
                          {inquiryTypes.map((type, index) => (
                            <SelectItem key={index} value={type.toLowerCase().replace(/\s+/g, '-')}>
                              {type}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="department">Department (if applicable)</Label>
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder="Select department" />
                        </SelectTrigger>
                        <SelectContent>
                          {departments.map((dept, index) => (
                            <SelectItem key={index} value={dept.value}>
                              {dept.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="subject">Subject *</Label>
                      <Input id="subject" placeholder="Enter subject" required />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="message">Message *</Label>
                      <Textarea 
                        id="message" 
                        placeholder="Enter your message here..." 
                        rows={5}
                        required 
                      />
                    </div>

                    <Button type="submit" className="w-full" size="lg">
                      <Send className="mr-2 h-4 w-4" />
                      Send Message
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>

            {/* Contact Information */}
            <div className="space-y-8">
              <div>
                <h2 className="text-3xl font-bold mb-6">Get in Touch</h2>
                <p className="text-lg text-muted-foreground mb-8">
                  We're here to help you with any questions about our programs, admissions, 
                  or campus life. Reach out to us through any of the following channels.
                </p>
              </div>

              {/* Office Hours */}
              <Card>
                <CardHeader>
                  <div className="flex items-center space-x-2">
                    <Clock className="h-5 w-5 text-primary" />
                    <CardTitle>Office Hours</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {officeHours.map((schedule, index) => (
                      <div key={index} className="flex justify-between items-center">
                        <span className="font-medium">{schedule.day}</span>
                        <span className="text-muted-foreground">{schedule.time}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Quick Contact */}
              <Card>
                <CardHeader>
                  <div className="flex items-center space-x-2">
                    <MessageSquare className="h-5 w-5 text-primary" />
                    <CardTitle>Quick Contact</CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <Users className="h-5 w-5 text-muted-foreground" />
                    <div>
                      <p className="font-medium">Admissions Office</p>
                      <p className="text-sm text-muted-foreground">+91-8818-284355</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Building2 className="h-5 w-5 text-muted-foreground" />
                    <div>
                      <p className="font-medium">Training & Placement</p>
                      <p className="text-sm text-muted-foreground">tpo@srivasaviengg.ac.in</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Mail className="h-5 w-5 text-muted-foreground" />
                    <div>
                      <p className="font-medium">General Inquiries</p>
                      <p className="text-sm text-muted-foreground">info@srivasaviengg.ac.in</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Location & Map */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-3xl font-bold text-center mb-12">Find Us</h2>
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Address Details */}
            <div className="space-y-6">
              <div>
                <h3 className="text-xl font-semibold mb-4">Campus Address</h3>
                <div className="space-y-4">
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
              </div>

              <div>
                <h3 className="text-xl font-semibold mb-4">How to Reach</h3>
                <div className="space-y-3">
                  <div className="flex items-center space-x-3">
                    <Navigation className="h-5 w-5 text-primary" />
                    <div>
                      <p className="font-medium">By Road</p>
                      <p className="text-sm text-muted-foreground">
                        Located on NH-16, easily accessible from Tadepalligudem and surrounding areas
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Building2 className="h-5 w-5 text-primary" />
                    <div>
                      <p className="font-medium">By Train</p>
                      <p className="text-sm text-muted-foreground">
                        Tadepalligudem Railway Station is 5 km away from the campus
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <MapPin className="h-5 w-5 text-primary" />
                    <div>
                      <p className="font-medium">By Air</p>
                      <p className="text-sm text-muted-foreground">
                        Vijayawada Airport is approximately 80 km from the campus
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button asChild className="w-full sm:w-auto">
                  <Link href="https://maps.google.com/?q=Sri+Vasavi+Engineering+College+Tadepalligudem">
                    <Navigation className="mr-2 h-4 w-4" />
                    Get Directions
                  </Link>
                </Button>
                <Button variant="outline" asChild className="w-full sm:w-auto">
                  <Link href="/about">
                    Learn More About Us
                  </Link>
                </Button>
              </div>
            </div>

            {/* Map Placeholder */}
            <div>
              <div className="bg-muted rounded-lg p-8 text-center h-full flex items-center justify-center">
                <div>
                  <MapPin className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
                  <h3 className="text-lg font-semibold mb-2">Interactive Map</h3>
                  <p className="text-muted-foreground mb-4">
                    Interactive map showing campus location in Tadepalligudem, West Godavari District
                  </p>
                  <Button variant="outline" asChild>
                    <Link href="https://maps.google.com/?q=Sri+Vasavi+Engineering+College+Tadepalligudem">
                      Open in Google Maps
                    </Link>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 px-4 bg-muted/30">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-3xl font-bold text-center mb-12">Frequently Asked Questions</h2>
          <div className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">What are the admission requirements?</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Admission requirements vary by program. Generally, you need to have completed 10+2 with 
                  Physics, Chemistry, and Mathematics for B.Tech programs. Please contact our admissions 
                  office for specific requirements.
                </p>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">How can I apply for admission?</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  You can apply for admission through our online application portal or by visiting the 
                  admissions office. We also participate in state-level counseling processes.
                </p>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">What are the placement opportunities?</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  We have excellent placement records with 85%+ placement rate. Our Training & Placement 
                  Cell works with 200+ companies and provides comprehensive training programs.
                </p>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Do you provide hostel facilities?</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Yes, we provide separate hostel facilities for boys and girls with modern amenities, 
                  security, and comfortable accommodation.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-3xl font-bold mb-6">Ready to Start Your Journey?</h2>
          <p className="text-lg text-muted-foreground mb-8">
            Join Sri Vasavi Engineering College and become part of our legacy of excellence. 
            Contact us today to learn more about our programs and admission process.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" asChild>
              <Link href="/departments">Explore Programs</Link>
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
