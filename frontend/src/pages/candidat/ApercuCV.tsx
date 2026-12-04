import React, { useEffect } from 'react';
import { useAppDispatch, useAppSelector } from '@/redux/hooks';
import { fetchProfil } from '@/redux/candidatSlice';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';

const ApercuCV: React.FC = () => {
  const dispatch = useAppDispatch();
  const { profil, cvUrl } = useAppSelector((state: any) => state.candidat);

  useEffect(() => {
    dispatch(fetchProfil());
  }, [dispatch]);

  const url = profil?.urlCv || cvUrl;

  return (
    <div className="container mx-auto px-4 py-8">
      <Card>
        <CardHeader>
          <CardTitle>Aperçu du CV</CardTitle>
        </CardHeader>
        <CardContent>
          {url ? (
            <a href={url} target="_blank" rel="noopener noreferrer" className="underline">
              Télécharger mon CV
            </a>
          ) : (
            <p>Aucun CV disponible</p>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default ApercuCV;