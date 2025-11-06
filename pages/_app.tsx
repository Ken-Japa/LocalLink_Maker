import type { AppProps } from 'next/app';
import '../index.css'; // Assuming your global styles are here
import Header from '../components/Header';

function MyApp({ Component, pageProps }: AppProps) {
  return (
    <div className="min-h-screen bg-gray-100 text-gray-800 font-sans">
      <Header />
      <main className="p-4 sm:p-6 md:p-8">
        <Component {...pageProps} />
      </main>
    </div>
  );
}

export default MyApp;