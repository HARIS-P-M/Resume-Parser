
import React from 'react';
import { Button } from "@/components/ui/button";
import { Link } from 'react-router-dom';
import { Menu } from 'lucide-react';
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet";

const Navbar = () => {
  return (
    <nav className="w-full bg-white sticky top-0 z-50 shadow-sm">
      <div className="container mx-auto px-4 py-3 flex items-center justify-between">
        <Link to="/" className="flex items-center">
          <span className="text-xl font-bold text-resume-blue-600">Resume<span className="text-resume-blue-800">Revolution</span></span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center space-x-8">
          <Link to="/" className="text-resume-blue-800 hover:text-resume-blue-600 transition-colors">
            Home
          </Link>
          <Link to="/features" className="text-resume-blue-800 hover:text-resume-blue-600 transition-colors">
            Features
          </Link>
          <Link to="/pricing" className="text-resume-blue-800 hover:text-resume-blue-600 transition-colors">
            Pricing
          </Link>
          <Link to="/dashboard" className="text-resume-blue-800 hover:text-resume-blue-600 transition-colors">
            Dashboard
          </Link>
        </div>

        <div className="hidden md:flex items-center space-x-4">
          <Button variant="ghost" className="text-resume-blue-800">
            Login
          </Button>
          <Button className="bg-resume-blue-600 hover:bg-resume-blue-700">
            Get Started
          </Button>
        </div>

        {/* Mobile Navigation */}
        <Sheet>
          <SheetTrigger asChild className="md:hidden">
            <Button variant="ghost" size="icon">
              <Menu className="h-6 w-6" />
            </Button>
          </SheetTrigger>
          <SheetContent>
            <div className="flex flex-col space-y-4 mt-8">
              <Link to="/" className="text-resume-blue-800 hover:text-resume-blue-600 transition-colors text-lg">
                Home
              </Link>
              <Link to="/features" className="text-resume-blue-800 hover:text-resume-blue-600 transition-colors text-lg">
                Features
              </Link>
              <Link to="/pricing" className="text-resume-blue-800 hover:text-resume-blue-600 transition-colors text-lg">
                Pricing
              </Link>
              <Link to="/dashboard" className="text-resume-blue-800 hover:text-resume-blue-600 transition-colors text-lg">
                Dashboard
              </Link>
              <div className="pt-4 border-t">
                <Button className="w-full justify-center" variant="outline">Login</Button>
                <Button className="w-full justify-center mt-2 bg-resume-blue-600 hover:bg-resume-blue-700">Get Started</Button>
              </div>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </nav>
  );
};

export default Navbar;
