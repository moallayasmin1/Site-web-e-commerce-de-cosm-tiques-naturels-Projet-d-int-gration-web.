/* Lecture/écriture protégées de localStorage (Yasmin).
   Pourquoi try/catch : localStorage peut lever une erreur (navigation privée,
   stockage bloqué). Le site doit continuer à fonctionner dans ce cas.
   Toutes les clés sont préfixées « glowcare: » pour éviter les collisions.

   read(key, fallback)  -> valeur enregistrée, ou fallback
   write(key, value)    -> true si enregistré, false sinon
   Exemple : write('favorites', ['serum-eclat']); read('favorites', []); */
const PREFIX = 'glowcare:';

export function read(key, fallback = null) {
  try {
    const raw = localStorage.getItem(PREFIX + key);
    return raw === null ? fallback : JSON.parse(raw);
  } catch {
    return fallback;
  }
}

export function write(key, value) {
  try {
    localStorage.setItem(PREFIX + key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}
