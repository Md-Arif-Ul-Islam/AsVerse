
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Clock, Calendar, Star } from 'lucide-react';

interface MovieCardProps {
  title: string;
  poster: string;
  year: number;
  duration: string;
  genre: string;
  rating: number;
}

const MovieCard = ({
  title,
  poster,
  year,
  duration,
  genre,
  rating
}: MovieCardProps) => {
  return (
    <Card className="content-card content-card-hover h-full overflow-hidden">
      <div className="aspect-[2/3] w-full overflow-hidden">
        <img 
          src={poster} 
          alt={title} 
          className="h-full w-full object-cover transition-all duration-300 hover:scale-105"
        />
      </div>
      <CardContent className="p-4">
        <div className="flex justify-between items-start mb-2">
          <Badge variant="outline" className="bg-dark-200 text-foreground/80">
            {genre}
          </Badge>
          <div className="flex items-center">
            <Star className="h-4 w-4 fill-yellow-500 text-yellow-500 mr-1" />
            <span className="text-sm">{rating.toFixed(1)}</span>
          </div>
        </div>
        <h3 className="text-lg font-semibold line-clamp-1">{title}</h3>
      </CardContent>
      <CardFooter className="p-4 pt-0 flex justify-between text-sm text-muted-foreground">
        <div className="flex items-center">
          <Calendar className="h-4 w-4 mr-1" />
          <span>{year}</span>
        </div>
        <div className="flex items-center">
          <Clock className="h-4 w-4 mr-1" />
          <span>{duration}</span>
        </div>
      </CardFooter>
    </Card>
  );
};

export default MovieCard;
