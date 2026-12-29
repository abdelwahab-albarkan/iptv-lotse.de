// Zentrale Einstellungen. Vor dem Start die Betreiberangaben ausfüllen (siehe docs/deployment.md).
export default {
  name: 'IPTV-Lotse',
  baseUrl: 'https://iptv-lotse.de',
  tagline: 'Fernsehen über das Internet, verständlich erklärt',
  published: '2026-12-25', // Datum der Erstveröffentlichung, beim Start anpassen
  checked: '2026-12-25', // „Geprüft am“ für Seiten ohne eigenes `updated:`. Nur ändern, wenn wirklich alle Seiten neu geprüft wurden
  author: 'Redaktion IPTV-Lotse',
  operator: {
    // Pflichtangaben nach § 5 DDG. Leer lassen, bis echte Daten vorliegen: `npm run check:launch` schlägt dann fehl.
    name: '',            // Vor- und Nachname oder Firma mit Rechtsform
    representative: '',  // vertretungsberechtigte Person, nur bei juristischen Personen
    street: '',
    city: '',            // Postleitzahl und Ort
    country: 'Deutschland',
    email: 'support@streamb4.com',
    phone: '+212625218443',
    vatId: '',           // nur falls vorhanden
    register: '',        // z. B. „Amtsgericht …, HRB …“, nur falls vorhanden
    editorResponsible: '', // verantwortlich nach § 18 Abs. 2 MStV, Name und Anschrift
  },
  hosting: { provider: '', address: '' }, // Name und Anschrift des Hosters für die Datenschutzerklärung
  indexNowKey: 'da0c0ed20fc3617a4b4a22e14a43fa39', // Öffentlicher IndexNow-Schlüssel (wird als /<key>.txt in dist/ erzeugt)
};
