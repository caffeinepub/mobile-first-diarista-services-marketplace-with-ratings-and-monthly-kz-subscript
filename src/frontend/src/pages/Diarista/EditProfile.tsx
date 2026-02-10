import { useState, useEffect } from 'react';
import { useInternetIdentity } from '../../hooks/useInternetIdentity';
import { useGetDiaristaById, useRegisterDiarista } from '../../hooks/useQueries';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Save } from 'lucide-react';
import type { DiaristaProfile, ServiceType } from '../../backend';
import { Principal } from '@dfinity/principal';

export default function DiaristaEditProfile() {
  const { identity } = useInternetIdentity();
  const principalId = identity?.getPrincipal().toString() || '';
  const { data: existingProfile } = useGetDiaristaById(principalId);
  const { mutate: saveProfile, isPending } = useRegisterDiarista();

  const [name, setName] = useState('');
  const [bio, setBio] = useState('');
  const [city, setCity] = useState('');
  const [photoUrl, setPhotoUrl] = useState('');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [services, setServices] = useState<Set<string>>(new Set());

  useEffect(() => {
    if (existingProfile) {
      setName(existingProfile.name);
      setBio(existingProfile.bio);
      setCity(existingProfile.city);
      setPhotoUrl(existingProfile.photoUrl);
      setMinPrice(existingProfile.priceRange[0].toString());
      setMaxPrice(existingProfile.priceRange[1].toString());
      
      const serviceSet = new Set<string>();
      existingProfile.servicesOffered.forEach(s => {
        serviceSet.add(s.__kind__);
      });
      setServices(serviceSet);
    }
  }, [existingProfile]);

  const handleServiceToggle = (service: string) => {
    const newServices = new Set(services);
    if (newServices.has(service)) {
      newServices.delete(service);
    } else {
      newServices.add(service);
    }
    setServices(newServices);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const servicesOffered: ServiceType[] = [];
    services.forEach(s => {
      if (s === 'cleaning') servicesOffered.push({ __kind__: 'cleaning', cleaning: null });
      if (s === 'laundry') servicesOffered.push({ __kind__: 'laundry', laundry: null });
      if (s === 'ironing') servicesOffered.push({ __kind__: 'ironing', ironing: null });
      if (s === 'deepClean') servicesOffered.push({ __kind__: 'deepClean', deepClean: null });
      if (s === 'windowCleaning') servicesOffered.push({ __kind__: 'windowCleaning', windowCleaning: null });
    });

    const profile: DiaristaProfile = {
      id: Principal.fromText(principalId),
      name,
      bio,
      city,
      photoUrl: photoUrl || '/assets/generated/app-logo.dim_512x512.png',
      priceRange: [BigInt(minPrice || 0), BigInt(maxPrice || 0)],
      servicesOffered,
      availability: [],
    };

    saveProfile(profile);
  };

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Diarista Profile</h1>
        <p className="text-muted-foreground">Manage your professional profile</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>Basic Information</CardTitle>
            <CardDescription>Your public profile details</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="name">Professional Name</Label>
              <Input
                id="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="bio">Bio</Label>
              <Textarea
                id="bio"
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                placeholder="Tell clients about your experience and services..."
                rows={4}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="city">Service Area / City</Label>
              <Input
                id="city"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                placeholder="e.g., Luanda"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="photoUrl">Photo URL (optional)</Label>
              <Input
                id="photoUrl"
                value={photoUrl}
                onChange={(e) => setPhotoUrl(e.target.value)}
                placeholder="https://..."
              />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Services Offered</CardTitle>
            <CardDescription>Select the services you provide</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {[
              { id: 'cleaning', label: 'General Cleaning' },
              { id: 'deepClean', label: 'Deep Cleaning' },
              { id: 'laundry', label: 'Laundry' },
              { id: 'ironing', label: 'Ironing' },
              { id: 'windowCleaning', label: 'Window Cleaning' },
            ].map((service) => (
              <div key={service.id} className="flex items-center space-x-2">
                <Checkbox
                  id={service.id}
                  checked={services.has(service.id)}
                  onCheckedChange={() => handleServiceToggle(service.id)}
                />
                <Label htmlFor={service.id} className="cursor-pointer font-normal">
                  {service.label}
                </Label>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Pricing</CardTitle>
            <CardDescription>Set your price range in KZ</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="minPrice">Minimum Price (KZ)</Label>
                <Input
                  id="minPrice"
                  type="number"
                  value={minPrice}
                  onChange={(e) => setMinPrice(e.target.value)}
                  placeholder="5000"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="maxPrice">Maximum Price (KZ)</Label>
                <Input
                  id="maxPrice"
                  type="number"
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(e.target.value)}
                  placeholder="15000"
                  required
                />
              </div>
            </div>
          </CardContent>
        </Card>

        <Button type="submit" disabled={isPending} size="lg" className="w-full gap-2">
          <Save className="h-5 w-5" />
          {isPending ? 'Saving...' : 'Save Profile'}
        </Button>
      </form>
    </div>
  );
}
