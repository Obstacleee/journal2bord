/* =========================================================
   CONFIGURATION DES ANNÉES PAR FAMILLE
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

const BASE_YEARS = [2026, 2025, 2024];
const YEAR_PAGE_SIZE = 6;

/* =========================================================
   BASE DE DONNÉES DES SOUVENIRS
   ========================================================= */
const MEMORIES = [
  // ==================== ALBANIE — 2026 ====================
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

  // ==================== MAJORQUE — 2024 ====================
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

  // ==================== MAJORQUE — 2025 ====================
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

  // ==================== PARIS — 2026 ====================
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

  // ==================== LIFESTYLE — 2026 ====================
  { category: 'lifestyle', year: 2026, type: 'image', src: 'media/paris/paris-14.jpg', location: 'Moments à deux', title: 'Sourires spontanés', featured: false },
  { category: 'lifestyle', year: 2026, type: 'image', src: 'media/paris/paris-12.jpg', location: 'Virée shopping', title: 'Fous rires devant le miroir', featured: false },
  { category: 'lifestyle', year: 2026, type: 'image', src: 'media/albanie/albanie-34.jpg', location: 'Soirée à deux', title: 'Prêts pour sortir ensemble', featured: false },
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

function getItemYear(item) {
  return item.year || CATEGORY_DEFAULT_YEAR[item.category] || 2026;
}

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

/* ==================== NAVIGATION ==================== */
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

  if (viewName === 'annees') resetYearSelection();
  if (viewName === 'voyages') initOrResizeGlobe();

  if (updateHash) history.replaceState(null, '', `#${viewName}`);
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

document.addEventListener('click', (e) => {
  const trigger = e.target.closest('[data-nav]');
  if (trigger) {
    e.preventDefault();
    switchView(trigger.dataset.nav);
  }
});

burgerBtn.addEventListener('click', () => {
  const isOpen = mainNav.classList.toggle('open');
  burgerBtn.setAttribute('aria-expanded', String(isOpen));
});

/* ==================== GALERIES & CARTES (SANS COMMENTAIRE SOUS LES PHOTOS) ==================== */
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
    img.alt = item.title || 'Souvenir';
    img.loading = 'lazy';
    mediaWrap.appendChild(img);

    const badge = document.createElement('span');
    badge.className = 'media-badge';
    badge.textContent = showCategoryTag
      ? `${CATEGORY_LABELS[item.category] || item.category} • ${itemYear}`
      : `${itemYear}`;
    mediaWrap.appendChild(badge);

    mediaWrap.addEventListener('click', () => {
      const imageOnlyList = listRef.filter((m) => m.type === 'image');
      openLightbox(imageOnlyList, Math.max(0, imageOnlyList.indexOf(item)));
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
      ? `${CATEGORY_LABELS[item.category] || item.category} • ▶`
      : `VIDÉO ▶`;
    mediaWrap.appendChild(badge);
  }

  card.append(mediaWrap);
  return card;
}

function renderCategory(category, filter = 'all') {
  const grid = document.getElementById(`grid-${category}`);
  if (!grid) return;

  const allItems = MEMORIES.filter((m) => m.category === category);
  const filtered = filter === 'all' ? allItems : allItems.filter((m) => m.type === filter);

  grid.innerHTML = '';
  filtered.forEach((item, idx) => grid.appendChild(createMemoryCard(item, idx, filtered, false)));

  const bar = document.querySelector(`.filter-bar[data-filter-for="${category}"]`);
  if (bar) {
    bar.querySelector('.cnt-all').textContent = allItems.length;
    bar.querySelector('.cnt-img').textContent = allItems.filter((m) => m.type === 'image').length;
    bar.querySelector('.cnt-vid').textContent = allItems.filter((m) => m.type === 'video').length;
    if (category === 'majorque') bar.hidden = allItems.length === 0;
  }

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
  featuredItems.forEach((item, idx) => featuredGrid.appendChild(createMemoryCard(item, idx, featuredItems, true)));
}

/* ==================== ONGLET ANNÉES ==================== */
let selectedYear = null;
let activeYearMediaType = 'all';
let currentYearPage = 1;

function getAvailableYears() {
  const yearSet = new Set(BASE_YEARS);
  MEMORIES.forEach((m) => yearSet.add(getItemYear(m)));
  return Array.from(yearSet).sort((a, b) => b - a);
}

function buildYearPickerCards() {
  const pickerGrid = document.getElementById('yearPickerGrid');
  if (!pickerGrid) return;

  const uniqueItems = getUniqueMemories();
  pickerGrid.innerHTML = '';

  getAvailableYears().forEach((yr) => {
    const itemsOfYear = uniqueItems.filter((m) => getItemYear(m) === yr);
    const coverItem = itemsOfYear.find((m) => m.type === 'image' && m.featured) || itemsOfYear.find((m) => m.type === 'image');
    const categories = Array.from(new Set(itemsOfYear.map((m) => CATEGORY_LABELS[m.category] || m.category)));
    const photosCount = itemsOfYear.filter((m) => m.type === 'image').length;
    const videosCount = itemsOfYear.filter((m) => m.type === 'video').length;

    const card = document.createElement('button');
    card.type = 'button';
    card.className = 'year-card';
    card.innerHTML = `
      <div class="year-card-cover">
        <img src="${coverItem ? coverItem.src : 'media/accueil/hero.jpg'}" alt="Souvenirs de ${yr}" loading="lazy" />
        <div class="year-card-overlay">
          <span class="year-card-big">${yr}</span>
          <span class="year-card-badge">${itemsOfYear.length} souvenir${itemsOfYear.length > 1 ? 's' : ''}</span>
        </div>
      </div>
      <div class="year-card-body">
        <span class="year-card-chapters">${categories.length ? categories.join(' • ') : 'Archives'}</span>
        <p class="year-card-desc">${photosCount} photo${photosCount > 1 ? 's' : ''}${videosCount > 0 ? ` et ${videosCount} vidéo${videosCount > 1 ? 's' : ''}` : ''} de notre année ${yr}.</p>
        <span class="year-card-cta">Ouvrir l’année ${yr} →</span>
      </div>
    `;
    card.addEventListener('click', () => openYearAlbum(yr));
    pickerGrid.appendChild(card);
  });
}

function buildYearSwitcherButtons() {
  const yearBar = document.getElementById('yearFilterBar');
  if (!yearBar) return;
  const uniqueItems = getUniqueMemories();
  yearBar.innerHTML = '';

  getAvailableYears().forEach((yr) => {
    const count = uniqueItems.filter((m) => getItemYear(m) === yr).length;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `filter-btn ${Number(selectedYear) === Number(yr) ? 'active' : ''}`;
    btn.dataset.year = String(yr);
    btn.textContent = `${yr} (${count})`;
    yearBar.appendChild(btn);
  });
}

function resetYearSelection() {
  selectedYear = null;
  activeYearMediaType = 'all';
  currentYearPage = 1;
  document.getElementById('yearPickerGrid').hidden = false;
  document.getElementById('yearWorkspace').hidden = true;
  document.getElementById('yearsBannerLead').textContent =
    'Choisis obligatoirement une année ci-dessous pour ouvrir son chapitre souvenir et parcourir ses moments page par page.';
}

function openYearAlbum(yr) {
  selectedYear = Number(yr);
  activeYearMediaType = 'all';
  currentYearPage = 1;

  document.getElementById('yearPickerGrid').hidden = true;
  document.getElementById('yearWorkspace').hidden = false;
  document.getElementById('yearsBannerLead').textContent =
    `Tu explores uniquement les souvenirs de l’année ${selectedYear}. Change d’année ou de page avec les boutons ci-dessous.`;

  document.querySelectorAll('#yearTypeFilterBar .filter-btn').forEach((b) => {
    b.classList.toggle('active', b.dataset.mediaType === 'all');
  });

  buildYearSwitcherButtons();
  renderSelectedYearPage();
}

function renderSelectedYearPage() {
  if (!selectedYear) return;

  const uniqueItems = getUniqueMemories();
  const byYear = uniqueItems.filter((m) => Number(getItemYear(m)) === Number(selectedYear));
  const filtered = activeYearMediaType === 'all' ? byYear : byYear.filter((m) => m.type === activeYearMediaType);

  const totalPages = Math.max(1, Math.ceil(filtered.length / YEAR_PAGE_SIZE));
  currentYearPage = Math.min(Math.max(1, currentYearPage), totalPages);

  const startIdx = (currentYearPage - 1) * YEAR_PAGE_SIZE;
  const pageItems = filtered.slice(startIdx, startIdx + YEAR_PAGE_SIZE);

  document.getElementById('selectedYearTitle').textContent = `Année ${selectedYear}`;
  document.getElementById('selectedYearEyebrow').textContent =
    `CHAPITRE ${selectedYear} • ${filtered.length} SOUVENIR${filtered.length > 1 ? 'S' : ''}`;

  const grid = document.getElementById('grid-annees');
  grid.innerHTML = '';
  pageItems.forEach((item, idx) => grid.appendChild(createMemoryCard(item, idx, filtered, true)));

  const emptyBox = document.getElementById('yearEmptyState');
  const paginationBar = document.getElementById('yearPagination');

  if (filtered.length === 0) {
    emptyBox.hidden = false;
    paginationBar.hidden = true;
    document.getElementById('yearPageSummary').textContent = '0 souvenir';
  } else {
    emptyBox.hidden = true;
    paginationBar.hidden = false;
    document.getElementById('yearPageIndicator').textContent = `Page ${currentYearPage} / ${totalPages}`;
    document.getElementById('yearPageSummary').textContent = `Page ${currentYearPage} sur ${totalPages}`;
    document.getElementById('yearPrevPageBtn').disabled = currentYearPage <= 1;
    document.getElementById('yearNextPageBtn').disabled = currentYearPage >= totalPages;
  }
}

document.getElementById('backToYearsBtn').addEventListener('click', resetYearSelection);
document.getElementById('yearFilterBar').addEventListener('click', (e) => {
  const btn = e.target.closest('.filter-btn');
  if (btn) openYearAlbum(Number(btn.dataset.year));
});
document.getElementById('yearTypeFilterBar').addEventListener('click', (e) => {
  const btn = e.target.closest('.filter-btn');
  if (!btn) return;
  document.querySelectorAll('#yearTypeFilterBar .filter-btn').forEach((b) => b.classList.remove('active'));
  btn.classList.add('active');
  activeYearMediaType = btn.dataset.mediaType;
  currentYearPage = 1;
  renderSelectedYearPage();
});
document.getElementById('yearPrevPageBtn').addEventListener('click', () => {
  if (currentYearPage > 1) {
    currentYearPage -= 1;
    renderSelectedYearPage();
  }
});
document.getElementById('yearNextPageBtn').addEventListener('click', () => {
  currentYearPage += 1;
  renderSelectedYearPage();
});

function updateHomeStats() {
  const uniqueItems = getUniqueMemories();
  document.getElementById('statPhotos').textContent = uniqueItems.filter((m) => m.type === 'image').length;
  document.getElementById('statVideos').textContent = uniqueItems.filter((m) => m.type === 'video').length;

  ['albanie', 'majorque', 'paris', 'lifestyle'].forEach((cat) => {
    const el = document.getElementById(`count-${cat}`);
    if (!el) return;
    const count = MEMORIES.filter((m) => m.category === cat).length;
    el.textContent = cat === 'lifestyle' ? `${count} instants` : `${count} souvenir${count > 1 ? 's' : ''}`;
  });
}

document.querySelectorAll('.filter-bar[data-filter-for]').forEach((bar) => {
  bar.addEventListener('click', (e) => {
    const btn = e.target.closest('.filter-btn');
    if (!btn) return;
    bar.querySelectorAll('.filter-btn').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    renderCategory(bar.dataset.filterFor, btn.dataset.filter);
  });
});

/* ==================== LIGHTBOX ==================== */
const lightbox = document.getElementById('lightbox');
const lbImage = document.getElementById('lbImage');

function updateLightbox() {
  const item = currentLightboxList[currentLightboxIndex];
  if (!item) return;
  lbImage.src = item.src;
  lbImage.alt = item.title || 'Souvenir';
  document.getElementById('lbCounter').textContent = `${currentLightboxIndex + 1} / ${currentLightboxList.length}`;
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
  currentLightboxIndex = (currentLightboxIndex + delta + currentLightboxList.length) % currentLightboxList.length;
  updateLightbox();
}

document.getElementById('lbClose').addEventListener('click', closeLightbox);
document.getElementById('lbPrev').addEventListener('click', () => stepLightbox(-1));
document.getElementById('lbNext').addEventListener('click', () => stepLightbox(1));
lightbox.addEventListener('click', (e) => { if (e.target === lightbox) closeLightbox(); });
document.addEventListener('keydown', (e) => {
  if (lightbox.hidden) return;
  if (e.key === 'Escape') closeLightbox();
  if (e.key === 'ArrowLeft') stepLightbox(-1);
  if (e.key === 'ArrowRight') stepLightbox(1);
});

/* ==================== GLOBE 3D MANUEL : TARBES -> THAÏLANDE ==================== */
let globeController = null;

function createWorldMapTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 2048;
  canvas.height = 1024;
  const ctx = canvas.getContext('2d');

  const oceanGrad = ctx.createLinearGradient(0, 0, 0, canvas.height);
  oceanGrad.addColorStop(0, '#1e2f4d');
  oceanGrad.addColorStop(0.5, '#264066');
  oceanGrad.addColorStop(1, '#192742');
  ctx.fillStyle = oceanGrad;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.strokeStyle = 'rgba(255, 232, 238, 0.10)';
  ctx.lineWidth = 1;
  for (let lon = -180; lon <= 180; lon += 15) {
    const x = ((lon + 180) / 360) * canvas.width;
    ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, canvas.height); ctx.stroke();
  }
  for (let lat = -75; lat <= 75; lat += 15) {
    const y = ((90 - lat) / 180) * canvas.height;
    ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(canvas.width, y); ctx.stroke();
  }

  const continents = [
    [[-168, 66], [-140, 70], [-110, 73], [-80, 70], [-64, 60], [-55, 48], [-67, 44], [-75, 35], [-81, 25], [-90, 21], [-97, 26], [-105, 20], [-84, 9], [-78, 9], [-92, 16], [-106, 23], [-117, 33], [-124, 42], [-136, 58], [-152, 60]],
    [[-56, 60], [-44, 60], [-20, 70], [-22, 82], [-48, 82], [-68, 76]],
    [[-78, 10], [-62, 10], [-50, 1], [-35, -6], [-39, -15], [-42, -23], [-53, -33], [-65, -44], [-68, -55], [-74, -52], [-72, -36], [-71, -18], [-81, -5]],
    [[-9, 37], [-9, 43], [-2, 43.3], [-4.5, 48.4], [2, 51], [8, 54], [10, 58], [5, 61], [16, 69], [28, 71], [42, 67], [55, 62], [52, 46], [40, 44], [29, 41], [24, 38], [16, 38], [13, 44], [7, 43.7], [3, 42.5], [-5, 36]],
    [[-6, 50], [1.5, 51], [0, 54], [-3, 58.5], [-6, 57], [-5, 53]],
    [[-17, 15], [-13, 28], [-6, 35], [10, 37], [12, 33], [25, 32], [33, 31], [43, 12], [51, 11], [41, -2], [40, -15], [35, -25], [28, -33], [18, -34], [15, -26], [12, -16], [12, -5], [9, 4], [2, 6], [-8, 5]],
    [[44, -25], [47, -25], [50, -15], [48, -13], [44, -19]],
    [[28, 41], [36, 37], [44, 38], [52, 37], [60, 42], [75, 45], [90, 50], [115, 53], [135, 55], [160, 60], [175, 66], [165, 70], [120, 73], [80, 72], [55, 68], [52, 46], [48, 30], [56, 26], [59, 22], [53, 16], [44, 13], [36, 28], [35, 34], [48, 30], [62, 25], [70, 22], [77, 8], [81, 14], [88, 22], [94, 21], [98, 16], [99, 8], [103, 1.5], [104, 10], [101, 13.5], [105, 10], [109, 13], [108, 21], [115, 22], [122, 31], [121, 39], [129, 36], [131, 43], [140, 45], [135, 35]],
    [[130, 32], [136, 34], [141, 38], [145, 44], [140, 43], [136, 37], [131, 34]],
    [[96, 5], [105, -6], [103, -2], [95, 4]],
    [[109, 1], [117, 6], [118, -2], [111, -3]],
    [[120, 18], [125, 12], [124, 6], [120, 13]],
    [[114, -22], [123, -16], [131, -12], [136, -13], [142, -11], [149, -20], [153, -28], [150, -37], [141, -38], [135, -34], [129, -32], [115, -34]],
    [[167, -46], [174, -41], [178, -37], [173, -35], [170, -43]]
  ];

  const landGrad = ctx.createLinearGradient(0, 0, 0, canvas.height);
  landGrad.addColorStop(0, '#f3e5dc');
  landGrad.addColorStop(0.5, '#ebd3c5');
  landGrad.addColorStop(1, '#dfc0b0');
  ctx.fillStyle = landGrad;
  ctx.strokeStyle = 'rgba(181, 84, 114, 0.45)';
  ctx.lineWidth = 2;

  continents.forEach((poly) => {
    ctx.beginPath();
    poly.forEach(([lon, lat], idx) => {
      const x = ((lon + 180) / 360) * canvas.width;
      const y = ((90 - lat) / 180) * canvas.height;
      idx === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
    });
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  });

  const texture = new THREE.CanvasTexture(canvas);
  texture.anisotropy = 4;
  return texture;
}

