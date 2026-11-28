export const user = {
  prenom: 'Camille',
  nom: 'Dubois',
  langue: 'FR',
  notifications: 4,
};

export const appareils = [
  {
    id: 1,
    nom: 'Réfrigérateur Aura Frost Pro',
    modele: 'AFP-920X',
    serie: 'AU-2024-88421',
    achat: '12 mars 2024',
    garantieFin: '12 mars 2029',
    statut: 'Actif',
    garantiePct: 78,
    image:
      'https://images.unsplash.com/photo-1571175443880-49e1d25b2bc5?w=800&q=80',
  },
  {
    id: 2,
    nom: 'Four encastrable Lumina',
    modele: 'LUM-760V',
    serie: 'AU-2023-55102',
    achat: '8 septembre 2023',
    garantieFin: '8 septembre 2026',
    statut: 'Actif',
    garantiePct: 42,
    image:
      'https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=800&q=80',
  },
  {
    id: 3,
    nom: 'Lave-linge Cascade Elite',
    modele: 'CAS-1200',
    serie: 'AU-2022-33118',
    achat: '21 janvier 2022',
    garantieFin: '21 janvier 2027',
    statut: 'SAV en cours',
    garantiePct: 55,
    image:
      'https://images.unsplash.com/photo-1610557892470-55d9e80c0bce?w=800&q=80',
  },
];

export const actualites = [
  {
    id: 1,
    titre: 'Nouvelle gamme 360° disponible',
    extrait: 'Explorez vos appareils sous tous les angles avec la visualisation immersive.',
    date: 'Il y a 2 h',
    image:
      'https://images.unsplash.com/photo-1556912173-46c336c7fd55?w=800&q=80',
  },
  {
    id: 2,
    titre: 'Guide entretien : prolonger la garantie',
    extrait: 'Cinq gestes simples pour préserver vos appareils haut de gamme.',
    date: 'Hier',
    image:
      'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?w=800&q=80',
  },
  {
    id: 3,
    titre: 'Accessoires compatibles en stock',
    extrait: 'Filtres, joints et kits entretien prêts à commander avec paiement sécurisé.',
    date: '3 jours',
    image:
      'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=800&q=80',
  },
];

export const tutoriels = [
  {
    id: 1,
    titre: 'Calibrer le froid intelligent',
    duree: '4 min',
    image:
      'https://images.unsplash.com/photo-1565182999561-18d7dc61c393?w=800&q=80',
  },
  {
    id: 2,
    titre: 'Nettoyage four pyrolyse',
    duree: '6 min',
    image:
      'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800&q=80',
  },
  {
    id: 3,
    titre: 'Scanner un numéro de série',
    duree: '2 min',
    image:
      'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=800&q=80',
  },
];

export const accesRapides = [
  { id: 'catalogue', label: 'Catalogue', couleur: '#00C9FF' },
  { id: 'appareils', label: 'Appareils', couleur: '#40E0D0' },
  { id: 'garanties', label: 'Garanties', couleur: '#92FE9D' },
  { id: 'accessoires', label: 'Accessoires', couleur: '#7B1FA2' },
  { id: 'sav', label: 'Assistance', couleur: '#FF6600' },
  { id: 'academie', label: 'Académie', couleur: '#007BFF' },
];

export const notifications = [
  { id: 1, texte: 'Votre demande SAV Cascade Elite a été mise à jour', heure: '09:12' },
  { id: 2, texte: 'Lien de paiement accessoires disponible 48 h', heure: 'Hier' },
  { id: 3, texte: 'Garantie Lumina : rappel entretien trimestriel', heure: 'Lun.' },
];

export const statsMensuelles = [
  { mois: 'Juil', sav: 1, commandes: 2 },
  { mois: 'Août', sav: 0, commandes: 1 },
  { mois: 'Sept', sav: 2, commandes: 3 },
  { mois: 'Oct', sav: 1, commandes: 2 },
  { mois: 'Nov', sav: 1, commandes: 4 },
];

export const commandes = [
  {
    id: 'CMD-1042',
    produit: 'Filtre eau Aura Frost',
    statut: 'Paiement en attente',
    prix: '49,90 €',
  },
  {
    id: 'CMD-1038',
    produit: 'Kit joints Four Lumina',
    statut: 'Confirmée',
    prix: '34,50 €',
  },
];
