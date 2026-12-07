'use client';

import { useContext, useEffect } from 'react';
import { UserContext } from '@/Context/UserContext';
import { useRouter } from 'next/navigation';

export default function LogoutPage() {
  const { setCurrentUser } = useContext(UserContext);
  const router = useRouter();

  useEffect(() => {
    setCurrentUser(null);
    router.push('/login');
  }, [setCurrentUser, router]);

  return null;
}

