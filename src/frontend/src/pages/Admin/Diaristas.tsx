import { useAdminGetAllDiaristas, useAdminDeleteDiarista } from '../../hooks/useQueries';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Trash2 } from 'lucide-react';

export default function AdminDiaristas() {
  const { data: diaristas = [], isLoading } = useAdminGetAllDiaristas();
  const { mutate: deleteDiarista } = useAdminDeleteDiarista();

  const handleDelete = (id: string, name: string) => {
    if (confirm(`Are you sure you want to delete ${name}'s profile?`)) {
      deleteDiarista(id);
    }
  };

  if (isLoading) {
    return <div className="text-center">Loading diaristas...</div>;
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Diarista Management</h1>
        <p className="text-muted-foreground">View and manage all diarista profiles</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>All Diaristas ({diaristas.length})</CardTitle>
          <CardDescription>Registered service providers</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Name</TableHead>
                  <TableHead>City</TableHead>
                  <TableHead>Services</TableHead>
                  <TableHead>Price Range</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {diaristas.map(([principal, profile]) => (
                  <TableRow key={principal.toString()}>
                    <TableCell className="font-medium">{profile.name}</TableCell>
                    <TableCell>{profile.city}</TableCell>
                    <TableCell>{profile.servicesOffered.length} services</TableCell>
                    <TableCell>
                      {Number(profile.priceRange[0]).toLocaleString()} - {Number(profile.priceRange[1]).toLocaleString()} KZ
                    </TableCell>
                    <TableCell className="text-right">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleDelete(principal.toString(), profile.name)}
                      >
                        <Trash2 className="h-4 w-4 text-destructive" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
