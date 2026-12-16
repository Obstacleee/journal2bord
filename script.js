/* =========================================================
   CONFIGURATION DES ANNÉES PAR FAMILLE (CLASSEMENT AUTOMATIQUE)
   Chaque nouvelle photo ajoutée dans une famille hérite
   automatiquement de son année par défaut (sauf si `year`
   est précisé manuellement sur la photo).
   ========================================================= */
const CATEGORY_DEFAULT_YEAR = {
  albanie: 2026,
  majorque: 2024,
  paris: 2026,
  lifestyle: 2026
};

const CATEGORY_LABELS = {
  albanie: 'Albanie',
  majorque: 'Majorque',
  paris: 'Paris',
  lifestyle: 'Lifestyle'
};

// Années affichées en permanence dans l'onglet Années (en plus de toute nouvelle année ajoutée)
const BASE_YEARS = [2026, 2025, 2024];

/* =========================================================
   BASE DE DONNÉES DES SOUVENIRS (FACILE À COMPLÉTER)
   Pour ajouter une photo dans Majorque, Lifestyle ou un autre
   album, il suffit d'ajouter un objet dans ce tableau MEMORIES !
   ========================================================= */
const MEMORIES = [
  // ==================== ALBANIE — 2026 (35 PHOTOS + 5 VIDÉOS) ====================
  { category: 'albanie', year: 2026, type: 'image', src: 'media/albanie/albanie-01.jpg', location: 'Lac Komani & Rivière Shala', title: 'Navigation sur les eaux turquoise', featured: false },
  { category: 'albanie', year: 2026, type: 'image', src: 'media/albanie/albanie-02.jpg', location: 'Saranda, Albanie', title: 'Coucher de soleil enlacés face à la mer', featured: true },
  { category: 'albanie', year: 2026, type: 'image', src: 'media/albanie/albanie-03.jpg', location: 'Saranda, Albanie', title: 'Fou rire à l’heure dorée', featured: false },
  { category: 'albanie', year: 2026, type: 'image', src: 'media/albanie/albanie-04.jpg', location: 'Riviera Albanaise', title: 'Ambiance d’été en soirée', featured: false },
  { category: 'albanie', year: 2026, type: 'image', src: 'media/albanie/albanie-05.jpg', location: 'Lekursi, Saranda', title: 'Capturer l’horizon doré', featured: false },
  { category: 'albanie', year: 2026, type: 'image', src: 'media/albanie/albanie-06.jpg', location: 'Albanie', title: 'Prêts pour sortir', featured: false },
  { category: 'albanie', year: 2026, type: 'image', src: 'media/albanie/albanie-07.jpg', location: 'Lekursi, Saranda', title: 'Face au crépuscule sur la baie', featured: false },
  { category: 'albanie', year: 2026, type: 'image', src: 'media/albanie/albanie-08.jpg', location: 'Riviera Albanaise', title: 'Sourire radieux au bord de la mer', featured: false },
  { category: 'albanie', year: 2026, type: 'image', src: 'media/albanie/albanie-09.jpg', location: 'Route côtière, Albanie', title: 'Road trip sous le soleil', featured: false },
  { category: 'albanie', year: 2026, type: 'video', src: 'media/albanie/video-01.mp4', poster: 'media/albanie/poster-01.jpg', mime: 'video/mp4', location: 'Riviera Albanaise', title: 'Plongeon dans l’eau cristalline', featured: false },

  { category: 'albanie', year: 2026, type: 'image', src: 'media/albanie/albanie-10.jpg', location: 'Tirana, Albanie', title: 'La grande mosquée Namazgah', featured: false },
  { category: 'albanie', year: 2026, type: 'image', src: 'media/albanie/albanie-11.jpg', location: 'Albanie', title: 'Pause gourmande', featured: false },
  { category: 'albanie', year: 2026, type: 'image', src: 'media/albanie/albanie-12.jpg', location: 'Berat, Albanie', title: 'Sous le soleil de Berat', featured: false },
  { category: 'albanie', year: 2026, type: 'image', src: 'media/albanie/albanie-13.jpg', location: 'Berat, Albanie', title: 'La ville aux mille fenêtres', featured: false },
  { category: 'albanie', year: 2026, type: 'image', src: 'media/albanie/albanie-14.jpg', location: 'Berat, Albanie', title: 'Ruelles pavées et pierres anciennes', featured: false },
  { category: 'albanie', year: 2026, type: 'image', src: 'media/albanie/albanie-15.jpg', location: 'Berat, Albanie', title: 'Panorama sur les toits et montagnes', featured: false },
  { category: 'albanie', year: 2026, type: 'image', src: 'media/albanie/albanie-16.jpg', location: 'Saranda, Albanie', title: 'Fin d’après-midi sous les parasols', featured: false },
  { category: 'albanie', year: 2026, type: 'image', src: 'media/albanie/albanie-17.jpg', location: 'Saranda, Albanie', title: 'Ciel pastel sur la baie', featured: false },
  { category: 'albanie', year: 2026, type: 'video', src: 'media/albanie/video-02.mp4', poster: 'media/albanie/poster-02.jpg', mime: 'video/mp4', location: 'Riviera Albanaise', title: 'Déjeuner et détente au soleil', featured: false },
  { category: 'albanie', year: 2026, type: 'video', src: 'media/albanie/video-03.mov', poster: 'media/albanie/poster-03.jpg', mime: 'video/quicktime', location: 'Saranda, Albanie', title: 'Coucher de soleil depuis la plage', featured: false },

  { category: 'albanie', year: 2026, type: 'image', src: 'media/albanie/albanie-18.jpg', location: 'Rivière Shala, Albanie', title: 'Entre galets blancs et falaises vertes', featured: false },
  { category: 'albanie', year: 2026, type: 'image', src: 'media/albanie/albanie-19.jpg', location: 'Rivière Shala, Albanie', title: 'L’eau translucide de Shala', featured: false },
  { category: 'albanie', year: 2026, type: 'image', src: 'media/albanie/albanie-20.jpg', location: 'Lac Komani, Albanie', title: 'Selfie à deux sur le bateau', featured: true },
  { category: 'albanie', year: 2026, type: 'image', src: 'media/albanie/albanie-21.jpg', location: 'Lac Komani, Albanie', title: 'Traversée au cœur des montagnes', featured: false },
  { category: 'albanie', year: 2026, type: 'image', src: 'media/albanie/albanie-22.jpg', location: 'Lac Komani, Albanie', title: 'Reflets émeraude', featured: false },
  { category: 'albanie', year: 2026, type: 'image', src: 'media/albanie/albanie-23.jpg', location: 'Lac Komani, Albanie', title: 'Sillage blanc sur le lac', featured: false },
  { category: 'albanie', year: 2026, type: 'image', src: 'media/albanie/albanie-24.jpg', location: 'Saranda, Albanie', title: 'Soirée sur la terrasse illuminée', featured: false },
  { category: 'albanie', year: 2026, type: 'image', src: 'media/albanie/albanie-25.jpg', location: 'Ksamil, Albanie', title: 'Les parasols face aux îlots de Ksamil', featured: false },
  { category: 'albanie', year: 2026, type: 'video', src: 'media/albanie/video-04.mov', poster: 'media/albanie/poster-04.jpg', mime: 'video/quicktime', location: 'Lac Komani, Albanie', title: 'Au fil des gorges du lac Komani', featured: false },
  { category: 'albanie', year: 2026, type: 'video', src: 'media/albanie/video-05.mp4', poster: 'media/albanie/poster-05.jpg', mime: 'video/mp4', location: 'Albanie', title: 'Escapade sous le soleil d’Albanie', featured: false },

  { category: 'albanie', year: 2026, type: 'image', src: 'media/albanie/albanie-26.jpg', location: 'Ksamil, Albanie', title: 'Les pieds dans le sable face au lagon', featured: false },
  { category: 'albanie', year: 2026, type: 'image', src: 'media/albanie/albanie-27.jpg', location: 'Lekursi, Saranda', title: 'Selfie à l’heure bleue', featured: false },
  { category: 'albanie', year: 2026, type: 'image', src: 'media/albanie/albanie-28.jpg', location: 'Lekursi, Saranda', title: 'Tendresse au coucher du soleil', featured: false },
  { category: 'albanie', year: 2026, type: 'image', src: 'media/albanie/albanie-29.jpg', location: 'Lekursi, Saranda', title: 'Panorama sur la baie au crépuscule', featured: false },
  { category: 'albanie', year: 2026, type: 'image', src: 'media/albanie/albanie-30.jpg', location: 'Lekursi, Saranda', title: 'Un baiser face à l’horizon doré', featured: true },
  { category: 'albanie', year: 2026, type: 'image', src: 'media/albanie/albanie-31.jpg', location: 'Lekursi, Saranda', title: 'Complicité et éclats de rire', featured: false },
  { category: 'albanie', year: 2026, type: 'image', src: 'media/albanie/albanie-32.jpg', location: 'Albanie', title: 'Nuage embrasé au-dessus de la vallée', featured: false },
  { category: 'albanie', year: 2026, type: 'image', src: 'media/albanie/albanie-33.jpg', location: 'Lekursi, Saranda', title: 'Sourires devant le ciel rose', featured: false },
  { category: 'albanie', year: 2026, type: 'image', src: 'media/albanie/albanie-34.jpg', location: 'Albanie', title: 'Selfie miroir avant la soirée', featured: false },
  { category: 'albanie', year: 2026, type: 'image', src: 'media/albanie/albanie-35.jpg', location: 'Syri i Kaltër (Blue Eye)', title: 'Devant la source turquoise du Blue Eye', featured: false },

  // ==================== MAJORQUE — 2024 (51 PHOTOS) ====================
  { category: 'majorque', year: 2024, type: 'image', src: 'media/majorque/majorque-01.jpg', location: 'Majorque, Baléares', title: 'Complicité sous le soleil des Baléares', featured: false },
  { category: 'majorque', year: 2024, type: 'image', src: 'media/majorque/majorque-02.jpg', location: 'Majorque, Baléares', title: 'Découverte des ruelles et paysages de l’île', featured: false },
  { category: 'majorque', year: 2024, type: 'image', src: 'media/majorque/majorque-03.jpg', location: 'Majorque, Baléares', title: 'À l’heure dorée face à l’horizon', featured: false },
  { category: 'majorque', year: 2024, type: 'image', src: 'media/majorque/majorque-04.jpg', location: 'Majorque, Baléares', title: 'Sourires et soleil méditerranéen', featured: false },
  { category: 'majorque', year: 2024, type: 'image', src: 'media/majorque/majorque-05.jpg', location: 'Majorque, Baléares', title: 'Escapade à deux sous le ciel d’été', featured: false },
  { category: 'majorque', year: 2024, type: 'image', src: 'media/majorque/majorque-06.jpg', location: 'Majorque, Baléares', title: 'Lumières chaudes de fin de journée', featured: true },
  { category: 'majorque', year: 2024, type: 'image', src: 'media/majorque/majorque-07.jpg', location: 'Majorque, Baléares', title: 'Flânerie au cœur de Majorque', featured: false },
  { category: 'majorque', year: 2024, type: 'image', src: 'media/majorque/majorque-08.jpg', location: 'Majorque, Baléares', title: 'Balade ensoleillée à Majorque', featured: false },
  { category: 'majorque', year: 2024, type: 'image', src: 'media/majorque/majorque-09.jpg', location: 'Majorque, Baléares', title: 'Souvenir lumineux à deux', featured: false },
  { category: 'majorque', year: 2024, type: 'image', src: 'media/majorque/majorque-10.jpg', location: 'Majorque, Baléares', title: 'Découverte des ruelles et paysages de l’île', featured: false },
  { category: 'majorque', year: 2024, type: 'image', src: 'media/majorque/majorque-11.jpg', location: 'Majorque, Baléares', title: 'Moment gravé de notre voyage à Majorque', featured: false },
  { category: 'majorque', year: 2024, type: 'image', src: 'media/majorque/majorque-12.jpg', location: 'Majorque, Baléares', title: 'Douce soirée d’été aux Baléares', featured: false },
  { category: 'majorque', year: 2024, type: 'image', src: 'media/majorque/majorque-13.jpg', location: 'Majorque, Baléares', title: 'Escapade à deux sous le ciel d’été', featured: false },
  { category: 'majorque', year: 2024, type: 'image', src: 'media/majorque/majorque-14.jpg', location: 'Majorque, Baléares', title: 'Instant précieux aux Baléares', featured: false },
  { category: 'majorque', year: 2024, type: 'image', src: 'media/majorque/majorque-15.jpg', location: 'Majorque, Baléares', title: 'Coucher de soleil doré sur Majorque', featured: false },
  { category: 'majorque', year: 2024, type: 'image', src: 'media/majorque/majorque-16.jpg', location: 'Majorque, Baléares', title: 'Balade ensoleillée à Majorque', featured: false },
  { category: 'majorque', year: 2024, type: 'image', src: 'media/majorque/majorque-17.jpg', location: 'Majorque, Baléares', title: 'Douce soirée d’été aux Baléares', featured: false },
  { category: 'majorque', year: 2024, type: 'image', src: 'media/majorque/majorque-18.jpg', location: 'Majorque, Baléares', title: 'Découverte des ruelles et paysages de l’île', featured: false },
  { category: 'majorque', year: 2024, type: 'image', src: 'media/majorque/majorque-19.jpg', location: 'Majorque, Baléares', title: 'Souvenir lumineux à deux', featured: false },
  { category: 'majorque', year: 2024, type: 'image', src: 'media/majorque/majorque-20.jpg', location: 'Majorque, Baléares', title: 'Parenthèse ensoleillée au bord de l’eau', featured: false },
  { category: 'majorque', year: 2024, type: 'image', src: 'media/majorque/majorque-21.jpg', location: 'Majorque, Baléares', title: 'Escapade à deux sous le ciel d’été', featured: false },
  { category: 'majorque', year: 2024, type: 'image', src: 'media/majorque/majorque-22.jpg', location: 'Majorque, Baléares', title: 'Instant précieux aux Baléares', featured: false },
  { category: 'majorque', year: 2024, type: 'image', src: 'media/majorque/majorque-23.jpg', location: 'Majorque, Baléares', title: 'Éclat méditerranéen à Majorque', featured: false },
  { category: 'majorque', year: 2024, type: 'image', src: 'media/majorque/majorque-24.jpg', location: 'Majorque, Baléares', title: 'Balade ensoleillée à Majorque', featured: false },
  { category: 'majorque', year: 2024, type: 'image', src: 'media/majorque/majorque-25.jpg', location: 'Majorque, Baléares', title: 'Escapade face à la mer Méditerranée', featured: false },
  { category: 'majorque', year: 2024, type: 'image', src: 'media/majorque/majorque-26.jpg', location: 'Majorque, Baléares', title: 'Reflets cristallins dans la crique', featured: false },
  { category: 'majorque', year: 2024, type: 'image', src: 'media/majorque/majorque-27.jpg', location: 'Majorque, Baléares', title: 'Sous le ciel bleu de Majorque', featured: true },
  { category: 'majorque', year: 2024, type: 'image', src: 'media/majorque/majorque-28.jpg', location: 'Majorque, Baléares', title: 'À l’heure dorée face à l’horizon', featured: false },
  { category: 'majorque', year: 2024, type: 'image', src: 'media/majorque/majorque-29.jpg', location: 'Majorque, Baléares', title: 'Horizon turquoise à deux', featured: false },
  { category: 'majorque', year: 2024, type: 'image', src: 'media/majorque/majorque-30.jpg', location: 'Majorque, Baléares', title: 'Instants d’été face aux vagues', featured: false },
  { category: 'majorque', year: 2024, type: 'image', src: 'media/majorque/majorque-31.jpg', location: 'Majorque, Baléares', title: 'Éclat méditerranéen à Majorque', featured: false },
  { category: 'majorque', year: 2024, type: 'image', src: 'media/majorque/majorque-32.jpg', location: 'Majorque, Baléares', title: 'Balade ensoleillée à Majorque', featured: false },
  { category: 'majorque', year: 2024, type: 'image', src: 'media/majorque/majorque-33.jpg', location: 'Majorque, Baléares', title: 'Complicité sous le soleil des Baléares', featured: false },
  { category: 'majorque', year: 2024, type: 'image', src: 'media/majorque/majorque-34.jpg', location: 'Majorque, Baléares', title: 'Découverte des ruelles et paysages de l’île', featured: false },
  { category: 'majorque', year: 2024, type: 'image', src: 'media/majorque/majorque-35.jpg', location: 'Majorque, Baléares', title: 'Sous le ciel bleu de Majorque', featured: false },
  { category: 'majorque', year: 2024, type: 'image', src: 'media/majorque/majorque-36.jpg', location: 'Majorque, Baléares', title: 'Lumières chaudes de fin de journée', featured: false },
  { category: 'majorque', year: 2024, type: 'image', src: 'media/majorque/majorque-37.jpg', location: 'Majorque, Baléares', title: 'Horizon turquoise à deux', featured: false },
  { category: 'majorque', year: 2024, type: 'image', src: 'media/majorque/majorque-38.jpg', location: 'Majorque, Baléares', title: 'Instant précieux aux Baléares', featured: false },
  { category: 'majorque', year: 2024, type: 'image', src: 'media/majorque/majorque-39.jpg', location: 'Majorque, Baléares', title: 'Éclat méditerranéen à Majorque', featured: false },
  { category: 'majorque', year: 2024, type: 'image', src: 'media/majorque/majorque-40.jpg', location: 'Majorque, Baléares', title: 'Eaux turquoise et soleil des Baléares', featured: false },
  { category: 'majorque', year: 2024, type: 'image', src: 'media/majorque/majorque-41.jpg', location: 'Majorque, Baléares', title: 'Lumières chaudes de fin de journée', featured: false },
  { category: 'majorque', year: 2024, type: 'image', src: 'media/majorque/majorque-42.jpg', location: 'Majorque, Baléares', title: 'Reflets cristallins dans la crique', featured: true },
  { category: 'majorque', year: 2024, type: 'image', src: 'media/majorque/majorque-43.jpg', location: 'Majorque, Baléares', title: 'Moment gravé de notre voyage à Majorque', featured: false },
  { category: 'majorque', year: 2024, type: 'image', src: 'media/majorque/majorque-44.jpg', location: 'Majorque, Baléares', title: 'Parenthèse ensoleillée au bord de l’eau', featured: false },
  { category: 'majorque', year: 2024, type: 'image', src: 'media/majorque/majorque-45.jpg', location: 'Majorque, Baléares', title: 'Escapade à deux sous le ciel d’été', featured: false },
  { category: 'majorque', year: 2024, type: 'image', src: 'media/majorque/majorque-46.jpg', location: 'Majorque, Baléares', title: 'Lumières chaudes de fin de journée', featured: false },
  { category: 'majorque', year: 2024, type: 'image', src: 'media/majorque/majorque-47.jpg', location: 'Majorque, Baléares', title: 'Flânerie au cœur de Majorque', featured: false },
  { category: 'majorque', year: 2024, type: 'image', src: 'media/majorque/majorque-48.jpg', location: 'Majorque, Baléares', title: 'Balade ensoleillée à Majorque', featured: false },
  { category: 'majorque', year: 2024, type: 'image', src: 'media/majorque/majorque-49.jpg', location: 'Majorque, Baléares', title: 'Complicité sous le soleil des Baléares', featured: false },
  { category: 'majorque', year: 2024, type: 'image', src: 'media/majorque/majorque-50.jpg', location: 'Majorque, Baléares', title: 'Découverte des ruelles et paysages de l’île', featured: false },
  { category: 'majorque', year: 2024, type: 'image', src: 'media/majorque/majorque-51.jpg', location: 'Majorque, Baléares', title: 'Sous le ciel bleu de Majorque', featured: false },
  // ==================== MAJORQUE — 2024 (SUITE : 20 PHOTOS + 6 VIDÉOS) ====================
  { category: 'majorque', year: 2024, type: 'image', src: 'media/majorque/majorque-60.jpg', location: 'Majorque, Baléares', title: 'Pause fraîcheur devant la glace', featured: false },
  { category: 'majorque', year: 2024, type: 'image', src: 'media/majorque/majorque-61.jpg', location: 'Cala de Majorque', title: 'Eaux cristallines au creux des rochers', featured: false },
  { category: 'majorque', year: 2024, type: 'image', src: 'media/majorque/majorque-62.jpg', location: 'Majorque, Baléares', title: 'Selfie complice au soleil', featured: false },
  { category: 'majorque', year: 2024, type: 'image', src: 'media/majorque/majorque-63.jpg', location: 'Majorque, Baléares', title: 'Petit-déjeuner gourmand en terrasse', featured: false },
  { category: 'majorque', year: 2024, type: 'image', src: 'media/majorque/majorque-64.jpg', location: 'Majorque, Baléares', title: 'Baiser romantique sur le ponton', featured: false },
  { category: 'majorque', year: 2024, type: 'image', src: 'media/majorque/majorque-65.jpg', location: 'Majorque, Baléares', title: 'Selfie lumineux au port', featured: false },
  { category: 'majorque', year: 2024, type: 'image', src: 'media/majorque/majorque-66.jpg', location: 'Majorque, Baléares', title: 'Enlacés au bord de l’eau', featured: false },
  { category: 'majorque', year: 2024, type: 'image', src: 'media/majorque/majorque-67.jpg', location: 'Cala Figuera, Majorque', title: 'Enlacés sur le quai face aux barques', featured: true },
  { category: 'majorque', year: 2024, type: 'image', src: 'media/majorque/majorque-68.jpg', location: 'Palma, Majorque', title: 'Petite sieste dans le bus sous les palmiers', featured: false },
  { category: 'majorque', year: 2024, type: 'image', src: 'media/majorque/majorque-69.jpg', location: 'Majorque, Baléares', title: 'Éclat de rire au restaurant italien', featured: false },
  { category: 'majorque', year: 2024, type: 'image', src: 'media/majorque/majorque-70.jpg', location: 'Palma Aquarium, Majorque', title: 'Séance cinéma 3D à deux', featured: false },
  { category: 'majorque', year: 2024, type: 'image', src: 'media/majorque/majorque-71.jpg', location: 'Majorque, Baléares', title: 'Prêts pour la soirée avant de sortir', featured: false },
  { category: 'majorque', year: 2024, type: 'image', src: 'media/majorque/majorque-72.jpg', location: 'Majorque, Baléares', title: 'Dîner face à la mer à l’heure bleue', featured: false },
  { category: 'majorque', year: 2024, type: 'image', src: 'media/majorque/majorque-73.jpg', location: 'Majorque, Baléares', title: 'Virée en scooter sous le soleil', featured: false },
  { category: 'majorque', year: 2024, type: 'video', src: 'media/majorque/video-03.mp4', poster: 'media/majorque/poster-03.jpg', mime: 'video/mp4', location: 'Majorque, Baléares', title: 'Instant de vacances sous le soleil', featured: false },
  { category: 'majorque', year: 2024, type: 'video', src: 'media/majorque/video-04.mp4', poster: 'media/majorque/poster-04.jpg', mime: 'video/mp4', location: 'Majorque, Baléares', title: 'Balade estivale à Majorque', featured: false },
  { category: 'majorque', year: 2024, type: 'video', src: 'media/majorque/video-05.mp4', poster: 'media/majorque/poster-05.jpg', mime: 'video/mp4', location: 'Majorque, Baléares', title: 'Souvenir vivant des Baléares', featured: false },
  { category: 'majorque', year: 2024, type: 'video', src: 'media/majorque/video-06.mov', poster: 'media/majorque/poster-06.jpg', mime: 'video/quicktime', location: 'Majorque, Baléares', title: 'Balade sous la pluie d’été', featured: false },
  { category: 'majorque', year: 2024, type: 'video', src: 'media/majorque/video-07.mp4', poster: 'media/majorque/poster-07.jpg', mime: 'video/mp4', location: 'Palma Aquarium, Majorque', title: 'Face aux requins et raies dans le grand bassin', featured: false },
  { category: 'majorque', year: 2024, type: 'video', src: 'media/majorque/video-08.mp4', poster: 'media/majorque/poster-08.jpg', mime: 'video/mp4', location: 'Majorque, Baléares', title: 'Regard malicieux au soleil', featured: false },

  // ==================== MAJORQUE — 2025 (8 PHOTOS + 2 VIDÉOS) ====================
  { category: 'majorque', year: 2025, type: 'image', src: 'media/majorque/majorque-52.jpg', location: 'Majorque, Baléares', title: 'Selfie dans l’avion avant le décollage', featured: false },
  { category: 'majorque', year: 2025, type: 'image', src: 'media/majorque/majorque-53.jpg', location: 'Majorque, Baléares', title: 'Dîner aux chandelles sous les palmiers', featured: false },
  { category: 'majorque', year: 2025, type: 'image', src: 'media/majorque/majorque-54.jpg', location: 'Majorque, Baléares', title: 'Tapas et saveurs espagnoles à partager', featured: false },
  { category: 'majorque', year: 2025, type: 'image', src: 'media/majorque/majorque-55.jpg', location: 'Majorque, Baléares', title: 'Crique sauvage et eaux bleu profond', featured: false },
  { category: 'majorque', year: 2025, type: 'image', src: 'media/majorque/majorque-56.jpg', location: 'Majorque, Baléares', title: 'Les pieds dans le sable fin', featured: false },
  { category: 'majorque', year: 2025, type: 'image', src: 'media/majorque/majorque-57.jpg', location: 'Majorque, Baléares', title: 'Paella généreuse en bord de mer', featured: false },
  { category: 'majorque', year: 2025, type: 'image', src: 'media/majorque/majorque-58.jpg', location: 'Palma de Majorque', title: 'Balade devant la cathédrale de Palma', featured: true },
  { category: 'majorque', year: 2025, type: 'image', src: 'media/majorque/majorque-59.jpg', location: 'Cala de Majorque', title: 'Vagues turquoise entre les falaises', featured: false },
  { category: 'majorque', year: 2025, type: 'video', src: 'media/majorque/video-01.mov', poster: 'media/majorque/poster-01.jpg', mime: 'video/quicktime', location: 'Majorque, Baléares', title: 'En mer sous le soleil des Baléares', featured: false },
  { category: 'majorque', year: 2025, type: 'video', src: 'media/majorque/video-02.mp4', poster: 'media/majorque/poster-02.jpg', mime: 'video/mp4', location: 'Majorque, Baléares', title: 'Ambiance d’été à Majorque', featured: false },

  // ==================== PARIS — 2026 (16 PHOTOS + 2 VIDÉOS) ====================
  { category: 'paris', year: 2026, type: 'image', src: 'media/paris/paris-01.jpg', location: 'Montmartre, Paris', title: 'Le Sacré-Cœur illuminé la nuit', featured: false },
  { category: 'paris', year: 2026, type: 'image', src: 'media/paris/paris-02.jpg', location: 'Musée du Louvre, Paris', title: 'Les grands salons dorés du Louvre', featured: false },
  { category: 'paris', year: 2026, type: 'image', src: 'media/paris/paris-03.jpg', location: 'Montmartre, Paris', title: 'Terrasses parisiennes et lumières d’hiver', featured: false },
  { category: 'paris', year: 2026, type: 'image', src: 'media/paris/paris-04.jpg', location: 'Pont sur la Seine, Paris', title: 'Selfie face à la Tour Eiffel', featured: true },
  { category: 'paris', year: 2026, type: 'image', src: 'media/paris/paris-05.jpg', location: 'Paris', title: 'Dîner italien chaleureux', featured: false },
  { category: 'paris', year: 2026, type: 'image', src: 'media/paris/paris-06.jpg', location: 'Île de la Cité, Paris', title: 'Devant Notre-Dame de Paris', featured: true },
  { category: 'paris', year: 2026, type: 'image', src: 'media/paris/paris-07.jpg', location: 'Toits de Paris', title: 'Vue panoramique sur Paris et le Panthéon', featured: false },
  { category: 'paris', year: 2026, type: 'image', src: 'media/paris/paris-08.jpg', location: 'Champ-de-Mars, Paris', title: 'Fou rire au pied de la Tour Eiffel', featured: true },
  { category: 'paris', year: 2026, type: 'image', src: 'media/paris/paris-09.jpg', location: 'Tour Eiffel, Paris', title: 'La Dame de Fer scintillante d’or', featured: false },
  { category: 'paris', year: 2026, type: 'video', src: 'media/paris/video-01.mov', poster: 'media/paris/poster-01.jpg', mime: 'video/quicktime', location: 'Paris', title: 'Les façades illuminées de Noël', featured: false },

  { category: 'paris', year: 2026, type: 'image', src: 'media/paris/paris-10.jpg', location: 'Jardin des Tuileries, Paris', title: 'Ambiance fête foraine et magie de Noël', featured: false },
  { category: 'paris', year: 2026, type: 'image', src: 'media/paris/paris-11.jpg', location: 'Bouillon Chartier, Paris', title: 'Dîner convivial chez Chartier', featured: false },
  { category: 'paris', year: 2026, type: 'image', src: 'media/paris/paris-12.jpg', location: 'Paris', title: 'Session shopping et grimaces devant le miroir', featured: false },
  { category: 'paris', year: 2026, type: 'image', src: 'media/paris/paris-13.jpg', location: 'Paris', title: 'Essayage élégant en boutique', featured: false },
  { category: 'paris', year: 2026, type: 'image', src: 'media/paris/paris-14.jpg', location: 'Paris', title: 'Selfie complice en balade', featured: false },
  { category: 'paris', year: 2026, type: 'image', src: 'media/paris/paris-15.jpg', location: 'Champ-de-Mars, Paris', title: 'Soirée devant la Tour Eiffel illuminée', featured: false },
  { category: 'paris', year: 2026, type: 'image', src: 'media/paris/paris-16.jpg', location: 'Paris', title: 'Sapins et grands rubans rouges de Noël', featured: false },
  { category: 'paris', year: 2026, type: 'video', src: 'media/paris/video-02.mov', poster: 'media/paris/poster-02.jpg', mime: 'video/quicktime', location: 'Tour Eiffel, Paris', title: 'Balade nocturne près de la Tour Eiffel', featured: false },

  // ==================== LIFESTYLE (INSTANTS DU QUOTIDIEN) ====================
  { category: 'lifestyle', year: 2026, type: 'image', src: 'media/paris/paris-14.jpg', location: 'Moments à deux', title: 'Sourires spontanés', featured: false },
  { category: 'lifestyle', year: 2026, type: 'image', src: 'media/paris/paris-12.jpg', location: 'Virée shopping', title: 'Fous rires devant le miroir', featured: false },
  { category: 'lifestyle', year: 2026, type: 'image', src: 'media/albanie/albanie-34.jpg', location: 'Soirée à deux', title: 'Prêts pour sortir ensemble', featured: false },

  // ==================== LIFESTYLE — 2026 (37 NOUVELLES PHOTOS + 2 VIDÉOS) ====================
  { category: 'lifestyle', year: 2026, type: 'image', src: 'media/lifestyle/lifestyle-01.jpg', location: 'Instants à deux', title: 'Complicité au quotidien', featured: false },
  { category: 'lifestyle', year: 2026, type: 'image', src: 'media/lifestyle/lifestyle-02.jpg', location: 'Moments partagés', title: 'Sourires et belle énergie', featured: false },
  { category: 'lifestyle', year: 2026, type: 'image', src: 'media/lifestyle/lifestyle-03.jpg', location: 'Escapade à deux', title: 'Parenthèse ensoleillée', featured: false },
  { category: 'lifestyle', year: 2026, type: 'image', src: 'media/lifestyle/lifestyle-04.jpg', location: 'Balade à deux', title: 'Douce lumière de fin de journée', featured: false },
  { category: 'lifestyle', year: 2026, type: 'image', src: 'media/lifestyle/lifestyle-05.jpg', location: 'Souvenir spontané', title: 'Instant complice pris sur le vif', featured: false },
  { category: 'lifestyle', year: 2026, type: 'image', src: 'media/lifestyle/lifestyle-06.jpg', location: 'Quotidien à deux', title: 'Petit bonheur simple', featured: false },
  { category: 'lifestyle', year: 2026, type: 'image', src: 'media/lifestyle/lifestyle-07.jpg', location: 'Sortie à deux', title: 'Regard complice', featured: false },
  { category: 'lifestyle', year: 2026, type: 'image', src: 'media/lifestyle/lifestyle-08.jpg', location: 'Ensemble', title: 'Moment gravé dans notre quotidien', featured: false },
  { category: 'lifestyle', year: 2026, type: 'image', src: 'media/lifestyle/lifestyle-09.jpg', location: 'Instants précieux', title: 'Belle journée à deux', featured: false },
  { category: 'lifestyle', year: 2026, type: 'image', src: 'media/lifestyle/lifestyle-10.jpg', location: 'Pic du Midi de Bigorre', title: 'Au-dessus de la mer de nuages', featured: true },
  { category: 'lifestyle', year: 2026, type: 'image', src: 'media/lifestyle/lifestyle-11.jpg', location: 'Pyrénées', title: 'Panorama enneigé face aux sommets', featured: false },
  { category: 'lifestyle', year: 2026, type: 'image', src: 'media/lifestyle/lifestyle-12.jpg', location: 'Match de basket', title: 'Selfie dans les gradins', featured: false },
  { category: 'lifestyle', year: 2026, type: 'image', src: 'media/lifestyle/lifestyle-13.jpg', location: 'Moment en famille', title: 'Tendre portrait en noir et blanc', featured: false },
  { category: 'lifestyle', year: 2026, type: 'image', src: 'media/lifestyle/lifestyle-14.jpg', location: 'Journée à la neige', title: 'Éclat de rire en doudoune', featured: false },
  { category: 'lifestyle', year: 2026, type: 'image', src: 'media/lifestyle/lifestyle-15.jpg', location: 'Bord de mer', title: 'Balade face à l’océan', featured: false },
  { category: 'lifestyle', year: 2026, type: 'image', src: 'media/lifestyle/lifestyle-16.jpg', location: 'Moment en famille', title: 'Sourire radieux', featured: false },
  { category: 'lifestyle', year: 2026, type: 'image', src: 'media/lifestyle/lifestyle-17.jpg', location: 'Retour de soirée', title: 'Selfie nocturne en voiture', featured: false },
  { category: 'lifestyle', year: 2026, type: 'image', src: 'media/lifestyle/lifestyle-18.jpg', location: 'Soirée entre amis', title: 'Ambiance chaleureuse autour d’un verre', featured: false },
  { category: 'lifestyle', year: 2026, type: 'image', src: 'media/lifestyle/lifestyle-19.jpg', location: 'Virée nocturne', title: 'Sous les néons bleus', featured: false },
  { category: 'lifestyle', year: 2026, type: 'image', src: 'media/lifestyle/lifestyle-20.jpg', location: 'Concours équestre', title: 'Le saut d’obstacle avec style', featured: false },
  { category: 'lifestyle', year: 2026, type: 'image', src: 'media/lifestyle/lifestyle-21.jpg', location: 'Match à deux', title: 'Complicité dans les tribunes', featured: false },
  { category: 'lifestyle', year: 2026, type: 'image', src: 'media/lifestyle/lifestyle-22.jpg', location: 'À la maison', title: 'Instant tendre avec notre chat', featured: false },
  { category: 'lifestyle', year: 2026, type: 'image', src: 'media/lifestyle/lifestyle-23.jpg', location: 'Resto en amoureux', title: 'Burgers gourmands et frites maison', featured: false },
  { category: 'lifestyle', year: 2026, type: 'image', src: 'media/lifestyle/lifestyle-24.jpg', location: 'Déjeuner à deux', title: 'Sourire face à l’objectif', featured: false },
  { category: 'lifestyle', year: 2026, type: 'image', src: 'media/lifestyle/lifestyle-25.jpg', location: 'Soirée d’anniversaire', title: 'Le gâteau d’anniversaire lumineux', featured: false },
  { category: 'lifestyle', year: 2026, type: 'image', src: 'media/lifestyle/lifestyle-26.jpg', location: 'Coucher de soleil', title: 'Doux baiser dans la voiture', featured: false },
  { category: 'lifestyle', year: 2026, type: 'image', src: 'media/lifestyle/lifestyle-27.jpg', location: 'Au bord de la piscine', title: 'Enlacés sous le soleil d’été', featured: true },
  { category: 'lifestyle', year: 2026, type: 'image', src: 'media/lifestyle/lifestyle-28.jpg', location: 'Entre copains', title: 'Souvenir d’équipe', featured: false },
  { category: 'lifestyle', year: 2026, type: 'image', src: 'media/lifestyle/lifestyle-29.jpg', location: 'Entre amis', title: 'Belle tablée sous les arbres', featured: false },
  { category: 'lifestyle', year: 2026, type: 'image', src: 'media/lifestyle/lifestyle-30.jpg', location: 'Fêtes de village', title: 'Ambiance festive en bleu et blanc', featured: false },
  { category: 'lifestyle', year: 2026, type: 'image', src: 'media/lifestyle/lifestyle-31.jpg', location: 'Fêtes d’été', title: 'Sourires en rouge et blanc', featured: false },
  { category: 'lifestyle', year: 2026, type: 'image', src: 'media/lifestyle/lifestyle-32.jpg', location: 'Balade en montagne', title: 'Face aux sommets et au lac d’altitude', featured: false },
  { category: 'lifestyle', year: 2026, type: 'image', src: 'media/lifestyle/lifestyle-33.jpg', location: 'En altitude', title: 'Tendresse devant le paysage alpin', featured: false },
  { category: 'lifestyle', year: 2026, type: 'image', src: 'media/lifestyle/lifestyle-34.jpg', location: 'Randonnée à deux', title: 'Pause complice au sommet', featured: false },
  { category: 'lifestyle', year: 2026, type: 'image', src: 'media/lifestyle/lifestyle-35.jpg', location: 'Soirée festive', title: 'Tous ensemble en fête', featured: false },
  { category: 'lifestyle', year: 2026, type: 'image', src: 'media/lifestyle/lifestyle-36.jpg', location: 'Coucher de soleil', title: 'Lumière dorée sur la route', featured: false },
  { category: 'lifestyle', year: 2026, type: 'image', src: 'media/lifestyle/lifestyle-37.jpg', location: 'Soirée élégante', title: 'Portrait complice sur le canapé', featured: false },
  { category: 'lifestyle', year: 2026, type: 'video', src: 'media/lifestyle/video-01.mp4', poster: 'media/lifestyle/poster-01.jpg', mime: 'video/mp4', location: 'Au quotidien', title: 'Moment vivant à deux', featured: false },
  { category: 'lifestyle', year: 2026, type: 'video', src: 'media/lifestyle/video-02.mp4', poster: 'media/lifestyle/poster-02.jpg', mime: 'video/mp4', location: 'Concours complet', title: 'Passage de l’obstacle rocheux', featured: false }
];

