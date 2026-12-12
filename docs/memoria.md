# Memòria del projecte

## Objectiu

Presentar la feina d’una desenvolupadora fictícia de DigitalEvolution S.A. a través d’un projecte de llibreria amb catàleg, contacte i butlletí. Els altres dos projectes del portafoli són exemples de contingut inventat.

## Fitxers principals

- `src/main.jsx` conté les quatre pàgines, la navegació i els components compartits.
- `src/data.js` conté els sis llibres, els tres projectes i les dues edicions d’exemple.
- `src/forms.js` gestiona l’emmagatzematge al navegador i l’enviament opcional a Netlify.
- `src/style.css` conté el disseny adaptable i les cobertes tipogràfiques.
- `index.html` declara l’idioma català i els dos formularis estàtics que Netlify detecta durant la publicació.

Els favorits, el borrador de contacte i les adreces registrades es desen a `localStorage` a l’origen actual.

## Verificació

Es van provar les quatre rutes, els favorits, la cerca, els filtres, les fitxes, la persistència del formulari i la detecció d’inscripcions duplicades. Les proves es van fer sobre la compilació de producció amb Microsoft Edge a 1440 i 390 píxels, sense errors de JavaScript a la consola. Els formularis es van provar en mode de demostració.

## Crèdits

- Fotografia ambient de la llibreria, [imatge original a Unsplash](https://unsplash.com/photos/pile-of-books-inside-library-o1jwquL7d1U).
- Tipografies DM Sans i Fraunces, distribuïdes als paquets Fontsource sota la SIL Open Font License.
- Icones de Lucide. Cobertes dissenyades amb CSS per al catàleg fictici.