function latLonToVector3(lat, lon, radius) {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lon + 180) * (Math.PI / 180);
  return new THREE.Vector3(
    -radius * Math.sin(phi) * Math.cos(theta),
    radius * Math.cos(phi),
    radius * Math.sin(phi) * Math.sin(theta)
  );
}

function createAirplaneMesh() {
  const planeGroup = new THREE.Group();
  const bodyMat = new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0x3b0a17, roughness: 0.25, metalness: 0.35 });
  const redMat = new THREE.MeshStandardMaterial({ color: 0xdc2626, emissive: 0x7f1d1d, roughness: 0.3 });

  const fuselage = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.016, 0.24, 14), bodyMat);
  fuselage.rotation.x = Math.PI / 2;

  const nose = new THREE.Mesh(new THREE.ConeGeometry(0.022, 0.065, 14), redMat);
  nose.rotation.x = Math.PI / 2;
  nose.position.z = 0.15;

  const wings = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.008, 0.055), bodyMat);
  wings.position.set(0, 0, 0.015);

  const tailFin = new THREE.Mesh(new THREE.BoxGeometry(0.008, 0.055, 0.04), redMat);
  tailFin.position.set(0, 0.028, -0.095);

  const tailStab = new THREE.Mesh(new THREE.BoxGeometry(0.095, 0.006, 0.03), bodyMat);
  tailStab.position.set(0, 0.005, -0.1);

  planeGroup.add(fuselage, nose, wings, tailFin, tailStab);
  planeGroup.scale.setScalar(1.38);
  return planeGroup;
}

