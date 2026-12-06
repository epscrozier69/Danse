# Spécifications fonctionnelles — EPS Joliot Curie - Danse

Suivi et notation de classes de 6ème en danse. PWA (`danse.html`), données locales, synchronisation GitHub facultative.

## 1. Classes et élèves
- Source : Google Sheet du collège (colonnes Nom, Prénom, Classe, Sexe), CSV ou collage. Seules les classes commençant par « 6 » sont proposées.
- Nom et prénom sont fusionnés. L'identifiant d'un élève est déduit de ce nom : un ré-import retrouve ses notes.
- Ré-import : ajout des nouveaux, retrait sur confirmation. Un élève retiré puis réimporté retrouve ses données. Un nom corrigé dans la feuille est vu comme un nouvel élève.

## 2. Séances
- Numérotées par classe, date modifiable (jour même par défaut).
- Affichées en onglets si la date est aujourd'hui ou à venir, sinon dans les archives.
- Statut par élève : présent, absent ou dispensé. Un absent / dispensé reste dans son groupe avec son statut et n'est pas noté.
- Groupes repris de la séance précédente (numéro le plus élevé), modifiables.

## 3. Critères et barème
- Séance 1 : Mémorisation (TB 3×8 temps, S 2×8, F 1×8, I 0) et Concentration (tout le temps, souvent, parfois, jamais).
- Séance 2 : Mémorisation (TB 5×8, S 3-4×8, F 1-2×8, I 0) et Concentration.
- Séances 3 et suivantes : copie des critères de la séance précédente, en attendant les critères définitifs.
- Pour chaque séance : critères ajoutables, supprimables, libellés et points modifiables. Les textes sont informatifs ; la notation se fait par clic TB / S / F / I.
- Barème par défaut (choix à valider) : par critère TB 10, S 7,5, F 5, I 2,5, soit 20 points avec deux critères.

## 4. Notes
- Note = somme des points des niveaux cochés ; « * » si tous les critères ne sont pas évalués.
- Évaluation finale : une par classe, reprend les groupes et critères de la dernière séance.
- Moyenne des séances sur 20 : uniquement les notes complètes ; absences et dispenses exclues.

## 5. Export et documents
- Excel : un onglet par classe, niveaux et note de chaque séance et de l'évaluation finale, moyenne.
- Documents (images, PDF) communs à toutes les classes.

## 6. Synchronisation
- Local d'abord : tout fonctionne hors ligne.
- Données dans `data/danse-sync.json`, documents dans `data/danse-docs/` du dépôt GitHub.
- Chaque élément (élève, présence, groupe, note, séance…) est horodaté ; la fusion garde le plus récent, les suppressions sont marquées. En cas de conflit d'écriture : relecture, fusion, nouvel essai.
- Deux modifications des critères d'une même séance sur deux appareils : la plus récente l'emporte pour l'ensemble des critères de cette séance. L'heure des appareils doit être juste.
