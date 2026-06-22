# Posts — React Native Code Review Exercise

A small posts browser built with Expo. The list of posts comes from a public API
(no auth); tapping a post opens its detail view. You can search, filter to your
bookmarks, and page through results.

## Stack

- React Native + Expo (SDK 56)
- expo-router (file-based navigation)
- Zustand (bookmarks store)
- NativeWind / Tailwind for styling
- TypeScript

Data source: [DummyJSON](https://dummyjson.com/docs/posts) — `/posts`, `/posts/{id}`.

## Your task (~30 minutes)

This app works, but it has a number of bugs, anti-patterns, and questionable
choices — ranging from obvious to subtle. They touch data fetching, effects,
state, list rendering, and React Native specifics.

1. Read through the code and **identify as many issues as you can.**
2. For each one, note **where it is, why it's a problem, and how you'd fix it.**
3. **Fix the ones you can** in the time you have — **prioritize**; you are not
   expected to fix everything.

We care more about your reasoning and prioritization than the raw count. If
something looks wrong but you can justify why it's actually fine, say so.

## Running

Requires Node 20.

```bash
npm install
npx expo run:ios      # or: npx expo run:android
```

(`npx expo start` + Expo Go also works if your Expo Go matches SDK 56.)

## Where to look

```
src/app/_layout.tsx        providers + navigation
src/app/index.tsx          posts list — fetch, search, filter, pagination
src/app/post/[id].tsx      post detail — fetch + reading timer
src/components/post-row.tsx
src/components/filter-chips.tsx
src/store/bookmarks-store.ts
src/lib/format.ts
src/types.ts
```
