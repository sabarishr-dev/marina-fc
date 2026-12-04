import React from 'react';
import Script from 'next/script';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import HeroSection from '@/components/home/HeroSection';
import StatsSection from '@/components/home/StatsSection';
import WhyChooseUs from '@/components/home/WhyChooseUs';
import ProgramsPreview from '@/components/home/ProgramsPreview';
import CoachesTeaser from '@/components/home/CoachesTeaser';
import CTASection from '@/components/home/CTASection';

export const metadata = {
  title: 'Marina Football Club | Youth Football Academy Chennai',
  description:
    "Develop technical excellence, tactical intelligence, and competitive match-readiness with Chennai's most trusted AFC-B licensed youth football academy. Programs for ages 6–19.",
  alternates: {
    canonical: 'https://marinafootballclub.com',
  },
  openGraph: {
    title: 'Marina Football Club | Youth Football Academy Chennai',
    description:
      'AFC-B licensed coaches, floodlit synthetic turfs, and age-group programs for U6–U19. Join 50+ families at Marina FC. Register for a free trial today!',
    url: 'https://marinafootballclub.com',
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': ['SportsOrganization', 'LocalBusiness'],
  name: 'Marina Football Club',
  alternateName: 'Marina FC',
  url: 'https://marinafootballclub.com',
  logo: 'https://marinafootballclub.com/logo.png',
  image: 'https://marinafootballclub.com/home/INI05900.jpg.jpeg',
  description:
    "Chennai's leading AFC-B licensed youth football academy providing professional coaching for ages 6–19. Structured programs, floodlit pitches, and competitive pathways.",
  disambiguatingDescription: "Marina Football Club is an independent youth football academy in Chennai. We are not affiliated with 'FC Marina'.",
  telephone: '+919176127400',
  email: 'support@marinafootballclub.com',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Chennai',
    addressRegion: 'Tamil Nadu',
    addressCountry: 'IN',
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: 13.0827,
    longitude: 80.2707,
  },
  sameAs: [
    'https://www.instagram.com/marina_football_club',
    'https://www.facebook.com/share/19EB8qipBz/',
    'https://youtube.com/@marinafc3248',
  ],
  sport: 'Football',
  foundingDate: '2017',
  aggregateRating: {
    '@type': 'AggregateRating',
    ratingValue: '5',
    reviewCount: '50',
    bestRating: '5',
    worstRating: '1',
  },
  priceRange: '₹₹',
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      opens: '16:00',
      closes: '19:30',
    },
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Saturday', 'Sunday'],
      opens: '16:00',
      closes: '19:00',
    },
  ],
};

export default function HomePage() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-emerald-500 selection:text-slate-950">
      <Script
        id="json-ld-org"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <StatsSection />
        <WhyChooseUs />
        <ProgramsPreview />
        <CoachesTeaser />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
}

