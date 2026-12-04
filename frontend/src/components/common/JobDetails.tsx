import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

export interface Job {
  id: string | number;
  title: string;
  company: string;
  location: string;
  description: string;
  skills: string[];
  salary?: string;
  status?: string;
}

export default function JobDetails({ job }: { job: Job }) {
  if (!job) {
    return (
      <div className="p-4 text-muted-foreground">Select an offer to see details.</div>
    );
  }

  const mapSrc = `https://maps.google.com/maps?q=${encodeURIComponent(job.location)}&t=&z=13&ie=UTF8&iwloc=&output=embed`;

  return (
    <Card className="h-full">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>{job.title}</CardTitle>
          {job.status && <Badge variant="secondary">{job.status}</Badge>}
        </div>
        <p className="text-sm text-muted-foreground">{job.company}</p>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="aspect-video w-full">
          <iframe
            title="location"
            src={mapSrc}
            className="h-full w-full rounded-md border"
            loading="lazy"
          />
        </div>
        <div>
          <h4 className="font-semibold mb-2">Description</h4>
          <p className="whitespace-pre-wrap text-sm text-muted-foreground">
            {job.description}
          </p>
        </div>
        {job.skills?.length > 0 && (
          <div>
            <h4 className="font-semibold mb-2">Required Skills</h4>
            <div className="flex flex-wrap gap-2">
              {job.skills.map((skill, i) => (
                <Badge key={i} variant="secondary" className="px-3 py-1 rounded-full">
                  {skill}
                </Badge>
              ))}
            </div>
          </div>
        )}
        {job.salary && (
          <div>
            <h4 className="font-semibold mb-2">Salary</h4>
            <p className="text-sm text-muted-foreground">{job.salary}</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}