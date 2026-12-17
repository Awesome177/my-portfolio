# Jojo Beedu Aboagye — Portfolio

A responsive, one-page portfolio built with plain HTML, CSS and JavaScript. No framework or build step is required.

## 1. Preview locally

1. Extract the ZIP file.
2. Open the `jojo-portfolio` folder in VS Code.
3. Add your portrait as `images/mine.png` (or change the image path in `index.html`).
4. Open `index.html` in a browser. For a better development experience, use the VS Code Live Server extension.

## 2. Personalise the site

- **Name, hero heading and bio:** edit the text in `index.html`.
- **Hero photo:** replace `images/mine.png` with your photo. Keep the same filename, or update the `<img src>` in `index.html`.
- **Fonts:** edit `--font-main` and `--font-display` near the top of `styles.css`. The current system font stack does not need an internet connection.
- **Colours:** edit the CSS variables `--paper`, `--panel`, `--ink`, `--muted`, `--rule` and `--accent` in `styles.css`. The dark theme has its own variables immediately below.
- **Navigation:** edit the links in the `main-nav` element in `index.html`. Make sure each link points to an existing section ID.
- **Skills and projects:** edit the `skills` and `projects` arrays near the top of `script.js`.
- **Contact email:** replace `hello@example.com` in `index.html` with your real public contact email.

## 3. Deploy to Netlify (recommended — contact form is configured for it)

1. Create a GitHub repository and push this folder's contents to it.
2. Sign in at https://app.netlify.com/ and choose **Add new project → Import an existing project**.
3. Connect the GitHub repository.
4. This is a plain static site: leave the build command empty and set the publish directory to `.` (the repository root).
5. Deploy. Netlify will detect the form named `portfolio-contact`.
6. Submit one test message from the deployed site. In Netlify, open the site's **Forms** area to confirm submissions are arriving. Configure form notifications there if desired.

You can also deploy by dragging the project folder into Netlify Drop at https://app.netlify.com/drop. For reliable updates, GitHub-connected deployment is better.

## 4. Deploy to Vercel

1. Push the project to GitHub.
2. Import the repository at https://vercel.com/new.
3. Choose **Other** as the framework preset, leave the build command blank, and use `.` as the output directory.
4. Deploy.

**Important:** the contact form in this starter is wired for Netlify Forms. On Vercel, connect a form backend such as Formspree and replace the form submission code in `script.js` with the endpoint and instructions supplied by that service. The visual form validation still works, but it will not deliver messages until a backend is configured.

## 5. What the JavaScript demonstrates

- Skills generated from a JavaScript array.
- Project cards generated from a JavaScript array.
- Like buttons with counters saved in `localStorage`.
- Light/dark theme toggle saved in `localStorage`.
- Contact form browser validation and a success/error status message.

## Notes

The Like button is a local demonstration, not a shared public voting system. Counts are stored in each visitor's browser. The form's real message delivery is provided by Netlify after deployment, not by HTML alone.
