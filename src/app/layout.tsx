import './styles/globals.css';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import FloatingActions from '../../components/FloatingActions';

const WA_NUMBER = process.env.NEXT_PUBLIC_WA_PHONE ?? '91XXXXXXXXXX';
const WA_URL = `https://api.whatsapp.com/send/?phone=${WA_NUMBER}&text=${encodeURIComponent('Hi Jivita Pharma, I would like to enquire about third party manufacturing.')}&type=phone_number&app_absent=0`;

export const metadata = {
  title: 'Jivita Pharma — Third Party Manufacturing | Personal Care Products',
  description: 'Leading third-party manufacturer of skin care, hair care, body care and herbal products in India. GMP certified, custom formulations, private label services. PAN India delivery.',
  keywords: 'third party manufacturing, pharma manufacturing, skin care manufacturer, hair care manufacturer, body care manufacturer, herbal products, GMP certified, private label, India',
  openGraph: {
    title: 'Jivita Pharma — Third Party Manufacturing',
    description: 'GMP certified third-party manufacturing for personal care products. Custom formulations, private label services, PAN India.',
    siteName: 'Jivita Pharma',
    locale: 'en_IN',
    type: 'website',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" type="image/x-icon" href="/favicon.ico" />
        <meta name="theme-color" content="#0d1f3c" />
        <meta name="geo.region" content="IN" />
        {/* Fonts */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Montserrat:wght@700;800;900&family=Roboto:ital,wght@0,400;0,500;0,700;1,400&display=swap"
          rel="stylesheet"
        />
        {/* Font Awesome */}
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css"
          crossOrigin="anonymous"
          referrerPolicy="no-referrer"
        />
      </head>
      <body className="overflow-x-hidden">
        <Header />
        <main>{children}</main>
        <Footer />
        <FloatingActions waUrl={WA_URL} />
      </body>
    </html>
  );
}