/* Helper : récupère toujours l'année d'un souvenir (manuelle ou via sa famille) */
function getItemYear(item) {
  return item.year || CATEGORY_DEFAULT_YEAR[item.category] || 2026;
}

/* Helper : liste dédoublonnée des souvenirs uniques (par fichier src) */
function getUniqueMemories() {
  const seen = new Set();
  const unique = [];
  for (const item of MEMORIES) {
    if (!seen.has(item.src)) {
      seen.add(item.src);
      unique.push(item);
    }
  }
  return unique;
}

/* ==================== NAVIGATION ENTRE INTERFACES ==================== */
const views = document.querySelectorAll('.view');
const navLinks = document.querySelectorAll('.nav-link');
const mainNav = document.getElementById('mainNav');
const burgerBtn = document.getElementById('burgerBtn');

function switchView(viewName, updateHash = true) {
  const target = document.getElementById(`view-${viewName}`);
  if (!target) return;

  views.forEach((v) => v.classList.toggle('active', v.id === `view-${viewName}`));
  navLinks.forEach((btn) => btn.classList.toggle('active', btn.dataset.nav === viewName));

  if (mainNav.classList.contains('open')) {
    mainNav.classList.remove('open');
    burgerBtn.setAttribute('aria-expanded', 'false');
  }

  if (updateHash) {
    history.replaceState(null, '', `#${viewName}`);
  }

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

document.addEventListener('click', (e) => {
  const trigger = e.target.closest('[data-nav]');
  if (trigger) {
    e.preventDefault();
    switchView(trigger.dataset.nav);
  }
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' && e.target.matches('.dest-card[data-nav]')) {
    switchView(e.target.dataset.nav);
  }
});

