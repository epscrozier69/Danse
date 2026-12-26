# Manuel utilisateur — EPS Joliot Curie - Danse

## 1. Installer l'application

L'application doit être servie en **https** (par exemple GitHub Pages).

1. Créer un dépôt GitHub `Danse` et y déposer : `danse.html`, `sw.js`, `manifest.webmanifest`, les dossiers `icons/` et `lib/`.
2. Dans le dépôt : Settings → Pages → branche `main`, dossier racine.
3. Ouvrir une première fois **avec internet** `https://<compte>.github.io/Danse/danse.html`.
4. Tablette Android (Chrome) : menu ⋮ → « Installer l'application ». Ordinateur : icône d'installation dans la barre d'adresse.

Ensuite l'application fonctionne hors connexion.
L’icône installée s’appelle **DANSE EPS**. Si une ancienne icône reste affichée : exporter une sauvegarde (⚙️ Réglages), supprimer le raccourci ou désinstaller l’application **sans effacer les données du navigateur**, puis réinstaller.

## 2. Configurer la synchronisation (Google Apps Script, sans jeton)

**Une seule fois, sur l'ordinateur :**
1. Ouvrir https://script.google.com avec votre compte Google → « Nouveau projet », le nommer `DANSE EPS`.
2. Effacer le contenu et coller tout le fichier `google-apps-script.gs`, puis enregistrer (💾).
3. « Déployer » → « Nouveau déploiement » → roue dentée → « Application Web ».
4. « Exécuter en tant que » : **Moi**. « Qui a accès » : **Tout le monde**. → « Déployer ».
5. « Autoriser l'accès » : choisir le compte. Si Google affiche « application non validée » : « Paramètres avancés » → « Accéder à DANSE EPS » (c'est votre propre script).
6. Copier l'**URL de l'application Web** (elle finit par `/exec`).

**Sur chaque appareil** (commencer par celui qui contient déjà les données) :
⚙️ Réglages → coller l'adresse → « Enregistrer et synchroniser » → attendre « ✅ Synchronisé ».

La synchro se lance à l'ouverture, au retour dans l'application, au retour du réseau, quelques secondes après une saisie, et avec 🔄 Synchroniser.
Les données sont dans le dossier « DANSE EPS synchro » de votre Drive. L'adresse donne accès aux données : ne la communiquez pas.

## 3. Se repérer

- Onglets horizontaux : une classe par onglet, puis « 📎 Évaluations » (documents).
- Chaque classe a son thème de couleur (6EME1 bleu, 6EME2 violet, 6EME3 gris bleuté, 6EME4 orange), repris par ses sous-onglets et ses titres.
- « Élèves de la classe » : un seul tableau, la classe sur deux colonnes (sexe : F / M).
- Dans une classe : 👥 Élèves de la classe · 📅 Séances · 🏁 Évaluation finale · 📊 Récap classe.
- Toucher **l'onglet déjà actif** masque son contenu ; le toucher à nouveau le réaffiche.
- Toucher un **titre** (▾ / ▸) replie ou déplie le bloc.

## 4. Importer une classe

1. « ⬇️ Importer une classe » → « Charger depuis le Google Sheet » (ou fichier CSV, ou collage des colonnes Nom, Prénom, Classe, Sexe).
2. Cocher les classes de 6ème voulues → « Importer la sélection ».

Pour mettre à jour une liste, réimporter la même classe : les nouveaux élèves sont ajoutés, l'application demande confirmation avant de retirer les absents de la liste, les notes sont conservées.

## 5. Faire une séance

