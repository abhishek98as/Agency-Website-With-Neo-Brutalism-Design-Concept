import type { Metadata } from 'next';
import './globals.css';
import { CustomCursor } from '@/components/custom/CustomCursor';
import { Navigation } from '@/components/custom/Navigation';
import { Footer } from '@/components/custom/Footer';
import { Providers } from '@/components/Providers';

export const metadata: Metadata = {
    title: 'My Next App',
    description: 'Converted from React',
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="en" suppressHydrationWarning>
            <body className="antialiased" suppressHydrationWarning>
                <Providers>
                    {/* Custom Cursor */}
                    <CustomCursor />

                    {/* Noise Overlay */}
                    <div className="noise-overlay" />

                    {/* Navigation */}
                    <Navigation />

                    {/* Main Content */}
                    {children}

                    {/* Footer */}
                    <Footer />
                </Providers>
            </body>
        </html>
    );
}
