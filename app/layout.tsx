import type { Metadata } from 'next';
import { ClerkProvider } from '@clerk/nextjs';
import Script from 'next/script';
import './globals.css';
import RegistrationPrompt from '@/components/ui/RegistrationPrompt';

export const metadata: Metadata = {
  metadataBase: new URL('https://marinafootballclub.com'),
  title: {
    default: 'Marina Football Club | Youth Football Academy Chennai',
    template: '%s | Marina Football Club',
  },
  description:
    'Marina Football Club — Chennai\'s premier AFC-B licensed youth football academy. Professional coaching for ages 6–19, structured training programs, competitive pathways, and floodlit pitches.',
  keywords: [
    'Marina Football Club',
    'Marina FC',
    'football academy Chennai',
    'youth football Chennai',
    'AFC-B License coach Chennai',
    'AIFF certified football academy',
    'kids football training Chennai',
    'grassroots football Chennai',
    'junior football development Chennai',
    'football coaching U10 U12 U14 U16',
    'marinafootballclub.com',
  ],
  alternates: {
    canonical: 'https://marinafootballclub.com',
  },
  openGraph: {
    title: 'Marina Football Club | Youth Football Academy Chennai',
    description:
      'Join Chennai\'s most trusted youth football academy. AFC-B licensed coaching, floodlit synthetic pitches, age-group programs (U6–U19), and competitive match exposure. Book your free trial today!',
    url: 'https://marinafootballclub.com',
    siteName: 'Marina Football Club',
    images: [
      {
        url: '/home/INI05900.jpg.jpeg',
        width: 1200,
        height: 630,
        alt: 'Marina Football Club — Youth Training Session',
      },
    ],
    locale: 'en_IN',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Marina Football Club | Youth Football Academy Chennai',
    description: "Chennai's leading AFC-B certified youth football academy. Ages 6–19. Book a free trial!",
    images: ['/home/INI05900.jpg.jpeg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased dark">
      <body className="min-h-full flex flex-col bg-slate-950 text-slate-100 font-sans">
        <ClerkProvider>
          {children}
          <RegistrationPrompt />
        </ClerkProvider>
        <Script id="microsoft-clarity" strategy="afterInteractive">
          {`
            (function(c,l,a,r,i,t,y){
                c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
                t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
                y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
            })(window, document, "clarity", "script", "y7smw1mmbv");
          `}
        </Script>
      </body>
    </html>
  );
}