function initOrResizeGlobe() {
  const stage = document.getElementById('globeStage');
  const canvas = document.getElementById('globeCanvas');
  if (!stage || !canvas || typeof THREE === 'undefined') return;
  if (globeController) { globeController.resize(); return; }

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(42, stage.clientWidth / stage.clientHeight, 0.1, 100);
  camera.position.set(0, 0.35, 5.15);

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(stage.clientWidth, stage.clientHeight);

  scene.add(new THREE.AmbientLight(0xfff5f8, 1.15));
  const keyLight = new THREE.DirectionalLight(0xffffff, 1.1);
  keyLight.position.set(5, 4, 6);
  scene.add(keyLight);

  const globeGroup = new THREE.Group();
  scene.add(globeGroup);

  const R = 1.68;
  globeGroup.add(new THREE.Mesh(
    new THREE.SphereGeometry(R, 64, 64),
    new THREE.MeshPhongMaterial({ map: createWorldMapTexture(), shininess: 18 })
  ));

  globeGroup.add(new THREE.Mesh(
    new THREE.SphereGeometry(R * 1.045, 48, 48),
    new THREE.MeshBasicMaterial({ color: 0xf4a9c0, transparent: true, opacity: 0.14, side: THREE.BackSide })
  ));

  // Coordonnées Tarbes (France) -> Thaïlande
  const tarbesVec = latLonToVector3(43.2328, 0.0781, R);
  const thailandVec = latLonToVector3(13.7563, 100.5018, R);

  const originPin = new THREE.Mesh(new THREE.SphereGeometry(0.042, 18, 18), new THREE.MeshBasicMaterial({ color: 0xf59e0b }));
  originPin.position.copy(tarbesVec);
  const destPin = new THREE.Mesh(new THREE.SphereGeometry(0.048, 18, 18), new THREE.MeshBasicMaterial({ color: 0xef4444 }));
  destPin.position.copy(thailandVec);
  globeGroup.add(originPin, destPin);

  // Trajectoire courbe Tarbes -> Thaïlande
  const arcPoints = [];
  for (let i = 0; i <= 80; i++) {
    const t = i / 80;
    const pt = new THREE.Vector3().lerpVectors(tarbesVec, thailandVec, t).normalize();
    pt.multiplyScalar(R + Math.sin(Math.PI * t) * 0.42);
    arcPoints.push(pt);
  }
  const flightCurve = new THREE.CatmullRomCurve3(arcPoints);

  globeGroup.add(new THREE.Mesh(new THREE.TubeGeometry(flightCurve, 72, 0.018, 10, false), new THREE.MeshBasicMaterial({ color: 0xef4444 })));
  globeGroup.add(new THREE.Mesh(new THREE.TubeGeometry(flightCurve, 72, 0.034, 10, false), new THREE.MeshBasicMaterial({ color: 0xf87171, transparent: true, opacity: 0.3 })));

  const arrowHead = new THREE.Mesh(new THREE.ConeGeometry(0.058, 0.145, 16), new THREE.MeshBasicMaterial({ color: 0xdc2626 }));
  arrowHead.position.copy(flightCurve.getPoint(0.985));
  arrowHead.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), flightCurve.getTangent(0.985).normalize());
  globeGroup.add(arrowHead);

  const airplane = createAirplaneMesh();
  globeGroup.add(airplane);

  function focusOnRoute() {
    globeGroup.rotation.x = 0.34;
    globeGroup.rotation.y = -2.38;
  }
  focusOnRoute();

  // Rotation 100 % manuelle (aucune rotation automatique H24)
  let isDragging = false;
  let prevX = 0;
  let prevY = 0;
  let velX = 0;
  let velY = 0;

  stage.addEventListener('pointerdown', (e) => {
    if (e.target.closest('button')) return;
    isDragging = true;
    velX = 0;
    velY = 0;
    prevX = e.clientX;
    prevY = e.clientY;
    stage.setPointerCapture(e.pointerId);
  });

  stage.addEventListener('pointermove', (e) => {
    if (!isDragging) return;
    const dx = e.clientX - prevX;
    const dy = e.clientY - prevY;
    velY = dx * 0.007;
    velX = dy * 0.006;
    globeGroup.rotation.y += velY;
    globeGroup.rotation.x = Math.max(-1.1, Math.min(1.1, globeGroup.rotation.x + velX));
    prevX = e.clientX;
    prevY = e.clientY;
  });

  function stopDragging(e) {
    if (!isDragging) return;
    isDragging = false;
    try { stage.releasePointerCapture(e.pointerId); } catch (_) {}
  }

  stage.addEventListener('pointerup', stopDragging);
  stage.addEventListener('pointercancel', stopDragging);

  document.getElementById('resetGlobeBtn').addEventListener('click', () => {
    velX = 0;
    velY = 0;
    focusOnRoute();
  });

  const pinTarbesEl = document.getElementById('pinTarbes');
  const pinThailandEl = document.getElementById('pinThailand');

  function updatePinLabel(el, localVec) {
    const worldPos = localVec.clone().applyMatrix4(globeGroup.matrixWorld);
    const isFront = worldPos.clone().normalize().dot(camera.position.clone().sub(worldPos).normalize()) > 0.12;
    if (!isFront) { el.style.opacity = '0'; return; }
    const proj = worldPos.clone().project(camera);
    el.style.opacity = '1';
    el.style.transform = `translate(${(proj.x * 0.5 + 0.5) * stage.clientWidth}px, ${(-proj.y * 0.5 + 0.5) * stage.clientHeight}px) translate(-50%, -140%)`;
  }

  let flightProgress = 0;
  const clock = new THREE.Clock();

  function animate() {
    requestAnimationFrame(animate);
    if (!document.getElementById('view-voyages').classList.contains('active')) return;
    const delta = Math.min(clock.getDelta(), 0.05);

    // Inertie douce uniquement quand tu viens de le lancer, puis arrêt complet
    if (!isDragging && (Math.abs(velX) > 0.0001 || Math.abs(velY) > 0.0001)) {
      globeGroup.rotation.y += velY;
      globeGroup.rotation.x = Math.max(-1.1, Math.min(1.1, globeGroup.rotation.x + velX));
      velX *= 0.9;
      velY *= 0.9;
    }

    flightProgress = (flightProgress + delta * 0.19) % 1;
    const easedT = flightProgress * flightProgress * (3 - 2 * flightProgress);
    const pos = flightCurve.getPointAt(easedT);
    const upNormal = pos.clone().normalize();
    airplane.position.copy(pos).addScaledVector(upNormal, 0.035);
    airplane.up.copy(upNormal);
    airplane.lookAt(airplane.position.clone().add(flightCurve.getTangentAt(easedT).normalize()));

    globeGroup.updateMatrixWorld();
    updatePinLabel(pinTarbesEl, tarbesVec);
    updatePinLabel(pinThailandEl, thailandVec);
    renderer.render(scene, camera);
  }

  function resize() {
    if (!stage.clientWidth || !stage.clientHeight) return;
    camera.aspect = stage.clientWidth / stage.clientHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(stage.clientWidth, stage.clientHeight);
  }
  window.addEventListener('resize', resize);
  globeController = { resize };
  animate();
}

document.getElementById('upcomingDownloadBtn').addEventListener('click', () => {
  const fb = document.getElementById('upcomingFeedback');
  fb.textContent = 'Bientôt disponible : les photos et vidéos de notre voyage Tarbes → Thaïlande seront téléchargeables ici ♥';
  fb.style.color = 'var(--rose-deep)';
  fb.style.fontWeight = '600';
});

// Initialisation
updateHomeStats();
renderFeatured();
['albanie', 'majorque', 'paris', 'lifestyle'].forEach((cat) => renderCategory(cat, 'all'));
buildYearPickerCards();
resetYearSelection();

const initialHash = window.location.hash.replace('#', '');
if (['accueil', 'albanie', 'majorque', 'paris', 'lifestyle', 'annees', 'voyages'].includes(initialHash)) {
  switchView(initialHash, false);
}

// Enregistrement du Service Worker pour installation sur iPhone et Android
if ('serviceWorker' in navigator && window.location.protocol.startsWith('http')) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  });
}
