import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { useAppDispatch, useAppSelector } from '@/redux/hooks';
import { fetchProfil, uploadCv as uploadCvAction, updateCv } from '@/redux/candidatSlice';

const UploadCv: React.FC = () => {
  const dispatch = useAppDispatch();
  const { toast } = useToast();
  const { profil, cvUrl } = useAppSelector((state: any) => state.candidat);
  const [file, setFile] = useState<File | null>(null);

  useEffect(() => {
    dispatch(fetchProfil());
  }, [dispatch]);

  const handleUpload = async () => {
    if (!file) return;
    try {
      if (profil?.urlCv || cvUrl) {
        await dispatch(updateCv(file)).unwrap();
        toast({ title: 'CV mis à jour' });
      } else {
        await dispatch(uploadCvAction(file)).unwrap();
        toast({ title: 'CV uploadé avec succès' });
      }
    } catch (e: any) {
      toast({ title: 'Erreur', description: e.message, variant: 'destructive' });
    }
  };
  const currentUrl = profil?.urlCv || cvUrl;

  return (
    <div className="container mx-auto px-4 py-8">
      <Card>
        <CardHeader>
          <CardTitle>Upload de CV</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {currentUrl && (
            <a href={currentUrl} target="_blank" rel="noopener noreferrer" className="text-sm underline">
              Voir mon CV actuel
            </a>
          )}
          <input type="file" onChange={(e) => setFile(e.target.files?.[0] || null)} />
          <Button className="mt-4" onClick={handleUpload} disabled={!file}>
            {currentUrl ? 'Mettre à jour' : 'Envoyer'}
          </Button>
        </CardContent>
      </Card>
    </div>
  );
};

export default UploadCv;