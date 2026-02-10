import { useParams, useNavigate } from '@tanstack/react-router';
import { useGetDiaristaById } from '../../hooks/useQueries';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { MapPin, Star, Calendar, ArrowLeft } from 'lucide-react';
import type { ServiceType, Availability } from '../../backend';

export default function DiaristaPublicProfile() {
  const { id } = useParams({ from: '/diarista/$id' });
  const navigate = useNavigate();
  const { data: diarista, isLoading } = useGetDiaristaById(id);

  const formatServiceType = (service: ServiceType): string => {
    switch (service.__kind__) {
      case 'cleaning': return 'Cleaning';
      case 'laundry': return 'Laundry';
      case 'ironing': return 'Ironing';
      case 'deepClean': return 'Deep Clean';
      case 'windowCleaning': return 'Window Cleaning';
      case 'other': return service.other;
      default: return 'Service';
    }
  };

  const formatAvailability = (avail: Availability): string => {
    const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const days = avail.days.map(d => dayNames[Number(d)]).join(', ');
    const start = `${Math.floor(Number(avail.startTime) / 60)}:${(Number(avail.startTime) % 60).toString().padStart(2, '0')}`;
    const end = `${Math.floor(Number(avail.endTime) / 60)}:${(Number(avail.endTime) % 60).toString().padStart(2, '0')}`;
    return `${days}: ${start} - ${end}`;
  };

  if (isLoading) {
    return <div className="text-center">Loading profile...</div>;
  }

  if (!diarista) {
    return <div className="text-center">Diarista not found</div>;
  }

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <Button variant="ghost" onClick={() => navigate({ to: '/browse' })} className="gap-2">
        <ArrowLeft className="h-4 w-4" />
        Back to Browse
      </Button>

      <Card>
        <CardHeader>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div className="flex-1">
              <CardTitle className="text-3xl">{diarista.name}</CardTitle>
              <CardDescription className="flex items-center gap-1 mt-2 text-base">
                <MapPin className="h-4 w-4" />
                {diarista.city}
              </CardDescription>
            </div>
            <div className="flex items-center gap-2 rounded-lg bg-accent/50 px-4 py-2">
              <Star className="h-5 w-5 fill-yellow-400 text-yellow-400" />
              <div>
                <p className="text-2xl font-bold">4.8</p>
                <p className="text-xs text-muted-foreground">12 reviews</p>
              </div>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          <div>
            <h3 className="mb-2 font-semibold">About</h3>
            <p className="text-muted-foreground">{diarista.bio}</p>
          </div>

          <Separator />

          <div>
            <h3 className="mb-3 font-semibold">Services Offered</h3>
            <div className="flex flex-wrap gap-2">
              {diarista.servicesOffered.map((service, idx) => (
                <Badge key={idx} variant="secondary">
                  {formatServiceType(service)}
                </Badge>
              ))}
            </div>
          </div>

          <Separator />

          <div>
            <h3 className="mb-3 font-semibold">Pricing</h3>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-bold text-primary">
                {Number(diarista.priceRange[0]).toLocaleString()} KZ
              </span>
              <span className="text-muted-foreground">to</span>
              <span className="text-2xl font-semibold">
                {Number(diarista.priceRange[1]).toLocaleString()} KZ
              </span>
            </div>
            <p className="mt-1 text-sm text-muted-foreground">Per service</p>
          </div>

          <Separator />

          <div>
            <h3 className="mb-3 flex items-center gap-2 font-semibold">
              <Calendar className="h-5 w-5" />
              Availability
            </h3>
            <div className="space-y-2">
              {diarista.availability.map((avail, idx) => (
                <div key={idx} className="rounded-lg bg-muted/50 px-3 py-2 text-sm">
                  {formatAvailability(avail)}
                </div>
              ))}
            </div>
          </div>

          <Separator />

          <Button 
            size="lg" 
            className="w-full"
            onClick={() => navigate({ to: '/request-booking/$diaristaId', params: { diaristaId: id } })}
          >
            Request Booking
          </Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Reviews</CardTitle>
          <CardDescription>What clients are saying</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-center text-muted-foreground py-8">
            Reviews will appear here after completed bookings
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
