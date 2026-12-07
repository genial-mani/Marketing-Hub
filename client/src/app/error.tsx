'use client';

import { useEffect } from 'react';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4">
      <h2 className="text-3xl font-bold text-red-500">Something went wrong!</h2>
      <p className="text-gray-600">{error.message || 'An unexpected error occurred.'}</p>
      <button
        onClick={() => reset()}
        className="px-6 py-2 rounded-full text-white bg-blue-600 hover:bg-blue-700 transition-colors"
      >
        Try again
      </button>
    </div>
  );
}

