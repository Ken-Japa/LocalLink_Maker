import { CatalogData } from '../types';
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase URL or Anon Key');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export const createCatalog = async (data: Omit<CatalogData, 'id' | 'slug' | 'editToken' | 'createdAt'>): Promise<CatalogData> => {
  const { data: newCatalog, error } = await supabase
    .from('catalogs')
    .insert([data])
    .select()
    .single();

  if (error) {
    throw new Error(error.message || 'Failed to create catalog');
  }

  return newCatalog;
};

export const getCatalogBySlug = async (slug: string): Promise<CatalogData | null> => {
  if (slug === 'favicon.ico') {
    return null;
  }

  const { data: catalogData, error } = await supabase
    .from('catalogs')
    .select('*')
    .eq('slug', slug)
    .single();

  if (error) {
    if (error.code === 'PGRST116') { // No rows found
      return null;
    }
    throw new Error(error.message || 'Failed to fetch catalog by slug');
  }

  return catalogData;
};

export const getCatalogByEditToken = async (token: string): Promise<CatalogData | null> => {
  const { data: catalogData, error } = await supabase
    .from('catalogs')
    .select('*')
    .eq('editToken', token)
    .single();

  if (error) {
    if (error.code === 'PGRST116') { // No rows found
      return null;
    }
    throw new Error(error.message || 'Failed to fetch catalog by edit token');
  }

  return catalogData;
};

export const updateCatalog = async (token: string, data: Partial<Omit<CatalogData, 'id' | 'slug' | 'editToken' | 'createdAt'>>): Promise<CatalogData> => {
  const { data: updatedCatalog, error } = await supabase
    .from('catalogs')
    .update(data)
    .eq('editToken', token)
    .select()
    .single();

  if (error) {
    throw new Error(error.message || 'Failed to update catalog');
  }

  return updatedCatalog;
};
