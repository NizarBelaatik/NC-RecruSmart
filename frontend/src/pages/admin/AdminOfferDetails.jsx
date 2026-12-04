import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import * as offreService from '@/services/offreService';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';

const AdminOfferDetails = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [offre, setOffre] = useState(null);

  useEffect(() => {
    if (user?.role !== 'ADMIN') {
      navigate('/login');
      return;
    }
    offreService.getOffreById(id).then(setOffre).catch(console.error);
  }, [id, user, navigate]);

  if (!offre) return <div>Chargement...</div>;

  return (
    <div className="container mx-auto px-4 py-8">
      <Card>
        <CardHeader>
          <CardTitle>{offre.titre}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          <p>{offre.description}</p>
          <p>Statut: {offre.statut}</p>
        </CardContent>
      </Card>
    </div>
  );
};

export default AdminOfferDetails;