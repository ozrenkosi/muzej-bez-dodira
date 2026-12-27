import assert from 'node:assert/strict';
import {artworks,exhibitions} from './artworks.js';

assert.equal(artworks.length,40,'The gallery should contain 40 artworks total');
for(const art of artworks){
  assert.ok(art.alt?.length>=30,`${art.title} should have a useful alternative image description`);
  assert.ok(art.description?.length>=40,`${art.title} should have a substantive curatorial description`);
  assert.ok(art.visualDescription?.length>=150,`${art.title} should have a detailed artwork-specific visual description`);
}
for(const exhibition of exhibitions){
  const collection=artworks.filter(art=>art.exhibition===exhibition.id);
  assert.equal(collection.length,10,`${exhibition.title} should contain exactly 10 artworks`);
  const featured=collection.filter(art=>art.featured);
  assert.equal(featured.length,1,`${exhibition.title} should have one featured homepage artwork`);
  assert.match(featured[0].image,/^https:\/\/(?:commons|upload)\.wikimedia\.org\//,`${exhibition.title} cover should use an artwork image`);
  assert.notEqual(featured[0].image,featured[0].fallback,`${exhibition.title} cover should not use a placeholder illustration`);
}

console.log('PASS: 40 artworks, 10 per exhibition, and an artwork image cover for each collection');
