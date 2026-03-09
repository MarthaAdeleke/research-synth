'use client';

import Link from 'next/link';
import { useParams } from 'next/navigation';
import { Button } from '@/components/ui/Button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/Card';
import { ArrowLeftIcon, DocumentArrowDownIcon } from '@heroicons/react/24/outline';

export default function ProjectExportPage() {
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

      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Export</h1>
        <p className="text-gray-500 mt-1">Download reports in PDF, Markdown, or JSON</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>PDF Report</CardTitle>
            <CardDescription>Professional stakeholder report</CardDescription>
          </CardHeader>
          <CardContent>
            <Button disabled>
              <DocumentArrowDownIcon className="h-5 w-5 mr-2" />
              Export PDF (coming soon)
            </Button>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Markdown</CardTitle>
            <CardDescription>GitHub-friendly documentation</CardDescription>
          </CardHeader>
          <CardContent>
            <Button variant="outline" disabled>
              Export Markdown (coming soon)
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
