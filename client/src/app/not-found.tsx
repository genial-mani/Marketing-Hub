import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4">
      <h2 className="text-4xl font-bold">404 - Page Not Found</h2>
      <p className="text-gray-600">The page you are looking for does not exist.</p>
      <Link
        href="/"
        className="px-6 py-2 rounded-full text-white bg-blue-600 hover:bg-blue-700 transition-colors"
      >
        Go Home
      </Link>
    </div>
  );
}

