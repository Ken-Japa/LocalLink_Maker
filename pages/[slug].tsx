import React from 'react';
import { GetServerSideProps } from 'next';
import CatalogView from '../components/CatalogView';
import { getCatalogBySlug } from '../services/api';
import { CatalogData } from '../types';

interface SlugPageProps {
  catalogData: CatalogData | null;
}

const SlugPage: React.FC<SlugPageProps> = ({ catalogData }) => {
  return <CatalogView initialCatalogData={catalogData} />;
};

export const getServerSideProps: GetServerSideProps<SlugPageProps> = async (context) => {
  const { slug } = context.query;

  // Handle favicon.ico request gracefully
  if (slug === 'favicon.ico') {
    return {
      notFound: true,
    };
  }

  if (typeof slug !== 'string') {
    return {
      notFound: true,
    };
  }

  try {
    const catalogData = await getCatalogBySlug(slug);
    return {
      props: {
        catalogData,
      },
    };
  } catch (error) {
    console.error('Error fetching catalog data:', error);
    return {
      props: {
        catalogData: null,
      },
    };
  }
};

export default SlugPage;