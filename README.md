# RCY Manager

A desktop and browser-based management app for an RCY unit. It includes sections for members, events, points, exams, money, blood donors, meetings and items.

Built with HTML, CSS, JavaScript and Electron, with AI assistance. Spreadsheet import uses the bundled SheetJS library (Apache-2.0).

## Try the standalone browser demo

Download **[RCY-Manager-Demo.html](https://raw.githubusercontent.com/irony-debug/rcy-demo-app-html/main/RCY-Manager-Demo.html)** and open it in Chrome or Edge. No Node.js or installation is required.

The browser demo runs locally in your browser. Its PDF export uses the browser's print dialog.

## Download the Windows desktop app

Open the **[Releases page](https://github.com/irony-debug/rcy-demo-app-html/releases)** and download `RCY-Manager.exe`. The repository's GitHub Actions workflow builds a Windows portable executable and publishes it as a release after changes are pushed to `main`.

## Run from source

Install [Node.js](https://nodejs.org/) first, then run:

```bash
npm install
npm start
```

To build the Windows portable executable on Windows:

```bash
npm run dist
```

The generated executable is placed in the `dist` folder.

## Privacy

The app is designed to keep its data on the device where it is used. Do not upload real member records, backups, donor information or other personal data to this public demo repository. Use fictional sample data when demonstrating the app.
