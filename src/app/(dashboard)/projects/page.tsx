import Link from 'next/link';
import { Button } from '@/components/ui/Button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/Card';
import { PlusIcon } from '@heroicons/react/24/outline';

const mockProjects = [
  {
    id: '1',
    name: 'E-commerce Checkout Flow',
    description: 'User interviews and usability testing for checkout optimization',
    sources: 5,
    findings: 12,
    updatedAt: '2024-01-15',
  },
  {
    id: '2',
    name: 'Mobile App Navigation',
    description: 'Survey responses and interview synthesis',
    sources: 8,
    findings: 18,
    updatedAt: '2024-01-10',
  },
];

export default function ProjectsPage() {
  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Projects</h1>
          <p className="text-gray-500 mt-1">Manage your research projects</p>
        </div>
        <Link href="/projects/new">
          <Button>
            <PlusIcon className="h-5 w-5 mr-2" />
            New Project
          </Button>
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {mockProjects.map((project) => (
          <Link key={project.id} href={`/projects/${project.id}`}>
            <Card className="hover:shadow-md transition-shadow cursor-pointer h-full">
              <CardHeader>
                <CardTitle>{project.name}</CardTitle>
                <CardDescription>{project.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-4 text-sm text-gray-500">
                  <span>{project.sources} sources</span>
                  <span>•</span>
                  <span>{project.findings} findings</span>
                </div>
                <p className="text-xs text-gray-400 mt-4">
                  Updated {project.updatedAt}
                </p>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
