// src/app/layout.tsx
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Script from "next/script";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL('https://digimark-sole-rep.vercel.app'), // Change to your actual domain
  title: {
    default: 'Sole Represent.ph - Legit. Local. Ready.',
    template: '%s | Sole Represent.ph'
  },
  description: 'Legit. Local. Ready. Your trusted source for authentic sneakers and streetwear in the Philippines.',
  keywords: ['sneakers Philippines', 'authentic sneakers', 'streetwear', 'sole represent', 'legit sneakers', 'local sneaker shop'],
  authors: [{ name: 'Sole Represent.ph' }],
  creator: 'Sole Represent.ph',
  publisher: 'Sole Represent.ph',
  
  // Open Graph (Facebook, LinkedIn, etc.)
  openGraph: {
    type: 'website',
    locale: 'en_PH',
    url: 'https://digimark-sole-rep.vercel.app',
    title: 'Sole Represent.ph - Legit. Local. Ready.',
    description: 'Your trusted source for authentic sneakers and streetwear in the Philippines.',
    siteName: 'Sole Represent.ph',
    images: [{
      url: '/og-image.jpg', // Create this image: 1200x630px
      width: 1200,
      height: 630,
      alt: 'Sole Represent.ph',
    }],
  },
  
  // Twitter Card
  twitter: {
    card: 'summary_large_image',
    title: 'Sole Represent.ph - Legit. Local. Ready.',
    description: 'Your trusted source for authentic sneakers and streetwear in the Philippines.',
    images: ['/twitter-image.jpg'], // Can be same as OG image
    creator: '@yourtwitter', // Add your Twitter handle
  },
  
  // Google Search Console verification (add after you get the code)
  verification: {
    google: 'google-site-verification=MfO4Mu9NXGpPYG0lra4wo4LqjN3pwgvzjhd10fvTMPc',
    // yandex: 'your-yandex-code',
    // bing: 'your-bing-code',
  },
  
  // Additional metadata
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
  
  // Alternate languages (if you have multilingual content)
  alternates: {
    canonical: 'https://digimark-sole-rep.vercel.app',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const measurementId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;

  // Structured Data for Organization
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Sole Represent.ph',
    description: 'Legit. Local. Ready. Authentic sneakers and streetwear in the Philippines.',
    url: 'https://digimark-sole-rep.vercel.app',
    logo: 'https://digimark-sole-rep.vercel.app/logo.png',
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'Customer Service',
      availableLanguage: ['English', 'Filipino']
    },
    sameAs: [
      // Add your social media URLs
      'https://facebook.com/solerepresent',
      'https://instagram.com/solerepresent',
      'https://twitter.com/solerepresent'
    ],
    address: {
      '@type': 'PostalAddress',
      addressCountry: 'PH',
      addressLocality: 'Tarlac City', // Update with your actual location
    }
  };

  return (
    <html lang="en">
      <head>
        {/* Structured Data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />

        {/* Google Analytics */}
        {measurementId && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${measurementId}`}
              strategy="afterInteractive"
            />
            <Script id="ga4-init" strategy="afterInteractive">
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${measurementId}', {
                  send_page_view: true
                });
              `}
            </Script>
          </>
        )}
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}