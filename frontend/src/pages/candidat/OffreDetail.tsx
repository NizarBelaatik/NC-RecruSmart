import React from 'react';
import { useParams } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

const mockOffres = [
  {
    _id: '1',
    titre: "Développeur React",
    domaine: "Informatique",
    type: "CDI",
    description: "Développez des applications web modernes avec React.",
    lieu: "Paris",
  },
  {
    _id: '2',
    titre: "Designer UX/UI",
    domaine: "Design",
    type: "CDD",
    description: "Créez des interfaces utilisateurs intuitives et attractives.",
    lieu: "Lyon",
  },
  {
    _id: '3',
    titre: "Chef de projet",
    domaine: "Gestion de projet",
    type: "Stage",
    description: "Gérez des projets innovants dans une équipe dynamique.",
    lieu: "Marseille",
  },
];

const OffreDetail: React.FC = () => {
  const { id } = useParams();
  const offre = mockOffres.find((o) => o._id === id);

  return (
    <div className="container mx-auto px-4 py-8">
      <Card>
        <CardHeader>
          <CardTitle className="text-2xl">{offre?.titre || 'Offre'}</CardTitle>
          {offre && <Badge variant="secondary">{offre.type}</Badge>}
        </CardHeader>
        <CardContent>
          {offre ? (
            <p className="whitespace-pre-wrap">{offre.description}</p>
          ) : (
            <p>Offre introuvable...</p>
          )}
          <Button className="mt-4" disabled={!id}>Postuler</Button>
        </CardContent>
      </Card>
    </div>
  );
};

export default OffreDetail;
