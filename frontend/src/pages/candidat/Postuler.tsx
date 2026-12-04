import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import * as candidatService from '@/services/candidatervice';
import { useToast } from '@/hooks/use-toast';

const Postuler: React.FC = () => {
  const { id } = useParams();
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);

  const handleApply = async () => {
    if (!id) return;
    setLoading(true);
    try {
      await candidatService.candidature(id);
      toast({ title: "Candidature envoyée" });
      setDone(true);
    } catch (e: any) {
      toast({ title: "Erreur", description: e.message, variant: 'destructive' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <Card>
        <CardHeader>
          <CardTitle>Postuler à l'offre {id}</CardTitle>
        </CardHeader>
        <CardContent>
        <p>Confirmez votre candidature.</p>
          <Button className="mt-4" onClick={handleApply} disabled={loading || done}>
            {done ? 'Candidature envoyée' : loading ? 'Envoi...' : 'Soumettre ma candidature'}
          </Button>
        </CardContent>
      </Card>
    </div>
  );
};

export default Postuler;