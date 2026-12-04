import React, { useState } from 'react';
import * as offreService from '@/services/offreService';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

const CreateOffer = () => {
  const [titre, setTitre] = useState('');
  const [description, setDescription] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await offreService.createOffre({ titre, description });
      setTitre('');
      setDescription('');
      setMessage('Offre créée');
    } catch (err) {
      console.error(err);
      setMessage('Erreur lors de la création');
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <Card>
        <CardHeader>
          <CardTitle>Créer une Offre</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <Input
              value={titre}
              onChange={(e) => setTitre(e.target.value)}
              placeholder="Titre"
            />
            <Input
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Description"
            />
            <Button type="submit">Créer</Button>
          </form>
          {message && <p className="mt-2">{message}</p>}
        </CardContent>
      </Card>
    </div>
  );
};

export default CreateOffer;