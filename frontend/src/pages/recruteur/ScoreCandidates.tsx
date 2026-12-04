import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import * as offreService from '@/services/offreService';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

const ScoreCandidates = () => {
  const { id } = useParams();
  const [top, setTop] = useState('');
  const [message, setMessage] = useState('');

  const handleScore = async () => {
    try {
      await offreService.triggerScoring(id, top);
      setMessage('Scoring lancé');
    } catch (e) {
      console.error(e);
      setMessage('Erreur');
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <Card>
        <CardHeader>
          <CardTitle>Scorer les candidats pour l'offre {id}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <Input
            value={top}
            onChange={(e) => setTop(e.target.value)}
            placeholder="Nombre de candidats"
          />
          <Button onClick={handleScore}>Lancer le scoring</Button>
          {message && <p>{message}</p>}
        </CardContent>
      </Card>
    </div>
  );
};

export default ScoreCandidates;