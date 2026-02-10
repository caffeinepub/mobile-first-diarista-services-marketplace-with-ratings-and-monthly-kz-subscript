import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function MessageThread() {
  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <h1 className="text-3xl font-bold">Message Thread</h1>

      <Card>
        <CardHeader>
          <CardTitle>Conversation</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">Messages will appear here</p>
        </CardContent>
      </Card>
    </div>
  );
}
