# Publicació i integració contínua

## GitHub

1. Entra a GitHub amb el compte del centre. Crea un repositori públic buit amb el nom `lletra-oberta`.
2. Obre un terminal a la carpeta extreta. El ZIP inclou el repositori Git local i els commits. Comprova l’historial amb `git log --oneline`.
3. Substitueix `EL_TEU_USUARI` i executa aquestes ordres.

```bash
git remote add origin https://github.com/EL_TEU_USUARI/lletra-oberta.git
git push -u origin main
```

4. Revisa la pestanya **Actions**. El flux `.github/workflows/build.yml` instal·la exactament les dependències del fitxer de bloqueig i compila el web en cada push i pull request.

## Netlify

1. Entra a Netlify amb el compte del centre i tria **Add new project → Import an existing project → GitHub**.
2. Permet l’accés al repositori i selecciona `lletra-oberta`, branca `main`.
3. Comprova els valors de `netlify.toml`. L’ordre de compilació és `npm run build`, la carpeta pública és `dist` i la versió de Node configurada és la 22.
4. Publica el projecte i obre la seva URL. Carrega directament `/projectes`, `/contacte` i `/butlleti` per comprovar la redirecció interna.
5. Cada push a la branca de producció tornarà a desplegar el web. Enganxa a l’entrega l’URL del repositori públic i la del web publicat.

[Documentació de desplegament des de Git](https://docs.netlify.com/manage/projects/add-new-project/)

## Formularis reals i butlletí mensual

1. A Netlify, activa la detecció a **Forms**.
2. A la configuració del projecte, assigna el valor `true` a la variable d’entorn `VITE_NETLIFY_FORMS` i torna a desplegar.
3. Envia una prova fictícia a cada formulari des de la URL pública. Verifica que Netlify mostra les entrades a `contacte` i `butlleti`. Les declaracions HTML perquè el servei detecti els formularis són a `index.html`.
4. Per enviar un butlletí cada mes, configura una llista de subscriptors en un proveïdor de correu, amb un remitent verificat i un enllaç de baixa. Importa-hi només les altes amb consentiment de la llista `butlleti`. Elimina duplicats i respecta les baixes en les importacions següents.
5. Prepara la campanya de cada mes a partir del contingut de `src/data.js` i programa-la al proveïdor. Netlify Forms recull les altes i els missatges. La programació i l’enviament de campanyes es gestionen al proveïdor de correu.

[Configuració oficial de Netlify Forms](https://docs.netlify.com/manage/forms/setup/)
