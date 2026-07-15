# Site CERNA — Next.js

## Démarrer en local
```
npm install
npm run dev
```
Puis ouvrez http://localhost:3000

## Construire pour la production
```
npm run build
npm run start
```

## Déployer
Le plus simple est Vercel (créateur de Next.js) : connectez ce dossier à un
dépôt GitHub puis importez-le sur vercel.com. Pensez à y ajouter les
variables d'environnement (voir ci-dessous) dans Project Settings > Environment
Variables. Netlify fonctionne aussi.

## Structure
- `app/` — chaque dossier = une page (App Router de Next.js)
  - `page.jsx` → accueil (/)
  - `a-propos/`, `recherche/`, `publications/`, `adhesion/`, `partenaires/`, `contact/`
  - `api/adhesion/route.js` et `api/contact/route.js` → backend des formulaires
- `components/` — Nav, Footer, formulaires, éléments réutilisables
- `context/LanguageContext.jsx` — état de langue (FR/EN), persisté en local
- `lib/i18n.js` — dictionnaire de traduction complet FR/EN
- `lib/email.js` — envoi d'email via l'API Resend
- `app/globals.css` — tous les tokens de design (couleurs, typographie)

## Formulaires (adhésion + contact) — déjà fonctionnels

Les deux formulaires envoient réellement les données à des routes API
(`/api/adhesion`, `/api/contact`) qui expédient un email via Resend
(https://resend.com, gratuit jusqu'à 3000 emails/mois).

Pour activer l'envoi d'emails :
1. Créez un compte sur resend.com
2. Vérifiez un domaine (ou utilisez leur domaine de test `onboarding@resend.dev`
   le temps de configurer le vôtre)
3. Générez une clé API dans Dashboard > API Keys
4. Copiez `.env.example` en `.env.local` et renseignez :
   - `RESEND_API_KEY` — votre clé
   - `EMAIL_FROM` — adresse d'expédition (doit appartenir au domaine vérifié)
   - `EMAIL_TO` — adresse qui reçoit les candidatures/messages

Sans ces variables, les formulaires fonctionnent quand même côté utilisateur
(validation, confirmation à l'écran) mais l'email n'est pas réellement
envoyé — la soumission est journalisée dans la console du serveur à la
place. Pratique pour tester sans compte Resend.

Pour utiliser un autre service (SendGrid, une base de données Airtable ou
Supabase, un CRM...) à la place de Resend, modifiez uniquement
`lib/email.js` — les deux routes API n'ont pas besoin de changer.

## Bascule FR/EN — déjà fonctionnelle

Le bouton FR/EN dans la navigation change instantanément toute la langue du
site et retient le choix de l'utilisateur (localStorage) pour ses visites
suivantes. Toutes les pages, formulaires et messages de confirmation sont
traduits.

Pour ajouter ou modifier un texte : tout le contenu vit dans `lib/i18n.js`,
avec un objet `fr` et un objet `en` de structure identique. Ajoutez la même
clé dans les deux langues, puis utilisez-la dans un composant via
`const { t } = useLanguage(); t.votreCle`.
