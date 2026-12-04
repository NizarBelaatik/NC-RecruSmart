import React, { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { useAppDispatch, useAppSelector } from '@/redux/hooks';
import { fetchProfil, updateProfil } from '@/redux/candidatSlice';

const ProfilCandidat: React.FC = () => {
  const dispatch = useAppDispatch();
  const { loading, profil } = useAppSelector((state: any) => state.candidat);

  const [anneesExperience, setAnneesExperience] = useState('');
  const [niveauEtude, setNiveauEtude] = useState('');
  const [linkedinUrl, setLinkedinUrl] = useState('');
  const [githubUrl, setGithubUrl] = useState('');
  const [portfolioUrl, setPortfolioUrl] = useState('');
  const [domaines, setDomaines] = useState('');

  useEffect(() => {
    dispatch(fetchProfil());
  }, [dispatch]);

  useEffect(() => {
    if (profil) {
      setAnneesExperience(profil.anneesExperience || '');
      setNiveauEtude(profil.niveauEtude || '');
      setLinkedinUrl(profil.linkedinUrl || '');
      setGithubUrl(profil.githubUrl || '');
      setPortfolioUrl(profil.portfolioUrl || '');
      setDomaines(profil.domaines ? profil.domaines.join(', ') : '');
    }
  }, [profil]);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    dispatch(updateProfil({
      anneesExperience: Number(anneesExperience),
      niveauEtude,
      linkedinUrl,
      githubUrl,
      portfolioUrl,
      domaines: domaines.split(',').map((d) => d.trim()).filter(Boolean),
    }));
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <Card>
        <CardHeader>
          <CardTitle>Mon Profil Candidat</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {loading && <p>Chargement...</p>}
          {profil && (
            <form onSubmit={handleSave} className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1">Années d'expérience</label>
                <Input value={anneesExperience} onChange={(e) => setAnneesExperience(e.target.value)} />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Niveau d'étude</label>
                <Input value={niveauEtude} onChange={(e) => setNiveauEtude(e.target.value)} />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Domaines (séparés par des virgules)</label>
                <Input value={domaines} onChange={(e) => setDomaines(e.target.value)} />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">LinkedIn</label>
                <Input value={linkedinUrl} onChange={(e) => setLinkedinUrl(e.target.value)} />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">GitHub</label>
                <Input value={githubUrl} onChange={(e) => setGithubUrl(e.target.value)} />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Portfolio</label>
                <Input value={portfolioUrl} onChange={(e) => setPortfolioUrl(e.target.value)} />
              </div>
              <Button type="submit">Enregistrer</Button>
            </form>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default ProfilCandidat;