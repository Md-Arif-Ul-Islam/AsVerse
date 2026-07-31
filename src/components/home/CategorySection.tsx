
import { ReactNode } from 'react';
import { Button } from '@/components/ui/button';
import { ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

interface CategorySectionProps {
  title: string;
  description: string;
  icon: ReactNode;
  route: string;
  children: ReactNode;
}

const CategorySection = ({ 
  title, 
  description, 
  icon, 
  route, 
  children 
}: CategorySectionProps) => {
  return (
    <section className="py-12 md:py-16">
      <div className="container">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              {icon}
              <h2 className="text-2xl md:text-3xl font-bold tracking-tight">{title}</h2>
            </div>
            <p className="text-muted-foreground max-w-2xl">{description}</p>
          </div>
          <Link to={route} className="mt-4 md:mt-0">
            <Button variant="outline" className="group">
              View All
              <ChevronRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Button>
          </Link>
        </div>
        
        {children}
      </div>
    </section>
  );
};

export default CategorySection;
