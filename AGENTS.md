# Publishing builds

This repository is Matt McDermitt's live site on GitHub Pages. Finished builds go in `preview/`, so he can open them on his phone.

When Matt finishes a build, or asks for a "mobile preview":

1. Save the build as one self-contained HTML file in `preview/`, with a new numbered name, such as `preview/GLIMMER2.html`. Films, fonts and images go inside the file.
2. Publish the HTML exactly as it is. Do not reformat, minify or "fix" it.
3. Never overwrite, rename or delete a file that is already there.
4. Change nothing outside `preview/`. Leave `preview/index.html`, `preview/builds.json` and the top-level `index.html` alone: the preview page lists new files by itself.
5. Commit straight to `main` when you can. Otherwise open a pull request into `main` and give Matt its link to merge.
6. Give Matt the link: `https://fuqyu2.github.io/mattmcdermitt/preview/FILENAME.html`. GitHub takes a few minutes to put it live.

Everything here is public. Never commit IDs, passwords, API keys or personal documents.
