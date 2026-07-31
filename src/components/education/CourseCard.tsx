
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Clock, Users, Star } from 'lucide-react';

interface CourseCardProps {
  title: string;
  instructor: string;
  thumbnail: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  duration: string;
  students: number;
  rating: number;
}

const CourseCard = ({
  title,
  instructor,
  thumbnail,
  level,
  duration,
  students,
  rating
}: CourseCardProps) => {
  return (
    <Card className="content-card content-card-hover overflow-hidden">
      <div className="aspect-video w-full overflow-hidden">
        <img 
          src={thumbnail} 
          alt={title} 
          className="h-full w-full object-cover transition-all duration-300 hover:scale-105"
        />
      </div>
      <CardHeader className="p-4 pb-0">
        <div className="flex justify-between items-start">
          <Badge variant="outline" className="bg-dark-200 text-foreground/80">
            {level}
          </Badge>
          <div className="flex items-center">
            <Star className="h-4 w-4 fill-yellow-500 text-yellow-500 mr-1" />
            <span className="text-sm">{rating.toFixed(1)}</span>
          </div>
        </div>
        <h3 className="text-lg font-semibold mt-2 line-clamp-2">{title}</h3>
      </CardHeader>
      <CardContent className="p-4 pt-2">
        <p className="text-muted-foreground text-sm">By {instructor}</p>
      </CardContent>
      <CardFooter className="p-4 pt-0 flex justify-between text-sm text-muted-foreground">
        <div className="flex items-center">
          <Clock className="h-4 w-4 mr-1" />
          <span>{duration}</span>
        </div>
        <div className="flex items-center">
          <Users className="h-4 w-4 mr-1" />
          <span>{students.toLocaleString()} students</span>
        </div>
      </CardFooter>
    </Card>
  );
};

export default CourseCard;
