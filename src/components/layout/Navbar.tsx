import React from 'react';
import { Button } from "@/components/ui/button";
import { Menu } from 'lucide-react';
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Link as ScrollLink, animateScroll as scroll } from 'react-scroll';
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav className="w-full bg-white sticky top-0 z-50 shadow-sm">
      <div className="container mx-auto px-4 py-3 flex items-center justify-between">
        {/* Logo (clicking logo also scrolls to top) */}
        <div className="flex items-center cursor-pointer" onClick={() => scroll.scrollToTop()}>
          <span className="text-xl font-bold text-resume-blue-600">
            Resume<span className="text-resume-blue-800">Revolution</span>
          </span>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center space-x-8">
          <ScrollLink
            to="top"
            smooth={true}
            duration={500}
            offset={-80}
            className="cursor-pointer text-resume-blue-800 hover:text-resume-blue-600 transition-colors"
            onClick={() => scroll.scrollToTop()}
          >
            Home
          </ScrollLink>
          <ScrollLink
            to="features"
            smooth={true}
            duration={500}
            offset={-80}
            className="cursor-pointer text-resume-blue-800 hover:text-resume-blue-600 transition-colors"
          >
            Features
          </ScrollLink>
          <Link to="/hr" className="text-resume-blue-800 hover:text-resume-blue-600 transition-colors">
            HR Portal
          </Link>
        </div>

        {/* Desktop Button */}
        <div className="hidden md:flex items-center space-x-4">
          <Link to="/dashboard">
            <Button className="bg-resume-blue-600 hover:bg-resume-blue-700">
              Get Started
            </Button>
          </Link>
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
              <ScrollLink
                to="top"
                smooth={true}
                duration={500}
                offset={-80}
                onClick={() => scroll.scrollToTop()}
                className="cursor-pointer text-resume-blue-800 hover:text-resume-blue-600 transition-colors text-lg"
              >
                Home
              </ScrollLink>
              <ScrollLink
                to="features"
                smooth={true}
                duration={500}
                offset={-80}
                className="cursor-pointer text-resume-blue-800 hover:text-resume-blue-600 transition-colors text-lg"
              >
                Features
              </ScrollLink>
              <div className="pt-4 border-t">
                <Link to="/dashboard">
                  <Button className="w-full justify-center mt-2 bg-resume-blue-600 hover:bg-resume-blue-700">
                    Get Started
                  </Button>
                </Link>
              </div>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </nav>
  );
};

export default Navbar;
