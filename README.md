# Podaj Dalej — Frontend

Frontend platformy umożliwiającej oddawanie, wymianę
i wypożyczanie przedmiotów między użytkownikami.

## Technologie

- React
- TypeScript
- Vite
- React Router
- ESLint
- Prettier
- Vitest
- React Testing Library

## Wymagania środowiskowe

- Node.js 24.x
- npm 11.x
- Git

## Instalacja i uruchomienie

### 1. Sklonowanie repozytorium

```bash
git clone https://github.com/jakubszpotowicz/podaj-dalej-frontend.git
cd podaj-dalej-frontend
```

### 2. Instalacja zależności

```bash
npm ci
```

### 3. Uruchomienie aplikacji

```bash
npm run dev
```

Aplikacja domyślnie dostępna jest pod adresem:
http://localhost:5173

## Dostępne komendy

| Komenda                | Opis                                      |
| ---------------------- | ----------------------------------------- |
| `npm run dev`          | Uruchomienie serwera deweloperskiego      |
| `npm run build`        | Budowanie wersji produkcyjnej             |
| `npm run preview`      | Podgląd wersji produkcyjnej               |
| `npm run lint`         | Sprawdzenie kodu przez ESLint             |
| `npm run format`       | Formatowanie kodu przez Prettier          |
| `npm run format:check` | Sprawdzenie formatowania kodu             |
| `npm run test`         | Uruchomienie testów w trybie obserwowania |
| `npm run test:run`     | Jednorazowe uruchomienie testów           |

## Planowana struktura katalogów

```text
src/
├── app/
│   └── router/
├── assets/
├── components/
│   ├── ui/
│   └── layout/
├── features/
├── hooks/
├── pages/
├── services/
├── styles/
├── test/
├── types/
├── utils/
├── App.tsx
├── App.test.tsx
├── index.css
└── main.tsx
```

### Przeznaczenie katalogów

- `app` – konfiguracja aplikacji i routing.
- `assets` – grafiki, ikony i pozostałe zasoby.
- `components/ui` – współdzielone komponenty interfejsu.
- `components/layout` – komponenty układu aplikacji.
- `features` – moduły funkcjonalne.
- `hooks` – współdzielone hooki React.
- `pages` – widoki aplikacji.
- `services` – komunikacja z backendem.
- `styles` – style globalne i tokeny Design Systemu.
- `test` – konfiguracja środowiska testowego.
- `types` – współdzielone typy TypeScript.
- `utils` – funkcje pomocnicze.

Struktura będzie rozwijana w trakcie implementacji.

## Routing

| Ścieżka      | Widok                |
| ------------ | -------------------- |
| `/`          | Strona główna        |
| `/login`     | Logowanie            |
| `/register`  | Rejestracja          |
| `/items/:id` | Szczegóły ogłoszenia |
| `/items/new` | Dodawanie ogłoszenia |
| `*`          | Strona błędu 404     |

## Testy

Projekt wykorzystuje Vitest oraz React Testing Library
do testowania komponentów i logiki frontendu.

Testy można uruchomić poleceniem:

```bash
npm run test:run
```

## Projekt interfejsu

[Figma – Podaj Dalej](https://www.figma.com/design/gENUHMEKHmQbvU126IRFAL/Podaj-Dalej?node-id=0-1&t=Yrza0fCKExzWRAJC-1)

## Backend

[Repozytorium backendu](https://github.com/jakubszpotowicz/podaj-dalej-backend)

## Dokumentacja projektu

[Repozytorium dokumentacji](https://github.com/jakubszpotowicz/podaj-dalej-documentation)
