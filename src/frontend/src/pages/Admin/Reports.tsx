import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { AlertTriangle } from 'lucide-react';

export default function AdminReports() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Reports & Moderation</h1>
        <p className="text-muted-foreground">Review and manage user reports</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <AlertTriangle className="h-5 w-5" />
            User Reports
          </CardTitle>
          <CardDescription>Reports will appear here when users flag content or behavior</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col items-center justify-center py-12 text-center">
            <p className="text-muted-foreground">
              No reports yet. User safety reports will be displayed here.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
