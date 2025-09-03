import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { 
  BookOpen,
  FileText,
  Users,
  Calendar,
  ArrowRight,
  ExternalLink,
  Search,
  Filter,
  Download,
  Eye,
  Quote,
  Award
} from 'lucide-react'
import { collegeData } from '@/data/college'
import type { Metadata } from 'next'
import Header from '@/components/header'
import Footer from '@/components/footer'

export const metadata: Metadata = {
  title: 'Research Publications | Sri Vasavi Engineering College',
  description: 'Explore research publications, journal papers, conference proceedings, and academic contributions from faculty and students at Sri Vasavi Engineering College.',
  keywords: 'research publications, journal papers, conference proceedings, academic research, engineering publications, Sri Vasavi Engineering College',
}

const publicationData = [
  {
    id: '1',
    title: 'Machine Learning Approaches for Smart Agriculture: A Comprehensive Review',
    authors: ['Dr. K. Venkateswara Rao', 'Rahul Kumar', 'Priya Sharma'],
    department: 'Computer Science & Engineering',
    journal: 'IEEE Transactions on Agricultural Informatics',
    year: '2024',
    volume: '15',
    issue: '3',
    pages: '245-260',
    doi: '10.1109/TAI.2024.001234',
    impactFactor: '4.2',
    category: 'journal',
    abstract: 'This paper presents a comprehensive review of machine learning approaches applied to smart agriculture systems, including crop monitoring, yield prediction, and automated irrigation systems.',
    keywords: ['Machine Learning', 'Smart Agriculture', 'IoT', 'Crop Monitoring', 'Yield Prediction'],
    citations: 12,
    downloads: 156,
    status: 'published'
  },
  {
    id: '2',
    title: 'Renewable Energy Integration in Smart Grids: Challenges and Solutions',
    authors: ['Dr. P. Ramesh Kumar', 'Suresh Reddy', 'Lakshmi Devi'],
    department: 'Electrical & Electronics Engineering',
    journal: 'International Journal of Electrical Power & Energy Systems',
    year: '2024',
    volume: '142',
    issue: '1',
    pages: '108-125',
    doi: '10.1016/j.ijepes.2024.108125',
    impactFactor: '3.8',
    category: 'journal',
    abstract: 'This research addresses the challenges of integrating renewable energy sources into smart grid systems and proposes innovative solutions for stable power distribution.',
    keywords: ['Renewable Energy', 'Smart Grid', 'Power Systems', 'Energy Integration', 'Grid Stability'],
    citations: 8,
    downloads: 89,
    status: 'published'
  },
  {
    id: '3',
    title: 'Advanced Composite Materials for Aerospace Applications: A Study on Mechanical Properties',
    authors: ['Dr. K. Srinivasa Rao', 'Vikram Singh', 'Anjali Gupta'],
    department: 'Mechanical Engineering',
    journal: 'Composites Science and Technology',
    year: '2024',
    volume: '225',
    issue: '2',
    pages: '109-118',
    doi: '10.1016/j.compscitech.2024.109118',
    impactFactor: '5.1',
    category: 'journal',
    abstract: 'This study investigates the mechanical properties of advanced composite materials for aerospace applications, focusing on strength-to-weight ratio and durability.',
    keywords: ['Composite Materials', 'Aerospace', 'Mechanical Properties', 'Strength-to-Weight Ratio', 'Durability'],
    citations: 15,
    downloads: 203,
    status: 'published'
  },
  {
    id: '4',
    title: 'IoT-Based Smart Traffic Management System Using Computer Vision',
    authors: ['Dr. S. Venkata Rao', 'Mohan Das', 'Sunita Devi'],
    department: 'Civil Engineering',
    journal: 'IEEE Internet of Things Journal',
    year: '2024',
    volume: '11',
    issue: '4',
    pages: '456-470',
    doi: '10.1109/JIOT.2024.456470',
    impactFactor: '3.9',
    category: 'journal',
    abstract: 'This paper presents an IoT-based intelligent traffic management system that uses computer vision and machine learning for real-time traffic monitoring and optimization.',
    keywords: ['IoT', 'Smart Traffic', 'Computer Vision', 'Machine Learning', 'Traffic Optimization'],
    citations: 6,
    downloads: 67,
    status: 'published'
  },
  {
    id: '5',
    title: 'VLSI Design Optimization for High-Speed Communication Systems',
    authors: ['Dr. M. Siva Kumar', 'Kiran Kumar', 'Sai Priya'],
    department: 'Electronics & Communication Engineering',
    journal: 'IEEE Transactions on Very Large Scale Integration Systems',
    year: '2024',
    volume: '32',
    issue: '2',
    pages: '178-192',
    doi: '10.1109/TVLSI.2024.178192',
    impactFactor: '4.5',
    category: 'journal',
    abstract: 'This research focuses on VLSI design optimization techniques for high-speed communication systems, improving power efficiency and performance.',
    keywords: ['VLSI Design', 'Communication Systems', 'Power Efficiency', 'Performance Optimization', 'High-Speed'],
    citations: 9,
    downloads: 134,
    status: 'published'
  },
  {
    id: '6',
    title: 'E-Healthcare Monitoring Systems: A Comprehensive Survey',
    authors: ['Dr. R. Suresh Kumar', 'Pavan Kumar', 'Swathi Reddy'],
    department: 'Information Technology',
    journal: 'Journal of Medical Internet Research',
    year: '2024',
    volume: '26',
    issue: '1',
    pages: 'e12345',
    doi: '10.2196/12345',
    impactFactor: '4.7',
    category: 'journal',
    abstract: 'This survey paper provides a comprehensive overview of e-healthcare monitoring systems, their applications, and future trends in healthcare technology.',
    keywords: ['E-Healthcare', 'Health Monitoring', 'Wearable Sensors', 'Mobile Health', 'Healthcare Technology'],
    citations: 11,
    downloads: 178,
    status: 'published'
  }
]

