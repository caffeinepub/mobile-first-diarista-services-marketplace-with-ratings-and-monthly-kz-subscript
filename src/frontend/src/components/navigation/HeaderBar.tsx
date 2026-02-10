import { Bell } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useNavigate } from '@tanstack/react-router';
import LoginButton from '../auth/LoginButton';

export default function HeaderBar() {
  const navigate = useNavigate();

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 max-w-7xl items-center justify-between px-4">
        <div className="flex items-center gap-3">
          <img 
            src="/assets/generated/app-logo.dim_512x512.png" 
            alt="Logo" 
            className="h-10 w-10 rounded-lg"
          />
          <h1 className="text-xl font-bold text-foreground">DiaristaConnect</h1>
        </div>
        
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => navigate({ to: '/notifications' })}
            className="relative"
          >
            <Bell className="h-5 w-5" />
          </Button>
          <LoginButton />
        </div>
      </div>
    </header>
  );
}
