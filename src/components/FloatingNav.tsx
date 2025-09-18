import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Home, Mic, Camera, TrendingUp, X } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';

const FloatingNav: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const navItems = [
    { icon: Home, label: 'Home', path: '/', color: 'primary' },
    { icon: Mic, label: 'Voice', path: '/voice', color: 'primary' },
    { icon: Camera, label: 'Camera', path: '/camera', color: 'success' },
    { icon: TrendingUp, label: 'Markets', path: '/markets', color: 'accent' },
  ];

  const currentItem = navItems.find(item => item.path === location.pathname);

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {isOpen && (
        <Card className="absolute bottom-16 right-0 p-2 bg-white/95 backdrop-blur-sm border shadow-lg">
          <div className="space-y-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = item.path === location.pathname;
              
              return (
                <Button
                  key={item.path}
                  onClick={() => {
                    navigate(item.path);
                    setIsOpen(false);
                  }}
                  variant={isActive ? "default" : "ghost"}
                  size="sm"
                  className={`w-full justify-start ${
                    isActive ? 'bg-primary text-white' : ''
                  }`}
                >
                  <Icon className="h-4 w-4 mr-2" />
                  {item.label}
                </Button>
              );
            })}
          </div>
        </Card>
      )}
      
      <Button
        onClick={() => setIsOpen(!isOpen)}
        size="lg"
        className={`rounded-full w-14 h-14 shadow-lg ${
          isOpen ? 'bg-destructive hover:bg-destructive/90' : 'button-glow'
        }`}
      >
        {isOpen ? (
          <X className="h-6 w-6" />
        ) : currentItem ? (
          <currentItem.icon className="h-6 w-6" />
        ) : (
          <Home className="h-6 w-6" />
        )}
      </Button>
    </div>
  );
};

export default FloatingNav;