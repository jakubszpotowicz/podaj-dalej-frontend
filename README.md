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
- Storybook
- Playwright
- Fontsource (Inter)
- CSS Custom Properties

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

### 3. Instalacja przeglądarki do testów

```bash
npx playwright install chromium
```

### 4. Uruchomienie aplikacji

```bash
npm run dev
```

Aplikacja domyślnie dostępna jest pod adresem:
http://localhost:5173

## Dostępne komendy

| Komenda                   | Opis                                      |
| ------------------------- | ----------------------------------------- |
| `npm run dev`             | Uruchomienie serwera deweloperskiego      |
| `npm run build`           | Budowanie wersji produkcyjnej             |
| `npm run preview`         | Podgląd wersji produkcyjnej               |
| `npm run lint`            | Sprawdzenie kodu przez ESLint             |
| `npm run format`          | Formatowanie kodu przez Prettier          |
| `npm run format:check`    | Sprawdzenie formatowania kodu             |
| `npm run test`            | Uruchomienie testów w trybie obserwowania |
| `npm run test:run`        | Jednorazowe uruchomienie testów           |
| `npm run storybook`       | Uruchomienie Storybooka                   |
| `npm run build-storybook` | Budowanie statycznej wersji Storybooka    |

## Planowana struktura katalogów

```text
.storybook/
├── main.ts
└── preview.tsx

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
├── stories/
│   └── design-system/
│       ├── BorderRadius.stories.tsx
│       ├── Colors.stories.tsx
│       ├── Spacing.stories.tsx
│       └── Typography.stories.tsx
├── styles/
│   ├── global.css
│   └── tokens.css
├── test/
├── types/
├── utils/
├── App.tsx
├── App.test.tsx
└── main.tsx
```

### Przeznaczenie katalogów

- `.storybook` – konfiguracja Storybooka.
- `app` – konfiguracja aplikacji i routing.
- `assets` – grafiki, ikony i pozostałe zasoby.
- `components/ui` – współdzielone komponenty interfejsu.
- `components/layout` – komponenty układu aplikacji.
- `features` – moduły funkcjonalne.
- `hooks` – współdzielone hooki React.
- `pages` – widoki aplikacji.
- `services` – komunikacja z backendem.
- `stories/design-system` – dokumentacja wizualna tokenów.
- `styles` – style globalne i tokeny Design Systemu.
- `test` – konfiguracja środowiska testowego.
- `types` – współdzielone typy TypeScript.
- `utils` – funkcje pomocnicze.

Struktura będzie rozwijana w trakcie implementacji.

## Design System

Design System został przygotowany na podstawie projektu
interfejsu w programie Figma.

Tokeny zostały przeniesione do kodu w postaci zmiennych CSS,
co umożliwia zachowanie spójności wizualnej aplikacji.

### Tokeny projektowe

Plik `src/styles/tokens.css` zawiera:

- kolory marki,
- kolory tekstów,
- kolory powierzchni i tła,
- kolory obramowań,
- kolory semantyczne,
- kolory sposobów udostępniania przedmiotów,
- typografię,
- odstępy (spacing),
- zaokrąglenia (border radius),
- wartości breakpointów.

Tokeny cieni zostaną uzupełnione po ich zdefiniowaniu
w projekcie Figma.

### Style globalne

Plik `src/styles/global.css` odpowiada za:

- import czcionki Inter,
- import tokenów projektowych,
- podstawowy reset CSS,
- domyślne kolory tekstu i tła,
- globalną typografię,
- responsywne style nagłówków,
- podstawowe style elementów formularzy,
- widoczny stan focus dla nawigacji klawiaturą.

Style globalne są importowane w pliku `src/main.tsx`
oraz w konfiguracji Storybooka.

### Korzystanie z tokenów

Podczas implementacji komponentów należy korzystać
ze zdefiniowanych zmiennych CSS zamiast bezpośrednio
wpisywać wartości kolorów, odstępów i zaokrągleń.

Przykład:

```css
.example {
  background-color: var(--color-surface-primary);
  color: var(--color-text-primary);
  padding: var(--spacing-16);
  border-radius: var(--radius-medium);
}
```

Nowe tokeny powinny być uzgadniane z projektem Figma.

### Responsywność

Interfejs rozwijany jest zgodnie z podejściem mobile-first.

| Urządzenie | Minimalna szerokość |
| ---------- | ------------------- |
| Mobile     | 360 px              |
| Tablet     | 768 px              |
| Desktop    | 1280 px             |

Na urządzeniach mobilnych i tabletach wykorzystywana jest
typografia mobilna. Od szerokości 1280 px stosowana jest
typografia desktopowa.

## Storybook

Storybook służy do niezależnego tworzenia, dokumentowania,
prezentowania i testowania komponentów interfejsu.

### Uruchomienie

```bash
npm run storybook
```

Storybook dostępny jest pod adresem:
http://localhost:6006

### Dokumentacja Design Systemu

Sekcja `Design System` zawiera:

| Sekcja        | Zawartość           |
| ------------- | ------------------- |
| Colors        | Paleta kolorów      |
| Typography    | Style typograficzne |
| Spacing       | Skala odstępów      |
| Border Radius | Skala zaokrągleń    |

Prezentowane wartości pobierane są ze zmiennych CSS,
dzięki czemu dokumentacja korzysta z tych samych tokenów
co aplikacja.

### Responsywność w Storybooku

Skonfigurowano trzy rozmiary viewportów:

- Mobile – 360 px,
- Tablet – 768 px,
- Desktop – 1280 px.

### Dostępność

Storybook wykorzystuje dodatek Accessibility (a11y),
wspomagający wykrywanie problemów z dostępnością
komponentów interfejsu.

### Budowanie Storybooka

```bash
npm run build-storybook
```

Statyczna wersja dokumentacji generowana jest
w katalogu `storybook-static/`.

## Routing

Planowane ścieżki aplikacji:

| Ścieżka      | Widok                |
| ------------ | -------------------- |
| `/`          | Strona główna        |
| `/login`     | Logowanie            |
| `/register`  | Rejestracja          |
| `/items/:id` | Szczegóły ogłoszenia |
| `/items/new` | Dodawanie ogłoszenia |
| `*`          | Strona błędu 404     |

## Testy

Projekt wykorzystuje dwa środowiska testowe:

### Testy standardowe

- Vitest
- React Testing Library
- jsdom

Przeznaczone do testowania komponentów i logiki frontendu.

### Testy Storybooka

- Vitest
- Storybook Vitest Addon
- Playwright
- Chromium

Przeznaczone do testowania stories w rzeczywistym
środowisku przeglądarkowym.

Wszystkie skonfigurowane testy można uruchomić poleceniem:

```bash
npm run test:run
```

## Kontrola jakości

Przed zatwierdzeniem zmian zalecane jest wykonanie:

```bash
npm run lint
npm run format:check
npm run test:run
npm run build
npm run build-storybook
```

## Projekt interfejsu

[Figma – Podaj Dalej](https://www.figma.com/design/gENUHMEKHmQbvU126IRFAL/Podaj-Dalej?node-id=0-1&t=Yrza0fCKExzWRAJC-1)

## Backend

[Repozytorium backendu](https://github.com/jakubszpotowicz/podaj-dalej-backend)

## Dokumentacja projektu

[Repozytorium dokumentacji](https://github.com/jakubszpotowicz/podaj-dalej-documentation)
