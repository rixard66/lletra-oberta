# Memòria del projecte

## Objectiu

Presentar la feina d’una desenvolupadora fictícia de DigitalEvolution S.A. a través d’un projecte de llibreria amb catàleg, contacte i butlletí. Els altres dos projectes del portafoli són exemples de contingut inventat.

## Fitxers principals

- `src/main.jsx` conté les quatre pàgines, la navegació i els components compartits.
- `src/data.js` conté els sis llibres, els tres projectes i les dues edicions d’exemple.
- `src/forms.js` gestiona l’emmagatzematge al navegador i l’enviament opcional a Netlify.
- `src/style.css` conté el disseny adaptable i les cobertes tipogràfiques.
- `index.html` declara l’idioma català i els dos formularis estàtics que Netlify detecta durant la publicació.

Els favorits, el borrador de contacte i les adreces registrades es desen a `localStorage` a l’origen actual. Es poden eliminar esborrant les dades del lloc al navegador. Fes servir dades de prova en la demostració acadèmica.

## Guió de verificació

1. A **Inici**, desplega el perfil de Laia i desa un llibre amb el cor. Recarrega i comprova que continua desat.
2. A **Catàleg i projectes**, cerca `mari`, obre la fitxa de Pau Marí i tanca-la amb Escape. Buida la cerca, filtra per **Infantil** i comprova que surten dos llibres. Filtra els projectes per **Comerç**.
3. A **Contacte**, escriu un nom i recarrega. Completa els altres camps amb dades de prova, envia el formulari i comprova la confirmació i que els camps es buiden.
4. A **Butlletí**, canvia de mes. Registra un correu de prova amb el consentiment, recarrega i registra’l una altra vegada. La pàgina detecta el duplicat local.
5. Obre les quatre rutes directament. Comprova la navegació a una amplada de mòbil i prova una ruta inexistent.

El guió s’ha comprovat sobre la compilació de producció amb Microsoft Edge a 1440 i 390 píxels, sense errors de JavaScript a la consola. Les proves dels formularis es van fer en el mode de demostració.

## Crèdits

- Fotografia ambient de la llibreria, [imatge original a Unsplash](https://unsplash.com/photos/pile-of-books-inside-library-o1jwquL7d1U).
- Tipografies DM Sans i Fraunces, distribuïdes als paquets Fontsource sota la SIL Open Font License.
- Icones de Lucide. Cobertes dissenyades amb CSS per al catàleg fictici.

