import React from 'react';
import { useParams } from 'react-router-dom';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';

const OfferDetails = () => {
  const { id } = useParams();

  return (
    <div className="container mx-auto px-4 py-8">
      <Card>
        <CardHeader>
          <CardTitle>Détails de l'offre {id}</CardTitle>
        </CardHeader>
        <CardContent>
          <p>Détails de l'offre à venir...</p>
        </CardContent>
      </Card>
    </div>
  );
};

export default OfferDetails;