1. 📅 Séances → « + Nouvelle séance ». La date se modifie directement dans l’onglet de la séance affichée ; « 🗑 Supprimer » est à droite de « + Nouvelle séance ». Les séances passées sont rangées dans « 📂 Archives ».
2. **👥 Présences / groupes** : toucher « Abs » ou « Disp » (toucher à nouveau pour annuler).
3. Groupes : « + Nouveau groupe » ; toucher un nom puis le groupe de destination (ou « À placer » pour le retirer) ; 🗑 supprime un groupe. Les groupes sont repris à la séance suivante. Chaque groupe a sa couleur, reprise dans l’éval de séance.
4. **🏅 Éval de séance** : toucher TB, S, F ou I ; toucher à nouveau efface. Le bandeau de chaque groupe indique son nombre d’élèves présents.
5. **📝 Notes de séance** : récapitulatif, à afficher par ordre alphabétique ou par groupe ; chaque ligne prend la couleur de son groupe.

**Ordre de passage** : dans l’éval de séance (ou l’évaluation finale), « 🎲 Tirage au sort » donne un numéro de passage à chaque groupe ayant au moins un élève présent. Un nouveau clic change l’ordre. Les tableaux d’évaluation se rangent dans l’ordre de passage (de gauche à droite, puis de haut en bas). « ✖ Enlever le tirage » efface les numéros de passage. Après suppression d’un groupe, refaire le tirage.

**Spectateur** (éval et notes de séance) :
- **Respect** : toucher le chiffre (ou le nom de l’élève) ajoute une remarque ; « ↩ » en retire une de la séance en cours.
- **Commentaires** : toucher « + » ou « − » ; « ↩ » annule le dernier saisi dans la séance.
Les totaux se cumulent d’une séance à l’autre.

Pour modifier les critères ou en ajouter : déplier « Critères » dans l’éval de séance, puis « + Ajouter un critère ». Il n’y a pas de note globale : chaque critère a sa note TB, S, F ou I. Les flèches ◀ ▶ à côté du nom d’un critère permettent de les remettre dans l’ordre voulu (les colonnes des tableaux suivent cet ordre).

## 6. Évaluation finale, récap, export

- 🏁 Évaluation finale : « Créer l'évaluation finale », puis même fonctionnement qu'une séance.
- 📊 Récap classe : niveau obtenu pour chaque critère, à chaque séance et à l’évaluation finale.
- « 📊 Excel » : un fichier avec un onglet par classe.

## 7. Documents d'évaluation

Onglet « 📎 Évaluations » : importer des images ou des PDF (8 Mo maximum). Toucher une image (ou « Ouvrir ») l’affiche en plein écran ; toucher à nouveau pour zoomer, « ✖ Fermer » pour revenir. « Ouvrir » affiche les PDF.

## 8. Protéger et récupérer ses données

**Les trois protections**
1. **Synchronisation Google** (la plus sûre, voir §2) : une copie hors de l’appareil, dans votre Drive. Tant qu’elle n’est pas configurée, un bandeau jaune vous le rappelle.
2. **Copies automatiques sur l’appareil** : une par jour d’utilisation, plus une avant chaque suppression de classe ou de séance (les 20 plus récentes). Elles disparaissent si les données du navigateur sont effacées.
3. **Fichier de sauvegarde** : ⚙️ Réglages → « Exporter (JSON) ». Conservez-le hors de la tablette (ordinateur, Drive). À faire après chaque semaine de cours.

**Récupérer des données** (⚙️ Réglages)
- Application vide : saisissez l’adresse Google pour tout récupérer, **avant** de réimporter la classe.
- Suppression par erreur : « Copies automatiques » → « Récupérer » à la bonne date.
- « Restaurer » un fichier JSON.

Une récupération ramène ce qui manque ou a été effacé depuis ; elle ne supprime rien et n’écrase pas une saisie plus récente.

**Ancienne version dans Google Drive** : dossier « DANSE EPS synchro » → `danse-sync.json` → menu ⋮ → « Gérer les versions » (Google les conserve environ 30 jours).

**À éviter** : « Effacer les données de navigation » (cookies et données de sites) sur la tablette, et changer de navigateur (Chrome et Samsung Internet ne partagent pas les données).

## Séances passées
Quand aucune séance n’est à venir, l’onglet Séances affiche directement la dernière, dans les Archives.
