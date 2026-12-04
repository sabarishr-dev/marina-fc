import React from 'react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { Star, Quote, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Parent Reviews & Testimonials | Marina Football Club',
  description:
    'Read what parents and players say about Marina Football Club — Chennai\'s most trusted youth football academy. Over 50 verified parent reviews.',
  openGraph: {
    title: 'Parent Reviews | Marina Football Club',
    description: 'Trusted by 50+ families in Chennai. Read parent and player testimonials about Marina FC youth football training.',
    url: 'https://marinafootballclub.com/reviews',
    siteName: 'Marina Football Club',
    images: [{ url: '/home/INI05900.jpg.jpeg', width: 1200, height: 630 }],
    type: 'website',
  },
};

const REVIEWS = [
  {
    name: 'Yokesh Selvan',
    relation: 'Local Guide',
    rating: 5,
    review: 'Excellent coaching by Mastan and his team. My child joined the under-8 batch and looks forward to every session.',
    program: 'Verified Review',
    featured: true,
  },
  {
    name: 'Renu Mohan',
    relation: 'Local Guide',
    rating: 5,
    review: 'My son started his football classes with Marina FC only 3 months ago but I can see his skills improving.',
    program: 'Verified Review',
    featured: true,
  },
  {
    name: 'Rajachozhan Jayakumar',
    relation: 'Parent',
    rating: 5,
    review: 'Very good coaching here...they are giving attention to each and every child. Here they are correcting students mistakes then and there.... Hi Masthan sir Expecting the same from you always .',
    program: 'Verified Review',
    featured: true,
  },
  {
    name: 'Savina Angel',
    relation: 'Local Guide',
    rating: 5,
    review: 'Best football coaching in and around Porur. The coaches truly understand how to train kids and build their interest in the game.',
    program: 'Verified Review',
    featured: true,
  },
  {
    name: 'benadict .p',
    relation: 'Local Guide',
    rating: 5,
    review: 'Marina FC is an excellent football coaching center for young children. My son has shown great improvement in his skills.',
    program: 'Verified Review',
    featured: false,
  },
  {
    name: 'Reema Rajan',
    relation: 'Local Guide',
    rating: 5,
    review: 'Excellent football coaching center. Exclusively for kids. This academy is safe.',
    program: 'Verified Review',
    featured: false,
  },
  {
    name: 'Kamalesh Kumar 42',
    relation: 'Regular Player',
    rating: 5,
    review: "Such a high quality turf for a perfect price... And the guy maintaining here are very friendly... Love this turf",
    program: 'Turf Review',
    featured: false,
  },
  {
    name: 'sindhu priyanka',
    relation: 'Player',
    rating: 5,
    review: 'It was very nice training here. This area is my favourite spot because I have been playing football since 8 years here and it was worth it.',
    program: 'Verified Review',
    featured: false,
  },
  {
    name: 'Muthu Pandy',
    relation: 'Player',
    rating: 5,
    review: 'Good atmosphere and perfect gound condition with accessable staffs and it\'s very interesting to playing in this ground with our friends and family.',
    program: 'Turf Review',
    featured: false,
  },
  {
    name: 'Lakshan Rick',
    relation: 'Player',
    rating: 5,
    review: 'Good truf and vignesh bruh is a good supervisor and friendly supervisor.',
    program: 'Turf Review',
    featured: false,
  },
  {
    name: 'Siva Sr',
    relation: 'Local Guide',
    rating: 5,
    review: 'Friendly staff, kids enjoy to play.',
    program: 'Verified Review',
    featured: false,
  },
  {
    name: 'Steve',
    relation: 'Local Guide',
    rating: 5,
    review: 'I am truly inspired by the coaching standards (Masthan Coach) and adore the way they train their students.',
    program: 'Verified Review',
    featured: false,
  },
];

const STATS = [
  { value: '50+', label: 'Happy Families' },
  { value: '5★', label: 'Average Rating' },
  { value: '98%', label: 'Would Recommend' },
  { value: '7+', label: 'Years of Excellence' },
];