const conferenceData = [
  {
    id: 'conf1',
    title: 'AI and Machine Learning in Engineering Applications',
    authors: ['Dr. K. Venkateswara Rao', 'Dr. M. Siva Kumar'],
    conference: 'IEEE International Conference on Artificial Intelligence and Machine Learning',
    location: 'Bangalore, India',
    date: 'March 15-17, 2024',
    category: 'conference',
    abstract: 'Presentation on the application of AI and ML techniques in various engineering domains.',
    proceedings: 'IEEE Xplore',
    doi: '10.1109/ICAIML.2024.001234',
    status: 'presented'
  },
  {
    id: 'conf2',
    title: 'Sustainable Energy Solutions for Smart Cities',
    authors: ['Dr. P. Ramesh Kumar', 'Dr. K. Srinivasa Rao'],
    conference: 'International Conference on Sustainable Energy and Smart Cities',
    location: 'Chennai, India',
    date: 'February 20-22, 2024',
    category: 'conference',
    abstract: 'Discussion on sustainable energy solutions and their implementation in smart city infrastructure.',
    proceedings: 'Springer Proceedings',
    doi: '10.1007/978-3-030-12345-6_12',
    status: 'presented'
  }
]

const bookData = [
  {
    id: 'book1',
    title: 'Advanced Engineering Mathematics for Computer Science',
    authors: ['Dr. P. Satyanarayana', 'Dr. K. Venkateswara Rao'],
    publisher: 'McGraw Hill Education',
    year: '2024',
    isbn: '978-93-5260-123-4',
    category: 'book',
    description: 'Comprehensive textbook covering advanced mathematical concepts essential for computer science engineering students.',
    pages: 450,
    status: 'published'
  },
  {
    id: 'book2',
    title: 'Digital Signal Processing: Theory and Applications',
    authors: ['Dr. M. Siva Kumar'],
    publisher: 'Pearson Education',
    year: '2023',
    isbn: '978-93-325-1234-5',
    category: 'book',
    description: 'Textbook covering digital signal processing fundamentals and their applications in communication systems.',
    pages: 380,
    status: 'published'
  }
]

