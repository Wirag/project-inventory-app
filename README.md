# Project Inventory App

Ez a Vue 3 + Vite + TypeScript alapú alkalmazás projektkezelési nyilvántartást tartalmaz. A felhasználók új projekteket vehetnek fel, szerkeszthetik őket, kereshetnek közöttük, és a projektek lokálisan, böngészőben tárolódnak.

## Főbb funkciók

- új projekt hozzáadása
- projekt szerkesztése modalban
- projekt törlése
- keresés név alapján
- LocalStorage-alapú mentés
- Pinia store használata az állapotkezeléshez
- Bootstrap alapú reszponzív felület

## Technológiák

- Vue 3
- Vite
- TypeScript
- Pinia
- Vue Router
- Bootstrap
- Vitest + Vue Test Utils

## Projekt struktúra

```text
src/
  components/        # újrafelhasználható Vue komponensek
  composables/       # közös logika (szűrés, toast, validáció)
  router/            # router konfiguráció
  service/           # LocalStorage alapú adatkezelés
  stores/            # Pinia store-ok
  utils/             # segédfüggvények
  __tests__/         # unit tesztek
  App.vue            # alkalmazás fő komponense
  main.ts            # belépési pont
```

## Telepítés

```sh
npm install
```

## Fejlesztés indítása

```sh
npm run dev
```

## Build

```sh
npm run build
```

## Tesztek futtatása

```sh
npm run test:unit
```

## Lint

```sh
npm run lint
```

## Adatmentés

A projektek a böngésző LocalStorage-jában kerülnek tárolásra, ezért az adatok a böngésző újratöltése után is megmaradnak.
