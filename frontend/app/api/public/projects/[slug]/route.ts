import { NextRequest, NextResponse } from 'next/server'

// Mock project data
const mockProjects = [
  {
    id: 1,
    title: 'Smart Library Management System',
    slug: 'smart-library-management-system',
    shortDesc: 'A comprehensive library management system with RFID integration and mobile app.',
    description: 'A comprehensive library management system with RFID integration and mobile app. This system provides automated book tracking, user management, and real-time inventory monitoring. It includes features like automated check-in/check-out, overdue notifications, and detailed analytics for library administrators.',
    category: 'Web Application',
    technology: ['React', 'Node.js', 'MongoDB', 'Express', 'RFID', 'Mobile App'],
    status: 'completed',
    progress: 100,
    grade: 92,
    facultyGuide: 'Dr. Sarah Johnson',
    members: ['John Doe', 'Jane Smith', 'Mike Wilson'],
    githubUrl: 'https://github.com/example/library-management',
    githubRepo: 'example/library-management',
    stars: 45,
    forks: 12,
    watchers: 8,
    lastUpdated: '2024-01-15',
    topics: ['library', 'management', 'rfid', 'mobile', 'automation'],
    isPublic: true,
    author: 'John Doe',
    ownerName: 'John Doe',
    createdAt: '2023-09-01',
    updatedAt: '2024-01-15',
    coverUrl: null,
    tags: ['library', 'management', 'rfid', 'mobile', 'automation']
  },
  {
    id: 2,
    title: 'AI-Powered Student Performance Predictor',
    slug: 'ai-powered-student-performance-predictor',
    shortDesc: 'Machine learning model to predict student academic performance using various factors.',
    description: 'Machine learning model to predict student academic performance using various factors including attendance, assignment scores, and engagement metrics. The system uses advanced algorithms to provide early intervention recommendations for at-risk students.',
    category: 'Machine Learning',
    technology: ['Python', 'TensorFlow', 'Scikit-learn', 'Pandas', 'NumPy', 'Jupyter'],
    status: 'in-progress',
    progress: 75,
    facultyGuide: 'Dr. Lisa Brown',
    members: ['Alice Johnson', 'Bob Smith'],
    githubUrl: 'https://github.com/example/student-predictor',
    githubRepo: 'example/student-predictor',
    stars: 23,
    forks: 5,
    watchers: 12,
    lastUpdated: '2024-01-20',
    topics: ['ai', 'machine-learning', 'education', 'prediction', 'analytics'],
    isPublic: true,
    author: 'Alice Johnson',
    ownerName: 'Alice Johnson',
    createdAt: '2023-10-15',
    updatedAt: '2024-01-20',
    coverUrl: null,
    tags: ['ai', 'machine-learning', 'education', 'prediction', 'analytics']
  },
  {
    id: 3,
    title: 'IoT-Based Smart Campus Monitoring',
    slug: 'iot-based-smart-campus-monitoring',
    shortDesc: 'Internet of Things system for monitoring campus infrastructure and environment.',
    description: 'Internet of Things system for monitoring campus infrastructure and environment. The system includes sensors for temperature, humidity, air quality, and energy consumption monitoring with real-time alerts and historical data analysis.',
    category: 'IoT',
    technology: ['Arduino', 'Raspberry Pi', 'Python', 'MQTT', 'Sensors', 'Dashboard'],
    status: 'completed',
    progress: 100,
    grade: 88,
    facultyGuide: 'Prof. Michael Chen',
    members: ['Charlie Davis', 'Diana Wilson'],
    githubUrl: 'https://github.com/example/smart-campus',
    githubRepo: 'example/smart-campus',
    stars: 67,
    forks: 18,
    watchers: 15,
    lastUpdated: '2024-01-10',
    topics: ['iot', 'sensors', 'monitoring', 'campus', 'environment'],
    isPublic: true,
    author: 'Charlie Davis',
    ownerName: 'Charlie Davis',
    createdAt: '2023-08-20',
    updatedAt: '2024-01-10',
    coverUrl: null,
    tags: ['iot', 'sensors', 'monitoring', 'campus', 'environment']
  }
]

export async function GET(
  request: NextRequest,
  { params }: { params: { slug: string } }
) {
  try {
    const { slug } = params
    
    // Find project by ID (slug is now the ID)
    const projectId = parseInt(slug)
    const project = mockProjects.find(p => p.id === projectId)
    
    if (!project) {
      return NextResponse.json(
        { error: 'Project not found' },
        { status: 404 }
      )
    }
    
    return NextResponse.json(project)
  } catch (error) {
    console.error('Error fetching project:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}