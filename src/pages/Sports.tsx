
import { useState, useMemo } from 'react';
import { Trophy, Search, X, Radio } from 'lucide-react';
import Layout from '@/components/layout/Layout';
import SportCard from '@/components/sports/SportCard';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';

const sportTypes = ['All', 'Football', 'Cricket', 'Basketball', 'Tennis', 'Formula 1', 'Badminton', 'Hockey'];

const allSports = [
  { id: 1, title: 'UEFA Champions League Final', type: 'Football', image: 'https://images.unsplash.com/photo-1522778119026-d647f0596c20?auto=format&fit=crop&w=800&h=450&q=80', date: 'June 10, 2024', location: 'London, UK', isLive: true },
  { id: 2, title: 'T20 World Cup: India vs Australia', type: 'Cricket', image: 'https://images.unsplash.com/photo-1531415074968-036ba1b575da?auto=format&fit=crop&w=800&h=450&q=80', date: 'July 15, 2024', location: 'Melbourne, Australia', isLive: false },
  { id: 3, title: 'NBA Finals Game 7', type: 'Basketball', image: 'https://images.unsplash.com/photo-1546519638-68e109498ffc?auto=format&fit=crop&w=800&h=450&q=80', date: 'May 28, 2024', location: 'Los Angeles, USA', isLive: true },
  { id: 4, title: "Wimbledon: Men's Final", type: 'Tennis', image: 'https://images.unsplash.com/photo-1594470117722-de4b9a02ebed?auto=format&fit=crop&w=800&h=450&q=80', date: 'July 5, 2024', location: 'London, UK', isLive: false },
  { id: 5, title: 'Monaco Grand Prix 2024', type: 'Formula 1', image: 'https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?auto=format&fit=crop&w=800&h=450&q=80', date: 'May 26, 2024', location: 'Monaco', isLive: false },
  { id: 6, title: 'BWF World Championships', type: 'Badminton', image: 'https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?auto=format&fit=crop&w=800&h=450&q=80', date: 'August 19, 2024', location: 'Copenhagen, Denmark', isLive: false },
  { id: 7, title: 'Premier League: Manchester City vs Arsenal', type: 'Football', image: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&w=800&h=450&q=80', date: 'July 30, 2024', location: 'Manchester, UK', isLive: true },
  { id: 8, title: 'IPL 2024 Final: CSK vs MI', type: 'Cricket', image: 'https://images.unsplash.com/photo-1624526267942-ab0ff8a3e972?auto=format&fit=crop&w=800&h=450&q=80', date: 'June 5, 2024', location: 'Ahmedabad, India', isLive: false },
  { id: 9, title: 'French Open: Womens Final', type: 'Tennis', image: 'https://images.unsplash.com/photo-1595435934249-5df7ed86e1c0?auto=format&fit=crop&w=800&h=450&q=80', date: 'June 8, 2024', location: 'Paris, France', isLive: false },
  { id: 10, title: 'British Grand Prix 2024', type: 'Formula 1', image: 'https://images.unsplash.com/photo-1541348263662-e068662d82af?auto=format&fit=crop&w=800&h=450&q=80', date: 'July 7, 2024', location: 'Silverstone, UK', isLive: false },
  { id: 11, title: 'FIH Hockey World Cup', type: 'Hockey', image: 'https://images.unsplash.com/photo-1535131749006-b7f58c99034b?auto=format&fit=crop&w=800&h=450&q=80', date: 'August 12, 2024', location: 'New Delhi, India', isLive: false },
  { id: 12, title: 'EuroBasket 2024 Final', type: 'Basketball', image: 'https://images.unsplash.com/photo-1504450758481-7338eba7524a?auto=format&fit=crop&w=800&h=450&q=80', date: 'September 15, 2024', location: 'Berlin, Germany', isLive: false },
];

const liveEvents = allSports.filter((s) => s.isLive);

const Sports = () => {
  const [search, setSearch] = useState('');
  const [activeSport, setActiveSport] = useState('All');
  const [visibleCount, setVisibleCount] = useState(8);

  const filtered = useMemo(() => {
    return allSports.filter((s) => {
      const matchSearch = s.title.toLowerCase().includes(search.toLowerCase()) || s.location.toLowerCase().includes(search.toLowerCase());
      const matchType = activeSport === 'All' || s.type === activeSport;
      return matchSearch && matchType;
    });
  }, [search, activeSport]);

  const visible = filtered.slice(0, visibleCount);

  return (
    <Layout>
      {/* Hero */}
      <section className="relative py-16 md:py-24 bg-gradient-to-b from-dark-500 to-dark-400 overflow-hidden">
        <div className="absolute inset-0 bg-grid-white/5 z-0" />
        <div className="absolute -top-20 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-emerald-600/20 blur-3xl rounded-full" />
        <div className="container relative z-10 text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Trophy className="h-8 w-8 text-asverse-400" />
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight">
              <span className="asverse-gradient-text">Sports</span> Hub
            </h1>
          </div>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto mb-8">
            Live scores, live streams, and upcoming events — all your favorite sports in one place.
          </p>
          <div className="relative max-w-xl mx-auto">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Search events, teams, locations..."
              value={search}
              onChange={(e) => { setSearch(e.target.value); setVisibleCount(8); }}
              className="pl-12 pr-4 py-3 h-12 bg-dark-300 border-dark-200 text-base rounded-xl focus:ring-2 focus:ring-asverse-500"
            />
            {search && (
              <Button variant="ghost" size="icon" className="absolute right-2 top-1/2 -translate-y-1/2" onClick={() => setSearch('')}>
                <X className="h-4 w-4" />
              </Button>
            )}
          </div>
        </div>
      </section>

      {/* Live Now Banner */}
      {liveEvents.length > 0 && !search && activeSport === 'All' && (
        <section className="py-8 bg-red-950/30 border-y border-red-900/40">
          <div className="container">
            <div className="flex items-center gap-2 mb-5">
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-500 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-red-600"></span>
              </span>
              <Radio className="h-5 w-5 text-red-400" />
              <h2 className="text-xl font-bold text-red-400">Live Now</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {liveEvents.map((event) => (
                <SportCard
                  key={event.id}
                  title={event.title}
                  type={event.type}
                  image={event.image}
                  date={event.date}
                  location={event.location}
                  isLive={event.isLive}
                />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Sport Type Filters */}
      <section className="sticky top-16 z-30 bg-dark-400/95 backdrop-blur-sm border-b border-dark-200 py-4">
        <div className="container">
          <div className="flex flex-wrap gap-2">
            {sportTypes.map((st) => (
              <Badge
                key={st}
                variant={activeSport === st ? 'default' : 'outline'}
                className={`cursor-pointer select-none px-3 py-1 ${activeSport === st ? 'bg-asverse-600 hover:bg-asverse-700 border-asverse-600' : 'bg-dark-300 border-dark-200 hover:bg-dark-200'}`}
                onClick={() => { setActiveSport(st); setVisibleCount(8); }}
              >
                {st}
              </Badge>
            ))}
          </div>
        </div>
      </section>

      {/* Events Grid */}
      <section className="py-12 md:py-16">
        <div className="container">
          <div className="flex items-center justify-between mb-6">
            <p className="text-muted-foreground text-sm">
              Showing <span className="text-foreground font-medium">{Math.min(visibleCount, filtered.length)}</span> of{' '}
              <span className="text-foreground font-medium">{filtered.length}</span> events
            </p>
          </div>

          {filtered.length === 0 ? (
            <div className="text-center py-24 text-muted-foreground">
              <Trophy className="h-12 w-12 mx-auto mb-4 opacity-30" />
              <p className="text-lg">No events found. Try different filters.</p>
              <Button variant="outline" className="mt-4" onClick={() => { setSearch(''); setActiveSport('All'); }}>
                Clear filters
              </Button>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {visible.map((event) => (
                  <SportCard
                    key={event.id}
                    title={event.title}
                    type={event.type}
                    image={event.image}
                    date={event.date}
                    location={event.location}
                    isLive={event.isLive}
                  />
                ))}
              </div>

              {visibleCount < filtered.length && (
                <div className="text-center mt-12">
                  <Button
                    variant="outline"
                    size="lg"
                    className="border-asverse-600 text-asverse-400 hover:bg-asverse-600 hover:text-white px-10"
                    onClick={() => setVisibleCount((v) => v + 8)}
                  >
                    Load More Events
                  </Button>
                </div>
              )}
            </>
          )}
        </div>
      </section>
    </Layout>
  );
};

export default Sports;