burgerBtn.addEventListener('click', () => {
  const isOpen = mainNav.classList.toggle('open');
  burgerBtn.setAttribute('aria-expanded', String(isOpen));
});

/* ==================== RENDU DES GALERIES ==================== */
let currentLightboxList = [];
let currentLightboxIndex = 0;

function createMemoryCard(item, indexInList, listRef, showCategoryTag = false) {
  const card = document.createElement('article');
  card.className = 'memory-card';
  card.dataset.type = item.type;
  const itemYear = getItemYear(item);

  const mediaWrap = document.createElement('div');
  mediaWrap.className = 'memory-media';

  if (item.type === 'image') {
    const img = document.createElement('img');
    img.src = item.src;
    img.alt = item.title;
    img.loading = 'lazy';
    mediaWrap.appendChild(img);

    const badge = document.createElement('span');
    badge.className = 'media-badge';
    badge.textContent = showCategoryTag
      ? `${CATEGORY_LABELS[item.category] || item.category} • ${itemYear}`
      : `PHOTO • ${itemYear}`;
    mediaWrap.appendChild(badge);

    mediaWrap.addEventListener('click', () => {
      const imageOnlyList = listRef.filter((m) => m.type === 'image');
      const imgIdx = imageOnlyList.indexOf(item);
      openLightbox(imageOnlyList, Math.max(0, imgIdx));
    });
  } else {
    const video = document.createElement('video');
    video.controls = true;
    video.playsInline = true;
    video.preload = 'metadata';
    if (item.poster) video.poster = item.poster;

    const source = document.createElement('source');
    source.src = item.src;
    if (item.mime) source.type = item.mime;
    video.appendChild(source);

    mediaWrap.appendChild(video);

    const badge = document.createElement('span');
    badge.className = 'media-badge';
    badge.textContent = showCategoryTag
      ? `${CATEGORY_LABELS[item.category] || item.category} • VIDÉO ▶`
      : `VIDÉO ▶ • ${itemYear}`;
    mediaWrap.appendChild(badge);
  }

  const info = document.createElement('div');
  info.className = 'memory-info';
  info.innerHTML = `
    <span class="memory-loc">${item.location} • ${itemYear}</span>
    <h3 class="memory-title">${item.title}</h3>
  `;

  card.appendChild(mediaWrap);
  card.appendChild(info);
  return card;
}

