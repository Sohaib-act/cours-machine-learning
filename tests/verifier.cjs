// Contrôle structurel local, sans paquets npm. Lancer avec node tests/verifier.cjs.
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const {Script} = require('node:vm');
const lire = nom => fs.readFileSync(path.join(__dirname, '..', nom), 'utf8').replace(/\r\n/g, '\n');
const cours = lire('index.html');
const graphe = lire('graphe.html');
const ids = [...cours.matchAll(/<[^!\s<>/][^<>]*?\sid="([^"]+)"/g)].map(m => m[1]);
const ancres = new Set(ids);
assert.equal(ancres.size, ids.length, 'Identifiant en double');
const liens = [...cours.matchAll(/<a\b[^>]*\bhref="#([^"]+)"/g)].map(m => m[1]);
for (const id of liens) assert(ancres.has(id), 'Destination absente, #' + id);
for (const document of [cours, graphe]) {
  for (const m of document.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/g)) new Script(m[1]);
  assert(!/<(?:script|img|iframe)\b[^>]*\bsrc="https?:|<link\b[^>]*href="https?:/i.test(document), 'Ressource distante chargée au démarrage');
}
const chapitres = [...cours.matchAll(/<section\b[^>]*data-ch="(\d+)"/g)].map(m => Number(m[1]));
assert.deepEqual([...new Set(chapitres)], [0,1,2,3,4,5,6,7,8,9,10,11,12,13,90,99]);
for (let n=1; n<=13; n++) {
  for (const suffixe of ['cover','ex','quiz','recap']) assert(ancres.has('c'+n+'-s-'+suffixe));
}
const exos = [...cours.matchAll(/<section [^>]*id="c(\d+)-s-ex">([\s\S]*?)<\/section>/g)];
assert.equal(exos.length,13);
for (const [,ch,contenu] of exos) {
  const extraits = [...contenu.matchAll(/<pre[^>]*>([\s\S]*?)<\/pre>/g)].map(m=>m[1]);
  assert(extraits[0].includes('___') && extraits[1] && !extraits[1].includes('___'), 'Exercice incomplet au chapitre '+ch);
}
const tableau = (texte, nom) => JSON.parse(texte.split('const '+nom+'=')[1].split('];')[0]+']');
const notions = tableau(graphe, 'N'), relations = tableau(graphe, 'E');
const noms = new Set(notions.map(n=>n[0]));
assert.equal(noms.size, notions.length);
for (const [,libelle,,id] of notions) assert(ancres.has(id), 'Notion sans destination, '+libelle);
for (const [de,vers] of relations) assert(noms.has(de) && noms.has(vers), 'Relation incomplète');
const carte = JSON.parse(cours.match(/^const GRAPHE=(.*);$/m)[1]);
for (const nom of ['N','E']) assert.deepEqual(tableau(carte,nom),tableau(graphe,nom), 'Cartes désynchronisées');
console.log(chapitres.length+' sections, '+liens.length+' liens internes, '+notions.length+' notions, '+relations.length+' relations. Contrôles réussis.');
