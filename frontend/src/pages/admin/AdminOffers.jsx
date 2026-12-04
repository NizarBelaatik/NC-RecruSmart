import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import * as offreService from '@/services/offreService';
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from '@/components/ui/table';
import { Button } from '@/components/ui/button';

const AdminOffers = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [offres, setOffres] = useState([]);

  useEffect(() => {
    if (user?.role !== 'ADMIN') {
      navigate('/login');
      return;
    }
    offreService.getOffresAdmin().then(setOffres).catch(console.error);
  }, [user, navigate]);

  const remove = (id) => {
    offreService.deleteOffre(id).then(() => {
      setOffres((prev) => prev.filter((o) => o._id !== id));
    });
  };

  return (
    <div className="container mx-auto px-4 py-8 space-y-4">
      <h1 className="text-2xl font-bold">Offres</h1>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Titre</TableHead>
            <TableHead>Statut</TableHead>
            <TableHead>Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {offres.map((o) => (
            <TableRow key={o._id}>
              <TableCell>{o.titre}</TableCell>
              <TableCell>{o.statut}</TableCell>
              <TableCell className="space-x-2">
                <Button size="sm" variant="outline" asChild>
                  <Link to={`/admin/offres/${o._id}`}>Voir</Link>
                </Button>
                <Button size="sm" onClick={() => remove(o._id)}>
                  Supprimer
                </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
};

export default AdminOffers;