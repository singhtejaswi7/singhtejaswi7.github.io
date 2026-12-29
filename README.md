# Tejaswi Singh portfolio

A plain HTML, CSS and JavaScript website. There is nothing to install or build.

| To change | Edit |
| --- | --- |
| Any wording, job, project or tool | `index.html` (each section starts with a comment such as `EXPERIENCE`) |
| Colours | The first lines of `styles.css` |
| Link preview picture | Replace `preview.png` (1200 x 630) |

## Update the site from a browser

1. Open the file in this repository on GitHub and click the pencil icon.
2. Make the change and click **Commit changes**.
3. The live site updates in a minute or two.

## Add a job

Copy a whole `<article class="job">` block, paste it above the others and change the text and its `id`. Add a link in the `span` bar, where `--m` is the number of months.

## Add a case study

Copy a whole `<article class="case">` block and give it a new `id`. Tab ids such as `d1` and `dp1` must be unique. Add a link in the `jump` list. The address `/#your-id` opens it directly.

## Use a custom domain

1. Buy a domain, then enter it in this repository under **Settings > Pages > Custom domain**.
2. Add the DNS records GitHub shows you at your domain provider.
3. Replace `singhtejaswi7.github.io` in `index.html`, `robots.txt` and `sitemap.xml`.

## Receive form messages directly

The contact form opens the visitor's email app. To receive messages without that, create a form at a service such as Formspree, set the form's `action` and `method="post"` to the address it gives you, and remove the form's `submit` handler in `script.js`.
