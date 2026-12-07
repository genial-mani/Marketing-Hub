import type { Metadata } from 'next';
import '../index.css';
import UserProvider from '../Context/UserContext';
import Layout from '../Components/Layout';
import { ThemeProvider } from '../Components/ThemeProvider';
import { Analytics } from '@vercel/analytics/react';

export const metadata: Metadata = {
  title: 'Marketing Hub | AI & Creator Growth Console',
  description: 'Enterprise-grade influencer and brand marketing console. Manage campaigns, track engagement, and collaborate in real-time.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen bg-background text-foreground antialiased selection:bg-primary/20 selection:text-primary">
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          <UserProvider>
            <Layout>{children}</Layout>
          </UserProvider>
          <Analytics />
        </ThemeProvider>
      </body>
    </html>
  );
}
