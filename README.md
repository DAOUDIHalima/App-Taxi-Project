
````markdown
# 🚕 App Taxi - Votre Compagnon de Voyage Urbain

Bienvenue sur le dépôt GitHub de **App Taxi**, une application de réservation de taxis innovante conçue pour simplifier vos déplacements urbains au **Maroc** et enrichir votre expérience touristique.  
Que vous soyez un résident local ou un visiteur, App Taxi vous connecte rapidement et efficacement aux chauffeurs disponibles, tout en offrant des fonctionnalités uniques pour explorer le pays.

---

## 🌟 Présentation

**App Taxi** vise à révolutionner la mobilité urbaine en offrant une solution complète pour les **clients**, **chauffeurs**, et **administrateurs** :

- Géolocalisation en temps réel  
- Paiement flexible  
- Module touristique dédié  

---

## 🎨 Design UI/UX (Figma)

📎 [Lien Figma du Design – App Taxi UI/UX Design](https://www.figma.com/design/d6efSZnpmppyYGiqjYxeN1/Untitled?node-id=0-1&t=xqp3VLNr39qsOD1P-1)  
*Ce lien est la référence principale pour l’implémentation visuelle et interactive de l’application.*

---

## ✨ Fonctionnalités Clés

### Pour les Clients 👤

- **Inscription/Connexion Facile** : Email, téléphone, Google ou réseaux sociaux  
- **Réservation Intuitive** : Estimation de tarif et temps d'arrivée  
- **Option Écologique** : Supplément de 1 MAD pour l’environnement  
- **Fonctionnalités Touristiques** :  
  - Suggestions de destinations  
  - Circuits personnalisés  
  - Support multilingue : 🇲🇦 🇫🇷 🇬🇧 🇪🇸  
- **Paiement Flexible** : Cash, CMI, PayPal  
- **Suivi en Temps Réel** : Carte interactive  
- **Évaluation Détaillée** : Ponctualité, courtoisie, propreté  

### Pour les Chauffeurs 👨‍✈️

- **Inscription Sécurisée** : Vérification Grima + véhicule  
- **Abonnements Standard/VIP**  
- **Demandes Optimisées** : Notification push (5 km)  
- **Tableau de Bord VIP** : Revenus, courses, zones rentables  
- **Événements Locaux** : Infos trafic & festivals  
- **Mode Hors-Ligne** : Stockage local  
- **Évaluation des Clients**

### Pour les Administrateurs ⚙️

- **Dashboard Sécurisé**  
- **Gestion des Utilisateurs & Support**  
- **Rapports Analytiques** : Demandes, CO2, satisfaction  

---

## 🚀 Technologies Utilisées

| Composant         | Technologie                |
|-------------------|----------------------------|
| Frontend Mobile   | React Native               |
| Backend API       | Node.js + Express.js       |
| Base de Données   | MongoDB                    |
| Temps Réel        | Socket.IO                  |
| Géolocalisation   | APIs natives, OpenStreetMap|
| Paiement          | CMI, PayPal                |
| Notifications     | Firebase Cloud Messaging   |
| Hébergement       | AWS                        |

### Modules Clés

- Authentification & Utilisateurs  
- Réservation  
- Géolocalisation  
- Paiement  
- Notifications  
- Abonnements  
- Tourisme  
- Écologie  
- Évaluation  
- Administration  

---

## 🔒 Besoins Non Fonctionnels

- **Performance** : Réponse < 2 sec  
- **Scalabilité** : Jusqu'à 10 000 utilisateurs simultanés  
- **Sécurité** : HTTPS, JWT, RGPD  
- **Accessibilité** : 2 Go RAM, réseau instable  
- **Langues** : Arabe, Français, Anglais, Espagnol  
- **Compatibilité** : iOS 12+, Android 8+

---

## 🛠️ Installation et Démarrage Local

### Prérequis

- Node.js v14+
- MongoDB local/cloud
- Compte AWS (optionnel)
- Compte Firebase
- React Native CLI

### 1. Cloner le Dépôt

```bash
git clone https://github.com/DAOUDIHalima/app-taxi.git
cd app-taxi
````

### 2. Backend

```bash
cd taxi-app-backend
npm install
npm start
```

### 3. Application Mobile (Client & Chauffeur)

```bash
cd ..
cd taxi-app-frontend
npm install
```

* Modifier les URLs backend dans `config.js`

#### iOS

```bash
npx pod-install
npx react-native run-ios
```

#### Android

```bash
npx react-native run-android
```

---

## 🤝 Contribution

Nous accueillons toutes les contributions !
Merci de suivre les étapes :

1. **Fork** le dépôt
2. **Branche** : `git checkout -b feature/NomFonctionnalite`
3. **Commit** : `git commit -m 'Ajout de ...'`
4. **Push** : `git push origin feature/NomFonctionnalite`
5. **Pull Request** 🚀

---

## 📄 Licence

Ce projet est sous licence **MIT**. Voir le fichier `LICENSE` pour plus de détails.

---

## 📞 Contact

📧 [support@apptaxi.com](mailto:support@apptaxi.com)

---

**App Taxi – Votre chemin, notre destination.**

