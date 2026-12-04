import { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
// import { DataGrid } from '@radix-ui/react-data-grid'; // Uncomment if you have Radix DataGrid
import * as offreService from '@/services/offreService';
import * as authService from '@/services/authService';

export default function AdminDashboard() {
  const [stats, setStats] = useState({ users: 0, offers: 0, applications: 0 });
  const [recentOffers, setRecentOffers] = useState<any[]>([]);
  const [recentUsers, setRecentUsers] = useState<any[]>([]);

  useEffect(() => {
    // Fetch stats and recent activity
    authService.getUsers().then(users => {
      setStats(s => ({ ...s, users: users.length }));
      setRecentUsers(users.slice(0, 5));
    });
    offreService.getOffresAdmin().then(offers => {
      setStats(s => ({ ...s, offers: offers.length }));
      setRecentOffers(offers.slice(0, 5));
    });
    // TODO: Fetch applications count if API exists
  }, []);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Admin Dashboard</h1>
        <p className="text-muted-foreground">Overview of platform activity</p>
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardContent className="p-6">
            <p className="text-sm text-muted-foreground">Total Users</p>
            <p className="text-2xl font-bold">{stats.users}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <p className="text-sm text-muted-foreground">Total Offers</p>
            <p className="text-2xl font-bold">{stats.offers}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <p className="text-sm text-muted-foreground">Total Applications</p>
            <p className="text-2xl font-bold">{stats.applications}</p>
          </CardContent>
        </Card>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Recent Users</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2">
              {recentUsers.map(u => (
                <li key={u.id} className="flex justify-between">
                  <span>{u.name}</span>
                  <span className="text-muted-foreground text-sm">{u.email}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Recent Offers</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2">
              {recentOffers.map(o => (
                <li key={o._id} className="flex justify-between">
                  <span>{o.titre}</span>
                  <span className="text-muted-foreground text-sm">{o.statut}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </div>
      {/* TODO: Add DataGrid for more detailed recent activity if needed */}
    </div>
  );
} 