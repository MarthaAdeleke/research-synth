'use client';

import Link from 'next/link';
import { useParams } from 'next/navigation';
import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/Card';
import {
  DocumentTextIcon,
  TagIcon,
  LightBulbIcon,
  DocumentCheckIcon,
  ArrowDownTrayIcon,
} from '@heroicons/react/24/outline';

const sections = [
  {
    title: 'Sources',
    description: 'Upload and manage research data',
    href: 'sources',
    icon: DocumentTextIcon,
    color: 'bg-blue-100 text-blue-600',
  },
  {
    title: 'Themes',
    description: 'View and edit auto-generated themes',
    href: 'themes',
    icon: TagIcon,
    color: 'bg-purple-100 text-purple-600',
  },
  {
    title: 'Findings',
    description: 'Explore findings with evidence',
    href: 'findings',
    icon: LightBulbIcon,
    color: 'bg-amber-100 text-amber-600',
  },
  {
    title: 'Recommendations',
    description: 'Prioritized product recommendations',
    href: 'recommendations',
    icon: DocumentCheckIcon,
    color: 'bg-green-100 text-green-600',
  },
  {
    title: 'Export',
    description: 'Download PDF or Markdown reports',
    href: 'export',
    icon: ArrowDownTrayIcon,
    color: 'bg-gray-100 text-gray-600',
  },
];

export default function ProjectDetailPage() {
  const params = useParams();
  const id = params.id as string;

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Project overview</h1>
        <p className="text-gray-500 mt-1">Project ID: {id}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {sections.map((section) => (
          <Link key={section.href} href={`/projects/${id}/${section.href}`}>
            <Card className="hover:shadow-md transition-shadow cursor-pointer h-full">
              <CardHeader>
                <div className={`h-12 w-12 rounded-lg flex items-center justify-center mb-2 ${section.color}`}>
                  <section.icon className="h-6 w-6" />
                </div>
                <CardTitle>{section.title}</CardTitle>
                <CardDescription>{section.description}</CardDescription>
              </CardHeader>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
