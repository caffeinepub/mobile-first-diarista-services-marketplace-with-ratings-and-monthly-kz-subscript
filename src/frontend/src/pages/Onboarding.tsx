import { useState } from 'react';
import { useSaveCallerUserProfile } from '../hooks/useQueries';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import type { UserProfile, Variant_Client_Diarista } from '../backend';

export default function Onboarding() {
  const [step, setStep] = useState<'role' | 'details'>('role');
  const [role, setRole] = useState<Variant_Client_Diarista | null>(null);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('');

  const { mutate: saveProfile, isPending } = useSaveCallerUserProfile();

  const handleRoleSelect = (selectedRole: Variant_Client_Diarista) => {
    setRole(selectedRole);
    setStep('details');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!role) return;

    const profile: UserProfile = {
      name,
      phone,
      city,
      role,
    };

    saveProfile(profile);
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-br from-background via-background to-accent/5 px-4 py-12">
      <div className="w-full max-w-2xl space-y-8">
        <div className="text-center">
          <img 
            src="/assets/generated/onboarding-illustration.dim_1200x800.png" 
            alt="Welcome" 
            className="mx-auto mb-6 h-48 w-auto rounded-2xl object-cover"
          />
          <h1 className="text-3xl font-bold text-foreground">Welcome to DiaristaConnect</h1>
          <p className="mt-2 text-muted-foreground">Let's set up your account</p>
        </div>

        {step === 'role' && (
          <div className="grid gap-4 md:grid-cols-2">
            <Card 
              className="cursor-pointer transition-all hover:border-primary hover:shadow-lg"
              onClick={() => handleRoleSelect('Client' as Variant_Client_Diarista)}
            >
              <CardHeader>
                <CardTitle>I'm looking for help</CardTitle>
                <CardDescription>Find trusted cleaning professionals</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Browse diaristas, book services, and manage your home cleaning needs
                </p>
              </CardContent>
            </Card>

            <Card 
              className="cursor-pointer transition-all hover:border-primary hover:shadow-lg"
              onClick={() => handleRoleSelect('Diarista' as Variant_Client_Diarista)}
            >
              <CardHeader>
                <CardTitle>I'm a diarista</CardTitle>
                <CardDescription>Offer your cleaning services</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Create your profile, set your rates, and connect with clients
                </p>
              </CardContent>
            </Card>
          </div>
        )}

        {step === 'details' && (
          <Card>
            <CardHeader>
              <CardTitle>Complete your profile</CardTitle>
              <CardDescription>
                {role === 'Client' ? 'Tell us about yourself' : 'Set up your diarista profile'}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Full Name</Label>
                  <Input
                    id="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your full name"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="phone">Phone Number</Label>
                  <Input
                    id="phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+244 XXX XXX XXX"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="city">City / Service Area</Label>
                  <Input
                    id="city"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="e.g., Luanda"
                    required
                  />
                </div>

                <div className="flex gap-2 pt-4">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setStep('role')}
                    className="flex-1"
                  >
                    Back
                  </Button>
                  <Button type="submit" disabled={isPending} className="flex-1">
                    {isPending ? 'Creating...' : 'Complete Setup'}
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
