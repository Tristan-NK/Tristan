# 🚀 Guide de déploiement sur GitHub Pages

## Méthode rapide (via l'interface GitHub)

### 1. Créer le repository
1. Allez sur [github.com](https://github.com)
2. Cliquez sur le **+** en haut à droite → **New repository**
3. Nommez votre repository (ex: `mon-cv` ou `cv-portfolio`)
4. Cochez **Public** (obligatoire pour GitHub Pages gratuit)
5. **Ne cochez PAS** "Add a README file" (vous en avez déjà un)
6. Cliquez sur **Create repository**

### 2. Uploader vos fichiers
1. Sur la page de votre nouveau repository, cliquez sur **uploading an existing file**
2. Glissez-déposez **TOUS** vos fichiers :
   - index.html
   - style.css
   - script.js
   - CV.pdf
   - Toutes vos images (app.jpg, inptic 1.jpg, etc.)
   - README.md
   - .gitignore
3. Cliquez sur **Commit changes**

### 3. Activer GitHub Pages
1. Dans votre repository, allez dans **Settings** (en haut)
2. Dans le menu de gauche, cliquez sur **Pages**
3. Sous **Source**, sélectionnez :
   - Branch: **main**
   - Folder: **/ (root)**
4. Cliquez sur **Save**

### 4. Votre site est en ligne ! 🎉
Attendez 1-2 minutes, puis votre site sera accessible à :
```
https://[votre-username].github.io/[nom-du-repo]/
```

Exemple : `https://tristan-nk.github.io/mon-cv/`

---

## Méthode avancée (via Git en ligne de commande)

Si vous avez Git installé sur votre ordinateur :

```bash
# 1. Initialiser Git
git init

# 2. Ajouter tous les fichiers
git add .

# 3. Faire le premier commit
git commit -m "Initial commit - CV Portfolio"

# 4. Connecter à GitHub (remplacez par votre URL)
git remote add origin https://github.com/[votre-username]/[nom-du-repo].git

# 5. Pousser vers GitHub
git branch -M main
git push -u origin main
```

Ensuite, suivez les étapes 3-4 de la méthode rapide pour activer GitHub Pages.

---

## ⚠️ Points importants

1. **Le repository doit être Public** pour utiliser GitHub Pages gratuitement
2. **Tous les fichiers doivent être dans le dossier racine** (pas dans un sous-dossier)
3. **Le fichier principal doit s'appeler `index.html`** (c'est déjà le cas)
4. **Vérifiez que toutes vos images sont bien uploadées**

---

## 🔄 Mettre à jour votre site

Après avoir modifié vos fichiers :

**Via l'interface GitHub :**
- Modifiez les fichiers directement sur GitHub
- Ou re-uploadez les fichiers modifiés

**Via Git :**
```bash
git add .
git commit -m "Mise à jour du CV"
git push
```

Les changements apparaîtront sur votre site en quelques minutes.

---

## 📝 Personnaliser l'URL

Si vous voulez une URL plus simple, vous pouvez :
1. Renommer votre repository en `[votre-username].github.io`
2. L'URL sera alors : `https://[votre-username].github.io`

Exemple : Si votre username est `Tristan-NK`, créez un repo nommé `Tristan-NK.github.io`

