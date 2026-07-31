
import { BookOpen, Film, Trophy } from 'lucide-react';
import Layout from '@/components/layout/Layout';
import HeroSection from '@/components/home/HeroSection';
import CategorySection from '@/components/home/CategorySection';
import CourseCard from '@/components/education/CourseCard';
import MovieCard from '@/components/entertainment/MovieCard';
import SportCard from '@/components/sports/SportCard';

const Index = () => {
  // Sample data for each category
  const featuredCourses = [
    {
      id: 1,
      title: 'Web Development Bootcamp 2023',
      instructor: 'Dr. Angela Yu',
      thumbnail: 'https://images.unsplash.com/photo-1593720213428-28a5b9e94613?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&h=600&q=80',
      level: 'Beginner' as const,
      duration: '63 hours',
      students: 324890,
      rating: 4.7
    },
    {
      id: 2,
      title: 'Machine Learning A-Z: Hands-On Python & R',
      instructor: 'Kirill Eremenko',
      thumbnail: 'https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&h=600&q=80',
      level: 'Intermediate' as const,
      duration: '44 hours',
      students: 156780,
      rating: 4.5
    },
    {
      id: 3,
      title: 'Complete Digital Marketing Course',
      instructor: 'Rob Percival',
      thumbnail: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&h=600&q=80',
      level: 'Beginner' as const,
      duration: '52 hours',
      students: 98540,
      rating: 4.6
    },
    {
      id: 4,
      title: 'Advanced Data Science with Python',
      instructor: 'Jose Portilla',
      thumbnail: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&h=600&q=80',
      level: 'Advanced' as const,
      duration: '38 hours',
      students: 78950,
      rating: 4.8
    }
  ];
  
  const trendingMovies = [
    {
      id: 1,
      title: 'Inception',
      poster: 'https://m.media-amazon.com/images/M/MV5BMjAxMzY3NjcxNF5BMl5BanBnXkFtZTcwNTI5OTM0Mw@@._V1_.jpg',
      year: 2010,
      duration: '2h 28m',
      genre: 'Sci-Fi',
      rating: 8.8
    },
    {
      id: 2,
      title: 'The Dark Knight',
      poster: 'https://m.media-amazon.com/images/M/MV5BMTMxNTMwODM0NF5BMl5BanBnXkFtZTcwODAyMTk2Mw@@._V1_.jpg',
      year: 2008,
      duration: '2h 32m',
      genre: 'Action',
      rating: 9.0
    },
    {
      id: 3,
      title: 'Interstellar',
      poster: 'https://m.media-amazon.com/images/M/MV5BZjdkOTU3MDktN2IxOS00OGEyLWFmMjktY2FiMmZkNWIyODZiXkEyXkFqcGdeQXVyMTMxODk2OTU@._V1_.jpg',
      year: 2014,
      duration: '2h 49m',
      genre: 'Sci-Fi',
      rating: 8.6
    },
    {
      id: 4,
      title: 'The Avengers',
      poster: 'https://m.media-amazon.com/images/M/MV5BNDYxNjQyMjAtNTdiOS00NGYwLWFmNTAtNThmYjU5ZGI2YTI1XkEyXkFqcGdeQXVyMTMxODk2OTU@._V1_.jpg',
      year: 2012,
      duration: '2h 23m',
      genre: 'Action',
      rating: 8.0
    }
  ];
  
  const upcomingSports = [
    {
      id: 1,
      title: 'UEFA Champions League Final',
      type: 'Football',
      image: 'https://images.unsplash.com/photo-1522778119026-d647f0596c20?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&h=600&q=80',
      date: 'June 10, 2023',
      location: 'London, UK',
      isLive: true
    },
    {
      id: 2,
      title: 'T20 World Cup: India vs Australia',
      type: 'Cricket',
      image: 'https://images.unsplash.com/photo-1531415074968-036ba1b575da?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&h=600&q=80',
      date: 'July 15, 2023',
      location: 'Melbourne, Australia'
    },
    {
      id: 3,
      title: 'NBA Finals Game 7',
      type: 'Basketball',
      image: 'https://images.unsplash.com/photo-1546519638-68e109498ffc?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&h=600&q=80',
      date: 'May 28, 2023',
      location: 'Los Angeles, USA',
      isLive: true
    },
    {
      id: 4,
      title: 'Wimbledon: Men\'s Final',
      type: 'Tennis',
      image: 'https://images.unsplash.com/photo-1594470117722-de4b9a02ebed?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&h=600&q=80',
      date: 'July 5, 2023',
      location: 'London, UK'
    }
  ];
  
  return (
    <Layout>
      <HeroSection />
      
      {/* Education Section */}
      <CategorySection
        title="Featured Courses"
        description="Expand your horizons with our top-rated courses from expert instructors"
        icon={<BookOpen className="h-6 w-6 text-asverse-500" />}
        route="/education"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredCourses.map((course) => (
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
      </CategorySection>
      
      {/* Entertainment Section */}
      <CategorySection
        title="Trending Movies"
        description="Discover the most popular movies and TV shows trending right now"
        icon={<Film className="h-6 w-6 text-asverse-500" />}
        route="/entertainment"
      >
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
          {trendingMovies.map((movie) => (
            <MovieCard
              key={movie.id}
              title={movie.title}
              poster={movie.poster}
              year={movie.year}
              duration={movie.duration}
              genre={movie.genre}
              rating={movie.rating}
            />
          ))}
        </div>
      </CategorySection>
      
      {/* Sports Section */}
      <CategorySection
        title="Live & Upcoming Sports"
        description="Never miss a game with our live streams and upcoming sports events"
        icon={<Trophy className="h-6 w-6 text-asverse-500" />}
        route="/sports"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {upcomingSports.map((sport) => (
            <SportCard
              key={sport.id}
              title={sport.title}
              type={sport.type}
              image={sport.image}
              date={sport.date}
              location={sport.location}
              isLive={sport.isLive}
            />
          ))}
        </div>
      </CategorySection>
    </Layout>
  );
};

export default Index;
