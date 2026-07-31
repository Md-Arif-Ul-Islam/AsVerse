
import { BookOpen, Film, Trophy, Users, Globe, Star, Zap, Shield } from 'lucide-react';
import Layout from '@/components/layout/Layout';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';

const stats = [
  { label: 'Active Learners', value: '2.4M+', icon: Users },
  { label: 'Courses Available', value: '15,000+', icon: BookOpen },
  { label: 'Countries Reached', value: '150+', icon: Globe },
  { label: 'Expert Instructors', value: '3,500+', icon: Star },
];

const values = [
  { icon: Zap, title: 'All in One Place', description: 'Education, entertainment, and sports — unified under one platform so you never have to switch apps.' },
  { icon: Shield, title: 'Quality Guaranteed', description: 'Every course, movie, and sports event is curated and verified for the highest quality experience.' },
  { icon: Globe, title: 'Global Community', description: 'Join millions of learners, entertainment enthusiasts, and sports fans from over 150 countries.' },
  { icon: Star, title: 'Expert Instructors', description: 'Learn from the best in their fields — industry professionals, academics, and world champions.' },
];

const team = [
  { name: 'Arif Islam', role: 'CEO & Co-Founder', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&h=200&q=80' },
  { name: 'Sarah Chen', role: 'Head of Education', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=200&h=200&q=80' },
  { name: 'Marcus Johnson', role: 'Head of Entertainment', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&h=200&q=80' },
  { name: 'Priya Patel', role: 'Head of Sports', avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&h=200&q=80' },
];

const About = () => {
  return (
    <Layout>
      {/* Hero */}
      <section className="relative py-20 md:py-32 bg-gradient-to-b from-dark-500 to-dark-400 overflow-hidden text-center">
        <div className="absolute inset-0 bg-grid-white/5 z-0" />
        <div className="absolute -top-20 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-asverse-700/20 blur-3xl rounded-full" />
        <div className="container relative z-10">
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">
            About <span className="asverse-gradient-text">ASVerse</span>
          </h1>
          <p className="text-muted-foreground text-lg md:text-xl max-w-3xl mx-auto leading-relaxed">
            ASVerse is a unified digital universe bringing together the best of Education, Entertainment, and Sports.
            Our mission is to empower people to learn, grow, and enjoy — all in one seamless experience.
          </p>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-dark-400 border-y border-dark-200">
        <div className="container">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map(({ label, value, icon: Icon }) => (
              <div key={label} className="text-center">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-asverse-600/20 mb-4">
                  <Icon className="h-6 w-6 text-asverse-400" />
                </div>
                <p className="text-3xl font-bold asverse-gradient-text">{value}</p>
                <p className="text-muted-foreground mt-1">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="py-16 md:py-24">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Our <span className="asverse-gradient-text">Mission</span>
              </h2>
              <p className="text-muted-foreground text-lg leading-relaxed mb-6">
                We believe that learning, entertainment, and sports are not separate pursuits — they are all part of a rich, fulfilling life.
                ASVerse brings them together in one beautiful, intuitive platform.
              </p>
              <p className="text-muted-foreground text-lg leading-relaxed mb-8">
                Whether you're picking up a new skill, catching the latest blockbuster, or following your team's journey to the championship, ASVerse is your home.
              </p>
              <Link to="/register">
                <Button size="lg" className="bg-asverse-600 hover:bg-asverse-700">
                  Join ASVerse Today
                </Button>
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="aspect-square overflow-hidden rounded-2xl">
                  <img src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=400&h=400&q=80" alt="Education" className="h-full w-full object-cover" />
                </div>
                <div className="aspect-square overflow-hidden rounded-2xl">
                  <img src="https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=400&h=400&q=80" alt="Sports" className="h-full w-full object-cover" />
                </div>
              </div>
              <div className="space-y-4 mt-8">
                <div className="aspect-square overflow-hidden rounded-2xl">
                  <img src="https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=400&h=400&q=80" alt="Entertainment" className="h-full w-full object-cover" />
                </div>
                <div className="aspect-square overflow-hidden rounded-2xl">
                  <img src="https://images.unsplash.com/photo-1522778119026-d647f0596c20?auto=format&fit=crop&w=400&h=400&q=80" alt="Sports" className="h-full w-full object-cover" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 md:py-24 bg-dark-400">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              What Makes <span className="asverse-gradient-text">ASVerse</span> Special
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              We're built on a foundation of quality, accessibility, and community.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map(({ icon: Icon, title, description }) => (
              <div key={title} className="bg-dark-300 rounded-2xl p-6 border border-dark-200 hover:border-asverse-600/50 transition-colors">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-asverse-600/20 mb-4">
                  <Icon className="h-6 w-6 text-asverse-400" />
                </div>
                <h3 className="text-lg font-semibold mb-2">{title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-16 md:py-24">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Explore Our <span className="asverse-gradient-text">Universe</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { icon: BookOpen, title: 'Education', description: '15,000+ expert courses across every discipline.', route: '/education', color: 'from-blue-600/20 to-blue-900/10', border: 'hover:border-blue-500/50' },
              { icon: Film, title: 'Entertainment', description: 'Movies, TV Shows & Web Series from around the world.', route: '/entertainment', color: 'from-purple-600/20 to-purple-900/10', border: 'hover:border-purple-500/50' },
              { icon: Trophy, title: 'Sports', description: 'Live scores, streams, and upcoming events — never miss a game.', route: '/sports', color: 'from-emerald-600/20 to-emerald-900/10', border: 'hover:border-emerald-500/50' },
            ].map(({ icon: Icon, title, description, route, color, border }) => (
              <Link to={route} key={title} className={`block bg-gradient-to-br ${color} rounded-2xl p-8 border border-dark-200 ${border} transition-colors group`}>
                <Icon className="h-10 w-10 text-asverse-400 mb-4 group-hover:scale-110 transition-transform" />
                <h3 className="text-2xl font-bold mb-2">{title}</h3>
                <p className="text-muted-foreground">{description}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-16 md:py-24 bg-dark-400 border-t border-dark-200">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Meet the <span className="asverse-gradient-text">Team</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Passionate people building the future of unified digital experiences.
            </p>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map(({ name, role, avatar }) => (
              <div key={name} className="text-center">
                <div className="w-24 h-24 mx-auto rounded-full overflow-hidden border-2 border-asverse-600/50 mb-4">
                  <img src={avatar} alt={name} className="h-full w-full object-cover" />
                </div>
                <h3 className="font-semibold text-foreground">{name}</h3>
                <p className="text-sm text-muted-foreground">{role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-dark-500 to-dark-400" />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-[600px] h-[300px] bg-asverse-700/20 blur-3xl rounded-full" />
        </div>
        <div className="container relative z-10">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Ready to Join the <span className="asverse-gradient-text">Verse</span>?
          </h2>
          <p className="text-muted-foreground text-lg mb-8 max-w-xl mx-auto">
            Join 2.4 million+ members enjoying the ultimate unified digital experience.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link to="/register">
              <Button size="lg" className="bg-asverse-600 hover:bg-asverse-700 px-10">
                Get Started Free
              </Button>
            </Link>
            <Link to="/login">
              <Button size="lg" variant="outline" className="px-10">
                Sign In
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default About;
