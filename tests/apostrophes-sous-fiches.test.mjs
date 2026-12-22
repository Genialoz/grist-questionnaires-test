import test from 'node:test';
import assert from 'node:assert/strict';
import {decodeLegacyApostrophes,escapeDisplayText} from '../questionnaire/app.js';

test('apostrophe numérique dans un libellé de sous-fiche',()=>{
 assert.equal(decodeLegacyApostrophes('Libellé de l&#39;indicateur'),"Libellé de l'indicateur");
 assert.equal(decodeLegacyApostrophes('Libellé de l&#039;indicateur'),"Libellé de l'indicateur");
 assert.equal(decodeLegacyApostrophes('Libellé de l&#x27;indicateur'),"Libellé de l'indicateur");
});
test('ancien libellé doublement encodé et apostrophe nommée',()=>{
 assert.equal(decodeLegacyApostrophes('Libellé de l&amp;#39;indicateur'),"Libellé de l'indicateur");
 assert.equal(decodeLegacyApostrophes('Libellé de l&amp;amp;#39;indicateur'),"Libellé de l'indicateur");
 assert.equal(decodeLegacyApostrophes('Libellé de l&apos;indicateur'),"Libellé de l'indicateur");
});
test('apostrophe normale, autres entités et HTML non modifiés',()=>{
 assert.equal(decodeLegacyApostrophes("L'indicateur"),"L'indicateur");
 assert.equal(decodeLegacyApostrophes('&lt;script&gt;alert(1)&lt;/script&gt;'), '&lt;script&gt;alert(1)&lt;/script&gt;');
 assert.equal(decodeLegacyApostrophes('Budget &amp; ETP'), 'Budget &amp; ETP');
 assert.equal(decodeLegacyApostrophes('<img src=x onerror=alert(1)>'), '<img src=x onerror=alert(1)>');
});

test("la restitution HTML reste échappée, sans risque d'injection",()=>{
 assert.equal(escapeDisplayText('Libellé de l&#39;indicateur'),'Libellé de l&#39;indicateur');
 assert.equal(escapeDisplayText('<img src=x onerror=alert(1)>'),'&lt;img src=x onerror=alert(1)&gt;');
 assert.equal(escapeDisplayText('&lt;script&gt;'),'&amp;lt;script&amp;gt;');
});
