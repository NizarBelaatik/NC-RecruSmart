// Assure-toi que ce fichier est bien inclus dans le build Vite/tsconfig avec jsx: 'react-jsx'.
import { BrowserRouter as Router, Routes, Route, Outlet } from 'react-router-dom';
import { Toaster } from "@/components/ui/toaster";
import AuthLayout from '@/layouts/AuthLayout';
import DashboardLayout from '@/layouts/DashboardLayout';

// Pages
import Home from '@/pages/public/Home';
import Login from '@/pages/public/Login';
import Register from '@/pages/public/Register';
import About from '@/pages/public/About';
import Contact from '@/pages/public/Contact';
import FAQ from '@/pages/public/FAQ';
import Otp from '@/pages/public/Otp';
import ResetPassword from '@/pages/public/ResetPassword';
import ChangePassword from '@/pages/public/ChangePassword';
import NotFound from '@/pages/public/NotFound';

// Candidat Pages
import Offres from '@/pages/candidat/Offres';
import OffreDetail from '@/pages/candidat/OffreDetail';
import Postuler from '@/pages/candidat/Postuler';
import ProfilCandidat from '@/pages/candidat/ProfilCandidat';
import UploadCv from '@/pages/candidat/UploadCv';
import TeleverserCV from '@/pages/candidat/TeleverserCV';
import ModifierCV from '@/pages/candidat/ModifierCV';
import ApercuCV from '@/pages/candidat/ApercuCV';
import Candidatures from '@/pages/candidat/Candidatures';

// Recruteur Pages
import RecruteurDashboard from '@/pages/recruteur/Dashboard';
import CreateOffer from '@/pages/recruteur/CreateOffer';
import MyOffers from '@/pages/recruteur/MyOffers';
import OfferDetails from '@/pages/recruteur/OfferDetails';
import OfferCandidates from '@/pages/recruteur/OfferCandidates';
import ScoreCandidates from '@/pages/recruteur/ScoreCandidates';
import SelectCandidates from '@/pages/recruteur/SelectCandidates.jsx';

// Admin Pages
import AdminDashboard from '@/pages/admin/AdminDashboard';
import AdminOffers from '@/pages/admin/AdminOffers.jsx';
import AdminOfferDetails from '@/pages/admin/AdminOfferDetails.jsx';
import CandidateDashboard from '@/pages/admin/CandidateDashboard';
import JobListings from '@/pages/admin/JobListings';
import ManageApplicants from '@/pages/admin/ManageApplicants';
import PostJob from '@/pages/admin/PostJob';
import Profile from '@/pages/admin/Profile';
import ApplicationStatus from '@/pages/admin/ApplicationStatus';

function App() {
  return (
    <Router>
      <Routes>
        {/* Public Routes (no layout) */}
        <Route path="/" element={<Home />} />
        <Route path="/accueil" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/faq" element={<FAQ />} />

        {/* Auth Routes (AuthLayout) */}
        <Route element={<AuthLayout />}>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/otp" element={<Otp />} />
          <Route path="/password" element={<ResetPassword />} />
          <Route path="/changer-mot-de-passe" element={<ChangePassword />} />
        </Route>

        {/* Dashboard Layout for Candidate, Recruiter, Admin */}
        <Route element={<DashboardLayout />}>
          {/* Candidate Routes */}
          <Route path="/offres" element={<Offres />} />
          <Route path="/offres/:id" element={<OffreDetail />} />
          <Route path="/postuler/:id" element={<Postuler />} />
          <Route path="/profil" element={<ProfilCandidat />} />
          <Route path="/upload-cv" element={<UploadCv />} />
          <Route path="/televerser-cv" element={<TeleverserCV />} />
          <Route path="/modifier-cv" element={<ModifierCV />} />
          <Route path="/apercu-cv" element={<ApercuCV />} />
          <Route path="/candidatures" element={<Candidatures />} />

          {/* Recruiter Routes */}
          <Route path="/dashboard/recruteur" element={<RecruteurDashboard />} />
          <Route path="/recruteur/creer-offre" element={<CreateOffer />} />
          <Route path="/recruteur/mes-offres" element={<MyOffers />} />
          <Route path="/recruteur/offres/:id" element={<OfferDetails />} />
          <Route path="/recruteur/offres/:id/candidats" element={<OfferCandidates />} />
          <Route path="/recruteur/offres/:id/score" element={<ScoreCandidates />} />
          <Route path="/recruteur/selection" element={<SelectCandidates />} />

          {/* Admin Routes */}
          <Route path="/admin/dashboard" element={<AdminDashboard />} />
          <Route path="/admin/offres" element={<AdminOffers />} />
          <Route path="/admin/offres/:id" element={<AdminOfferDetails />} />
          <Route path="/admin/candidate-dashboard" element={<CandidateDashboard />} />
          <Route path="/admin/job-listings" element={<JobListings />} />
          <Route path="/admin/manage-applicants" element={<ManageApplicants />} />
          <Route path="/admin/post-job" element={<PostJob />} />
          <Route path="/admin/profile" element={<Profile />} />
          <Route path="/admin/application-status" element={<ApplicationStatus />} />
        </Route>

        {/* 404 Page */}
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Toaster />
    </Router>
  );
}

export default App;