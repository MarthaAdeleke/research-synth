'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { ArrowLeftIcon } from '@heroicons/react/24/outline';

export default function NewProjectPage() {
  const router = useRouter();
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');

  return (
    <div className="p-8 max-w-2xl">
      <Link
        href="/projects"
        className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-gray-700 mb-8"
      >
        <ArrowLeftIcon className="h-4 w-4" />
        Back to projects
      </Link>

      <h1 className="text-2xl font-bold text-gray-900 mb-2">New project</h1>
      <p className="text-gray-500 mb-8">
        Create a research project to upload data, generate themes, and synthesize findings.
      </p>

      <form
        className="space-y-6 bg-white p-6 rounded-lg border border-gray-200 shadow-sm"
        onSubmit={(e) => {
          e.preventDefault();
          // TODO: Call API to create project
          router.push('/projects');
        }}
      >
        <Input
          label="Project name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="e.g. E-commerce Checkout Flow"
          required
        />
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Description (optional)</label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Brief description of the research focus..."
            rows={3}
            className="w-full rounded-lg border border-gray-300 px-3 py-2 text-gray-900 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 focus:outline-none"
          />
        </div>
        <div className="flex gap-3">
          <Button type="submit" disabled>
            Create project (coming soon)
          </Button>
          <Link href="/projects">
            <Button variant="outline">Cancel</Button>
          </Link>
        </div>
      </form>
    </div>
  );
}