const stats = {
  totalPublications: 45,
  journalPapers: 28,
  conferencePapers: 12,
  books: 5,
  citations: 156,
  impactFactor: '4.2',
  researchAreas: 8
}

export default function PublicationsPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      {/* Header */}
      <div className="border-b border-border bg-muted/30">
        <div className="container mx-auto px-4 py-8">
          <div className="text-center">
            <h1 className="text-4xl font-bold mb-4">Research Publications</h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Explore research publications, journal papers, conference proceedings, and academic contributions 
              from our distinguished faculty and talented students.
            </p>
          </div>
        </div>
      </div>

      {/* Stats Overview */}
      <section className="py-12 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4">
            <div className="text-center p-4 bg-card rounded-lg border">
              <div className="text-2xl font-bold text-primary">{stats.totalPublications}</div>
              <div className="text-sm text-muted-foreground">Total Publications</div>
            </div>
            <div className="text-center p-4 bg-card rounded-lg border">
              <div className="text-2xl font-bold text-primary">{stats.journalPapers}</div>
              <div className="text-sm text-muted-foreground">Journal Papers</div>
            </div>
            <div className="text-center p-4 bg-card rounded-lg border">
              <div className="text-2xl font-bold text-primary">{stats.conferencePapers}</div>
              <div className="text-sm text-muted-foreground">Conference Papers</div>
            </div>
            <div className="text-center p-4 bg-card rounded-lg border">
              <div className="text-2xl font-bold text-primary">{stats.books}</div>
              <div className="text-sm text-muted-foreground">Books</div>
            </div>
            <div className="text-center p-4 bg-card rounded-lg border">
              <div className="text-2xl font-bold text-primary">{stats.citations}</div>
              <div className="text-sm text-muted-foreground">Citations</div>
            </div>
            <div className="text-center p-4 bg-card rounded-lg border">
              <div className="text-2xl font-bold text-primary">{stats.impactFactor}</div>
              <div className="text-sm text-muted-foreground">Avg Impact Factor</div>
            </div>
            <div className="text-center p-4 bg-card rounded-lg border">
              <div className="text-2xl font-bold text-primary">{stats.researchAreas}</div>
              <div className="text-sm text-muted-foreground">Research Areas</div>
            </div>
          </div>
        </div>
      </section>

      {/* Journal Publications */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-7xl">
          <div className="flex items-center justify-between mb-12">
            <h2 className="text-3xl font-bold">Journal Publications</h2>
            <div className="flex items-center space-x-2">
              <Button variant="outline" size="sm">
                <Search className="h-4 w-4 mr-2" />
                Search
              </Button>
              <Button variant="outline" size="sm">
                <Filter className="h-4 w-4 mr-2" />
                Filter
              </Button>
            </div>
          </div>
          
          <div className="space-y-6">
            {publicationData.map((pub) => (
              <Card key={pub.id} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <Badge variant="outline">{pub.category}</Badge>
                        <Badge variant="secondary">Impact Factor: {pub.impactFactor}</Badge>
                        <Badge variant="outline">{pub.department}</Badge>
                      </div>
                      <CardTitle className="text-lg mb-2">{pub.title}</CardTitle>
                      <div className="flex items-center space-x-4 text-sm text-muted-foreground mb-3">
                        <span className="flex items-center space-x-1">
                          <Users className="h-4 w-4" />
                          <span>{pub.authors.join(', ')}</span>
                        </span>
                        <span className="flex items-center space-x-1">
                          <Calendar className="h-4 w-4" />
                          <span>{pub.year}</span>
                        </span>
                        <span className="flex items-center space-x-1">
                          <BookOpen className="h-4 w-4" />
                          <span>{pub.journal}</span>
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Button variant="outline" size="sm">
                        <Eye className="h-4 w-4 mr-2" />
                        View
                      </Button>
                      <Button variant="outline" size="sm">
                        <Download className="h-4 w-4 mr-2" />
                        PDF
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground mb-4">{pub.abstract}</p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                      <span>DOI: {pub.doi}</span>
                      <span>Citations: {pub.citations}</span>
                      <span>Downloads: {pub.downloads}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      {pub.keywords.slice(0, 3).map((keyword, index) => (
                        <Badge key={index} variant="secondary" className="text-xs">
                          {keyword}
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

      {/* Conference Papers */}
      <section className="py-16 px-4 bg-muted/30">
        <div className="container mx-auto max-w-7xl">
          <h2 className="text-3xl font-bold mb-12">Conference Papers</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {conferenceData.map((conf) => (
              <Card key={conf.id} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-center justify-between mb-2">
                    <Badge variant="outline">{conf.category}</Badge>
                    <Badge variant="secondary">{conf.status}</Badge>
                  </div>
                  <CardTitle className="text-lg mb-2">{conf.title}</CardTitle>
                  <div className="text-sm text-muted-foreground space-y-1">
                    <p><strong>Authors:</strong> {conf.authors.join(', ')}</p>
                    <p><strong>Conference:</strong> {conf.conference}</p>
                    <p><strong>Location:</strong> {conf.location}</p>
                    <p><strong>Date:</strong> {conf.date}</p>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground mb-4">{conf.abstract}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">DOI: {conf.doi}</span>
                    <Button variant="outline" size="sm" asChild>
                      <Link href={`/publications/conference/${conf.id}`}>
                        View Details
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Books */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-7xl">
          <h2 className="text-3xl font-bold mb-12">Books & Textbooks</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {bookData.map((book) => (
              <Card key={book.id} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-center justify-between mb-2">
                    <Badge variant="outline">{book.category}</Badge>
                    <Badge variant="secondary">{book.status}</Badge>
                  </div>
                  <CardTitle className="text-lg mb-2">{book.title}</CardTitle>
                  <div className="text-sm text-muted-foreground space-y-1">
                    <p><strong>Authors:</strong> {book.authors.join(', ')}</p>
                    <p><strong>Publisher:</strong> {book.publisher}</p>
                    <p><strong>Year:</strong> {book.year}</p>
                    <p><strong>ISBN:</strong> {book.isbn}</p>
                    <p><strong>Pages:</strong> {book.pages}</p>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground mb-4">{book.description}</p>
                  <Button variant="outline" size="sm" asChild>
                    <Link href={`/publications/books/${book.id}`}>
                      View Book Details
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Research Impact */}
      <section className="py-16 px-4 bg-muted/30">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-3xl font-bold mb-6">Research Impact & Recognition</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">High Impact Publications</h3>
              <p className="text-muted-foreground">
                Our research papers are published in high-impact factor journals and prestigious conferences.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Quote className="h-8 w-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Global Citations</h3>
              <p className="text-muted-foreground">
                Our research work receives citations from researchers worldwide, demonstrating global impact.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="h-8 w-8 text-purple-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Collaborative Research</h3>
              <p className="text-muted-foreground">
                We collaborate with leading institutions and industries for cutting-edge research projects.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Submit Publication CTA */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-3xl font-bold mb-6">Contribute to Research</h2>
          <p className="text-lg text-muted-foreground mb-8">
            Faculty and students are encouraged to submit their research work for publication. 
            Join our research community and contribute to academic excellence.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" asChild>
              <Link href="/publications/submit">Submit Publication</Link>
            </Button>
            <Button variant="outline" size="lg" asChild>
              <Link href="/projects">View Research Projects</Link>
            </Button>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  )
}
