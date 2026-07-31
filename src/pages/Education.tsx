
import { useState, useMemo } from 'react';
import { BookOpen, Search, SlidersHorizontal, X } from 'lucide-react';
import Layout from '@/components/layout/Layout';
import CourseCard from '@/components/education/CourseCard';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';

const levels = ['All', 'Beginner', 'Intermediate', 'Advanced'] as const;
const categories = ['All', 'Web Development', 'Data Science', 'Machine Learning', 'Design', 'Marketing', 'Business', 'Mobile Dev', 'Cybersecurity'];

const allCourses = [
  { id: 1, title: 'Web Development Bootcamp 2024', instructor: 'Dr. Angela Yu', thumbnail: 'https://images.unsplash.com/photo-1593720213428-28a5b9e94613?auto=format&fit=crop&w=800&h=450&q=80', level: 'Beginner' as const, duration: '63 hours', students: 324890, rating: 4.7, category: 'Web Development' },
  { id: 2, title: 'Machine Learning A-Z: Hands-On Python & R', instructor: 'Kirill Eremenko', thumbnail: 'https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?auto=format&fit=crop&w=800&h=450&q=80', level: 'Intermediate' as const, duration: '44 hours', students: 156780, rating: 4.5, category: 'Machine Learning' },
  { id: 3, title: 'Complete Digital Marketing Course', instructor: 'Rob Percival', thumbnail: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&h=450&q=80', level: 'Beginner' as const, duration: '52 hours', students: 98540, rating: 4.6, category: 'Marketing' },
  { id: 4, title: 'Advanced Data Science with Python', instructor: 'Jose Portilla', thumbnail: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&h=450&q=80', level: 'Advanced' as const, duration: '38 hours', students: 78950, rating: 4.8, category: 'Data Science' },
  { id: 5, title: 'React Native — The Practical Guide', instructor: 'Maximilian Schwarzmüller', thumbnail: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=800&h=450&q=80', level: 'Intermediate' as const, duration: '29 hours', students: 64200, rating: 4.7, category: 'Mobile Dev' },
  { id: 6, title: 'UI/UX Design Bootcamp: Figma Masterclass', instructor: 'Daniel Walter Scott', thumbnail: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=800&h=450&q=80', level: 'Beginner' as const, duration: '20 hours', students: 112300, rating: 4.6, category: 'Design' },
  { id: 7, title: 'Ethical Hacking & Cybersecurity Bootcamp', instructor: 'Zaid Sabih', thumbnail: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=800&h=450&q=80', level: 'Intermediate' as const, duration: '46 hours', students: 87340, rating: 4.6, category: 'Cybersecurity' },
  { id: 8, title: 'The Complete Business Analysis Fundamentals', instructor: 'Jeremy Aschenbrenner', thumbnail: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=800&h=450&q=80', level: 'Beginner' as const, duration: '16 hours', students: 43200, rating: 4.4, category: 'Business' },
  { id: 9, title: 'Deep Learning Specialization', instructor: 'Andrew Ng', thumbnail: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=800&h=450&q=80', level: 'Advanced' as const, duration: '72 hours', students: 221450, rating: 4.9, category: 'Machine Learning' },
  { id: 10, title: 'Full Stack Open — Helsinki University', instructor: 'Matti Luukkainen', thumbnail: 'https://images.unsplash.com/photo-1579820010410-c10411aaaa88?auto=format&fit=crop&w=800&h=450&q=80', level: 'Advanced' as const, duration: '60 hours', students: 55600, rating: 4.8, category: 'Web Development' },
  { id: 11, title: 'Google Data Analytics Certificate', instructor: 'Google Career Certificates', thumbnail: 'https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?auto=format&fit=crop&w=800&h=450&q=80', level: 'Beginner' as const, duration: '45 hours', students: 390000, rating: 4.8, category: 'Data Science' },
  { id: 12, title: 'iOS & Swift: The Complete iOS App Dev Bootcamp', instructor: 'Dr. Angela Yu', thumbnail: 'https://images.unsplash.com/photo-1526406915894-7bcd65f60845?auto=format&fit=crop&w=800&h=450&q=80', level: 'Intermediate' as const, duration: '55 hours', students: 89300, rating: 4.8, category: 'Mobile Dev' },
];

const Education = () => {
  const [search, setSearch] = useState('');
  const [activeLevel, setActiveLevel] = useState<string>('All');
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [visibleCount, setVisibleCount] = useState(8);
  const [showFilters, setShowFilters] = useState(false);

  const filtered = useMemo(() => {
    return allCourses.filter((c) => {
      const matchSearch = c.title.toLowerCase().includes(search.toLowerCase()) || c.instructor.toLowerCase().includes(search.toLowerCase());
      const matchLevel = activeLevel === 'All' || c.level === activeLevel;
      const matchCat = activeCategory === 'All' || c.category === activeCategory;
      return matchSearch && matchLevel && matchCat;
    });
  }, [search, activeLevel, activeCategory]);

  const visible = filtered.slice(0, visibleCount);

  return (
    <Layout>
      {/* Hero */}
      <section className="relative py-16 md:py-24 bg-gradient-to-b from-dark-500 to-dark-400 overflow-hidden">
        <div className="absolute inset-0 bg-grid-white/5 z-0" />
        <div className="absolute -top-20 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-asverse-600/20 blur-3xl rounded-full" />
        <div className="container relative z-10 text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <BookOpen className="h-8 w-8 text-asverse-400" />
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight">
              <span className="asverse-gradient-text">Education</span> Hub
            </h1>
          </div>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto mb-8">
            Thousands of expert-led courses to level up your skills. Learn at your own pace, anytime, anywhere.
          </p>
          <div className="relative max-w-xl mx-auto">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Search courses, instructors..."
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

      {/* Filters */}
      <section className="sticky top-16 z-30 bg-dark-400/95 backdrop-blur-sm border-b border-dark-200 py-4">
        <div className="container">
          <div className="flex flex-wrap items-center gap-3">
            <Button variant="ghost" size="sm" className="gap-2 text-muted-foreground" onClick={() => setShowFilters(!showFilters)}>
              <SlidersHorizontal className="h-4 w-4" />
              Filters
            </Button>
            <div className="h-5 w-px bg-dark-200" />
            <div className="flex flex-wrap gap-2">
              {levels.map((l) => (
                <Badge
                  key={l}
                  variant={activeLevel === l ? 'default' : 'outline'}
                  className={`cursor-pointer select-none px-3 py-1 ${activeLevel === l ? 'bg-asverse-600 hover:bg-asverse-700 border-asverse-600' : 'bg-dark-300 border-dark-200 hover:bg-dark-200'}`}
                  onClick={() => { setActiveLevel(l); setVisibleCount(8); }}
                >
                  {l}
                </Badge>
              ))}
            </div>
          </div>
          {showFilters && (
            <div className="flex flex-wrap gap-2 mt-3 pt-3 border-t border-dark-200">
              {categories.map((cat) => (
                <Badge
                  key={cat}
                  variant={activeCategory === cat ? 'default' : 'outline'}
                  className={`cursor-pointer select-none px-3 py-1 text-xs ${activeCategory === cat ? 'bg-asverse-600 hover:bg-asverse-700 border-asverse-600' : 'bg-dark-300 border-dark-200 hover:bg-dark-200'}`}
                  onClick={() => { setActiveCategory(cat); setVisibleCount(8); }}
                >
                  {cat}
                </Badge>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Course Grid */}
      <section className="py-12 md:py-16">
        <div className="container">
          <div className="flex items-center justify-between mb-6">
            <p className="text-muted-foreground text-sm">
              Showing <span className="text-foreground font-medium">{Math.min(visibleCount, filtered.length)}</span> of{' '}
              <span className="text-foreground font-medium">{filtered.length}</span> courses
            </p>
          </div>

          {filtered.length === 0 ? (
            <div className="text-center py-24 text-muted-foreground">
              <BookOpen className="h-12 w-12 mx-auto mb-4 opacity-30" />
              <p className="text-lg">No courses found for your search.</p>
              <Button variant="outline" className="mt-4" onClick={() => { setSearch(''); setActiveLevel('All'); setActiveCategory('All'); }}>
                Clear filters
              </Button>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {visible.map((course) => (
                  <CourseCard
                    key={course.id}
                    title={course.title}
                    instructor={course.instructor}
                    thumbnail={course.thumbnail}
                    level={course.level}
                    duration={course.duration}
                    students={course.students}
                    rating={course.rating}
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
                    Load More Courses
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

export default Education;
