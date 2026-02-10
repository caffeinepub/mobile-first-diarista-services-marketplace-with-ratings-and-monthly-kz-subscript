import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { MessageSquare } from 'lucide-react';

export default function MessagesList() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Messages</h1>
        <p className="text-muted-foreground">Chat with your clients or diaristas</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <MessageSquare className="h-5 w-5" />
            Conversations
          </CardTitle>
          <CardDescription>Your message threads will appear here</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col items-center justify-center py-12 text-center">
            <img 
              src="/assets/generated/empty-messages.dim_1200x800.png" 
              alt="No messages" 
              className="mb-6 h-48 w-auto rounded-lg opacity-75"
            />
            <p className="text-muted-foreground">
              No messages yet. Messages will appear after booking requests.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
