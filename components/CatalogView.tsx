import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import { CatalogData } from '../types';
import WhatsappIcon from './icons/WhatsappIcon';
import GridIcon from './icons/GridIcon';
import ListIcon from './icons/ListIcon';
import Image from 'next/image';

interface CatalogViewProps {
  initialCatalogData: CatalogData | null;
}

const CatalogView: React.FC<CatalogViewProps> = ({ initialCatalogData }) => {
  const [catalogData] = useState<CatalogData | null>(initialCatalogData);
  const [view, setView] = useState<'grid' | 'list'>('grid');

  // If catalogData is null, it means the catalog was not found or an error occurred
  if (!catalogData) {
    return (
      <div className="text-center py-20 px-4">
        <h2 className="text-2xl font-bold text-red-600">Catálogo Não Encontrado</h2>
        <p className="text-gray-600 mt-2">O catálogo que você está procurando não existe ou foi removido.</p>
        <Link href="/" className="mt-4 inline-block bg-primary-500 text-white py-2 px-4 rounded hover:bg-primary-600 transition-colors">
          Voltar para a página inicial
        </Link>
      </div>
    );
  }

  const { businessName, category, whatsappNumber, logo, about, products, email } = catalogData;

  const formatPrice = (price: string) => {
    const number = parseFloat(price);
    if (isNaN(number)) return price;
    return `R$ ${number.toFixed(2).replace('.', ',')}`;
  };

  const whatsappLink = useMemo(() => {
    const message = encodeURIComponent(`Olá! Gostaria de fazer um pedido do catálogo: ${businessName}.`);
    return `https://wa.me/${whatsappNumber}?text=${message}`;
  }, [whatsappNumber, businessName]);

  return (
    <div className="max-w-4xl mx-auto pb-32">
      <header className="text-center my-8 p-6 bg-white rounded-xl shadow-lg space-y-4 border-t-4 border-primary-500">
        {logo && <Image src={logo} alt={`Logo de ${businessName}`} width={112} height={112} className="w-28 h-28 object-contain rounded-full mx-auto shadow-sm bg-gray-50 p-1 -mt-16 mb-4" />}
        <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 tracking-tight">{businessName}</h1>
        {category && <p className="text-xl text-primary-700 font-medium">{category}</p>}
        {about && <p className="text-gray-600 max-w-2xl mx-auto whitespace-pre-wrap">{about}</p>}
        {email && <a href={`mailto:${email}`} className="text-blue-600 hover:underline inline-block">{email}</a>}
      </header>

      <div className="flex justify-end items-center mb-4 px-2">
        <span className="text-sm text-gray-600 mr-2">Visualizar como:</span>
        <div className="flex border border-gray-300 rounded-md bg-white shadow-sm">
          <button onClick={() => setView('grid')} className={`p-2 ${view === 'grid' ? 'bg-primary-500 text-white' : 'text-gray-600'} rounded-l-md transition-colors`} aria-label="Visualização em Grade">
            <GridIcon />
          </button>
          <button onClick={() => setView('list')} className={`p-2 ${view === 'list' ? 'bg-primary-500 text-white' : 'text-gray-600'} rounded-r-md transition-colors`} aria-label="Visualização em Lista">
            <ListIcon />
          </button>
        </div>
      </div>

      {products && products.length > 0 ? (
        <div className={view === 'grid'
          ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8"
          : "flex flex-col gap-4"}>
          {products.map(product => (
            <div key={product.id} className={`bg-white rounded-lg shadow-lg overflow-hidden transition-all duration-300 ${view === 'grid' ? 'flex flex-col transform hover:-translate-y-1' : 'flex flex-row items-center'}`}>
              <div className={view === 'grid' ? 'w-full h-48' : 'w-24 h-24 sm:w-32 sm:h-32 shrink-0 m-4'}>
                {product.image ? (
                  <Image src={product.image} alt={product.name} width={view === 'grid' ? 384 : 128} height={view === 'grid' ? 192 : 128} className={`w-full h-full object-cover ${view === 'list' ? 'rounded-md' : ''}`} />
                ) : (
                  <div className={`w-full h-full bg-gray-100 flex items-center justify-center ${view === 'list' ? 'rounded-md' : ''}`}>
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1"><path strokeLinecap="round" strokeLinejoin="round" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l-1-1a2 2 0 010-2.828l1-1M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                  </div>
                )}
              </div>
              <div className="p-4 flex flex-col grow justify-between">
                <div>
                  <h3 className="text-lg font-semibold text-gray-800">{product.name}</h3>
                  {product.description && <p className="text-sm text-gray-600 mt-1">{product.description}</p>}
                </div>
                <p className="mt-2 text-xl font-bold text-primary-600">{formatPrice(product.price)}</p>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-16 bg-white rounded-xl shadow-md">
          <h2 className="text-2xl font-semibold text-gray-700">Nenhum produto cadastrado!</h2>
          <p className="text-gray-500 mt-2">Este catálogo está aguardando seus incríveis produtos serem adicionados.</p>
        </div>
      )}

      <footer className="text-center mt-12 text-sm text-gray-500">
        <p>Criado com <Link href="/plans" className="font-semibold text-primary-600 hover:underline">LocalLink Maker</Link></p>
      </footer>

      <div className="fixed bottom-0 left-0 right-0 p-4 bg-linear-to-t from-gray-100 to-transparent z-10">
        <a
          href={whatsappLink}
          target="_blank"
          rel="noopener noreferrer"
          className="max-w-md mx-auto w-full bg-green-500 text-white flex items-center justify-center py-3 px-6 rounded-full shadow-lg text-lg font-bold hover:bg-green-600 transition-colors transform hover:scale-105"
        >
          <WhatsappIcon />
          <span className="ml-2">Contatar e Pedir no WhatsApp</span>
        </a>
      </div>
    </div>
  );
};

export default CatalogView;