/**
 * Synchronisation de l'application DANSE EPS.
 * À coller dans un projet Google Apps Script, puis à déployer en « Application Web »
 * (Exécuter en tant que : Moi · Qui a accès : Tout le monde).
 * Les données sont enregistrées dans le dossier « DANSE EPS synchro » de votre Drive.
 * L'adresse de l'application Web donne accès aux données : ne la communiquez pas.
 */
var DOSSIER = "DANSE EPS synchro";
var FICHIER = "danse-sync.json";

function doPost(e) {
  var verrou = LockService.getScriptLock();
  try {
    verrou.waitLock(30000);
    var q = JSON.parse(e.postData.contents);
    var dossier = dossier_();
    if (q.action === "sync") return reponse_({ ok: true, records: fusionner_(dossier, q.records || {}) });
    if (!/^[a-z0-9]+$/.test(q.id || "")) throw new Error("document inconnu");
    var nom = "doc-" + q.id + ".txt";
    var f = fichier_(dossier, nom);
    if (q.action === "getFile") return reponse_({ ok: true, data: f ? f.getBlob().getDataAsString() : null });
    if (q.action === "putFile") {
      if (!f) dossier.createFile(nom, q.data, "text/plain");
      return reponse_({ ok: true });
    }
    throw new Error("action inconnue");
  } catch (err) {
    return reponse_({ ok: false, erreur: String(err.message || err) });
  } finally {
    verrou.releaseLock();
  }
}

/** Pour chaque élément, la version la plus récente l'emporte. */
function fusionner_(dossier, recus) {
  var f = fichier_(dossier, FICHIER);
  var base = f ? JSON.parse(f.getBlob().getDataAsString()) : {};
  var change = false;
  Object.keys(recus).forEach(function (k) {
    if (!base[k] || recus[k].t > base[k].t) {
      base[k] = recus[k];
      change = true;
    }
  });
  if (change) {
    if (f) f.setContent(JSON.stringify(base));
    else dossier.createFile(FICHIER, JSON.stringify(base), "application/json");
  }
  return base;
}

function dossier_() {
  var it = DriveApp.getFoldersByName(DOSSIER);
  return it.hasNext() ? it.next() : DriveApp.createFolder(DOSSIER);
}

function fichier_(dossier, nom) {
  var it = dossier.getFilesByName(nom);
  return it.hasNext() ? it.next() : null;
}

function reponse_(objet) {
  return ContentService.createTextOutput(JSON.stringify(objet)).setMimeType(ContentService.MimeType.JSON);
}
