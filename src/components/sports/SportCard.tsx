
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Calendar, MapPin } from 'lucide-react';

interface SportCardProps {
  title: string;
  type: string;
  image: string;
  date: string;
  location: string;
  isLive?: boolean;
}

const SportCard = ({
  title,
  type,
  image,
  date,
  location,
  isLive = false
}: SportCardProps) => {
  return (
    <Card className="content-card content-card-hover overflow-hidden">
      <div className="aspect-video w-full overflow-hidden relative">
        <img 
          src={image} 
          alt={title} 
          className="h-full w-full object-cover transition-all duration-300 hover:scale-105"
        />
        {isLive && (
          <div className="absolute top-2 right-2">
            <Badge className="bg-red-600 hover:bg-red-700">
              LIVE
            </Badge>
          </div>
        )}
      </div>
      <CardContent className="p-4">
        <div className="mb-2">
          <Badge variant="outline" className="bg-dark-200 text-foreground/80">
            {type}
          </Badge>
        </div>
        <h3 className="text-lg font-semibold line-clamp-2">{title}</h3>
      </CardContent>
      <CardFooter className="p-4 pt-0 flex justify-between text-sm text-muted-foreground">
        <div className="flex items-center">
          <Calendar className="h-4 w-4 mr-1" />
          <span>{date}</span>
        </div>
        <div className="flex items-center">
          <MapPin className="h-4 w-4 mr-1" />
          <span>{location}</span>
        </div>
      </CardFooter>
    </Card>
  );
};

export default SportCard;
