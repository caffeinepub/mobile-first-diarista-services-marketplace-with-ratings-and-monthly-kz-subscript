import { useState, useMemo } from 'react';
import { useGetAllDiaristas } from '../../hooks/useQueries';
import { useNavigate } from '@tanstack/react-router';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { MapPin, Star } from 'lucide-react';
import type { ServiceType } from '../../backend';

export default function BrowseDiaristas() {
  const { data: diaristas = [], isLoading } = useGetAllDiaristas();
  const navigate = useNavigate();
  const [serviceFilter, setServiceFilter] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'price-low' | 'price-high'>('price-low');

  const filteredAndSorted = useMemo(() => {
    let result = [...diaristas];

    if (serviceFilter !== 'all') {
      result = result.filter(d => 
        d.servicesOffered.some(s => {
          if (serviceFilter === 'cleaning') return s.__kind__ === 'cleaning';
          if (serviceFilter === 'laundry') return s.__kind__ === 'laundry';
          if (serviceFilter === 'ironing') return s.__kind__ === 'ironing';
          if (serviceFilter === 'deepClean') return s.__kind__ === 'deepClean';
          if (serviceFilter === 'windowCleaning') return s.__kind__ === 'windowCleaning';
          return false;
        })
      );
    }

    result.sort((a, b) => {
      const aMin = Number(a.priceRange[0]);
      const bMin = Number(b.priceRange[0]);
      return sortBy === 'price-low' ? aMin - bMin : bMin - aMin;
    });

    return result;
  }, [diaristas, serviceFilter, sortBy]);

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

  if (isLoading) {
    return <div className="text-center">Loading diaristas...</div>;
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Find a Diarista</h1>
        <p className="text-muted-foreground">Browse trusted cleaning professionals in your area</p>
      </div>

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <Select value={serviceFilter} onValueChange={setServiceFilter}>
          <SelectTrigger className="w-full sm:w-[200px]">
            <SelectValue placeholder="Filter by service" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Services</SelectItem>
            <SelectItem value="cleaning">Cleaning</SelectItem>
            <SelectItem value="deepClean">Deep Clean</SelectItem>
            <SelectItem value="laundry">Laundry</SelectItem>
            <SelectItem value="ironing">Ironing</SelectItem>
            <SelectItem value="windowCleaning">Window Cleaning</SelectItem>
          </SelectContent>
        </Select>

        <Select value={sortBy} onValueChange={(v) => setSortBy(v as any)}>
          <SelectTrigger className="w-full sm:w-[200px]">
            <SelectValue placeholder="Sort by" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="price-low">Price: Low to High</SelectItem>
            <SelectItem value="price-high">Price: High to Low</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {filteredAndSorted.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-12 text-center">
          <img 
            src="/assets/generated/empty-search.dim_1200x800.png" 
            alt="No results" 
            className="mb-6 h-48 w-auto rounded-lg opacity-75"
          />
          <h3 className="text-xl font-semibold">No diaristas found</h3>
          <p className="text-muted-foreground">Try adjusting your filters</p>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filteredAndSorted.map((diarista) => (
            <Card key={diarista.id.toString()} className="transition-shadow hover:shadow-lg">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <CardTitle className="line-clamp-1">{diarista.name}</CardTitle>
                    <CardDescription className="flex items-center gap-1 mt-1">
                      <MapPin className="h-3 w-3" />
                      {diarista.city}
                    </CardDescription>
                  </div>
                  <div className="flex items-center gap-1 text-sm">
                    <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    <span className="font-medium">4.8</span>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="line-clamp-2 text-sm text-muted-foreground">{diarista.bio}</p>
                
                <div className="flex flex-wrap gap-1">
                  {diarista.servicesOffered.slice(0, 3).map((service, idx) => (
                    <Badge key={idx} variant="secondary" className="text-xs">
                      {formatServiceType(service)}
                    </Badge>
                  ))}
                  {diarista.servicesOffered.length > 3 && (
                    <Badge variant="outline" className="text-xs">
                      +{diarista.servicesOffered.length - 3}
                    </Badge>
                  )}
                </div>

                <div className="flex items-center justify-between pt-2">
                  <div>
                    <p className="text-xs text-muted-foreground">Starting at</p>
                    <p className="text-lg font-bold text-primary">
                      {Number(diarista.priceRange[0]).toLocaleString()} KZ
                    </p>
                  </div>
                  <Button 
                    onClick={() => navigate({ to: '/diarista/$id', params: { id: diarista.id.toString() } })}
                  >
                    View Profile
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
