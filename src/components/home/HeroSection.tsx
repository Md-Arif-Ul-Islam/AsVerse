
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';

const HeroSection = () => {
  return (
    <section className="relative pb-8 pt-16 md:pt-24 lg:pt-32">
      <div className="absolute inset-0 bg-gradient-to-b from-dark-500 to-dark-400 z-0" />
      <div className="absolute inset-x-0 top-0 h-40 bg-grid-white/5 z-0" />
      <div className="absolute left-0 right-0 top-1/2 -z-10 -translate-y-1/2 transform-gpu overflow-hidden blur-3xl">
        <div className="aspect-[1155/678] w-[72.1875rem] bg-gradient-to-tr from-asverse-800 to-asverse-400 opacity-30" />
      </div>
      
      <div className="container relative z-10">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-8">
          <div className="flex flex-col justify-center space-y-4 text-center lg:text-left">
            <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl">
              Explore <span className="asverse-gradient-text">ASVerse</span> - Your Unified Digital Experience
            </h1>
            <p className="mx-auto max-w-[600px] text-muted-foreground lg:mx-0 text-lg">
              One platform for all your needs - Education, Entertainment, Sports, and Movies. Join us today and unlock a world of possibilities.
            </p>
            <div className="mx-auto flex flex-col gap-3 min-[400px]:flex-row lg:mx-0">
              <Link to="/register">
                <Button size="lg" className="bg-asverse-600 hover:bg-asverse-700">
                  Get Started
                </Button>
              </Link>
              <Link to="/about">
                <Button size="lg" variant="outline">
                  Learn More
                </Button>
              </Link>
            </div>
          </div>
          <div className="flex items-center justify-center lg:justify-end">
            <div className="w-full max-w-[500px] overflow-hidden rounded-lg border border-dark-200">
              <div className="grid grid-cols-2 gap-0.5">
                <div className="h-48 overflow-hidden bg-dark-300">
                  <img 
                    src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&h=500&q=80" 
                    alt="Education" 
                    className="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
                  />
                </div>
                <div className="h-48 overflow-hidden bg-dark-300">
                  <img 
                    src="https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&h=500&q=80" 
                    alt="Entertainment" 
                    className="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
                  />
                </div>
                <div className="h-48 overflow-hidden bg-dark-300">
                  <img 
                    src="https://images.unsplash.com/photo-1574629810360-7efbbe195018?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&h=500&q=80" 
                    alt="Sports" 
                    className="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
                  />
                </div>
                <div className="h-48 overflow-hidden bg-dark-300">
                  <img 
                    src="https://images.unsplash.com/photo-1595769816263-9b910be24d5f?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&h=500&q=80" 
                    alt="Movies" 
                    className="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
