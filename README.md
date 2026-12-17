# Email Alert Dashboard

An Angular application for viewing operational email alerts by severity. The dashboard groups example alerts into Critical, High, Medium, and Low tiles and displays the number in each group. Clicking a tile opens an alert-detail table intended to show the selected alerts' subjects, message bodies, severity, and dates.

## Why this project?

This project is intended to help IT operations and support teams prioritize operational email alerts in one dashboard instead of reviewing each email individually.

It organizes alerts about issues such as high CPU usage, low available memory, database login failures, and integration-process errors into severity groups. The goal is to make urgent problems easier to identify and provide a place to review the alert details.

The current implementation is a frontend prototype using sample data. It demonstrates severity grouping and alert counts; it does not yet read a mailbox, classify incoming emails automatically, or connect to a live alert API.

## Current status and limitations

- The dashboard currently uses five hard-coded example alerts in `EmailAlertDashboard`, not live email or API data. Priority values map to severity as follows: 1 = Critical, 2 = High, 3 = Medium, and 4 = Low.
- The alert-detail table currently remains empty: the dashboard passes groups of alerts to the detail component, but the component filters them as if they were individual alerts. It also calculates its selection only when the component is initialized.
- `AlertService` contains separate example data and a `getAlerts()` method with a placeholder API URL. The dashboard's service call is commented out; no real alert API or email integration is configured.
- A `/alert-detail/:severity` route is declared, but the detail component does not currently read the route parameter or load alerts for that route.
- The dashboard template assumes that every severity group contains at least one alert; an empty group can cause an error.

## Technology

- Angular 20, TypeScript, and SCSS
- Angular routing and HTTP client
- Angular server rendering with an Express server; server routes are configured for prerendering
- Jasmine and Karma for unit tests

## Getting started

From this directory, install a Node.js version supported by the installed Angular packages (the current lockfile supports Node.js `^20.19.0`, `^22.12.0`, or `>=24.0.0`) and npm, then run:

```bash
npm ci
npm start
```

Open `http://localhost:4200/`. The development server reloads when source files change. The dashboard is available at `/` and `/dashboard`.

## Other commands

```bash
npm run build   # Build into dist/
npm test        # Run unit tests with Karma
npm run watch   # Rebuild on changes using the development configuration
```

After a successful build, the Express server can be started with:

```bash
npm run serve:ssr:email-alert-dashboard
```

It listens on port 4000 by default, or on the port specified by the `PORT` environment variable.

## Project structure

- `src/app/components/email-alert-dashboard/` — sample alerts, severity grouping, and dashboard tiles.
- `src/app/components/alert-detail/` — alert-detail table and selection logic.
- `src/app/services/alert-service.ts` — example data and placeholder HTTP service.
- `src/app/models/alert-model.ts` — alert data interface.
- `src/app/app-routing-module.ts` — application routes.
- `src/server.ts` and `src/app/app.routes.server.ts` — Express and server-rendering configuration.
