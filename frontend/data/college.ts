export interface CollegeInfo {
  name: string
  fullName: string
  tagline: string
  description: string
  established: string
  type: string
  affiliation: string
  approval: string
  accreditation: string
  naacGrade: string
  naacCycle: string
  nbaAccredited: string[]
  campusSize: string
  placementRate: string
  address: {
    street: string
    city: string
    district: string
    state: string
    pincode: string
    country: string
  }
  contact: {
    phone: string[]
    fax: string
    email: string
    website: string
  }
  social: {
    facebook?: string
    twitter?: string
    linkedin?: string
    youtube?: string
  }
  features: string[]
  departments: string[]
  achievements: string[]
  trainingCell: {
    description: string
    features: string[]
  }
  projects: Array<{
    id: string
    title: string
    description: string
    category: string
    link: string
  }>
  campusLife: {
    description: string
    highlights: string[]
  }
}

export const collegeData: CollegeInfo = {
  name: "Sri Vasavi Engineering College",
  fullName: "Sri Vasavi Engineering College (Autonomous)",
  tagline: "Excellence in Engineering Education",
  description: "A NAAC 'A' Grade, NBA-accredited institution permanently affiliated to JNTU Kakinada—delivering quality engineering education, research, and industry-ready talent since 2001.",
  established: "2001",
  type: "Private Engineering College",
  affiliation: "Permanently affiliated to JNTU Kakinada (Jawaharlal Nehru Technological University Kakinada)",
  approval: "AICTE-approved",
  accreditation: "NBA-accredited",
  address: {
    street: "Pedatadepalli",
    city: "Tadepalligudem",
    district: "West Godavari District",
    state: "Andhra Pradesh",
    pincode: "534101",
    country: "India"
  },
  contact: {
    phone: ["+91-8818-284355", "+91-8818-284344", "+91-8818-284544"],
    fax: "+91-8818-284322",
    email: "principal@srivasaviengg.ac.in",
    website: "https://srivasaviengg.ac.in"
  },
  social: {
    facebook: "https://facebook.com/srivasaviengg",
    twitter: "https://twitter.com/srivasaviengg",
    linkedin: "https://linkedin.com/company/srivasaviengg",
    youtube: "https://youtube.com/@srivasaviengg"
  },
  features: [
    "State-of-the-art laboratories and workshops",
    "Experienced faculty with industry expertise",
    "Industry partnerships and internships",
    "Modern campus with advanced facilities",
    "Placement cell with excellent track record",
    "Research and innovation centers",
    "Sports and cultural activities",
    "Library with extensive resources"
  ],
  departments: [
    "Computer Science & Engineering",
    "Electronics & Communication Engineering",
    "Electrical & Electronics Engineering",
    "Mechanical Engineering",
    "Civil Engineering",
    "Information Technology",
    "MBA",
    "MCA",
    "Basic Sciences & Humanities (BSH)"
  ],
  achievements: [
    "NBA accreditation for multiple programs",
    "Consistent placement record above 85%",
    "Industry recognition for quality education",
    "Research publications in reputed journals",
    "Student projects winning national awards",
    "Strong alumni network across industries"
  ],
  naacGrade: "A",
  naacCycle: "Cycle-2 (2024-2029)",
  nbaAccredited: ["CSE", "ECE", "EEE", "ME"],
  campusSize: "25-acre",
  placementRate: "85%+",
  trainingCell: {
    description: "A dedicated Training & Placement Cell supports on-campus and pooled drives, aptitude & technical training (DS, DBMS, C/C++/Java/Python), GD & interview prep, with a 400-seat seminar hall for PPTs.",
    features: [
      "On-campus and pooled placement drives",
      "Aptitude & technical training",
      "GD & interview preparation",
      "400-seat seminar hall for PPTs"
    ]
  },
  projects: [
    {
      id: "1",
      title: "Model Expo — Civil Engineering",
      description: "Annual civil engineering model exhibition showcasing student innovations",
      category: "exhibition",
      link: "/projects/model-expo-civil"
    },
    {
      id: "2",
      title: "Department Publications — ECE",
      description: "Research publications and patents from Electronics & Communication Engineering",
      category: "research",
      link: "/publications/ece"
    },
    {
      id: "3",
      title: "Technical Project Expo",
      description: "Inter-departmental technical project exhibition",
      category: "exhibition",
      link: "/projects/technical-expo"
    }
  ],
  campusLife: {
    description: "Clubs, fests, cultural events, and service programs build leadership and community.",
    highlights: [
      "Technical Clubs & Chapters",
      "Cultural Festivals",
      "Sports Events",
      "Community Service Programs",
      "Leadership Development",
      "Student Organizations"
    ]
  }
}

