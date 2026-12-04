import React from 'react';
import { useLocation, Link } from 'react-router-dom';
import { cn } from '@/lib/utils';
// import { useAuth } from '@/context/AuthContext';
import {
  BriefcaseBusiness,
  LayoutDashboard,
  FileText,
  Clock,
  UserCircle,
  FileEdit,
  Users,
  LogOut,
  Settings,
  HelpCircle,
  BarChart2,
  ListOrdered,
  UserCheck,
  UserPlus,
  UserCog,
  FilePlus,
  FileSearch,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { ScrollArea } from '@/components/ui/scroll-area';

export default function Sidebar(props: any) {
  const location = useLocation();
  // const { user } = useAuth();
  const role = props.user?.role;

  const candidateLinks = [
    { title: 'Dashboard', href: '/admin/candidate-dashboard', icon: <LayoutDashboard className="h-5 w-5" /> },
    { title: 'Job Listings', href: '/admin/job-listings', icon: <FileText className="h-5 w-5" /> },
    { title: 'Applications', href: '/admin/application-status', icon: <Clock className="h-5 w-5" /> },
    { title: 'Profile', href: '/admin/profile', icon: <UserCircle className="h-5 w-5" /> },
  ];

  const recruiterLinks = [
    { title: 'Dashboard', href: '/dashboard/recruteur', icon: <LayoutDashboard className="h-5 w-5" /> },
    { title: 'Post Job', href: '/admin/post-job', icon: <FileEdit className="h-5 w-5" /> },
    { title: 'Manage Applicants', href: '/admin/manage-applicants', icon: <Users className="h-5 w-5" /> },
    { title: 'Profile', href: '/admin/profile', icon: <UserCircle className="h-5 w-5" /> },
  ];

  const adminLinks = [
    { title: 'Dashboard', href: '/admin/dashboard', icon: <BarChart2 className="h-5 w-5" /> },
    { title: 'Offers', href: '/admin/offres', icon: <ListOrdered className="h-5 w-5" /> },
    { title: 'Candidates', href: '/admin/candidate-dashboard', icon: <UserCheck className="h-5 w-5" /> },
    { title: 'Job Listings', href: '/admin/job-listings', icon: <FileSearch className="h-5 w-5" /> },
    { title: 'Manage Applicants', href: '/admin/manage-applicants', icon: <Users className="h-5 w-5" /> },
    { title: 'Post Job', href: '/admin/post-job', icon: <FilePlus className="h-5 w-5" /> },
    { title: 'Profile', href: '/admin/profile', icon: <UserCog className="h-5 w-5" /> },
    { title: 'Application Status', href: '/admin/application-status', icon: <Clock className="h-5 w-5" /> },
  ];

  let links = [];
  if (role === 'admin' || role === 'ADMIN') {
    links = adminLinks;
  } else if (role === 'recruiter' || role === 'RECRUTEUR') {
    links = recruiterLinks;
  } else if (role === 'candidate' || role === 'CANDIDAT') {
    links = candidateLinks;
  }

  return (
    <div className="w-64 h-full flex flex-col border-r bg-card">
      {/* Logo */}
      <div className="px-6 py-5 flex items-center border-b">
        <Link to="/" className="flex items-center space-x-2 font-semibold text-lg">
          <BriefcaseBusiness className="h-6 w-6 text-primary" />
          <span>RecruSmart</span>
        </Link>
      </div>

      {/* User */}
      {props.user ? (
        <div className="p-4 border-b">
          <div className="flex items-center space-x-3">
            <div className="relative">
              <img
                src={props.user?.profilePicture || "https://i.pravatar.cc/150?img=33"}
                alt={props.user?.name || "User"}
                className="h-10 w-10 rounded-full object-cover"
              />
              <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-card rounded-full"></span>
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-medium truncate">{props.user?.name || "User"}</p>
              <p className="text-xs text-muted-foreground capitalize">{props.user?.role || "User"}</p>
            </div>
          </div>
        </div>
      ) : (
        <div className="p-4 border-b text-center text-muted-foreground">No user</div>
      )}

      {/* Navigation */}
      <ScrollArea className="flex-1 px-3 py-4">
        <nav className="space-y-1">
          {links.map((link) => (
            <Link
              key={link.href}
              to={link.href}
              className={cn(
                "flex items-center space-x-3 px-3 py-2 rounded-md text-sm font-medium transition-colors",
                location.pathname === link.href
                  ? "bg-primary text-primary-foreground"
                  : "text-foreground/70 hover:text-foreground hover:bg-muted"
              )}
            >
              {link.icon}
              <span>{link.title}</span>
            </Link>
          ))}
        </nav>

        <Separator className="my-4" />

        <nav className="space-y-1">
          <Link
            to="/settings"
            className="flex items-center space-x-3 px-3 py-2 rounded-md text-sm font-medium text-foreground/70 hover:text-foreground hover:bg-muted transition-colors"
          >
            <Settings className="h-5 w-5" />
            <span>Settings</span>
          </Link>
          <Link
            to="/help"
            className="flex items-center space-x-3 px-3 py-2 rounded-md text-sm font-medium text-foreground/70 hover:text-foreground hover:bg-muted transition-colors"
          >
            <HelpCircle className="h-5 w-5" />
            <span>Help & Support</span>
          </Link>
        </nav>
      </ScrollArea>

      {/* Logout (optional, can be hidden if not needed) */}
      {/* <div className="p-4 border-t">
        <Button
          variant="outline"
          className="w-full flex items-center justify-start"
          onClick={props.logout}
        >
          <LogOut className="h-4 w-4 mr-2" />
          Logout
        </Button>
      </div> */}
    </div>
  );
}