# Spécifications fonctionnelles — EPS Joliot Curie - Danse

Suivi et notation de classes de 6ème en danse. PWA (`danse.html`), données locales, synchronisation Google facultative.

## 1. Classes et élèves
- Source : Google Sheet du collège (colonnes Nom, Prénom, Classe, Sexe), CSV ou collage. Seules les classes commençant par « 6 » sont proposées.
- Nom et prénom sont fusionnés. L'identifiant d'un élève est déduit de ce nom : un ré-import retrouve ses notes.
- Ré-import : ajout des nouveaux, retrait sur confirmation. Un élève retiré puis réimporté retrouve ses données. Un nom corrigé dans la feuille est vu comme un nouvel élève.

## 2. Séances
- Numérotées par classe, date modifiable (jour même par défaut).
- Affichées en onglets si la date est aujourd'hui ou à venir, sinon dans les archives.
- Statut par élève : présent, absent ou dispensé. Un absent / dispensé reste dans son groupe avec son statut et n'est pas noté.
- Groupes repris de la séance précédente (numéro le plus élevé), modifiables.
- Tirage au sort de l’ordre de passage des groupes (par séance et évaluation finale), l’évaluation présente les groupes dans cet ordre, effaçable, conservé et synchronisé ; non reporté à la séance suivante.

## 3. Critères
- Séance 1 : Mémorisation (TB 3×8 temps, S 2×8, F 1×8, I 0) et Concentration (tout le temps, souvent, parfois, jamais).
- Séance 2 : Mémorisation (TB 5×8, S 3-4×8, F 1-2×8, I 0) et Concentration.
- Séances 3 et suivantes : copie des critères de la séance précédente, en attendant les critères définitifs.
- Pour chaque séance : critères ajoutables, supprimables, libellés modifiables. Les textes sont informatifs ; la notation se fait par clic TB / S / F / I.

## 4. Notes
- Chaque critère donne sa propre note : TB, S, F ou I. Aucune note globale, aucun point, aucune moyenne.
- Évaluation finale : une par classe, reprend les groupes et critères de la dernière séance.

## Spectateur
- Respect : nombre de remarques cumulé sur le cycle (reporté d’une séance à l’autre) : 0-1 = TB, 2-3 = S, 4-5 = F, 6 et plus = I.
- Un élève absent ne peut pas recevoir de remarque ; un dispensé le peut.
- Commentaires : des « + » et des « − » par élève et par séance, cumulés sur le cycle (sans niveau TB/S/F/I). Les anciens commentaires écrits restent affichés.
- Colonnes présentes dans les notes de séance, le récap et l’export Excel.

## 5. Export et documents
- Excel : un onglet par classe, une colonne par critère, pour chaque séance et l’évaluation finale.
- Documents (images, PDF) communs à toutes les classes.

## 6. Synchronisation
- Local d'abord : tout fonctionne hors ligne.
- Via une application Web Google Apps Script (`google-apps-script.gs`), sans jeton ; chaque appareil enregistre son adresse `/exec`.
- Données et documents dans le dossier « DANSE EPS synchro » du Google Drive de l'enseignante (rien dans le dépôt GitHub).
- Chaque élément (élève, présence, groupe, note, séance…) est horodaté ; le script et l'appareil gardent le plus récent, les suppressions sont marquées. Les écritures simultanées sont mises en file d'attente.
- Deux modifications des critères d'une même séance sur deux appareils : la plus récente l'emporte pour l'ensemble des critères de cette séance. L'heure des appareils doit être juste.

## Protection des données
- Le navigateur est prié de conserver les données de façon durable.
- Copie automatique locale quotidienne (mise à jour à chaque saisie) et avant suppression d’une classe ou d’une séance ; 20 copies conservées ; aucune copie n’est faite d’une application sans classe.
- Récupération (copie ou fichier JSON) : recrée les éléments absents ou supprimés et applique les valeurs plus récentes ; ne supprime jamais.
- Données illisibles au démarrage : la version brute est conservée à part.
- Alerte affichée tant que la synchronisation n’est pas configurée.
- La synchronisation est aussi lancée quand on quitte l’application.
