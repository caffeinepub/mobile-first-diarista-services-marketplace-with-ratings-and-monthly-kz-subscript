import { useState } from 'react';
import { useParams, useNavigate } from '@tanstack/react-router';
import { useGetDiaristaById } from '../../hooks/useQueries';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowLeft, Calendar } from 'lucide-react';

export default function RequestBooking() {
  const { diaristaId } = useParams({ from: '/request-booking/$diaristaId' });
  const navigate = useNavigate();
  const { data: diarista } = useGetDiaristaById(diaristaId);

  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [address, setAddress] = useState('');
  const [notes, setNotes] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Booking functionality will be available soon!');
  };

  if (!diarista) {
    return <div className="text-center">Loading...</div>;
  }

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <Button variant="ghost" onClick={() => navigate({ to: '/diarista/$id', params: { id: diaristaId } })} className="gap-2">
        <ArrowLeft className="h-4 w-4" />
        Back to Profile
      </Button>

      <div>
        <h1 className="text-3xl font-bold">Request Booking</h1>
        <p className="text-muted-foreground">Book {diarista.name} for a service</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>Service Details</CardTitle>
            <CardDescription>When and where do you need the service?</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="date">Date</Label>
                <Input
                  id="date"
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="time">Time</Label>
                <Input
                  id="time"
                  type="time"
                  value={time}
                  onChange={(e) => setTime(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="address">Service Address</Label>
              <Input
                id="address"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="Enter your full address"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="notes">Additional Notes (optional)</Label>
              <Textarea
                id="notes"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Any special requirements or instructions..."
                rows={3}
              />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Price Estimate</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-bold text-primary">
                {Number(diarista.priceRange[0]).toLocaleString()} KZ
              </span>
              <span className="text-muted-foreground">to</span>
              <span className="text-2xl font-semibold">
                {Number(diarista.priceRange[1]).toLocaleString()} KZ
              </span>
            </div>
            <p className="mt-2 text-sm text-muted-foreground">
              Final price will be confirmed by the diarista
            </p>
          </CardContent>
        </Card>

        <Button type="submit" size="lg" className="w-full gap-2">
          <Calendar className="h-5 w-5" />
          Send Booking Request
        </Button>
      </form>
    </div>
  );
}
