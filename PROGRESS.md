# Memorial Site - PROGRESS

## Status: STRUCTURA COMPLETA - ASTEAPTA DEPLOY

## Ce s-a facut:
- [x] `index.html` - pagina principala cu hero, grid de carduri persoane, sectiune QR explicativa
- [x] `assets/css/style.css` - tema dark eleganta, auriu, Playfair Display, animatii, responsive
- [x] `assets/js/main.js` - tranzitii pagina, particule, scroll reveal, lightbox, lumânări, QR
- [x] `persons/ion-popescu.html` - pagina exemplu barbat, cu biografie, timeline, galerie, QR, lumanari
- [x] `persons/maria-ionescu.html` - pagina exemplu femeie, cu biografie, timeline, galerie, QR, lumanari
- [x] `person-template.html` - template gol cu comentarii pt adaugat persoane noi
- [x] `.nojekyll` - pentru GitHub Pages
- [x] `PROGRESS.md` - acest fisier

## Ce mai lipseste:
- [ ] Poze reale in `assets/images/` (person1.jpg, person2.jpg etc.)
- [ ] Deploy pe GitHub Pages (necesita cont GitHub + push)
- [ ] Inlocuit textele exemplu cu datele reale ale persoanelor

## Structura fisiere:
```
memorial-site/
├── index.html
├── person-template.html   ← copiat pt fiecare persoana noua
├── .nojekyll
├── PROGRESS.md
├── persons/
│   ├── ion-popescu.html
│   └── maria-ionescu.html
└── assets/
    ├── css/style.css
    ├── js/main.js
    └── images/            ← pune pozele aici
        ├── person1.jpg
        └── person2.jpg
```

## Cum adaugi o persoana noua:
1. Copiaza `person-template.html` in `persons/`
2. Redenumeste: `persons/nume-prenume.html`
3. Editeaza toate campurile marcate cu `<!-- MODIFICA -->`
4. Adauga poza in `assets/images/`
5. Adauga cardul in `index.html` (copiaza un bloc `.person-card`)

## Deploy GitHub Pages:
1. Creeaza repo pe GitHub: `memorial-site`
2. `git init && git add . && git commit -m "Initial commit"`
3. `git remote add origin https://github.com/USERNAME/memorial-site.git`
4. `git push -u origin main`
5. GitHub Settings → Pages → Branch: main → / (root)
6. URL: `https://USERNAME.github.io/memorial-site/`

## Note tehnice:
- QR cod se genereaza automat din URL-ul curent al paginii
- Lumanarile se salveaza in localStorage (per browser, per dispozitiv)
- Galeria are lightbox cu click
- Tranzitii fade intre pagini (500ms)
- Particule floating in background
- Fully responsive - merge pe telefon
