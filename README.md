# 🖤 THE UNSIGNED — DREADLORD MESSAGE

## Concept

Un site rituel, magique et intemporel qui révèle des messages profonds. Pas de "bonne année" banale. Pas de noms. Pas d'ego.

Les utilisateurs reçoivent un message unique, personnel, puissant. Ils peuvent le transmettre tel quel à d'autres via un lien secret.

---

## 🎨 Stack

- **HTML/CSS/JS pur** (zéro dépendance)
- **50 messages DREADLORD** intégrés
- **Animations fluides** avec micro glitch effects
- **Responsive** (mobile, tablet, desktop)

---

## 📁 Structure

```
dreadlord-message/
├── index.html      # Structure principale
├── style.css       # Design + animations
├── script.js       # Logique du site
├── messages.js     # 50+ messages DREADLORD
└── README.md       # Cette doc
```

---

## 🚀 Déploiement

### Option 1: GitHub Pages (Gratuit)

1. Crée un repo GitHub: `dreadlord-message`
2. Push les fichiers
3. Paramètres → Pages → Source: `main branch`
4. URL finale: `https://tonusername.github.io/dreadlord-message`

### Option 2: Netlify (Gratuit)

1. Va sur [netlify.com](https://netlify.com)
2. `New site from Git` ou drag & drop les fichiers
3. URL auto-générée ou domaine custom

### Option 3: Vercel (Gratuit)

1. Va sur [vercel.com](https://vercel.com)
2. Importe le repo GitHub ou crée un nouveau projet
3. Deploy automatique

### Option 4: Local Testing

```bash
# Python 3
python -m http.server 8000

# Node.js
npx http-server

# Puis ouvre: http://localhost:8000
```

---

## 💡 Comment ça marche

### Écran d'entrée
- Texte qui respire
- Bouton RECEVOIR LE MESSAGE
- Pas de distraction, juste le seuil

### Révélation
- Message s'affiche lettre par lettre
- Ligne rouge sous le texte
- Animation subtile de glitch
- Après 3.5s: panneau de transmission

### Transmission
- Bouton TRANSMETTRE TEL QUEL → génère lien avec ID
- Bouton RECEVOIR UN AUTRE MESSAGE → message aléatoire
- Lien format: `?m=27` (chaque ID = message unique)

---

## 🔧 Personnalisation

### Ajouter des messages

Ouvre `messages.js`, ajoute à l'array:

```javascript
{
    id: 51,
    text: "Ton message ici.\nSur plusieurs lignes si tu veux.\nC'est puissant."
}
```

Met à jour aussi la condition dans `script.js`:

```javascript
if (urlId && parseInt(urlId) > 0 && parseInt(urlId) <= 50) // change 50 en ton nouveau max
```

### Changer les couleurs

Ouvre `style.css`, cherche les variables:

```css
.neon-button.blue { border-color: #1e64ff; }  /* Bleu */
.neon-button.red { border-color: #ff1744; }   /* Rouge */
body { background: #000000; }                  /* Fond noir */
```

### Modifier les timings

Dans `script.js`:

```javascript
typeMessage(messageText, message.text, 20);  // 20 = vitesse (ms par lettre)
```

---

## 🎭 URLs d'exemple

- `https://dreadlord.com` → Message aléatoire
- `https://dreadlord.com?m=1` → Message #1 (toujours le même)
- `https://dreadlord.com?m=27` → Message #27
- `https://dreadlord.com?m=50` → Message #50

---

## 📱 Responsive

Le site s'adapte automatiquement:
- **Desktop**: Texte 2.5rem, animations fluides
- **Tablet**: Texte 1.8rem, boutons côte à côte
- **Mobile**: Texte 1.3rem, boutons empilés

---

## 🔐 Pas de tracking

- Zéro base de données
- Zéro cookies
- Zéro analytics
- 100% symbolique et privé

---

## 🌙 À venir

- [ ] Ajouter 50+ nouveaux messages
- [ ] Système de thème (dark/blood mode)
- [ ] Intégration Spotify (optionnel)
- [ ] Effets sonores subtils

---

## 📞 Support

C'est du code pur. Pas de bugs catastrophiques. Juste:
- Adapte les messages à ton énergie
- Teste sur mobile
- Partage le lien, pas la source

**Le message se propage. C'est tout ce qui compte.**

---

`THE UNSIGNED — 31.12.2025`
