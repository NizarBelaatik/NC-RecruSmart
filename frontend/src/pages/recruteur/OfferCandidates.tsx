import React from 'react';
import { useParams } from 'react-router-dom';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';

const OfferCandidates = () => {
  const { id } = useParams();

  return (
    <div className="container mx-auto px-4 py-8">
      <Card>
        <CardHeader>
          <CardTitle>Candidats pour l'offre {id}</CardTitle>
        </CardHeader>
        <CardContent>
          <p>Liste des candidats à venir...</p>
        </CardContent>
      </Card>
    </div>
  );
};

export default OfferCandidates;