function updateCategoryFilterCounts(category) {
  const bar = document.querySelector(`.filter-bar[data-filter-for="${category}"]`);
  if (!bar) return;
  const allItems = MEMORIES.filter((m) => m.category === category);
  const imgCount = allItems.filter((m) => m.type === 'image').length;
  const vidCount = allItems.filter((m) => m.type === 'video').length;

  const cntAll = bar.querySelector('.cnt-all');
  const cntImg = bar.querySelector('.cnt-img');
  const cntVid = bar.querySelector('.cnt-vid');
  if (cntAll) cntAll.textContent = allItems.length;
  if (cntImg) cntImg.textContent = imgCount;
  if (cntVid) cntVid.textContent = vidCount;

  if (category === 'majorque') {
    bar.hidden = allItems.length === 0;
  }
}

function renderCategory(category, filter = 'all') {
  const grid = document.getElementById(`grid-${category}`);
  if (!grid) return;

  const allItems = MEMORIES.filter((m) => m.category === category);
  const filtered = filter === 'all' ? allItems : allItems.filter((m) => m.type === filter);

  grid.innerHTML = '';
  filtered.forEach((item, idx) => {
    grid.appendChild(createMemoryCard(item, idx, filtered, false));
  });

  updateCategoryFilterCounts(category);

  // Masquer l'état vide de Majorque dès que des photos sont ajoutées
  if (category === 'majorque') {
    const emptyBox = document.getElementById('majorqueEmptyState');
    if (emptyBox) emptyBox.style.display = allItems.length > 0 ? 'none' : 'block';
  }
}

