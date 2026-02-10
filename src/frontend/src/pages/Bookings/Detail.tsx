import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function BookingDetail() {
  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <h1 className="text-3xl font-bold">Booking Details</h1>

      <Card>
        <CardHeader>
          <CardTitle>Booking Information</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">Booking details will appear here</p>
        </CardContent>
      </Card>
    </div>
  );
}
