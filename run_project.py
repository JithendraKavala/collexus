#!/usr/bin/env python3
"""
Collexus Project Runner Script (Python Version)
Alternative to the shell script for running the entire project
"""

import os
import sys
import time
import signal
import subprocess
import threading
from pathlib import Path
from typing import Optional, Dict, Any

# Colors for output
class Colors:
    RED = '\033[0;31m'
    GREEN = '\033[0;32m'
    YELLOW = '\033[1;33m'
    BLUE = '\033[0;34m'
    NC = '\033[0m'  # No Color

class CollexusRunner:
    def __init__(self):
        self.project_root = Path(__file__).parent.absolute()
        self.backend_dir = self.project_root / "backend"
        self.frontend_dir = self.project_root / "frontend"
        
        # Ports
        self.backend_port = 8080
        self.frontend_port = 3000
        
        # Log files
        self.backend_log = self.project_root / "backend.log"
        self.frontend_log = self.project_root / "frontend.log"
        
        # PID files
        self.backend_pid = self.project_root / "backend.pid"
        self.frontend_pid = self.project_root / "frontend.pid"
        
        # Process references
        self.backend_process: Optional[subprocess.Popen] = None
        self.frontend_process: Optional[subprocess.Popen] = None
        
        # Setup signal handlers
        signal.signal(signal.SIGINT, self._signal_handler)
        signal.signal(signal.SIGTERM, self._signal_handler)

    def _signal_handler(self, signum, frame):
        """Handle shutdown signals"""
        print(f"\n{Colors.YELLOW}Received signal {signum}, shutting down...{Colors.NC}")
        self.stop_services()
        sys.exit(0)

    def print_status(self, message: str):
        """Print status message"""
        print(f"{Colors.BLUE}[INFO]{Colors.NC} {message}")

    def print_success(self, message: str):
        """Print success message"""
        print(f"{Colors.GREEN}[SUCCESS]{Colors.NC} {message}")

    def print_warning(self, message: str):
        """Print warning message"""
        print(f"{Colors.YELLOW}[WARNING]{Colors.NC} {message}")

    def print_error(self, message: str):
        """Print error message"""
        print(f"{Colors.RED}[ERROR]{Colors.NC} {message}")

    def check_dependencies(self) -> bool:
        """Check if all required dependencies are available"""
        self.print_status("Checking dependencies...")
        
        dependencies = {
            'java': 'Java Runtime',
            'mvn': 'Maven',
            'node': 'Node.js',
            'npm': 'npm'
        }
        
        missing = []
        for cmd, name in dependencies.items():
            if not self._command_exists(cmd):
                missing.append(name)
        
        if missing:
            self.print_error(f"Missing dependencies: {', '.join(missing)}")
            return False
        
        self.print_success("All dependencies are available")
        return True

    def _command_exists(self, command: str) -> bool:
        """Check if a command exists in PATH"""
        return subprocess.run(['which', command], capture_output=True).returncode == 0

    def check_postgresql(self) -> bool:
        """Check PostgreSQL status and start if needed"""
        self.print_status("Checking PostgreSQL status...")
        
        try:
            result = subprocess.run(['sudo', 'systemctl', 'is-active', 'postgresql'], 
                                  capture_output=True, text=True)
            if result.returncode == 0:
                self.print_success("PostgreSQL is running")
                return True
            else:
                self.print_warning("PostgreSQL is not running. Attempting to start...")
                result = subprocess.run(['sudo', 'systemctl', 'start', 'postgresql'], 
                                      capture_output=True, text=True)
                if result.returncode == 0:
                    self.print_success("PostgreSQL started successfully")
                    return True
                else:
                    self.print_error("Failed to start PostgreSQL. Please start it manually.")
                    return False
        except Exception as e:
            self.print_warning(f"Could not check PostgreSQL status: {e}")
            return True  # Continue anyway

    def setup_database(self) -> bool:
        """Setup database if it doesn't exist"""
        self.print_status("Setting up database...")
        
        try:
            # Check if database exists
            result = subprocess.run(['sudo', '-u', 'postgres', 'psql', '-lqt'], 
                                  capture_output=True, text=True)
            if 'collexus' in result.stdout:
                self.print_success("Database 'collexus' already exists")
                return True
            else:
                self.print_status("Creating database 'collexus'...")
                result = subprocess.run(['sudo', '-u', 'postgres', 'createdb', 'collexus'], 
                                      capture_output=True, text=True)
                if result.returncode == 0:
                    self.print_success("Database 'collexus' created successfully")
                    return True
                else:
                    self.print_error("Failed to create database 'collexus'")
                    return False
        except Exception as e:
            self.print_error(f"Database setup failed: {e}")
            return False

    def stop_services(self):
        """Stop all running services"""
        self.print_status("Stopping services...")
        
        # Stop backend
        if self.backend_process:
            try:
                self.backend_process.terminate()
                self.backend_process.wait(timeout=5)
            except subprocess.TimeoutExpired:
                self.backend_process.kill()
            self.backend_process = None
        
        # Stop frontend
        if self.frontend_process:
            try:
                self.frontend_process.terminate()
                self.frontend_process.wait(timeout=5)
            except subprocess.TimeoutExpired:
                self.frontend_process.kill()
            self.frontend_process = None
        
        # Clean up PID files
        for pid_file in [self.backend_pid, self.frontend_pid]:
            if pid_file.exists():
                pid_file.unlink()
        
        self.print_success("All services stopped")

    def wait_for_port(self, port: int, service_name: str, timeout: int = 60) -> bool:
        """Wait for a service to be ready on a port"""
        self.print_status(f"Waiting for {service_name} to be ready on port {port}...")
        
        start_time = time.time()
        while time.time() - start_time < timeout:
            try:
                result = subprocess.run(['lsof', '-Pi', f':{port}', '-sTCP:LISTEN'], 
                                      capture_output=True)
                if result.returncode == 0:
                    self.print_success(f"{service_name} is ready on port {port}!")
                    return True
            except Exception:
                pass
            
            print(".", end="", flush=True)
            time.sleep(2)
        
        print()  # New line after dots
        self.print_error(f"{service_name} failed to start on port {port} after {timeout} seconds")
        return False

    def start_backend(self) -> bool:
        """Start the backend service"""
        self.print_status("Starting backend service...")
        
        try:
            os.chdir(self.backend_dir)
            
            # Compile backend
            self.print_status("Compiling backend...")
            result = subprocess.run(['mvn', 'clean', 'compile'], 
                                  capture_output=True, text=True)
            if result.returncode != 0:
                self.print_error("Backend compilation failed")
                return False
            
            self.print_success("Backend compiled successfully")
            
            # Start Spring Boot
            self.print_status("Starting Spring Boot application...")
            
            # Open log file for writing
            with open(self.backend_log, 'w') as log_file:
                self.backend_process = subprocess.Popen(
                    ['mvn', 'spring-boot:run'],
                    stdout=log_file,
                    stderr=subprocess.STDOUT,
                    cwd=self.backend_dir
                )
            
            # Save PID
            with open(self.backend_pid, 'w') as f:
                f.write(str(self.backend_process.pid))
            
            self.print_status(f"Backend started with PID: {self.backend_process.pid}")
            
            # Wait for backend to be ready
            if self.wait_for_port(self.backend_port, "Backend"):
                self.print_success(f"Backend is running on http://localhost:{self.backend_port}")
                return True
            else:
                return False
                
        except Exception as e:
            self.print_error(f"Failed to start backend: {e}")
            return False

    def start_frontend(self) -> bool:
        """Start the frontend service"""
        self.print_status("Starting frontend service...")
        
        try:
            os.chdir(self.frontend_dir)
            
            # Install dependencies if needed
            if not (self.frontend_dir / "node_modules").exists():
                self.print_status("Installing frontend dependencies...")
                result = subprocess.run(['npm', 'install'], 
                                      capture_output=True, text=True)
                if result.returncode != 0:
                    self.print_error("Failed to install frontend dependencies")
                    return False
                self.print_success("Frontend dependencies installed")
            
            # Start Next.js
            self.print_status("Starting Next.js development server...")
            
            # Open log file for writing
            with open(self.frontend_log, 'w') as log_file:
                self.frontend_process = subprocess.Popen(
                    ['npm', 'run', 'dev'],
                    stdout=log_file,
                    stderr=subprocess.STDOUT,
                    cwd=self.frontend_dir
                )
            
            # Save PID
            with open(self.frontend_pid, 'w') as f:
                f.write(str(self.frontend_process.pid))
            
            self.print_status(f"Frontend started with PID: {self.frontend_process.pid}")
            
            # Wait for frontend to be ready
            if self.wait_for_port(self.frontend_port, "Frontend"):
                self.print_success(f"Frontend is running on http://localhost:{self.frontend_port}")
                return True
            else:
                return False
                
        except Exception as e:
            self.print_error(f"Failed to start frontend: {e}")
            return False

    def show_status(self):
        """Show current service status"""
        print(f"\n{Colors.BLUE}=== COLLEXUS PROJECT STATUS ==={Colors.NC}")
        
        # Backend status
        if self.backend_process and self.backend_process.poll() is None:
            print(f"{Colors.GREEN}✅ Backend{Colors.NC}: Running (PID: {self.backend_process.pid}) on http://localhost:{self.backend_port}")
        else:
            print(f"{Colors.RED}❌ Backend{Colors.NC}: Not running")
        
        # Frontend status
        if self.frontend_process and self.frontend_process.poll() is None:
            print(f"{Colors.GREEN}✅ Frontend{Colors.NC}: Running (PID: {self.frontend_process.pid}) on http://localhost:{self.frontend_port}")
        else:
            print(f"{Colors.RED}❌ Frontend{Colors.NC}: Not running")
        
        print()

    def show_logs(self, service: str):
        """Show logs for a specific service"""
        if service == "backend":
            if self.backend_log.exists():
                print(f"{Colors.BLUE}=== BACKEND LOGS ==={Colors.NC}")
                subprocess.run(['tail', '-f', str(self.backend_log)])
            else:
                self.print_error("Backend log file not found")
        elif service == "frontend":
            if self.frontend_log.exists():
                print(f"{Colors.BLUE}=== FRONTEND LOGS ==={Colors.NC}")
                subprocess.run(['tail', '-f', str(self.frontend_log)])
            else:
                self.print_error("Frontend log file not found")
        else:
            self.print_error("Usage: python run_project.py logs [backend|frontend]")

    def start_all(self) -> bool:
        """Start all services"""
        print(f"{Colors.BLUE}🚀 Starting Collexus Project...{Colors.NC}\n")
        
        if not self.check_dependencies():
            return False
        
        if not self.check_postgresql():
            return False
        
        if not self.setup_database():
            return False
        
        if not self.start_backend():
            return False
        
        if not self.start_frontend():
            return False
        
        print(f"\n{Colors.GREEN}🎉 Collexus Project is now running!{Colors.NC}")
        print(f"{Colors.BLUE}Frontend:{Colors.NC} http://localhost:{self.frontend_port}")
        print(f"{Colors.BLUE}Backend API:{Colors.NC} http://localhost:{self.backend_port}")
        print(f"{Colors.BLUE}Admin Login:{Colors.NC} admin@demo.edu / Admin@123")
        print(f"\n{Colors.YELLOW}Use 'python run_project.py stop' to stop all services{Colors.NC}")
        print(f"{Colors.YELLOW}Use 'python run_project.py status' to check service status{Colors.NC}")
        print(f"{Colors.YELLOW}Use 'python run_project.py logs [backend|frontend]' to view logs{Colors.NC}")
        
        return True

    def run(self):
        """Main entry point"""
        if len(sys.argv) < 2:
            command = "start"
        else:
            command = sys.argv[1]
        
        if command == "start":
            if self.start_all():
                # Keep the script running
                try:
                    while True:
                        time.sleep(1)
                        # Check if processes are still running
                        if (self.backend_process and self.backend_process.poll() is not None):
                            self.print_error("Backend process died unexpectedly")
                            break
                        if (self.frontend_process and self.frontend_process.poll() is not None):
                            self.print_error("Frontend process died unexpectedly")
                            break
                except KeyboardInterrupt:
                    pass
            else:
                sys.exit(1)
        
        elif command == "stop":
            self.stop_services()
            self.print_success("All services stopped")
        
        elif command == "restart":
            self.stop_services()
            time.sleep(2)
            self.start_all()
        
        elif command == "status":
            self.show_status()
        
        elif command == "logs":
            if len(sys.argv) < 3:
                self.print_error("Usage: python run_project.py logs [backend|frontend]")
                sys.exit(1)
            self.show_logs(sys.argv[2])
        
        elif command == "help" or command == "-h" or command == "--help":
            self.show_help()
        
        else:
            self.print_error(f"Unknown command: {command}")
            self.show_help()
            sys.exit(1)

    def show_help(self):
        """Show help message"""
        print(f"{Colors.BLUE}Collexus Project Runner Script (Python){Colors.NC}")
        print("\nUsage: python run_project.py [command]")
        print("\nCommands:")
        print("  start     Start all services (default)")
        print("  stop      Stop all services")
        print("  restart   Restart all services")
        print("  status    Show service status")
        print("  logs      Show service logs (backend|frontend)")
        print("  help      Show this help message")
        print("\nExamples:")
        print("  python run_project.py              # Start all services")
        print("  python run_project.py stop         # Stop all services")
        print("  python run_project.py logs backend # Show backend logs")
        print("  python run_project.py status       # Show service status")

if __name__ == "__main__":
    runner = CollexusRunner()
    runner.run()


