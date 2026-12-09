# Mise en ligne sur o2switch

Le site est **statique** : des fichiers HTML, SVG, PNG, une feuille de style et deux scripts.
Pas d'application Node.js à faire tourner. GitHub le construit (workflow
`.github/workflows/deploy.yml`) et publie le résultat dans la branche `production`, dans le
dossier `public/`. Le serveur se contente de récupérer cette branche.

## Vue d'ensemble

| Élément | Valeur |
| --- | --- |
| Dépôt | `https://github.com/MZA-code/gros-trait` (branche de travail : `main`) |
| Clone sur le serveur | `~/gros-trait` : branche `production` |
| Racine du domaine | `~/gros-trait/public` (le dossier `.git` reste en dehors) |
| Réglages Apache | `public/.htaccess`, généré par `scripts/lib/site.mjs` (redirections, sécurité, cache) |

## Avant la première mise en ligne

1. Vérifier `src/site.mjs` : domaine (`gros-trait.fr`), adresse de contact (`contact@gros-trait.fr`).
   Créer l'adresse mail dans cPanel (« Comptes de messagerie ») ou une redirection vers une boîte existante.
2. Vérifier la date des textes légaux (`majLegal`) et la déclaration d'accessibilité (`src/site/legal.mjs`).
3. Sur GitHub : pousser `main`, attendre que le workflow **Deploy** crée la branche `production`.

## Première installation dans cPanel

1. **Domaines** : ajouter `gros-trait.fr` avec la racine de document `gros-trait/public`.
2. **Git Version Control** : cloner `https://github.com/MZA-code/gros-trait.git` dans `gros-trait`.
3. **Terminal** :

   ```sh
   cd ~/gros-trait && git fetch origin && git checkout -f production
   ```

4. **Let's Encrypt / SSL** : vérifier que le certificat couvre `gros-trait.fr` et `www.gros-trait.fr`.

## Mettre à jour le site

1. Pousser sur `main` : GitHub vérifie, construit et publie la branche `production` (1 à 2 minutes).
2. Dans le Terminal de cPanel :

   ```sh
   cd ~/gros-trait && git pull
   ```

Rien à redémarrer : les fichiers sont servis directement par Apache.

## Redirections : toujours `https://gros-trait.fr`

Le `.htaccess` redirige `http://` et `www.` vers `https://gros-trait.fr` en gardant la page
demandée (301). Un proxy d'o2switch se trouve devant le serveur : la règle s'appuie sur l'en-tête
`X-Forwarded-Proto` et ne redirige que s'il vaut explicitement `http`, ce qui exclut toute boucle
(même règle que sur team484.fr). **Ne pas utiliser la page « Redirections » de cPanel.**

Vérification depuis n'importe quel poste :

```sh
curl -sI http://www.gros-trait.fr/famille/animaux/ | grep -i location   # → https://gros-trait.fr/famille/animaux/
curl -sI https://gros-trait.fr/.git/config | head -1                    # → 404
```

## Après la mise en ligne

- **Google Search Console** : choisir une propriété « Domaine » (`gros-trait.fr`) et la valider
  par un enregistrement TXT dans la zone DNS (cPanel → Éditeur de zone) ; elle couvre http, https
  et www d'un coup. Si tu préfères une propriété « Préfixe d'URL » validée par balise HTML, colle
  le code dans `googleVerification` (`src/site.mjs`), puis reconstruis et publie. Envoyer ensuite
  `https://gros-trait.fr/sitemap.xml` (248 adresses).
- **Bing Webmaster Tools** : importer le site depuis la Search Console (Bing alimente aussi
  ChatGPT et Copilot pour la recherche), puis vérifier que le sitemap est bien pris.
- **Assistants IA (GEO)** : `robots.txt` autorise tous les robots, IA comprises ; `llms.txt`,
  `llms-full.txt`, `agents.json` et la page `/agents/` décrivent le site et ses fichiers. Rien à
  faire, sinon vérifier qu'ils répondent bien en ligne.
- Tester une page d'emoji dans l'outil de test des résultats enrichis de Google (données
  `ImageObject` avec licence : les emojis peuvent apparaître avec le badge « Sous licence » dans
  Google Images).
- Tester le partage d'un lien (aperçu avec l'image) sur une messagerie.

## Sans GitHub (dépannage)

`npm run verify` construit `dist/` en local ; envoyer **le contenu** de `dist/` (y compris le
fichier caché `.htaccess`) dans la racine du domaine par le Gestionnaire de fichiers ou en FTP.
