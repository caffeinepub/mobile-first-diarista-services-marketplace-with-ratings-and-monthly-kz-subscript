import { useState } from 'react';
import { useGetCallerUserProfile, useSaveCallerUserProfile } from '../hooks/useQueries';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Pencil, Save, X } from 'lucide-react';
import type { UserProfile } from '../backend';

export default function Profile() {
  const { data: userProfile, isLoading } = useGetCallerUserProfile();
  const { mutate: saveProfile, isPending } = useSaveCallerUserProfile();
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState<UserProfile | null>(null);

  if (isLoading) {
    return <div className="text-center">Loading profile...</div>;
  }

  if (!userProfile) {
    return <div className="text-center">Profile not found</div>;
  }

  const handleEdit = () => {
    setFormData(userProfile);
    setIsEditing(true);
  };

  const handleCancel = () => {
    setFormData(null);
    setIsEditing(false);
  };

  const handleSave = () => {
    if (formData) {
      saveProfile(formData, {
        onSuccess: () => {
          setIsEditing(false);
          setFormData(null);
        },
      });
    }
  };

  const displayData = formData || userProfile;
  const roleLabel = displayData.role === 'Client' ? 'Client' : 'Diarista';

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">My Profile</h1>
        {!isEditing && (
          <Button onClick={handleEdit} variant="outline" className="gap-2">
            <Pencil className="h-4 w-4" />
            Edit
          </Button>
        )}
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>{displayData.name}</CardTitle>
              <CardDescription>Account Information</CardDescription>
            </div>
            <Badge variant={displayData.role === 'Client' ? 'default' : 'secondary'}>
              {roleLabel}
            </Badge>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          {isEditing ? (
            <>
              <div className="space-y-2">
                <Label htmlFor="name">Full Name</Label>
                <Input
                  id="name"
                  value={displayData.name}
                  onChange={(e) => setFormData({ ...displayData, name: e.target.value })}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="phone">Phone Number</Label>
                <Input
                  id="phone"
                  value={displayData.phone}
                  onChange={(e) => setFormData({ ...displayData, phone: e.target.value })}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="city">City / Service Area</Label>
                <Input
                  id="city"
                  value={displayData.city}
                  onChange={(e) => setFormData({ ...displayData, city: e.target.value })}
                />
              </div>

              <div className="flex gap-2 pt-4">
                <Button onClick={handleCancel} variant="outline" className="flex-1 gap-2">
                  <X className="h-4 w-4" />
                  Cancel
                </Button>
                <Button onClick={handleSave} disabled={isPending} className="flex-1 gap-2">
                  <Save className="h-4 w-4" />
                  {isPending ? 'Saving...' : 'Save Changes'}
                </Button>
              </div>
            </>
          ) : (
            <>
              <div>
                <Label className="text-muted-foreground">Phone</Label>
                <p className="text-lg">{displayData.phone}</p>
              </div>

              <div>
                <Label className="text-muted-foreground">City</Label>
                <p className="text-lg">{displayData.city}</p>
              </div>

              <div>
                <Label className="text-muted-foreground">Account Type</Label>
                <p className="text-lg">{roleLabel}</p>
              </div>
            </>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