function renderFeatured() {
  const featuredGrid = document.getElementById('featuredGrid');
  if (!featuredGrid) return;
  const featuredItems = MEMORIES.filter((m) => m.featured);
  featuredGrid.innerHTML = '';
  featuredItems.forEach((item, idx) => {
    featuredGrid.appendChild(createMemoryCard(item, idx, featuredItems, true));
  });
}

/* ==================== RENDU DE L'ONGLET ANNÉES ==================== */
let activeYearFilter = 'all';
let activeYearMediaType = 'all';

function getAvailableYears() {
  const yearSet = new Set(BASE_YEARS);
  MEMORIES.forEach((m) => yearSet.add(getItemYear(m)));
  return Array.from(yearSet).sort((a, b) => b - a);
}

function buildYearFilterButtons() {
  const yearBar = document.getElementById('yearFilterBar');
  if (!yearBar) return;

  const uniqueItems = getUniqueMemories();
  const years = getAvailableYears();

  yearBar.innerHTML = '';

  const allBtn = document.createElement('button');
  allBtn.className = `filter-btn ${activeYearFilter === 'all' ? 'active' : ''}`;
  allBtn.dataset.year = 'all';
  allBtn.textContent = `Toutes (${uniqueItems.length})`;
  yearBar.appendChild(allBtn);

  years.forEach((yr) => {
    const count = uniqueItems.filter((m) => getItemYear(m) === yr).length;
    const btn = document.createElement('button');
    btn.className = `filter-btn ${String(activeYearFilter) === String(yr) ? 'active' : ''}`;
    btn.dataset.year = String(yr);
    btn.textContent = `${yr} (${count})`;
    yearBar.appendChild(btn);
  });
}

