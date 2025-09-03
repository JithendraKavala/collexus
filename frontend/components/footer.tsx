import Link from 'next/link'

export default function Footer() {
  return (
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
  )
}















