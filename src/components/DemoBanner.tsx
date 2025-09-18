import React from 'react';
import { Badge } from '@/components/ui/badge';
import { Info, GraduationCap } from 'lucide-react';

const DemoBanner: React.FC = () => {
  return (
    <div className="bg-gradient-to-r from-primary/10 via-accent/10 to-success/10 border-b border-primary/20">
      <div className="max-w-7xl mx-auto px-4 py-3">
        <div className="flex items-center justify-center space-x-3">
          <GraduationCap className="h-5 w-5 text-primary" />
          <div className="flex items-center space-x-2">
            <Badge variant="outline" className="border-primary/30 text-primary bg-primary/5">
              Academic Prototype
            </Badge>
            <span className="text-sm text-muted-foreground">
              Demonstrating AI-Powered Agricultural Assistant Concept
            </span>
          </div>
          <Info className="h-4 w-4 text-primary/60" />
        </div>
      </div>
    </div>
  );
};

export default DemoBanner;