function renderYears(yearFilter = activeYearFilter, mediaType = activeYearMediaType) {
  activeYearFilter = yearFilter;
  activeYearMediaType = mediaType;

  const grid = document.getElementById('grid-annees');
  const emptyBox = document.getElementById('yearEmptyState');
  if (!grid) return;

  const uniqueItems = getUniqueMemories();
  const byYear =
    yearFilter === 'all'
      ? uniqueItems
      : uniqueItems.filter((m) => String(getItemYear(m)) === String(yearFilter));

  const filtered =
    mediaType === 'all' ? byYear : byYear.filter((m) => m.type === mediaType);

  grid.innerHTML = '';
  filtered.forEach((item, idx) => {
    grid.appendChild(createMemoryCard(item, idx, filtered, true));
  });

  if (emptyBox) {
    if (filtered.length === 0) {
      emptyBox.hidden = false;
      const labelYear = yearFilter === 'all' ? 'cette sélection' : yearFilter;
      document.getElementById('yearEmptyStamp').textContent = `ARCHIVES • ${labelYear}`;
      document.getElementById('yearEmptyScript').textContent =
        yearFilter === '2024'
          ? 'Bientôt nos souvenirs de Majorque 2024 ici…'
          : `Bientôt les souvenirs de ${labelYear} ici…`;
      document.getElementById('yearEmptyTitle').textContent =
        yearFilter === '2024'
          ? 'L’année 2024 attend les photos de Majorque'
          : `Aucun souvenir affiché pour ${labelYear}`;
      document.getElementById('yearEmptyDesc').innerHTML =
        yearFilter === '2024'
          ? 'L’année <strong>2024</strong> est liée à notre escapade à <strong>Majorque</strong> : dès que les photos seront ajoutées, elles apparaîtront automatiquement ici.'
          : 'Dès que tu ajouteras des photos dans une famille associée à cette année, elles apparaîtront ici automatiquement.';
    } else {
      emptyBox.hidden = true;
    }
  }
}

