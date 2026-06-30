# 🌳 Arbre de Compétences — Jungle

Ta console de progression perso pour apprendre à produire de la **Jungle** sur FL Studio.
Le guide gamifié devient un *skill-tree* interactif : tu débloques les niveaux en battant
leur Boss, ta progression est sauvegardée dans le navigateur.

## Lancer en local

Prérequis : [Node.js](https://nodejs.org) (≥ 20).

```bash
npm install      # installe les dépendances (une seule fois)
npm run dev      # démarre le serveur de dev → ouvre l'URL affichée (http://localhost:5173)
```

## Build de production

```bash
npm run build    # génère le site statique dans dist/
npm run preview  # prévisualise le build localement
```

## Déploiement

Le dossier `dist/` est 100 % statique, déployable sans configuration :

- **Vercel / Netlify** : importe le repo, commande de build `npm run build`, dossier `dist`.
- **GitHub Pages** : déploie le contenu de `dist/` (le `base: './'` dans `vite.config.ts`
  gère déjà les sous-chemins type `user.github.io/repo/`).

## Modifier le contenu du guide

Tout le contenu vit dans **`src/data/levels.json`** (les composants ne codent rien en dur).
Pour ajouter/éditer un niveau, modifie ce fichier — le site se met à jour automatiquement.

- `meta` : titre, prologue (les 4 lois), annexe plugins.
- `levels[]` : un objet par nœud (`concept`, `lore` en Markdown, `listening`, `mainQuest`,
  `inventory`, `pitfalls`, `bossFight`). Le nœud final New Game+ a `isFinalNode: true` et pas de `bossFight`.
- `pitfalls[]` : les galères récurrentes de débutants (repérées sur Reddit r/DnB / r/jungle,
  Dogs on Acid, KVR, Gearspace, tutos YouTube) + leur parade FL Studio. Affichées dans la
  section « 🆘 Tu bloques ? » de chaque niveau pour lisser la courbe d'apprentissage.

L'**état** de chaque niveau (verrouillé / courant / terminé) n'est jamais stocké dans ce
fichier : il est dérivé de ta progression. `levels.json` reste donc purement du contenu.

## Comment marche la progression

- Au premier lancement, seul le **Niveau 0** est débloqué (« Objectif actuel »).
- Tu valides un niveau via **« ⚔️ J'ai battu le Boss »** → il passe en *terminé* et débloque le suivant.
- Progression **strictement linéaire** : impossible de sauter un niveau.
- **New Game+** se débloque une fois le Niveau 6 terminé.
- La progression (niveaux terminés, notes, morceaux cochés) est sauvegardée dans
  `localStorage` sous la clé `jungle-skilltree:progress` (versionnée pour les évolutions futures).
- Réglages (⚙️) : activer le **son de victoire** (désactivé par défaut) et **réinitialiser** la progression.

## Stack

React 19 · Vite · TypeScript · Tailwind CSS v4 · `marked` (rendu Markdown) ·
`canvas-confetti` (feedback de victoire). Aucun backend.

## Structure

```
src/
├─ data/levels.json        # ← le contenu (à éditer pour changer le guide)
├─ types.ts                # types partagés
├─ lib/                    # logique pure : progression, markdown, victoire
├─ hooks/useProgress.tsx   # état global + persistance localStorage
└─ components/             # arbre, panneau détail, barre, réglages…
```
