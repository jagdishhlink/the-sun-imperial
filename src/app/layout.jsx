import { Inter } from 'next/font/google'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { HiOutlinePhone } from 'react-icons/hi2'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata = {
  title: 'The Sun Imperial - Best Apartment Building Nikol Ahmedabad',
  description: 'Premium apartments in Nikol\'s best residential building. Near Kanba Hospital, Ahmedabad. Quality living spaces with 4.3★ rating.',
  keywords: 'The Sun Imperial, best apartment building nikol, apartment building nikol, residential nikol, kanba hospital area, ahmedabad apartments, nikol property, quality apartments',
  openGraph: {
    title: 'The Sun Imperial - Best Apartment Building Nikol Ahmedabad',
    description: 'Premium apartments in Nikol\'s best residential building. Near Kanba Hospital, Ahmedabad. Quality living spaces with 4.3★ rating.',
    type: 'website',
    locale: 'en_US',
    url: 'https://sunimperial.com',
    siteName: 'The Sun Imperial',
    images: [
      {
        url: '/images/business-1.jpg',
        width: 1200,
        height: 630,
        alt: 'The Sun Imperial - Premium Apartment Building in Nikol'
      }
    ]
  },
  twitter: {
    card: 'summary_large_image',
    title: 'The Sun Imperial - Best Apartment Building Nikol Ahmedabad',
    description: 'Premium apartments in Nikol\'s best residential building. Near Kanba Hospital, Ahmedabad. Quality living spaces with 4.3★ rating.',
    images: ['/images/business-1.jpg']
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
  alternates: {
    canonical: 'https://sunimperial.com'
  }
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="author" content="The Sun Imperial" />
        <meta name="theme-color" content="#D4AF37" />
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <meta property="business:contact_data:street_address" content="Kanba Hospital, Nikol" />
        <meta property="business:contact_data:locality" content="Ahmedabad" />
        <meta property="business:contact_data:region" content="Gujarat" />
        <meta property="business:contact_data:postal_code" content="380049" />
        <meta property="business:contact_data:country_name" content="India" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "ApartmentComplex",
              "name": "The Sun Imperial",
              "description": "Premium apartments in Nikol's best residential building. Near Kanba Hospital, Ahmedabad.",
              "address": {
                "@type": "PostalAddress",
                "streetAddress": "Kanba Hospital, Nikol",
                "addressLocality": "Ahmedabad",
                "addressRegion": "Gujarat",
                "postalCode": "380049",
                "addressCountry": "IN"
              },
              "aggregateRating": {
                "@type": "AggregateRating",
                "ratingValue": "4.3",
                "reviewCount": "4"
              },
              "url": "https://sunimperial.com",
              "image": "https://sunimperial.com/images/business-1.jpg"
            })
          }}
        />
      </head>
      <body className={`${inter.className} bg-white antialiased flex flex-col min-h-screen`}>
        <Header />
        <main className="flex-grow pt-16 lg:pt-20">
          {children}
        </main>
        <Footer />
        
        {/* WhatsApp Float Button */}
        <div className="fixed bottom-6 right-6 z-50">
          <a
            href="https://wa.me/919999999999?text=Hi, I'm interested in The Sun Imperial apartments"
            target="_blank"
            rel="noopener noreferrer"
            className="group bg-green-500 hover:bg-green-600 text-white rounded-full p-3 shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-110 hover:-translate-y-1"
            aria-label="Contact us on WhatsApp"
          >
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.890-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488"/>
            </svg>
            <div className="absolute -top-2 -left-2 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center animate-pulse">
              <span className="text-[10px] font-bold">!</span>
            </div>
          </a>
        </div>
      </body>
    </html>
  )
}