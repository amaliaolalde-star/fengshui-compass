# El Taller del Espacio — Content Pack

## What this is
This folder contains the text content (cards) for the app in Spanish and English.

## Files
- 01_textos/cards.es.ts — Spanish cards (0–15)
- 01_textos/cards.en.ts — English cards (0–15)
- 02_uiux/uiux.md — UI/UX notes (screens, flow, components)

## Data model (SpaceCard)
Each card is a SpaceCard object with:
- id: unique string (must match across ES/EN)
- number: order number (0–15)
- title, subtitle
- threeSimpleIdeasTitle, threeSimpleIdeas[]
- highlightLineTitle, highlightLine
- todayTitle, todaySteps[]
- iconName, accentColor, category

## Rules
- id must be UNIQUE (no duplicates)
- number must be UNIQUE (0–15)
- ES and EN must contain the same set of ids and numbers

## App flow (Phase 1)
Home → Map/Path → Card Detail → Next → … → Card 15 → “Go to Phase 2”
