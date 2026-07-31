
import { useState, useMemo } from 'react';
import { Film, Search, X } from 'lucide-react';
import Layout from '@/components/layout/Layout';
import MovieCard from '@/components/entertainment/MovieCard';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';

const genres = ['All', 'Action', 'Sci-Fi', 'Drama', 'Thriller', 'Comedy', 'Horror', 'Romance', 'Animation'];

type Tab = 'movies' | 'tv' | 'webseries';

const allMovies = [
  { id: 1, title: 'Inception', poster: 'https://m.media-amazon.com/images/M/MV5BMjAxMzY3NjcxNF5BMl5BanBnXkFtZTcwNTI5OTM0Mw@@._V1_.jpg', year: 2010, duration: '2h 28m', genre: 'Sci-Fi', rating: 8.8, tab: 'movies' },
  { id: 2, title: 'The Dark Knight', poster: 'https://m.media-amazon.com/images/M/MV5BMTMxNTMwODM0NF5BMl5BanBnXkFtZTcwODAyMTk2Mw@@._V1_.jpg', year: 2008, duration: '2h 32m', genre: 'Action', rating: 9.0, tab: 'movies' },
  { id: 3, title: 'Interstellar', poster: 'https://m.media-amazon.com/images/M/MV5BZjdkOTU3MDktN2IxOS00OGEyLWFmMjktY2FiMmZkNWIyODZiXkEyXkFqcGdeQXVyMTMxODk2OTU@._V1_.jpg', year: 2014, duration: '2h 49m', genre: 'Sci-Fi', rating: 8.6, tab: 'movies' },
  { id: 4, title: 'The Avengers', poster: 'https://m.media-amazon.com/images/M/MV5BNDYxNjQyMjAtNTdiOS00NGYwLWFmNTAtNThmYjU5ZGI2YTI1XkEyXkFqcGdeQXVyMTMxODk2OTU@._V1_.jpg', year: 2012, duration: '2h 23m', genre: 'Action', rating: 8.0, tab: 'movies' },
  { id: 5, title: 'Parasite', poster: 'https://m.media-amazon.com/images/M/MV5BYWZjMjk3ZTItODQ2ZC00NTY5LWE0ZDYtZTI3MjcwN2Q5NTVkXkEyXkFqcGdeQXVyODk4OTc3MTY@._V1_.jpg', year: 2019, duration: '2h 12m', genre: 'Drama', rating: 8.5, tab: 'movies' },
  { id: 6, title: 'Oppenheimer', poster: 'https://m.media-amazon.com/images/M/MV5BMDBmYTZjNjUtN2M1MS00MTQ2LTk2ODgtNzc2M2QyZGE5NTVjXkEyXkFqcGdeQXVyNzAwMjU2MTY@._V1_.jpg', year: 2023, duration: '3h 0m', genre: 'Drama', rating: 8.9, tab: 'movies' },
  { id: 7, title: 'Get Out', poster: 'https://m.media-amazon.com/images/M/MV5BMjUxMDQwNjcyMl5BMl5BanBnXkFtZTgwNzcwMzc1MTI@._V1_.jpg', year: 2017, duration: '1h 44m', genre: 'Horror', rating: 7.7, tab: 'movies' },
  { id: 8, title: 'The Notebook', poster: 'https://m.media-amazon.com/images/M/MV5BODExMjk3NTY4MF5BMl5BanBnXkFtZTcwMzU3OTQ4Mw@@._V1_.jpg', year: 2004, duration: '2h 3m', genre: 'Romance', rating: 7.9, tab: 'movies' },
  { id: 9, title: 'Breaking Bad', poster: 'https://m.media-amazon.com/images/M/MV5BYmQ4YWMxYjUtNjZmYi00MDdmLWJjOTUtYjc2OGY3ZjdiMTU2XkEyXkFqcGdeQXVyMTMzNDExODE5._V1_.jpg', year: 2008, duration: '4 Seasons', genre: 'Drama', rating: 9.5, tab: 'tv' },
  { id: 10, title: 'Game of Thrones', poster: 'https://m.media-amazon.com/images/M/MV5BYTRiNDQwYzAtMzVlZS00NTI5LWJjYjUtMzkwNTUzMWMxZTllXkEyXkFqcGdeQXVyNDIzMzcwNjc@._V1_.jpg', year: 2011, duration: '8 Seasons', genre: 'Drama', rating: 9.2, tab: 'tv' },
  { id: 11, title: 'The Office', poster: 'https://m.media-amazon.com/images/M/MV5BMDNkOTE4NDQtMTNmYi00MWE0LWE4ZTktODEwNDQzMjYwMjdhXkEyXkFqcGdeQXVyNzAzNzA1MzA@._V1_.jpg', year: 2005, duration: '9 Seasons', genre: 'Comedy', rating: 9.0, tab: 'tv' },
  { id: 12, title: 'Stranger Things', poster: 'https://m.media-amazon.com/images/M/MV5BN2ZmYjg1YmItNWQ4OC00YWM0LWE0ZDktYThjOTZiZjhhN2Q2XkEyXkFqcGdeQXVyNjgxNTQ3Mjk@._V1_.jpg', year: 2016, duration: '4 Seasons', genre: 'Sci-Fi', rating: 8.7, tab: 'tv' },
  { id: 13, title: 'Sacred Games', poster: 'https://m.media-amazon.com/images/M/MV5BNGEzYzZhMWUtNzM0YS00NGM3LWJhODctZGZmYzA1OTY0ZWY2XkEyXkFqcGdeQXVyMjkxNzQ1NDI@._V1_.jpg', year: 2018, duration: '2 Seasons', genre: 'Thriller', rating: 8.5, tab: 'webseries' },
  { id: 14, title: 'Money Heist', poster: 'https://m.media-amazon.com/images/M/MV5BNjE0MDY0OTAtMzZiOS00N2M5LTk4NDQtYzNhOGFiMmFhM2Q3XkEyXkFqcGdeQXVyMjkxNzQ1NDI@._V1_.jpg', year: 2017, duration: '5 Parts', genre: 'Thriller', rating: 8.3, tab: 'webseries' },
  { id: 15, title: 'Mirzapur', poster: 'https://m.media-amazon.com/images/M/MV5BZGQ3OTNmMzItNGVlMi00YjE1LThiOTgtYmVlZjE2NDcxMGI0XkEyXkFqcGdeQXVyMTIyNzY1NzQ1._V1_.jpg', year: 2018, duration: '3 Seasons', genre: 'Action', rating: 8.4, tab: 'webseries' },
  { id: 16, title: 'Peaky Blinders', poster: 'https://m.media-amazon.com/images/M/MV5BMTkxNTQzMDQ3MV5BMl5BanBnXkFtZTgwNTAzNTYzMjE@._V1_.jpg', year: 2013, duration: '6 Seasons', genre: 'Drama', rating: 8.8, tab: 'webseries' },
];

