'use client';

import Link from 'next/link';
import { useParams } from 'next/navigation';
import { Button } from '@/components/ui/Button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/Card';
import { ArrowLeftIcon, PlusIcon } from '@heroicons/react/24/outline';

export default function ProjectSourcesPage() {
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
          <h1 className="text-2xl font-bold text-gray-900">Sources</h1>
          <p className="text-gray-500 mt-1">Upload transcripts, surveys, and notes (CSV, JSON, TXT, PDF)</p>
        </div>
        <Button disabled>
          <PlusIcon className="h-5 w-5 mr-2" />
          Upload files (coming soon)
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>No sources yet</CardTitle>
          <CardDescription>Upload research data to begin synthesis</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-gray-500 text-sm">Supported formats: CSV, JSON, TXT, PDF, DOCX</p>
        </CardContent>
      </Card>
    </div>
  );
}
