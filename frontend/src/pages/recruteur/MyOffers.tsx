import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import * as offreService from '@/services/offreService';

const MyOffers = () => {
  const [offres, setOffres] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    offreService.getMesOffres().then(setOffres).catch(console.error);
  }, []);

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Mes Offres</h1>
        <Button onClick={() => navigate('/recruteur/creer-offre')}>Créer une nouvelle offre</Button>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Liste de mes offres</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="space-y-2">
            {offres.map((o) => (
              <li key={o._id}>{o.titre}</li>
            ))}
          </ul>
        </CardContent>
      </Card>
    </div>
  );
};

export default MyOffers;