const tabLabels: Record<Tab, string> = {
  movies: 'Movies',
  tv: 'TV Shows',
  webseries: 'Web Series',
};

const Entertainment = () => {
  const [search, setSearch] = useState('');
  const [activeTab, setActiveTab] = useState<Tab>('movies');
  const [activeGenre, setActiveGenre] = useState('All');
  const [visibleCount, setVisibleCount] = useState(8);

  const filtered = useMemo(() => {
    return allMovies.filter((m) => {
      const matchTab = m.tab === activeTab;
      const matchSearch = m.title.toLowerCase().includes(search.toLowerCase());
      const matchGenre = activeGenre === 'All' || m.genre === activeGenre;
      return matchTab && matchSearch && matchGenre;
    });
  }, [search, activeTab, activeGenre]);

  const visible = filtered.slice(0, visibleCount);

  const handleTabChange = (val: string) => {
    setActiveTab(val as Tab);
    setVisibleCount(8);
    setActiveGenre('All');
  };

  return (
    <Layout>
      {/* Hero */}
      <section className="relative py-16 md:py-24 bg-gradient-to-b from-dark-500 to-dark-400 overflow-hidden">
        <div className="absolute inset-0 bg-grid-white/5 z-0" />
        <div className="absolute -top-20 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-purple-600/20 blur-3xl rounded-full" />
        <div className="container relative z-10 text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Film className="h-8 w-8 text-asverse-400" />
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight">
              <span className="asverse-gradient-text">Entertainment</span> Hub
            </h1>
          </div>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto mb-8">
            Discover movies, binge-worthy TV shows, and captivating web series from around the world.
          </p>
          <div className="relative max-w-xl mx-auto">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Search movies, shows, series..."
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

      {/* Tab + Genre Filters */}
      <section className="sticky top-16 z-30 bg-dark-400/95 backdrop-blur-sm border-b border-dark-200 py-4">
        <div className="container space-y-3">
          <Tabs value={activeTab} onValueChange={handleTabChange}>
            <TabsList className="bg-dark-300 border border-dark-200">
              {(Object.keys(tabLabels) as Tab[]).map((tab) => (
                <TabsTrigger key={tab} value={tab} className="data-[state=active]:bg-asverse-600 data-[state=active]:text-white">
                  {tabLabels[tab]}
                </TabsTrigger>
              ))}
            </TabsList>
          </Tabs>
          <div className="flex flex-wrap gap-2">
            {genres.map((g) => (
              <Badge
                key={g}
                variant={activeGenre === g ? 'default' : 'outline'}
                className={`cursor-pointer select-none px-3 py-1 text-xs ${activeGenre === g ? 'bg-asverse-600 hover:bg-asverse-700 border-asverse-600' : 'bg-dark-300 border-dark-200 hover:bg-dark-200'}`}
                onClick={() => { setActiveGenre(g); setVisibleCount(8); }}
              >
                {g}
              </Badge>
            ))}
          </div>
        </div>
      </section>

      {/* Grid */}
      <section className="py-12 md:py-16">
        <div className="container">
          <div className="flex items-center justify-between mb-6">
            <p className="text-muted-foreground text-sm">
              Showing <span className="text-foreground font-medium">{Math.min(visibleCount, filtered.length)}</span> of{' '}
              <span className="text-foreground font-medium">{filtered.length}</span> {tabLabels[activeTab].toLowerCase()}
            </p>
          </div>

          {filtered.length === 0 ? (
            <div className="text-center py-24 text-muted-foreground">
              <Film className="h-12 w-12 mx-auto mb-4 opacity-30" />
              <p className="text-lg">Nothing found. Try different filters.</p>
              <Button variant="outline" className="mt-4" onClick={() => { setSearch(''); setActiveGenre('All'); }}>
                Clear filters
              </Button>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-5">
                {visible.map((item) => (
                  <MovieCard
                    key={item.id}
                    title={item.title}
                    poster={item.poster}
                    year={item.year}
                    duration={item.duration}
                    genre={item.genre}
                    rating={item.rating}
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
                    Load More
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

export default Entertainment;
