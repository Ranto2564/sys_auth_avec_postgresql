# Kit de démarrage Next.js + Better Auth + Prisma

🚀 Un kit de démarrage pour créer des applications web modernes avec **Next.js 16**, **Better Auth**, **Prisma** et **shadcn/ui**.

🔗 **[Portfolio](https://portfolioranto.vercel.app/)**

## 📌 Fonctionnalités

- ✅ **Next.js 16** avec App Router
- ✅ **Better Auth** pour l&apos;authentification
- ✅ **Prisma** pour la gestion de la base de données (moteur Rust-Free)
- ✅ **shadcn/ui** pour les composants UI
- ✅ **Tableau de bord** pour les utilisateurs authentifiés
- ✅ Prise en charge de TypeScript

## 🆕 Mises à jour récentes

- **Prisma 7** : mise à jour vers la version `^7.1.0`.
- **Tailwind CSS v4** : utilisation de Tailwind CSS v4.

## 📦 Installation

1. Clonez le dépôt :
   ```sh
   git clone https://github.com/Ranto2564/sys_auth_avec_postgresql
   cd sys_auth_avec_postgresql
   ```
2. Installez les dépendances :
   ```sh
   npm install
   ```
3. Configurez les variables d&apos;environnement :

   ```sh
   cp .env.example .env
   ```

   Renseignez les valeurs nécessaires dans le fichier `.env`.

4. Configurez la base de données :

   ```sh
   npx prisma migrate dev
   ```

5. Démarrez le serveur de développement :
   ```sh
   npm run dev
   ```

## 🚀 Utilisation

- Exécutez `npm run dev` pour démarrer le serveur de développement.
- Utilisez `npx prisma studio` pour gérer visuellement la base de données.
- Personnalisez l&apos;authentification avec les paramètres de Better Auth.

## 🛠️ Stack technique

- **Next.js 16** - Framework React
- **Better Auth** - Authentification
- **Prisma** - ORM de base de données (v7)
- **Tailwind CSS 4** - Framework CSS utilitaire
- **shadcn/ui** - Composants UI
- **TypeScript** - Typage statique

---

Créé avec ❤️ par [Ranto Heritina](https://github.com/Ranto2564)
