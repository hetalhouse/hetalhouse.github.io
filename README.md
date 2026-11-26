# hetalhouse.github.io

Promotional site for the public hetalhouse projects: [cathode](https://github.com/hetalhouse/cathode), [fiddle](https://github.com/hetalhouse/fiddle) and [vadli](https://github.com/hetalhouse/vadli).

Plain static HTML/CSS, no build step. Preview with `python3 -m http.server` and open http://localhost:8000.

Deploy: push to a public repo named `hetalhouse.github.io` in the `hetalhouse` org (Settings → Pages → deploy from `main`).

Adding a project: copy a `<article class="card">` block in `index.html` and drop media into `assets/`. Only list public repos.
