import { DM_Sans, Syne } from 'next/font/google';
import './globals.css';
import Providers from './providers';
import NavBar from '@/components/NavBar';

const dmSans = DM_Sans({ subsets: ['latin'], variable: '--font-dm-sans' });
const syne = Syne({ subsets: ['latin'], variable: '--font-syne' });

export const metadata = { title: 'bSafe — Women Safety & Emergency Assistance', description: 'Real-time SOS alerts, volunteer response, safe zones, and emergency profiles.' };

export default function RootLayout({ children }) {
  return <html lang="en" className="dark"><body className={`${dmSans.variable} ${syne.variable}`}><Providers><NavBar />{children}</Providers></body></html>;
}