export interface Event {
  id: string
  slug: string
  title: string
  description: string
  content: string
  date: string
  endDate?: string
  time: string
  location: string
  category: 'academic' | 'cultural' | 'technical' | 'sports' | 'workshop'
  image?: string
  featured: boolean
  registration?: boolean
  registrationDeadline?: string
  contactPerson?: string
  contactEmail?: string
}

export const eventsData: Event[] = [
  {
    id: "1",
    slug: "tech-fest-2024",
    title: "TechFest 2024 - Innovation & Technology",
    description: "Annual technical festival showcasing student innovations, projects, and technical competitions.",
    content: "TechFest 2024 is our flagship annual technical festival that brings together students, faculty, and industry professionals. The event features project exhibitions, technical competitions, workshops, and keynote speeches from industry leaders. Students will have the opportunity to showcase their innovative projects and compete in various technical challenges.",
    date: "2024-03-15",
    endDate: "2024-03-17",
    time: "9:00 AM - 6:00 PM",
    location: "Main Campus, Sri Vasavi Engineering College",
    category: "technical",
    image: "/images/events/tech-fest-2024.jpg",
    featured: true,
    registration: true,
    registrationDeadline: "2024-03-10",
    contactPerson: "Dr. Ramesh Kumar",
    contactEmail: "techfest@srivasaviengg.ac.in"
  },
  {
    id: "2",
    slug: "cultural-festival-2024",
    title: "Cultural Festival 2024 - Harmony in Diversity",
    description: "Celebrating cultural diversity through music, dance, drama, and artistic performances.",
    content: "Our annual cultural festival celebrates the rich diversity of our student community. The three-day event features classical and contemporary music performances, traditional and modern dance forms, theatrical productions, art exhibitions, and literary competitions. It's a platform for students to showcase their artistic talents and cultural heritage.",
    date: "2024-04-20",
    endDate: "2024-04-22",
    time: "6:00 PM - 10:00 PM",
    location: "Auditorium & Open Air Theater",
    category: "cultural",
    image: "/images/events/cultural-festival-2024.jpg",
    featured: true,
    registration: true,
    registrationDeadline: "2024-04-15"
  },
  {
    id: "3",
    slug: "workshop-machine-learning",
    title: "Machine Learning Workshop Series",
    description: "Comprehensive workshop on machine learning fundamentals and practical applications.",
    content: "This intensive workshop series covers the fundamentals of machine learning, including supervised and unsupervised learning, neural networks, and deep learning. Participants will work on real-world projects and gain hands-on experience with popular ML frameworks. The workshop is suitable for students from all engineering disciplines.",
    date: "2024-02-25",
    time: "10:00 AM - 4:00 PM",
    location: "Computer Science Lab",
    category: "workshop",
    image: "/images/events/ml-workshop.jpg",
    featured: false,
    registration: true,
    registrationDeadline: "2024-02-20",
    contactPerson: "Prof. Sita Devi",
    contactEmail: "mlworkshop@srivasaviengg.ac.in"
  },
  {
    id: "4",
    slug: "sports-meet-2024",
    title: "Annual Sports Meet 2024",
    description: "Inter-departmental sports competition featuring athletics, team sports, and individual events.",
    content: "The Annual Sports Meet brings together students from all departments for a day of competitive sports and athletic excellence. Events include track and field, football, cricket, basketball, volleyball, and individual sports. The event promotes physical fitness, teamwork, and sportsmanship among students.",
    date: "2024-01-30",
    time: "8:00 AM - 6:00 PM",
    location: "Sports Complex & Grounds",
    category: "sports",
    image: "/images/events/sports-meet-2024.jpg",
    featured: false,
    registration: false
  },
  {
    id: "5",
    slug: "academic-seminar-ai-future",
    title: "AI and the Future of Engineering",
    description: "Academic seminar exploring the impact of artificial intelligence on engineering disciplines.",
    content: "This academic seminar brings together experts from academia and industry to discuss the transformative impact of artificial intelligence on various engineering fields. Topics include AI in manufacturing, smart cities, autonomous systems, and the future of engineering education. The seminar will feature keynote presentations, panel discussions, and networking opportunities.",
    date: "2024-05-10",
    time: "2:00 PM - 6:00 PM",
    location: "Seminar Hall",
    category: "academic",
    image: "/images/events/ai-seminar.jpg",
    featured: true,
    registration: true,
    registrationDeadline: "2024-05-05",
    contactPerson: "Dr. Lakshmi Prasad",
    contactEmail: "aiseminar@srivasaviengg.ac.in"
  }
]

export function getEventBySlug(slug: string): Event | undefined {
  return eventsData.find(event => event.slug === slug)
}

export function getFeaturedEvents(): Event[] {
  return eventsData.filter(event => event.featured)
}

export function getUpcomingEvents(): Event[] {
  const today = new Date()
  return eventsData
    .filter(event => new Date(event.date) >= today)
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
}
