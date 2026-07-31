
import { useState } from 'react';
import { Link } from 'react-router-dom';
import AuthLayout from '@/components/auth/AuthLayout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue 
} from '@/components/ui/select';
import { Loader2 } from 'lucide-react';

const Register = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      // Add registration logic here
    }, 1500);
  };
  
  return (
    <AuthLayout
      title="Create an account"
      description="Join ASVerse and unlock a world of learning and entertainment."
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="name">Full Name</Label>
          <Input
            id="name"
            type="text"
            placeholder="John Doe"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            className="bg-dark-300 border-dark-200"
          />
        </div>
        
        <div className="space-y-2">
          <Label htmlFor="email">Email</Label>
          <Input
            id="email"
            type="email"
            placeholder="your.email@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="bg-dark-300 border-dark-200"
          />
        </div>
        
        <div className="space-y-2">
          <Label htmlFor="password">Password</Label>
          <Input
            id="password"
            type="password"
            placeholder="Create a strong password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            className="bg-dark-300 border-dark-200"
          />
        </div>
        
        <div className="space-y-2">
          <Label htmlFor="role">I am a</Label>
          <Select onValueChange={setRole} value={role}>
            <SelectTrigger id="role" className="bg-dark-300 border-dark-200">
              <SelectValue placeholder="Select your role" />
            </SelectTrigger>
            <SelectContent className="bg-dark-300 border-dark-200">
              <SelectItem value="student">Student</SelectItem>
              <SelectItem value="instructor">Instructor</SelectItem>
              <SelectItem value="general">General User</SelectItem>
            </SelectContent>
          </Select>
        </div>
        
        <div className="text-sm text-muted-foreground">
          By creating an account, you agree to our{' '}
          <Link to="/terms" className="text-asverse-400 hover:text-asverse-300">
            Terms of Service
          </Link>{' '}
          and{' '}
          <Link to="/privacy" className="text-asverse-400 hover:text-asverse-300">
            Privacy Policy
          </Link>
          .
        </div>
        
        <Button 
          type="submit" 
          className="w-full bg-asverse-600 hover:bg-asverse-700"
          disabled={isLoading}
        >
          {isLoading ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Creating Account...
            </>
          ) : (
            'Sign Up'
          )}
        </Button>
        
        <div className="text-center mt-6">
          <p className="text-sm text-muted-foreground">
            Already have an account?{' '}
            <Link to="/login" className="text-asverse-400 hover:text-asverse-300">
              Sign in
            </Link>
          </p>
        </div>
      </form>
    </AuthLayout>
  );
};

export default Register;
