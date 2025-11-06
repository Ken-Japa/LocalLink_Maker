import { CatalogData, Product } from '../types';

// --- LocalStorage Keys ---
const DB_KEY = 'locallink_catalogs';
const TOKEN_MAP_KEY = 'locallink_token_map';

// --- Helper Functions ---

// Gets all catalogs from localStorage
const getDb = (): Record<string, CatalogData> => {
  const db = localStorage.getItem(DB_KEY);
  return db ? JSON.parse(db) : {};
};

// Saves all catalogs to localStorage
const saveDb = (db: Record<string, CatalogData>): void => {
  localStorage.setItem(DB_KEY, JSON.stringify(db));
};

// Gets the mapping of editTokens to slugs
const getTokenMap = (): Record<string, string> => {
    const map = localStorage.getItem(TOKEN_MAP_KEY);
    return map ? JSON.parse(map) : {};
}

// Saves the mapping of editTokens to slugs
const saveTokenMap = (map: Record<string, string>): void => {
    localStorage.setItem(TOKEN_MAP_KEY, JSON.stringify(map));
}


// A simple slug generation function
const generateSlug = (name: string): string => {
  return name
    .toLowerCase()
    .trim()
    .normalize("NFD").replace(/[\u0300-\u036f]/g, "") // remove accents
    .replace(/[^\w\s-]/g, '') // remove non-word chars
    .replace(/[\s_-]+/g, '-') // collapse whitespace and replace by -
    .replace(/^-+|-+$/g, ''); // remove leading/trailing dashes
};

// Generates a unique slug
const generateUniqueSlug = (name: string): string => {
    const db = getDb();
    let baseSlug = generateSlug(name) || 'catalogo';
    let newSlug = baseSlug;
    let counter = 2;
    // Check if slug exists in the db (keyed by slug)
    while (db[newSlug]) {
        newSlug = `${baseSlug}-${counter}`;
        counter++;
    }
    return newSlug;
}


// --- Public API Functions ---

// Simulates a delay to mimic network latency
const delay = (ms: number) => new Promise(res => setTimeout(res, ms));


/**
 * Creates a new catalog and saves it to localStorage.
 * @param data - The catalog data (without id, slug, etc.)
 * @returns The full catalog data including generated fields.
 */
export const createCatalog = async (data: Omit<CatalogData, 'id' | 'slug' | 'editToken' | 'createdAt'>): Promise<CatalogData> => {
  await delay(500); // Simulate network call

  const db = getDb();
  const tokenMap = getTokenMap();

  const newCatalog: CatalogData = {
    ...data,
    id: crypto.randomUUID(),
    editToken: crypto.randomUUID(),
    slug: generateUniqueSlug(data.businessName),
    createdAt: new Date().toISOString(),
  };

  db[newCatalog.slug] = newCatalog;
  tokenMap[newCatalog.editToken] = newCatalog.slug;

  saveDb(db);
  saveTokenMap(tokenMap);

  return newCatalog;
};

/**
 * Retrieves a catalog by its public slug.
 * @param slug - The public slug of the catalog.
 * @returns The catalog data or null if not found.
 */
export const getCatalogBySlug = async (slug: string): Promise<CatalogData | null> => {
    await delay(300);
    const db = getDb();
    return db[slug] || null;
}

/**
 * Retrieves a catalog using its secret edit token.
 * @param token - The secret edit token.
 * @returns The catalog data or null if not found.
 */
export const getCatalogByEditToken = async (token: string): Promise<CatalogData | null> => {
    await delay(300);
    const tokenMap = getTokenMap();
    const slug = tokenMap[token];
    if (slug) {
        const db = getDb();
        return db[slug] || null;
    }
    return null;
}

/**
 * Updates an existing catalog.
 * @param editToken - The secret token to authorize the update.
 * @param updatedData - The new data for the catalog.
 * @returns The fully updated catalog data.
 * @throws An error if the catalog is not found.
 */
export const updateCatalog = async (editToken: string, updatedData: Partial<Omit<CatalogData, 'id' | 'slug' | 'editToken' | 'createdAt'>>): Promise<CatalogData> => {
    await delay(500);

    const db = getDb();
    const tokenMap = getTokenMap();
    const slug = tokenMap[editToken];

    if (!slug || !db[slug]) {
        throw new Error("Catalog not found or token is invalid.");
    }
    
    // Check if business name changed, which requires a new slug
    let newSlug = slug;
    const oldCatalog = db[slug];

    if (updatedData.businessName && updatedData.businessName !== oldCatalog.businessName) {
        newSlug = generateUniqueSlug(updatedData.businessName);
    }

    const catalogToUpdate: CatalogData = {
        ...oldCatalog,
        ...updatedData,
        slug: newSlug, // Assign new slug
    };

    // If slug has changed, we need to update the DB and token map
    if (newSlug !== slug) {
        delete db[slug]; // Remove old entry
        tokenMap[editToken] = newSlug; // Update token map to point to new slug
    }

    db[newSlug] = catalogToUpdate; // Save under the new slug

    saveDb(db);
    saveTokenMap(tokenMap);

    return catalogToUpdate;
}
