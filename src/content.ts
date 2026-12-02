// Contenus du site : tout est réel (site d'origine et informations de la cliente). Ne rien inventer.

export const ROM = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII"];

/** Prestations : titre, description, photo */
export const SVC: [string, string, string][] = [
  ["Accueil événementiel", "Accueil chaleureux et orientation des invités.", "accueil.jpg"],
  ["Placement des invités", "Gestion du placement et accompagnement des convives.", "equipe-blanc.jpg"],
  ["Protocole événementiel", "Prestations haut de gamme pour événements officiels et VIP.", "conseil-pme-2025.jpg"],
  ["Animation & promotion", "Mise en valeur de vos produits et services, activation de marque.", "promotion.jpg"],
  ["Hôtesses VIP", "Accompagnement personnalisé, discrétion et élégance.", "vip.jpg"],
  ["Assistance événementielle", "Soutien logistique et coordination sur site.", "assistance.jpg"],
  ["Décoration d’événement", "Une décoration soignée et sur mesure pour sublimer votre salle, votre table et votre thème.", "decoration.jpg"],
  ["Maîtrise d’événement", "Animation du micro et conduite du programme : un déroulé fluide, du début à la fin.", "maitrise.jpg"],
];

/** Tarifs 8 h, F CFA, par hôtesse */
export const PRIX: [string, number, string][] = [
  ["Accueil événementiel", 22000, "Accueil et orientation des invités"],
  ["Accueil & orientation", 23000, "Accueil, guidage et information"],
  ["Placement des invités", 24000, "Placement et accompagnement des convives"],
  ["Animation / promotion", 25000, "Activation de marque, mise en valeur"],
  ["Protocole / VIP", 30000, "Événements officiels et invités de marque"],
  ["Assistance événementielle", 23000, "Logistique et coordination sur site"],
];

export const OPT: [string, string][] = [
  ["Heure supplémentaire, par hôtesse", "2 500 F"],
  ["Prestation de nuit, dès 20 h", "+20 %"],
  ["Tenue personnalisée", "3 000 – 8 000 F"],
  ["Maquillage & coiffure", "2 000 F"],
  ["Briefing ou répétition", "10 000 F"],
  ["Réservation à moins de 48 h", "+20 %"],
];

/** FAQ : chaque réponse reprend les conditions réelles de la carte */
export const FAQ: [string, string][] = [
  ["Comment réserver une équipe ?", "Remplissez le formulaire de devis : votre demande arrive directement sur notre WhatsApp. Un acompte de 50 % confirme la réservation, et le solde est réglé avant le début de la prestation."],
  ["Combien coûte une hôtesse ?", "Pour une prestation de 8 heures, comptez de 22 000 F à 30 000 F par hôtesse selon la prestation (accueil, placement, animation, protocole ou VIP). La décoration et la maîtrise d’événement sont chiffrées sur devis."],
  ["Combien d’hôtesses pouvez-vous mobiliser ?", "Notre équipe compte 30 hôtesses, dont 25 permanentes. La carte affiche les tarifs de 1 à 10 hôtesses ; au-delà, précisez votre besoin dans votre message."],
  ["Vous déplacez-vous hors de Bouaké ?", "Oui. Le déplacement est inclus à Bouaké ; ailleurs, un supplément s’applique selon la distance. Si une nuitée est nécessaire, le transport et l’hébergement sont à la charge du client."],
  ["Les hôtesses peuvent-elles porter une tenue à nos couleurs ?", "Oui, avec l’option tenue personnalisée (de 3 000 F à 8 000 F par hôtesse). Le maquillage et la coiffure sont proposés à 2 000 F."],
  ["Et si l’événement se prolonge ou a lieu le soir ?", "Chaque heure supplémentaire est facturée 2 500 F par hôtesse. Les prestations de nuit, à partir de 20 h, sont majorées de 20 %."],
  ["Peut-on réserver à la dernière minute ?", "Oui, une réservation à moins de 48 h est possible, avec une majoration de 20 %."],
  ["Quelles sont les conditions d’annulation ?", "L’annulation est sans frais jusqu’à 7 jours avant l’événement. Ensuite, l’acompte n’est pas remboursable."],
];

/** Galerie : fichier dans public/img, légende */
export const GAL: [string, string][] = [
  ["equipe-blanc.jpg", "L’équipe en blanc"],
  ["galerie-1.jpg", "Hôtesse en tenue de ville"],
  ["vip.jpg", "Hôtesse VIP"],
  ["salon-entrepreneur.jpg", "Salon de l’entrepreneur de Bouaké"],
  ["equipe-ville.jpg", "Équipe en tenue officielle"],
  ["decoration.jpg", "Décoration d’événement"],
  ["galerie-2.jpg", "Tenue aux couleurs de la Côte d’Ivoire"],
  ["promotion.jpg", "Animation et promotion"],
  ["accueil.jpg", "Équipe d’accueil"],
  ["maitrise.jpg", "Maîtrise d’événement"],
  ["assistance.jpg", "Assistance événementielle"],
  ["forum-rh-2025.jpg", "Forum des RH 2025"],
];

export const CONTACT = {
  whatsapp: "2250799245502",
  email: "eventsgirls19@gmail.com",
};
