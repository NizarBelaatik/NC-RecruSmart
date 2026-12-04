import React, { useEffect, useState } from 'react';
import { useAppSelector } from '@/redux/hooks';
import * as offreService from '@/services/offreService';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';

interface Candidature {
  offreId: string;
  candidature: {
    dateCandidature: string;
    score?: number;
  };
}

const Candidatures: React.FC = () => {
  const user = useAppSelector((state: any) => state.auth.user);
  const [candidatures, setCandidatures] = useState<Candidature[]>([]);

  useEffect(() => {
    const load = async () => {
      if (!user) return;
      try {
        const data = await offreService.getCandidaturesUtilisateur(user.id);
        setCandidatures(data);
      } catch (e) {
        console.error(e);
      }
    };
    load();
  }, [user]);

  return (
    <div className="container mx-auto px-4 py-8 space-y-4">
      <h1 className="text-2xl font-bold">Mes Candidatures</h1>
      {candidatures.length === 0 && <p>Aucune candidature.</p>}
      {candidatures.map((c) => (
        <Card key={c.offreId}>
          <CardHeader>
            <CardTitle>Offre {c.offreId}</CardTitle>
          </CardHeader>
          <CardContent>
            <p>Date: {new Date(c.candidature.dateCandidature).toLocaleDateString()}</p>
            {c.candidature.score != null && <p>Score: {c.candidature.score}</p>}
          </CardContent>
        </Card>
      ))}
    </div>
  );
};

export default Candidatures;