export default function ReviewsPage() {
  const featured = REVIEWS.filter((r) => r.featured);
  const rest = REVIEWS.filter((r) => !r.featured);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans">
      <Navbar />

      <main className="flex-1 pt-28">
        {/* Hero */}
        <section className="relative py-20 bg-slate-900 border-b border-slate-800 overflow-hidden text-center">
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-emerald-500/8 blur-[100px] rounded-full" />
          </div>
          <div className="max-w-4xl mx-auto px-4 sm:px-6 relative z-10">
            <span className="text-xs font-extrabold uppercase tracking-widest text-emerald-400 bg-emerald-500/10 px-3.5 py-1.5 rounded-full border border-emerald-500/20">
              Verified Parent Reviews
            </span>
            <h1 className="text-4xl sm:text-6xl font-black mt-5 uppercase tracking-tight text-white">
              Trusted by{' '}
              <span className="text-emerald-400">50+ Families</span>
            </h1>
            <p className="mt-5 text-slate-300 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
              Don't take our word for it — here's what parents and players say about training at Marina Football Club, Chennai's most trusted youth football academy.
            </p>
            {/* Stars */}
            <div className="flex items-center justify-center gap-1.5 mt-6">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-7 h-7 fill-amber-400 text-amber-400" />
              ))}
              <span className="ml-2 text-2xl font-black text-amber-400">5.0</span>
              <span className="text-slate-400 text-sm ml-1">/ 5.0 average</span>
            </div>
          </div>
        </section>

        {/* Stats Row */}
        <section className="bg-slate-950 py-10 border-b border-slate-800/60">
          <div className="max-w-4xl mx-auto px-4 grid grid-cols-2 sm:grid-cols-4 gap-6">
            {STATS.map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="text-3xl sm:text-4xl font-black text-emerald-400">{stat.value}</p>
                <p className="text-xs font-bold uppercase tracking-widest text-slate-400 mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Featured Reviews */}
        <section className="py-16 bg-slate-950">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <p className="text-xs font-extrabold uppercase tracking-widest text-emerald-400 mb-6">
              Featured Testimonials
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {featured.map((review, idx) => (
                <FeaturedCard key={idx} review={review} />
              ))}
            </div>

            {/* All other reviews in a masonry-style grid */}
            <div className="mt-10">
              <p className="text-xs font-extrabold uppercase tracking-widest text-slate-400 mb-6">
                More Parent Reviews
              </p>
              <div className="columns-1 sm:columns-2 lg:columns-3 gap-5 space-y-0">
                {rest.map((review, idx) => (
                  <MasonryCard key={idx} review={review} />
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Google Reviews CTA */}
        <section className="py-10 bg-slate-900 border-t border-slate-800">
          <div className="max-w-3xl mx-auto px-4 text-center">
            <p className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-3">
              Want to see more?
            </p>
            <h2 className="text-xl font-black text-white mb-2">
              We have 50+ reviews on Google
            </h2>
            <p className="text-slate-400 text-sm mb-6">
              All our reviews are from real parents and players. View our full profile on Google Maps.
            </p>
            <a
              href="https://maps.app.goo.gl/Wmf6WbCuUnyddrYYA"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-bold text-sm bg-white text-slate-950 hover:bg-slate-100 shadow-lg transition-all"
            >
              <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none">
                <path d="M22.54 12.25c0-.77-.07-1.52-.19-2.25H12v4.26h5.92a5.06 5.06 0 01-2.2 3.32v2.77h3.56c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4"/>
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05"/>
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
              </svg>
              View on Google Maps
            </a>
          </div>
        </section>

        {/* CTA */}
        <section className="py-16 bg-gradient-to-br from-emerald-950/50 to-slate-950 border-t border-emerald-900/30">
          <div className="max-w-3xl mx-auto px-4 text-center">
            <h2 className="text-3xl font-black text-white uppercase tracking-tight">
              Ready to Join the <span className="text-emerald-400">Marina FC Family?</span>
            </h2>
            <p className="text-slate-400 mt-3 text-base">
              Book a free trial session and experience the coaching quality yourself.
            </p>
            <Link
              href="/registration"
              className="mt-8 inline-flex items-center gap-2 px-8 py-4 rounded-xl text-base font-extrabold bg-gradient-to-r from-emerald-500 to-green-500 hover:from-emerald-400 hover:to-green-400 text-slate-950 shadow-xl shadow-emerald-500/25 transition-all transform hover:-translate-y-0.5"
            >
              Book Free Trial
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

function StarRow({ count }: { count: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {[...Array(count)].map((_, i) => (
        <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
      ))}
    </div>
  );
}

function FeaturedCard({ review }: { review: (typeof REVIEWS)[number] }) {
  return (
    <div className="relative rounded-3xl border border-emerald-500/20 bg-gradient-to-br from-slate-900 to-slate-900/60 p-8 hover:border-emerald-500/40 transition-all duration-300 shadow-xl hover:shadow-emerald-500/10 flex flex-col gap-4">
      <Quote className="w-8 h-8 text-emerald-500/40 absolute top-6 right-6" />
      <StarRow count={review.rating} />
      <p className="text-slate-200 text-base leading-relaxed font-medium">
        &ldquo;{review.review}&rdquo;
      </p>
      <div className="pt-4 border-t border-slate-800 flex items-center justify-between gap-3 mt-auto">
        <div>
          <p className="font-bold text-white text-sm">{review.name}</p>
          <p className="text-xs text-slate-400">{review.relation}</p>
        </div>
        <span className="text-[10px] font-bold uppercase tracking-wider bg-emerald-500/15 text-emerald-400 px-2.5 py-1 rounded-full border border-emerald-500/20">
          {review.program}
        </span>
      </div>
    </div>
  );
}

function MasonryCard({ review }: { review: (typeof REVIEWS)[number] }) {
  return (
    <div className="break-inside-avoid mb-5 rounded-2xl border border-slate-800 bg-slate-900 p-5 hover:border-slate-700 transition-all duration-200 space-y-3">
      <div className="flex items-center justify-between gap-2">
        <StarRow count={review.rating} />
        <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
          {review.program}
        </span>
      </div>
      <p className="text-sm text-slate-300 leading-relaxed">&ldquo;{review.review}&rdquo;</p>
      <div>
        <p className="text-sm font-bold text-white">{review.name}</p>
        <p className="text-xs text-slate-500">{review.relation}</p>
      </div>
    </div>
  );
}
