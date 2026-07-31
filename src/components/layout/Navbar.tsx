
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Search, Menu, X, BookOpen, Film, Trophy, Home } from 'lucide-react';
import { 
  Sheet,
  SheetContent,
  SheetTrigger
} from '@/components/ui/sheet';

const Navbar = () => {
  const [searchOpen, setSearchOpen] = useState(false);
  
  return (
    <header className="sticky top-0 z-50 w-full bg-dark-400/95 backdrop-blur-sm border-b border-dark-200">
      <div className="container flex h-16 items-center justify-between">
        <div className="flex items-center gap-2">
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="md:hidden">
                <Menu className="h-5 w-5" />
                <span className="sr-only">Toggle menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="bg-dark-400 border-r border-dark-200">
              <div className="flex flex-col gap-8 mt-8">
                <Link to="/" className="flex items-center gap-2 font-bold text-xl">
                  <span className="asverse-gradient-text">ASVerse</span>
                </Link>
                <nav className="flex flex-col gap-4">
                  <Link to="/" className="flex items-center gap-2 text-foreground/80 hover:text-foreground transition">
                    <Home className="h-5 w-5" />
                    <span>Home</span>
                  </Link>
                  <Link to="/education" className="flex items-center gap-2 text-foreground/80 hover:text-foreground transition">
                    <BookOpen className="h-5 w-5" />
                    <span>Education</span>
                  </Link>
                  <Link to="/entertainment" className="flex items-center gap-2 text-foreground/80 hover:text-foreground transition">
                    <Film className="h-5 w-5" />
                    <span>Entertainment</span>
                  </Link>
                  <Link to="/sports" className="flex items-center gap-2 text-foreground/80 hover:text-foreground transition">
                    <Trophy className="h-5 w-5" />
                    <span>Sports</span>
                  </Link>
                </nav>
              </div>
            </SheetContent>
          </Sheet>
          <Link to="/" className="flex items-center gap-2 font-bold text-xl">
            <span className="asverse-gradient-text">ASVerse</span>
          </Link>
        </div>
        
        <nav className="hidden md:flex items-center gap-6">
          <Link to="/" className="text-foreground/80 hover:text-foreground transition">
            Home
          </Link>
          <Link to="/education" className="text-foreground/80 hover:text-foreground transition">
            Education
          </Link>
          <Link to="/entertainment" className="text-foreground/80 hover:text-foreground transition">
            Entertainment
          </Link>
          <Link to="/sports" className="text-foreground/80 hover:text-foreground transition">
            Sports
          </Link>
        </nav>
        
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" onClick={() => setSearchOpen(!searchOpen)}>
            <Search className="h-5 w-5" />
            <span className="sr-only">Search</span>
          </Button>
          
          <div className="hidden md:flex items-center gap-2">
            <Link to="/login">
              <Button variant="ghost">Sign In</Button>
            </Link>
            <Link to="/register">
              <Button className="bg-asverse-600 hover:bg-asverse-700">Sign Up</Button>
            </Link>
          </div>
          
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="md:hidden">
                <Menu className="h-5 w-5" />
                <span className="sr-only">Toggle menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="bg-dark-400 border-l border-dark-200">
              <div className="flex flex-col gap-4 mt-8">
                <Link to="/login" className="w-full">
                  <Button variant="outline" className="w-full">Sign In</Button>
                </Link>
                <Link to="/register" className="w-full">
                  <Button className="w-full bg-asverse-600 hover:bg-asverse-700">Sign Up</Button>
                </Link>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
      
      {searchOpen && (
        <div className="absolute inset-x-0 top-16 bg-dark-300 p-4 border-b border-dark-200 animate-fade-in">
          <div className="container">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <input
                type="search"
                placeholder="Search across all content..."
                className="w-full bg-dark-200 border-none rounded-md py-2 pl-10 pr-4 text-foreground focus:outline-none focus:ring-2 focus:ring-asverse-500"
                autoFocus
              />
              <Button 
                variant="ghost" 
                size="icon" 
                className="absolute right-2 top-1/2 -translate-y-1/2"
                onClick={() => setSearchOpen(false)}
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
