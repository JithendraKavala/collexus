import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { 
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { GraduationCap, ChevronDown } from 'lucide-react'

export default function Header() {
  return (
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
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="flex items-center space-x-1">
                <span>Departments</span>
                <ChevronDown className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start" className="w-56">
              <DropdownMenuItem asChild>
                <Link href="/departments" className="cursor-pointer">All Departments</Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link href="/departments/computer-science-engineering" className="cursor-pointer">Computer Science & Engineering</Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link href="/departments/electronics-communication-engineering" className="cursor-pointer">Electronics & Communication</Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link href="/departments/electrical-electronics-engineering" className="cursor-pointer">Electrical & Electronics</Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link href="/departments/mechanical-engineering" className="cursor-pointer">Mechanical Engineering</Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link href="/departments/civil-engineering" className="cursor-pointer">Civil Engineering</Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link href="/departments/information-technology" className="cursor-pointer">Information Technology</Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link href="/departments/mba" className="cursor-pointer">MBA</Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link href="/departments/mca" className="cursor-pointer">MCA</Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link href="/departments/basic-sciences-humanities" className="cursor-pointer">Basic Sciences & Humanities</Link>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
          <Button variant="ghost" asChild>
            <Link href="/events">Events</Link>
          </Button>
          <Button variant="ghost" asChild>
            <Link href="/projects">Projects</Link>
          </Button>
          <Button variant="ghost" asChild>
            <Link href="/publications">Publications</Link>
          </Button>
          <Button variant="ghost" asChild>
            <Link href="/placements">Placements</Link>
          </Button>
          <Button variant="ghost" asChild>
            <Link href="/about">About</Link>
          </Button>
          <Button variant="ghost" asChild>
            <Link href="/contact">Contact</Link>
          </Button>
        </nav>
        <div className="flex items-center space-x-4">
          <Button variant="outline" asChild>
            <Link href="/auth/login">College Portal</Link>
          </Button>
        </div>
      </div>
    </header>
  )
}
