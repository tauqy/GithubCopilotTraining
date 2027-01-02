# Family ToDo

A family task board built with Angular and TypeScript, using Angular's Vite-powered development server.

## Run locally

```sh
npm install
npm run dev
```

The app is available at `http://localhost:4200`. Create a production build with `npm run build`; run unit tests with `npm test`.

## How it works

- The family board shows tasks from every family member. The personal page lets the selected member open, edit, and delete their own tasks.
- Choose a family member from the header to switch the local demo identity. This is not authentication; anyone with access to this browser can change identities.
- Tasks and the selected member are stored in browser `localStorage`. Task persistence is isolated in `FamilyTaskDataService` so another storage provider can replace it.
- Reminders are saved and displayed as dates and times. They do not trigger browser notifications.
