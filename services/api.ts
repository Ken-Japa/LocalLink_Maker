import { CatalogData } from '../types';
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase URL or Anon Key');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export const createCatalog = async (catalog: Omit<CatalogData, 'id' | 'slug' | 'editToken' | 'createdAt'>): Promise<CatalogData> => {
  const { products, businessName, ...catalogData } = catalog;

  // Generate a unique editToken
  const editToken = `${Date.now()}-${Math.random().toString(36).substring(2, 15)}`;

  let baseSlug = businessName.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-*|-*$/g, '');
  let slug = baseSlug;
  let counter = 0;

  // Ensure slug is unique
  while (true) {
    const { data: existingCatalog } = await supabase
      .from('catalogs')
      .select('id')
      .eq('slug', slug)
      .single();

    if (!existingCatalog) {
      break; // Slug is unique, exit loop
    }

    counter++;
    slug = `${baseSlug}-${counter}`;
  }

  const { data, error } = await supabase
    .from('catalogs')
    .insert([{ ...catalogData, businessName, slug, editToken }])
    .select();

  if (error) {
    throw new Error(error.message);
  }

  if (!data || data.length === 0) {
    throw new Error('Failed to create catalog: No data returned.');
  }

  const newCatalog = data[0];

  if (products && products.length > 0) {
    const productsWithCatalogId = products.map((product) => ({
      ...product,
      catalog_id: newCatalog.id,
    }));

    const { error: productsError } = await supabase
      .from('products')
      .insert(productsWithCatalogId);

    if (productsError) {
      throw new Error(productsError.message);
    }
  }

  return newCatalog as CatalogData;
}

export async function getCatalogBySlug(slug: string): Promise<CatalogData | null> {
  if (slug === 'favicon.ico') {
    return null;
  }

  const { data: catalogData, error: catalogError } = await supabase
    .from('catalogs')
    .select('*')
    .eq('slug', slug)
    .single();

  if (catalogError) {
    if (catalogError.code === 'PGRST116') { // No rows found
      return null;
    }
    throw new Error(catalogError.message || 'Failed to fetch catalog by slug');
  }

  if (!catalogData) {
    return null;
  }

  const { data: productsData, error: productsError } = await supabase
    .from('products')
    .select('*')
    .eq('catalog_id', catalogData.id);

  if (productsError) {
    throw new Error(productsError.message || 'Failed to fetch products for catalog');
  }

  return { ...catalogData, products: productsData } as CatalogData;
}

export const getCatalogByEditToken = async (token: string): Promise<CatalogData | null> => {
  const { data: catalogData, error: catalogError } = await supabase
    .from('catalogs')
    .select('*')
    .eq('editToken', token)
    .single();

  if (catalogError) {
    if (catalogError.code === 'PGRST116') { // No rows found
      return null;
    }
    throw new Error(catalogError.message || 'Failed to fetch catalog by edit token');
  }

  if (!catalogData) {
    return null;
  }

  const { data: productsData, error: productsError } = await supabase
    .from('products')
    .select('*')
    .eq('catalog_id', catalogData.id);

  if (productsError) {
    throw new Error(productsError.message || 'Failed to fetch products for catalog');
  }

  return { ...catalogData, products: productsData } as CatalogData;
};

export const updateCatalog = async (token: string, catalog: Partial<Omit<CatalogData, 'id' | 'slug' | 'editToken' | 'createdAt'>>): Promise<CatalogData> => {
  const { products, ...catalogData } = catalog;

  const { data: updatedCatalog, error: catalogError } = await supabase
    .from('catalogs')
    .update(catalogData)
    .eq('editToken', token)
    .select()
    .single();

  if (catalogError) {
    throw new Error(catalogError.message || 'Failed to update catalog');
  }

  if (!updatedCatalog) {
    throw new Error('Failed to update catalog: No data returned.');
  }

  if (products !== undefined) {
    // If products are provided, update them
    const { error: deleteError } = await supabase
      .from('products')
      .delete()
      .eq('catalog_id', updatedCatalog.id);

    if (deleteError) {
      throw new Error(deleteError.message || 'Failed to delete old products');
    }

    if (products.length > 0) {
      const productsWithCatalogId = products.map((product) => ({
        ...product,
        catalog_id: updatedCatalog.id,
      }));

      const { error: productsError } = await supabase
        .from('products')
        .insert(productsWithCatalogId);

      if (productsError) {
        throw new Error(productsError.message || 'Failed to insert new products');
      }
    }
  }

  // Fetch the newly updated products to return with the catalog data
  const { data: newProductsData, error: newProductsError } = await supabase
    .from('products')
    .select('*')
    .eq('catalog_id', updatedCatalog.id);

  if (newProductsError) {
    throw new Error(newProductsError.message || 'Failed to fetch new products after update');
  }

  return { ...updatedCatalog, products: newProductsData } as CatalogData;
};
