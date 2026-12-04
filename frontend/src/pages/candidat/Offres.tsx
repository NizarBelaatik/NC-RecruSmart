import React, { useState } from 'react';
import JobCard from '@/components/common/JobCard';
import JobDetails from '@/components/common/JobDetails';
import { ResizablePanelGroup, ResizablePanel, ResizableHandle } from '@/components/ui/resizable';

const offres = [
  {
    _id: "6853d8aa11bddcd28baf27ee",
    titre: "Ingénieur IA",
    description: "Vous participerez à la conception de modèles d'apprentissage automatique pour nos projets innovants.",
    competences: ["Python", "TensorFlow", "Scikit-learn", "Pandas"],
    statut: "OPEN",
    lieu: "Lyon",
    dateExpiration: "2025-10-01T00:00:00.000Z",
    domaine: "IA engineer",
    langue: "Français",
    niveauEtude: "BAC+5",
    anneesExperience: 3,
    recruteurId: "68536b2bcfec61ecb24f8a82",
    createdAt: "2025-06-19T09:30:18.222Z",
    __v: 0
  },
  {
    _id: "6854391519348fc5afe025c8",
    titre: "IA",
    description: "Vous participerez à la conception de modèles d'apprentissage automatique pour nos projets innovants.",
    competences: ["Python", "TensorFlow", "Scikit-learn", "Pandas"],
    statut: "OPEN",
    lieu: "Lyon",
    dateExpiration: "2025-10-01T00:00:00.000Z",
    domaine: "IA engineer",
    langue: "Français",
    niveauEtude: "BAC+5",
    anneesExperience: 3,
    recruteurId: "68536b2bcfec61ecb24f8a82",
    createdAt: "2025-06-19T16:21:41.908Z",
    __v: 0
  }
];

const Offres: React.FC = () => {
  // Adapt offres to JobCard expected props
  const jobs = offres.map((offre) => ({
    id: offre._id,
    title: offre.titre,
    company: offre.domaine,
    companyLogo: '', // You can add a logo URL if available
    location: offre.lieu,
    salary: 'Non spécifié',
    type: 'Temps plein',
    status: offre.statut,
    description: offre.description,
    skills: offre.competences,
    postedDate: new Date(offre.createdAt).toLocaleDateString(),
    applicants: 0
  }));

  const [selected, setSelected] = useState(jobs[0]);

  return (
    <div className="container mx-auto px-4 py-8 space-y-6">
      <h1 className="text-3xl font-bold">Toutes les Offres</h1>
      <ResizablePanelGroup direction="horizontal" className="h-[70vh]">
        <ResizablePanel defaultSize={40} minSize={30} className="overflow-y-auto p-2">
          <div className="space-y-4">
            {jobs.map((job) => (
              <div key={job.id} onClick={() => setSelected(job)} className="cursor-pointer">
                <JobCard
                  job={job}
                  className={job.id === selected.id ? 'border-primary' : ''}
                />
              </div>
            ))}
          </div>
        </ResizablePanel>
        <ResizableHandle withHandle />
        <ResizablePanel defaultSize={60} minSize={40} className="overflow-y-auto p-2">
          <JobDetails job={selected} />
        </ResizablePanel>
      </ResizablePanelGroup>
    </div>
  );
};

export default Offres;
