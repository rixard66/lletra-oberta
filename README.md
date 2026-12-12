# Lletra Oberta

**Unitat 2 · React · Implantació d’aplicacions web · 2n ASIX**

Portafoli fictici de Laia Vidal, desenvolupadora a DigitalEvolution S.A. El projecte principal és Lletra Oberta, una llibreria independent fictícia de Santa Catalina (Palma). El web està en català i les dades del catàleg, la professional, els projectes i les activitats són inventades.

## Executar el projecte

Cal Node.js 22.12 o posterior, npm i, per treballar amb el repositori, Git. Es pot obrir la carpeta amb Visual Studio Code. L’editor ofereix les extensions recomanades a la configuració del projecte.

```bash
npm ci
npm run dev
```

Obre l’adreça que indica Vite al terminal. Per comprovar la compilació de producció executa `npm run build` i després `npm run preview`.

## Pàgines i hooks

| Ruta | Funcionalitat | `useState` | `useImmer` | `useEffect` |
| --- | --- | --- | --- | --- |
| `/` | Presentació professional, novetats i llibres desats | Mostra o amaga el perfil | Afegeix o treu títols dels favorits | Desa els favorits al navegador |
| `/projectes` | Sis llibres, fitxes i tres projectes ficticis | Cerca i fitxa activa | Filtres de gènere i de tipus de projecte | Obre el diàleg natiu quan se selecciona una fitxa |
| `/contacte` | Dades de la llibreria i formulari | Estat de l’enviament | Camps del formulari | Desa el borrador local |
| `/butlleti` | Dues edicions de mostra i inscripció | Edició, correus i estat de la inscripció | Correu i consentiment | Conserva els correus inscrits al navegador |

La navegació utilitza React Router. `usePage` també fa servir `useEffect` per actualitzar el títol de cada pàgina. El lloc inclou una pàgina de ruta desconeguda.

## Documentació

- [Publicació a GitHub i Netlify](docs/publicacio.md)
- [Funcionament, crèdits i guió de verificació](docs/memoria.md)

Els formularis funcionen en mode demostració per defecte. El projecte inclou la integració opcional amb Netlify Forms per rebre els missatges i altes. L’enviament mensual de correu requereix configurar un proveïdor de campanyes i un remitent real.
