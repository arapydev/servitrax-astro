// Este es el único archivo que necesitarás cambiar para cada nueva guía.

// 1. DEFINE EL PREFIJO DE LA GUÍA ACTUAL
// Para GuiaFS, no hay prefijo. Para Agrotrax, será 'agro', etc.
// Dejamos una cadena vacía porque esta es la PWA de GuiaFS.
const TABLE_PREFIX = ''; 

// 2. DEFINE EL NOMBRE DE LA GUÍA (para uso futuro)
export const GUIDE_NAME = 'Guía FS';

// 3. ESTA FUNCIÓN CONSTRUYE AUTOMÁTICAMENTE LOS NOMBRES DE LAS TABLAS
// No necesitarás tocar esta parte.
const addPrefix = (tableName: string) => {
    // Si el prefijo existe (no es una cadena vacía), lo añade al principio.
    // Ej: 'agro' + '_' + 'profiles' = 'agro_profiles'
    // Si no, simplemente devuelve el nombre de la tabla.
    return TABLE_PREFIX ? `${TABLE_PREFIX}_${tableName}` : tableName;
};

// 4. EXPORTAMOS LOS NOMBRES DE TABLA QUE USARÁ TODA LA APLICACIÓN
export const TABLES = {
    profiles: addPrefix('profiles'),
    categories: addPrefix('categories'),
    profile_categories: addPrefix('profile_categories'),
    staff_associations: addPrefix('staff_associations'),
    posts: addPrefix('posts'),
    products: addPrefix('products'),
};