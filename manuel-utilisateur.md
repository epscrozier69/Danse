# Manuel utilisateur — EPS Joliot Curie - Danse

## 1. Installer l'application

L'application doit être servie en **https** (par exemple GitHub Pages).

1. Créer un dépôt GitHub `Danse` et y déposer : `danse.html`, `sw.js`, `manifest.webmanifest`, les dossiers `icons/` et `lib/`.
2. Dans le dépôt : Settings → Pages → branche `main`, dossier racine.
3. Ouvrir une première fois **avec internet** `https://<compte>.github.io/Danse/danse.html`.
4. Tablette Android (Chrome) : menu ⋮ → « Installer l'application ». Ordinateur : icône d'installation dans la barre d'adresse.

Ensuite l'application fonctionne hors connexion.
L’icône installée s’appelle **DANSE EPS**. Si une ancienne icône reste affichée : exporter une sauvegarde (⚙️ Réglages), supprimer le raccourci ou désinstaller l’application **sans effacer les données du navigateur**, puis réinstaller.

## 2. Configurer la synchronisation (sur chaque appareil)

1. GitHub → Settings → Developer settings → Fine-grained tokens : créer un jeton limité au dépôt `Danse`, permission **Contents : Read and write**.
2. Dans l'application : ⚙️ Réglages → coller le jeton, vérifier le compte et le dépôt → « Enregistrer et synchroniser ».

L'état s'affiche en haut (synchronisé et heure / hors ligne / erreur). La synchro se lance à l'ouverture, au retour dans l'application, au retour du réseau, quelques secondes après une saisie, et avec 🔄 Synchroniser.
Avant de quitter un appareil, vérifier la mention « ✅ Synchronisé ».
Attention : avec un dépôt public, les noms d'élèves synchronisés sont lisibles par tous.

## 3. Se repérer

- Onglets horizontaux : une classe par onglet, puis « 📎 Évaluations » (documents).
- « Élèves de la classe » : un seul tableau, la classe sur deux colonnes (sexe : F / M).
- Dans une classe : 👥 Élèves de la classe · 📅 Séances · 🏁 Évaluation finale · 📊 Récap classe.
- Toucher **l'onglet déjà actif** masque son contenu ; le toucher à nouveau le réaffiche.
- Toucher un **titre** (▾ / ▸) replie ou déplie le bloc.

## 4. Importer une classe

1. « ⬇️ Importer une classe » → « Charger depuis le Google Sheet » (ou fichier CSV, ou collage des colonnes Nom, Prénom, Classe, Sexe).
2. Cocher les classes de 6ème voulues → « Importer la sélection ».

Pour mettre à jour une liste, réimporter la même classe : les nouveaux élèves sont ajoutés, l'application demande confirmation avant de retirer les absents de la liste, les notes sont conservées.

## 5. Faire une séance

1. 📅 Séances → « + Nouvelle séance ». La date est modifiable. Les séances passées sont rangées dans « 📂 Archives ».
2. **👥 Présences / groupes** : toucher « Abs » ou « Disp » (toucher à nouveau pour annuler).
3. Groupes : « + Nouveau groupe » ; toucher un nom puis le groupe de destination (ou « À placer » pour le retirer) ; 🗑 supprime un groupe. Les groupes sont repris à la séance suivante. Chaque groupe a sa couleur, reprise dans l’éval de séance.
4. **🏅 Éval de séance** : toucher TB, S, F ou I ; toucher à nouveau efface.
5. **📝 Notes de séance** : récapitulatif.

**Ordre de passage** : dans l’éval de séance (ou l’évaluation finale), « 🎲 Tirage au sort » donne un numéro de passage à chaque groupe ayant au moins un élève présent. Un nouveau clic change l’ordre. Après suppression d’un groupe, refaire le tirage.

Pour modifier les critères ou en ajouter : déplier « Critères » dans l’éval de séance, puis « + Ajouter un critère ». Il n’y a pas de note globale : chaque critère a sa note TB, S, F ou I.

## 6. Évaluation finale, récap, export

- 🏁 Évaluation finale : « Créer l'évaluation finale », puis même fonctionnement qu'une séance.
- 📊 Récap classe : niveau obtenu pour chaque critère, à chaque séance et à l’évaluation finale.
- « 📊 Excel » : un fichier avec un onglet par classe.

## 7. Documents d'évaluation

Onglet « 📎 Évaluations » : importer des images ou des PDF (8 Mo maximum). « Ouvrir » affiche le document en grand.

## 8. Sauvegarde

⚙️ Réglages → « Exporter (JSON) » (données et documents). « Restaurer » fusionne le fichier avec les données présentes : pour chaque élément, la version la plus récente est gardée.
