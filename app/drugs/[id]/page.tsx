'use client';

import { use } from 'react';
import useSWR from 'swr';
import { apiClient } from '../../lib/api-client';
import { isAdmin, getCurrentUser } from '../../lib/auth';
import type { components } from '../../types/api';

type Drug = components['schemas']['Drug'];

// Typed fetcher using our API client
const fetcher = (id: string) => apiClient.getDrug(id);

// Loading Skeleton Component
function DrugSkeleton() {
  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="animate-pulse">
        <div className="h-8 bg-gray-300 rounded w-1/3 mb-4"></div>
        <div className="h-4 bg-gray-300 rounded w-1/4 mb-2"></div>
        <div className="h-6 bg-blue-200 rounded w-20 mb-8"></div>
        
        <div className="space-y-4">
          <div className="h-6 bg-gray-300 rounded w-1/4"></div>
          <div className="h-4 bg-gray-300 rounded w-full"></div>
          <div className="h-4 bg-gray-300 rounded w-5/6"></div>
          
          <div className="h-6 bg-gray-300 rounded w-1/4 mt-6"></div>
          <div className="h-4 bg-gray-300 rounded w-1/2"></div>
        </div>
      </div>
    </div>
  );
}

// Error Component
function ErrorDisplay({ error, retry }: { error: Error; retry: () => void }) {
  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="bg-red-50 border border-red-200 rounded-lg p-6">
        <div className="flex items-start">
          <div className="flex-shrink-0">
            <svg className="h-6 w-6 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
          </div>
          <div className="ml-3 flex-1">
            <h3 className="text-lg font-medium text-red-800">Error Loading Drug Data</h3>
            <p className="mt-2 text-sm text-red-700">{error.message}</p>
            <button
              onClick={retry}
              className="mt-4 px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 transition-colors"
            >
              Retry
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// Score Badge Component
function ScoreBadge({ score }: { score: number }) {
  const getScoreColor = (score: number) => {
    if (score >= 8) return 'bg-green-100 text-green-800 border-green-300';
    if (score >= 6) return 'bg-blue-100 text-blue-800 border-blue-300';
    if (score >= 4) return 'bg-yellow-100 text-yellow-800 border-yellow-300';
    return 'bg-red-100 text-red-800 border-red-300';
  };

  return (
    <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium border ${getScoreColor(score)}`}>
      Score: {score.toFixed(1)}/10
    </span>
  );
}

// Main Drug Detail Component with typed data
function DrugDetail({ id }: { id: string }) {
  const user = getCurrentUser();
  const { data, error, isLoading, mutate } = useSWR<Drug>(
    id,
    fetcher,
    {
      revalidateOnFocus: false,
      shouldRetryOnError: true,
      errorRetryCount: 3,
      errorRetryInterval: 1000,
    }
  );

  const handleAdminAction = (action: string) => {
    alert(`Admin action: ${action} for drug ${data?.name}`);
  };

  if (isLoading) {
    return <DrugSkeleton />;
  }

  if (error) {
    return <ErrorDisplay error={error} retry={() => mutate()} />;
  }

  if (!data) {
    return null;
  }

  return (
    <div className="max-w-4xl mx-auto p-6">
      {/* User Info Bar */}
      <div className="bg-gray-100 rounded-lg p-3 mb-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-gray-400 rounded-full flex items-center justify-center text-white text-sm font-medium">
            {user.name.charAt(0)}
          </div>
          <div>
            <p className="text-sm font-medium text-gray-900">{user.name}</p>
            <p className="text-xs text-gray-500">Role: {user.role}</p>
          </div>
        </div>
        
        {/* Admin Tools Button - Only visible to admins */}
        {isAdmin() && (
          <div className="flex gap-2">
            <button
              onClick={() => handleAdminAction('edit')}
              className="px-4 py-2 bg-purple-600 text-white rounded-md hover:bg-purple-700 transition-colors text-sm font-medium flex items-center gap-2"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
              </svg>
              Admin Tools
            </button>
            <button
              onClick={() => handleAdminAction('delete')}
              className="px-3 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 transition-colors text-sm"
              title="Delete Drug"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
              </svg>
            </button>
          </div>
        )}
      </div>

      <div className="bg-white rounded-lg shadow-md p-8">
        <div className="border-b pb-4 mb-6">
          <h1 className="text-3xl font-bold text-gray-900">{data.name}</h1>
          <p className="text-sm text-gray-500 mt-1">ID: {data.id}</p>
          <div className="mt-2">
            <ScoreBadge score={data.score} />
          </div>
        </div>

        {data.description && (
          <section className="mb-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-2">Description</h2>
            <p className="text-gray-600">{data.description}</p>
          </section>
        )}

        {data.dosage && (
          <section className="mb-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-2">Dosage</h2>
            <p className="text-gray-600">{data.dosage}</p>
          </section>
        )}

        {data.sideEffects && data.sideEffects.length > 0 && (
          <section className="mb-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-2">Side Effects</h2>
            <ul className="list-disc list-inside text-gray-600">
              {data.sideEffects.map((effect, index) => (
                <li key={index}>{effect}</li>
              ))}
            </ul>
          </section>
        )}

        {data.contraindications && data.contraindications.length > 0 && (
          <section className="mb-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-2">Contraindications</h2>
            <ul className="list-disc list-inside text-gray-600">
              {data.contraindications.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
          </section>
        )}

        <section className="grid grid-cols-2 gap-4 pt-4 border-t">
          {data.manufacturer && (
            <div>
              <p className="text-sm text-gray-500">Manufacturer</p>
              <p className="font-medium text-gray-900">{data.manufacturer}</p>
            </div>
          )}
          {data.approvedDate && (
            <div>
              <p className="text-sm text-gray-500">Approved Date</p>
              <p className="font-medium text-gray-900">{data.approvedDate}</p>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}

// Page Component
export default function DrugPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  return <DrugDetail id={id} />;
}