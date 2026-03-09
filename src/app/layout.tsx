import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Raitu Mitra — Crop Insurance Risk Assessment Platform',
  description: 'Multi-factor crop insurance risk assessment platform that evaluates agricultural risk using soil health, climate exposure, irrigation reliability, and crop selection to generate explainable risk scores and insurance recommendations.',
  keywords: ['crop insurance', 'risk assessment', 'agriculture', 'farming', 'insurance', 'soil health', 'climate risk'],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
