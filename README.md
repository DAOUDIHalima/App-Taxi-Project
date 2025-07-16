[# App Taxi

### 1. Besoins Fonctionnels & Non Fonctionnels

**1.1 Besoins Fonctionnels**

- **Pour les Clients :**
    - **Inscription/Connexion :** Via e-mail, numéro de téléphone, ou réseaux sociaux (Google).
    - **Réservation de taxi :** Saisie de la destination, affichage des chauffeurs disponibles à proximité, option écologique (supplément de 1 MAD), estimation du tarif et du temps d'arrivée.
    - **Fonctionnalités touristiques :** Suggestions de destinations touristiques avec descriptions, forfaits prépayés pour des circuits touristiques, support multilingue (arabe, français, anglais, espagnol).
    - **Paiement :** En espèces, via CMI, ou PayPal (pour les touristes).
    - **Suivi en temps réel :** Affichage de la position du chauffeur sur une carte.
    - **Évaluation :** Notation détaillée du chauffeur (ponctualité, courtoisie, propreté).
- **Pour les Chauffeurs :**
    - **Inscription/Connexion :** Vérification du permis "Grima" et des documents du véhicule.
    - **Gestion des abonnements :** Choix entre abonnement standard et VIP, paiement mensuel via l'application.
    - **Réception des demandes :** Notifications push pour les demandes dans un rayon de 5 km, priorité pour les chauffeurs VIP dans les zones à forte demande.
    - **Tableau de bord VIP :** Statistiques sur les revenus, le nombre de courses, et les zones les plus rentables, liste des zones à forte demande en temps réel.
    - **Événements locaux :** Notifications des événements à forte demande (ex.: Festival de Gnaoua).
    - **Mode hors-ligne :** Possibilité d'accepter des courses avec une connexion instable (stockage local des demandes).
    - **Évaluation :** Notation des clients pour renforcer la confiance.
- **Fonctionnalités Administratives :**
    - **Tableau de bord :** Suivi des courses, abonnements, et revenus via une interface web sécurisée.
    - **Gestion des utilisateurs :** Validation des chauffeurs, support client via e-mail.
    - **Rapports :** Analyse des zones à forte demande, impact carbone, satisfaction des utilisateurs.

**1.2 Besoins Non Fonctionnels**

- **Performance :** Temps de réponse inférieur à 2 secondes pour les demandes de courses.
- **Scalabilité :** Capacité à gérer 10 000 utilisateurs simultanés dans les grandes villes.
- **Sécurité :** Chiffrement des données (HTTPS, JWT pour l'authentification), conformité RGPD.
- **Accessibilité :** Application optimisée pour les smartphones d'entrée de gamme (ex.: 2 Go de RAM) et les connexions instables.
- **Langues :** Arabe, français, anglais, espagnol.
- **Compatibilité :** iOS 12+ et Android 8+.

### 2. Architecture et Modules de l'Application

L'architecture de l'application sera de type client-serveur, avec une API REST pour la communication entre le frontend mobile et le backend.

**2.1 Architecture Générale**

- **Clients Mobiles :** Applications iOS et Android (React Native).
- **Backend (API) :** Node.js avec Express.
- **Base de Données :** MongoDB.
- **Communication en temps réel :** Socket.IO.
- **Géolocalisation :** API de géolocalisation native et OpenStreetMap.
- **Paiement :** Intégrations avec des passerelles de paiement.
- **Notifications Push :** Firebase Cloud Messaging.
- **Hébergement :** AWS.

**2.2 Modules Clés**

- **Module d'Authentification et de Gestion des Utilisateurs :** Gère l'inscription, la connexion, les profils clients et chauffeurs, et la validation des documents chauffeurs.
- **Module de Réservation de Courses :** Gère la création, la recherche, l'acceptation et le suivi des courses.
- **Module de Géolocalisation :** Gère la position des clients et chauffeurs, le calcul des itinéraires et des distances.
- **Module de Paiement :** Gère les transactions en espèces et numériques, la commission et les abonnements.
- **Module de Notifications :** Gère les notifications en temps réel (Socket.IO) et les notifications push (FCM).
- **Module d'Abonnements :** Gère les différents types d'abonnements (Standard, VIP) et leurs fonctionnalités associées.
- **Module Touristique :** Gère les suggestions de destinations, les forfaits et le support multilingue.
- **Module Écologique :** Gère l'option de supplément carbone et la collaboration avec les ONG.
- **Module d'Évaluation :** Gère les notations des chauffeurs par les clients et vice-versa.
- **Module Administratif :** Interface web pour la gestion des utilisateurs, le suivi des courses et la génération de rapports.

### 3.](https://www.figma.com/design/d6efSZnpmppyYGiqjYxeN1/Untitled?node-id=0-1&t=xqp3VLNr39qsOD1P-1)
