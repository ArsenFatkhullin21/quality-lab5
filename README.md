# Quality Gate — лабораторная работа №5

![Quality Gate](https://github.com/ArsenFatkhullin21/quality-lab5/actions/workflows/quality-gate.yml/badge.svg)
![Coverage](https://codecov.io/gh/ArsenFatkhullin21/quality-lab5/branch/main/graph/badge.svg)

CI/CD-пайплайн контроля качества: ESLint + Prettier → Vitest (покрытие) → Playwright (chromium, firefox, webkit) и Lighthouse CI → сводный quality gate.

Отчёты последнего прогона ветки `main`: https://arsenfatkhullin21.github.io/quality-lab5/

## Локальный запуск

```bash
npm ci
npm run lint && npx prettier --check .
npm run test:coverage
npm run build && npx playwright test
npx serve -s dist -l 3000 & npx lhci autorun
```
