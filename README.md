# Dolly Skin.dz — catalogue beauté

Site statique HTML/CSS/JavaScript, catalogue sans paiement en ligne, avec commande via WhatsApp.

## Démarrer en local
Pour tester le site, ouvrez un terminal dans le dossier et lancez un petit serveur local :
- Python : `python -m http.server 8000`
- Puis ouvrez `http://localhost:8000`

Évitez d'ouvrir directement `index.html` en `file://` : le navigateur peut bloquer le chargement de `data/products.json`.

## Ajouter un produit
Modifiez `data/products.json`. Ajoutez un nouvel objet en respectant les mêmes champs que les exemples :
- `id` : identifiant unique, sans espaces
- `name`, `brand`, `category` (`skin`, `hair`, `body`)
- `origin` (`korean` ou `european`)
- `type` (par exemple `sensitive`, `dry`, `all`)
- `price` : nombre en dinars algériens, sans texte
- `available`, `new`, `popular` : true ou false
- `image` : URL publique de l'image ou chemin relatif
- `description`, `ingredients`, `usage` : textes dans `fr`, `en`, `ar`
- `skinType` ou `hairType` : textes dans les trois langues

Les produits inclus sont des exemples de démonstration. Remplacez les descriptions, ingrédients, prix, images et disponibilité par les informations exactes de votre stock avant publication. N'ajoutez aucune promesse médicale non vérifiée.

## WhatsApp
Le numéro configuré dans `js/main.js` et `contact.html` est `213557255793`. Pour le changer, modifiez les deux occurrences. Le numéro doit être au format international, sans `+`, espaces ou tirets.

## Réseaux sociaux
Les liens sociaux sont des liens génériques vers les plateformes. Remplacez-les par les URL réelles de vos pages Instagram, TikTok et Facebook dans les fichiers HTML.

## Publication gratuite avec GitHub Pages
1. Créez un compte sur https://github.com/ si vous n'en avez pas.
2. Créez un nouveau dépôt public, par exemple `dollyskin`.
3. Décompressez le dossier et téléversez tous les fichiers et dossiers du projet à la racine du dépôt (index.html doit être à la racine).
4. Dans le dépôt, ouvrez **Settings → Pages**.
5. Sous **Build and deployment**, choisissez **Deploy from a branch**.
6. Choisissez la branche `main` et le dossier `/ (root)`, puis cliquez **Save**.
7. Attendez quelques minutes. GitHub affichera l'adresse du site dans la section Pages, généralement `https://VOTRE-NOM.github.io/dollyskin/`.
8. Pour mettre à jour le catalogue, modifiez `data/products.json` puis téléversez le fichier modifié dans le dépôt.

## À savoir
- Le site ne collecte pas les paiements ni les commandes dans une base de données : le bouton ouvre WhatsApp avec un message prérempli.
- Le navigateur doit avoir accès à Internet pour charger les polices Google et les images distantes.
- Le catalogue n'inclut pas de faux avis clients.
- Les liens Instagram/TikTok/Facebook doivent être remplacés par vos profils réels.
- GitHub Pages fournit une adresse gratuite `github.io`. Un domaine personnalisé `dollyskin.dz` nécessite l'achat et la configuration du domaine.
