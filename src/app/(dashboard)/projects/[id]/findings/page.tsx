'use client';

import Link from 'next/link';
import { useParams } from 'next/navigation';
import { Button } from '@/components/ui/Button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/Card';
import { ArrowLeftIcon, LightBulbIcon } from '@heroicons/react/24/outline';

export default function ProjectFindingsPage() {
  const params = useParams();
  const id = params.id as string;

  return (
    <div className="p-8">
      <Link
        href={`/projects/${id}`}
        className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-gray-700 mb-8"
      >
        <ArrowLeftIcon className="h-4 w-4" />
        Back to project
      </Link>

      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Findings</h1>
          <p className="text-gray-500 mt-1">Structured findings with supporting evidence</p>
        </div>
        <Button disabled>
          <LightBulbIcon className="h-5 w-5 mr-2" />
          Generate findings (coming soon)
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>No findings yet</CardTitle>
          <CardDescription>Generate themes first, then generate findings with evidence</CardDescription>
        </CardHeader>
      </Card>
    </div>
  );
}
