// Coordonnées du salon, au même endroit pour toute l'appli.
// (Étape C prévue : les rendre modifiables depuis l'espace admin, en base de données.)
export const SALON = {
  name: 'Crazy Hair',
  phone: {
    display: '079 445 89 61', // affiché aux visiteurs (format suisse habituel)
    tel: '+41794458961', // lien tel: international : marche aussi depuis un téléphone étranger
  },
  address: {
    street: 'Farnera 15',
    city: '1737 Plasselb',
  },
}

const fullAddress = `${SALON.address.street}, ${SALON.address.city}, Schweiz`

/** Itinéraire : ouvre Google Maps (ou l'appli de cartes du téléphone), sans clé API ni cookie sur notre site */
export const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(fullAddress)}`

/** Carte intégrée, chargée seulement quand le visiteur clique sur « Afficher la carte » */
export const mapEmbedUrl = `https://maps.google.com/maps?q=${encodeURIComponent(fullAddress)}&z=15&output=embed`
