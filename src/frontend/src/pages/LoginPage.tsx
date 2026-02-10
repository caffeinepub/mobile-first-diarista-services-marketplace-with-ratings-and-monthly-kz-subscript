import { useInternetIdentity } from '../hooks/useInternetIdentity';
import { Button } from '@/components/ui/button';
import { LogIn } from 'lucide-react';

export default function LoginPage() {
  const { login, loginStatus } = useInternetIdentity();

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-br from-background via-background to-accent/5 px-4">
      <div className="w-full max-w-md space-y-8 text-center">
        <div className="space-y-4">
          <img 
            src="/assets/generated/app-logo.dim_512x512.png" 
            alt="DiaristaConnect" 
            className="mx-auto h-24 w-24 rounded-2xl shadow-lg"
          />
          <h1 className="text-4xl font-bold tracking-tight text-foreground">
            DiaristaConnect
          </h1>
          <p className="text-lg text-muted-foreground">
            Connect with trusted cleaning professionals in your area
          </p>
        </div>

        <div className="space-y-4 pt-8">
          <Button
            onClick={login}
            disabled={loginStatus === 'logging-in'}
            size="lg"
            className="w-full gap-2 text-lg"
          >
            {loginStatus === 'logging-in' ? (
              <>
                <div className="h-5 w-5 animate-spin rounded-full border-2 border-current border-t-transparent" />
                Connecting...
              </>
            ) : (
              <>
                <LogIn className="h-5 w-5" />
                Sign in with Internet Identity
              </>
            )}
          </Button>
          
          <p className="text-sm text-muted-foreground">
            Secure authentication powered by Internet Computer
          </p>
        </div>
      </div>
    </div>
  );
}
