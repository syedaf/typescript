# typescript

Next.js 16+ project with **Zero-Tolerance** strict linting and type-checking.

## 🚀 Strict Quality Commands

Run these to maintain commercial-grade code quality:

| Command | Action | Description |
| :--- | :--- | :--- |
| `npm run lint` | **Scan** | Runs the Next.js framework linter. |
| `npm run lint:fix` | **Auto-Fix** | Cleans up Stylistic and Logic issues automatically. |
| `npm run typecheck` | **Deep Scan** | Full TypeScript compiler check (No Emit). |
| `npm run test:lint` | **Stress Test** | Runs the Vitest "Kitchen Sink" configuration test. |

## 🛡️ Architecture
- **Framework**: Next.js App Router (using `src/` directory).
- **Compiler**: React Compiler enabled.
- **Formatting**: ESLint Stylistic (Silent Fix-on-Save).
- **Type Safety**: strictTypeChecked + explicit typedefs.