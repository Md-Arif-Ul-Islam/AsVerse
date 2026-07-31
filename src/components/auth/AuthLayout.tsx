
import { ReactNode } from 'react';

interface AuthLayoutProps {
  title: string;
  description: string;
  children: ReactNode;
}

const AuthLayout = ({ title, description, children }: AuthLayoutProps) => {
  return (
    <div className="min-h-screen flex flex-col md:flex-row">
      <div className="hidden md:block md:w-1/2 bg-gradient-to-br from-dark-500 to-dark-400 p-8 relative">
        <div className="absolute inset-0 bg-grid-white/5" />
        <div className="absolute left-0 right-0 top-1/2 -z-10 -translate-y-1/2 transform-gpu overflow-hidden blur-3xl">
          <div className="aspect-[1155/678] w-[72.1875rem] bg-gradient-to-tr from-asverse-800 to-asverse-400 opacity-30" />
        </div>
        <div className="relative h-full flex flex-col justify-center items-center text-center z-10">
          <h1 className="text-4xl font-bold mb-6">
            <span className="asverse-gradient-text">ASVerse</span>
          </h1>
          <p className="text-xl mb-8 max-w-md text-foreground/80">
            Your unified platform for Education, Entertainment, Sports, and Movies.
          </p>
          <div className="grid grid-cols-2 gap-4 max-w-lg">
            <div className="h-24 bg-dark-300/50 rounded-lg backdrop-blur-sm border border-dark-200 flex items-center justify-center">
              <span className="text-lg font-medium">Education</span>
            </div>
            <div className="h-24 bg-dark-300/50 rounded-lg backdrop-blur-sm border border-dark-200 flex items-center justify-center">
              <span className="text-lg font-medium">Entertainment</span>
            </div>
            <div className="h-24 bg-dark-300/50 rounded-lg backdrop-blur-sm border border-dark-200 flex items-center justify-center">
              <span className="text-lg font-medium">Sports</span>
            </div>
            <div className="h-24 bg-dark-300/50 rounded-lg backdrop-blur-sm border border-dark-200 flex items-center justify-center">
              <span className="text-lg font-medium">Movies</span>
            </div>
          </div>
        </div>
      </div>
      <div className="w-full md:w-1/2 flex flex-col justify-center px-4 py-12 md:px-8 lg:px-12">
        <div className="max-w-md mx-auto w-full">
          <div className="mb-8">
            <h2 className="text-3xl font-bold mb-2">{title}</h2>
            <p className="text-muted-foreground">{description}</p>
          </div>
          {children}
        </div>
      </div>
    </div>
  );
};

export default AuthLayout;