// Événements onglet Années
const yearFilterBar = document.getElementById('yearFilterBar');
if (yearFilterBar) {
  yearFilterBar.addEventListener('click', (e) => {
    const btn = e.target.closest('.filter-btn');
    if (!btn) return;
    yearFilterBar.querySelectorAll('.filter-btn').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    renderYears(btn.dataset.year, activeYearMediaType);
  });
}

const yearTypeFilterBar = document.getElementById('yearTypeFilterBar');
if (yearTypeFilterBar) {
  yearTypeFilterBar.addEventListener('click', (e) => {
    const btn = e.target.closest('.filter-btn');
    if (!btn) return;
    yearTypeFilterBar.querySelectorAll('.filter-btn').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    renderYears(activeYearFilter, btn.dataset.mediaType);
  });
}

// Mise à jour dynamique des compteurs de l'accueil
function updateHomeStats() {
  const uniqueItems = getUniqueMemories();
  const photos = uniqueItems.filter((m) => m.type === 'image').length;
  const videos = uniqueItems.filter((m) => m.type === 'video').length;

  const statPhotos = document.getElementById('statPhotos');
  const statVideos = document.getElementById('statVideos');
  if (statPhotos) statPhotos.textContent = photos;
  if (statVideos) statVideos.textContent = videos;

  ['albanie', 'majorque', 'paris', 'lifestyle'].forEach((cat) => {
    const el = document.getElementById(`count-${cat}`);
    if (!el) return;
    const count = MEMORIES.filter((m) => m.category === cat).length;
    if (cat === 'majorque' && count === 0) {
      el.textContent = '2024 • À compléter';
    } else if (cat === 'lifestyle') {
      el.textContent = count > 0 ? `${count} instants` : 'Nos instants';
    } else {
      el.textContent = `${count} souvenir${count > 1 ? 's' : ''}`;
    }
  });
}

