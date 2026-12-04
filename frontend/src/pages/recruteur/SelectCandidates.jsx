import React, { useState } from 'react';
import * as offreService from '@/services/offreService';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

const SelectCandidates = () => {
  const [offreId, setOffreId] = useState('');
  const [candidatId, setCandidatId] = useState('');
  const [message, setMessage] = useState('');

  const handleSelect = async () => {
    try {
      await offreService.selectionnerCandidat({ offreId, candidatId });
      setMessage('Candidat sélectionné');
    } catch (e) {
      console.error(e);
      setMessage('Erreur');
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <Card>
        <CardHeader>
          <CardTitle>Sélectionner un candidat</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <Input
            value={offreId}
            onChange={(e) => setOffreId(e.target.value)}
            placeholder="Offre ID"
          />
          <Input
            value={candidatId}
            onChange={(e) => setCandidatId(e.target.value)}
            placeholder="Candidat ID"
          />
          <Button onClick={handleSelect}>Sélectionner</Button>
          {message && <p>{message}</p>}
        </CardContent>
      </Card>
    </div>
  );
};

export default SelectCandidates;