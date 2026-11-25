# Grosvenor Casino · Flavour House

React Native 0.86, TypeScript, React Navigation native stack and bottom tabs. All photography is bundled from `src/assets`.

## Run

Use Node 22.11 or newer, Xcode for iOS, and JDK 17 plus Android SDK for Android.

```sh
npm install
npm start
```

In a second terminal:

```sh
npm run ios
npm run android
```

Install iOS dependencies after changing native packages:

```sh
cd ios
bundle exec pod install
```

The repository's Gemfile.lock uses Bundler 4.0.2 and needs a compatible Ruby installation. CocoaPods 1.16.2 can also run `pod install` directly.

For Android environments where Gradle cannot find Node, set `NODE_BINARY` to the absolute path returned by `command -v node`. Set `ANDROID_HOME` to your SDK directory.

## Implemented

- Four-second local WebView loading animation, branded background, three onboarding pages and persisted onboarding completion.
- Events, date/category filters, full programmes, guest counters and seat preferences.
- Collection with 28 supplied beer profiles and 35 snacks, search, style filters, sorting and empty states.
- Persistent favourites and personal tasting notes, initially empty.
- Two- or three-beer comparisons, SVG radar chart, numeric measures and computed differences. Selections start empty.
- Sixteen technique guides, including the two introductory guides from the screenshots and fourteen supplied texts.
- Visitor information, opening-hours switch, expandable FAQs and seven supplied tasting services with selectable packages.
- Validated local event/service requests, unique device references, request history, sharing and deletion.
- Native calendar editor on iOS and calendar insert intent on Android. Calendar dates use the venue's Europe/London time zone.
- AsyncStorage persistence with serialized writes and explicit failure handling.
- Scrollable layouts, safe-area handling and a single-column collection on narrow screens or with large system text.

## Content and requests

`src/data/catalog.json` contains the supplied catalogue text, not fabricated user activity. Where text and screenshots disagree, the supplied text takes precedence. Illustration-only tasting scores, match percentages, saved items and bookings from the screenshots are not preloaded.

There is no venue API or contact destination in the supplied project. Requests are saved locally for presentation at the Venue Desk; they do not reserve inventory or send messages. The app describes them as requests awaiting venue confirmation. Live reservations, seat holds, payments and remote enquiries require a venue backend.

A few food pairings name drinks outside the supplied beer catalogue. Their names remain visible without inventing profiles. The casino's full opening schedule was not supplied, so that tab directs visitors to reception.

## Structure

- `src/components`: reusable UI, artwork, request forms and SVG icons.
- `src/screens`: feature screens and detail pages.
- `src/navigation`: typed root stack and five-tab navigation.
- `src/store`: persisted user state.
- `src/data`: supplied content, venue copy and static asset references.
- `src/theme`: shared colours and styles.
- `src/utils`: date validation, references and calendar bridge.

## Checks

```sh
npx tsc --noEmit
npm test -- --runInBand
npm run lint
```

## Learning library and adaptive layouts

Open **Techniques → Explore Articles & Videos** for six English-language resources from CraftBeer.com, the Brewers Association and Cicerone. Search and combine topic/media filters. Publisher links open externally; unavailable-browser errors offer sharing the link. Videos are not downloaded or embedded.

The app uses live window dimensions and safe-area insets rather than identifying a phone model. The collection changes between one and four columns; wide layouts use two-column event, service, guide and learning grids. Compact layouts stack measures and comparison cards. Modal sheets are centred and width-limited on large displays. Resizing does not remount navigation, forms or search state. iOS launches through a UIWindowScene-backed SceneDelegate, including the scene lifecycle required by the Duo simulator runtime.

Every feature screen has a focus-aware entrance and subtle animated blue/amber background. Onboarding animates between pages. Background loops stop when their screen is unfocused or the app is inactive. Reduce Motion disables movement, including native navigation and sheet transitions.

All 49 retained PNG assets have descriptive `flavour-house-*.png` filenames with no casino wording in filenames. The two unused images, the unused starter-screen dependency and duplicate raw catalogue text fields were removed. Supplied brand text inside images was not altered. Source screens contain no comments or demo pages.