// Filtres Photos / Vidéos par destination
document.querySelectorAll('.filter-bar[data-filter-for]').forEach((bar) => {
  const cat = bar.dataset.filterFor;
  bar.addEventListener('click', (e) => {
    const btn = e.target.closest('.filter-btn');
    if (!btn) return;
    bar.querySelectorAll('.filter-btn').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    renderCategory(cat, btn.dataset.filter);
  });
});

/* ==================== LIGHTBOX PLEIN ÉCRAN ==================== */
const lightbox = document.getElementById('lightbox');
const lbImage = document.getElementById('lbImage');
const lbLocation = document.getElementById('lbLocation');
const lbTitle = document.getElementById('lbTitle');
const lbCounter = document.getElementById('lbCounter');

function updateLightbox() {
  const item = currentLightboxList[currentLightboxIndex];
  if (!item) return;
  lbImage.src = item.src;
  lbImage.alt = item.title;
  lbLocation.textContent = `${item.location} • ${getItemYear(item)}`;
  lbTitle.textContent = item.title;
  lbCounter.textContent = `${currentLightboxIndex + 1} / ${currentLightboxList.length}`;
}

function openLightbox(list, index) {
  currentLightboxList = list;
  currentLightboxIndex = index;
  updateLightbox();
  lightbox.hidden = false;
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  lightbox.hidden = true;
  document.body.style.overflow = '';
}

function stepLightbox(delta) {
  if (!currentLightboxList.length) return;
  currentLightboxIndex =
    (currentLightboxIndex + delta + currentLightboxList.length) % currentLightboxList.length;
  updateLightbox();
}

document.getElementById('lbClose').addEventListener('click', closeLightbox);
document.getElementById('lbPrev').addEventListener('click', () => stepLightbox(-1));
document.getElementById('lbNext').addEventListener('click', () => stepLightbox(1));

lightbox.addEventListener('click', (e) => {
  if (e.target === lightbox) closeLightbox();
});

document.addEventListener('keydown', (e) => {
  if (lightbox.hidden) return;
  if (e.key === 'Escape') closeLightbox();
  if (e.key === 'ArrowLeft') stepLightbox(-1);
  if (e.key === 'ArrowRight') stepLightbox(1);
});

// Initialisation
updateHomeStats();
renderFeatured();
['albanie', 'majorque', 'paris', 'lifestyle'].forEach((cat) => renderCategory(cat, 'all'));
buildYearFilterButtons();
renderYears('all', 'all');

const initialHash = window.location.hash.replace('#', '');
if (['accueil', 'albanie', 'majorque', 'paris', 'lifestyle', 'annees'].includes(initialHash)) {
  switchView(initialHash, false);
}
