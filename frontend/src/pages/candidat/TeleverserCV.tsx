import React, { useState } from 'react';
import { useAppDispatch } from '@/redux/hooks';
import { uploadCv } from '@/redux/candidatSlice';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';

const TeleverserCV: React.FC = () => {
  const dispatch = useAppDispatch();
  const { toast } = useToast();
  const [file, setFile] = useState<File | null>(null);

  const handleUpload = async () => {
    if (!file) return;
    try {
      await dispatch(uploadCv(file)).unwrap();
      toast({ title: 'CV téléversé avec succès' });
      setFile(null);
    } catch (e: any) {
      toast({ title: 'Erreur', description: e.message, variant: 'destructive' });
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <Card>
        <CardHeader>
          <CardTitle>Téléverser un CV</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <input type="file" onChange={(e) => setFile(e.target.files?.[0] || null)} />
          <Button onClick={handleUpload} disabled={!file}>
            Envoyer
          </Button>
        </CardContent>
      </Card>
    </div>
  );
};

export default TeleverserCV;