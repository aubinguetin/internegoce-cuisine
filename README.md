# INTER-NÉGOCES - Landing Page

Landing page professionnelle pour INTER-NÉGOCES, entreprise de services événementiels au Burkina Faso.

## 🎯 Services

- **Service Traiteur** : Repas pour tous types d'événements
- **Location de Salle** : Espaces adaptés pour événements privés et professionnels
- **Décoration Événementielle** : Décoration personnalisée et élégante

## 🚀 Installation et Utilisation

### Option 1 : Ouvrir directement
Ouvrez simplement le fichier `index.html` dans votre navigateur web.

### Option 2 : Serveur local (recommandé)
Pour un meilleur aperçu et éviter les problèmes de CORS :

```bash
# Avec Python 3
python3 -m http.server 8000

# Avec PHP
php -S localhost:8000

# Avec Node.js (si vous avez http-server installé)
npx http-server
```

Puis ouvrez votre navigateur à l'adresse : `http://localhost:8000`

## 📝 Configuration

### Numéros de téléphone et WhatsApp

**IMPORTANT** : Remplacez les numéros de téléphone dans les fichiers suivants :

1. **index.html** (2 emplacements) :
   - Remplacez `+226XXXXXXXX` par votre numéro de téléphone
   - Remplacez `226XXXXXXXX` dans le lien WhatsApp

2. **script.js** (lignes 74-75) :
   ```javascript
   const phoneNumber = '+226XXXXXXXX'; // Format : +226 XX XX XX XX
   const whatsappNumber = '226XXXXXXXX'; // Format : 226XXXXXXXX (sans le +)
   ```

### Personnalisation des couleurs

Les couleurs sont définies dans `styles.css` (lignes 5-11) :
```css
--primary-dark: #1a2c4e;
--primary-blue: #2d4a7c;
--accent-blue: #3d5a8f;
```

## 📱 Caractéristiques

✅ Design mobile-first (optimisé pour smartphones)  
✅ Navigation smooth scroll  
✅ Animations au défilement  
✅ Bouton retour en haut  
✅ Liens WhatsApp et téléphone fonctionnels  
✅ Performance optimisée  
✅ SEO friendly  
✅ Accessibilité WCAG  

## 🎨 Structure des fichiers

```
├── index.html          # Page principale
├── styles.css          # Styles CSS
├── script.js           # JavaScript
├── internegoce_logo.png # Logo de l'entreprise
└── README.md           # Documentation
```

## 🌐 Déploiement

### GitHub Pages
1. Créez un repository GitHub
2. Uploadez tous les fichiers
3. Activez GitHub Pages dans les paramètres
4. Votre site sera accessible à : `https://username.github.io/repository-name`

### Netlify (gratuit)
1. Créez un compte sur [Netlify](https://netlify.com)
2. Glissez-déposez votre dossier dans Netlify
3. Votre site est en ligne !

### Hébergement traditionnel
Uploadez tous les fichiers via FTP sur votre serveur web.

## 📞 Contact

Pour toute question concernant le site web, contactez le développeur.

## 📄 Licence

© 2025 INTER-NÉGOCES. Tous droits réservés.
