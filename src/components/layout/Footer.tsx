
import { Link } from 'react-router-dom';
import { Facebook, Twitter, Instagram, Youtube, Mail } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="bg-dark-500 text-foreground/80 py-12 border-t border-dark-300">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <Link to="/" className="flex items-center gap-2 font-bold text-xl mb-4">
              <span className="asverse-gradient-text">ASVerse</span>
            </Link>
            <p className="mb-4">
              A unified platform for learning & leisure, bringing together Education, Entertainment, Sports, and Movies.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="hover:text-asverse-400 transition">
                <Facebook className="h-5 w-5" />
                <span className="sr-only">Facebook</span>
              </a>
              <a href="#" className="hover:text-asverse-400 transition">
                <Twitter className="h-5 w-5" />
                <span className="sr-only">Twitter</span>
              </a>
              <a href="#" className="hover:text-asverse-400 transition">
                <Instagram className="h-5 w-5" />
                <span className="sr-only">Instagram</span>
              </a>
              <a href="#" className="hover:text-asverse-400 transition">
                <Youtube className="h-5 w-5" />
                <span className="sr-only">YouTube</span>
              </a>
            </div>
          </div>
          
          <div>
            <h3 className="font-semibold text-foreground mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="hover:text-asverse-400 transition">Home</Link>
              </li>
              <li>
                <Link to="/education" className="hover:text-asverse-400 transition">Education</Link>
              </li>
              <li>
                <Link to="/entertainment" className="hover:text-asverse-400 transition">Entertainment</Link>
              </li>
              <li>
                <Link to="/sports" className="hover:text-asverse-400 transition">Sports</Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-asverse-400 transition">About Us</Link>
              </li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-semibold text-foreground mb-4">Support</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/faq" className="hover:text-asverse-400 transition">FAQ</Link>
              </li>
              <li>
                <Link to="/help" className="hover:text-asverse-400 transition">Help Center</Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-asverse-400 transition">Contact Us</Link>
              </li>
              <li>
                <Link to="/terms" className="hover:text-asverse-400 transition">Terms of Service</Link>
              </li>
              <li>
                <Link to="/privacy" className="hover:text-asverse-400 transition">Privacy Policy</Link>
              </li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-semibold text-foreground mb-4">Subscribe</h3>
            <p className="mb-4">
              Subscribe to our newsletter and stay updated on new courses, movies, and sports events.
            </p>
            <div className="flex">
              <input
                type="email"
                placeholder="Your email address"
                className="rounded-l-md bg-dark-300 border-dark-200 px-4 py-2 focus:outline-none focus:border-asverse-500 flex-grow"
              />
              <button className="bg-asverse-600 hover:bg-asverse-700 text-white px-4 py-2 rounded-r-md">
                <Mail className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
        
        <div className="border-t border-dark-300 mt-8 pt-8 text-center">
          <p>&copy; {currentYear} ASVerse. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
