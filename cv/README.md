# Résumé and CV

LaTeX source for Mahdi's two CV documents, built with [Awesome-CV](https://github.com/posquit0/Awesome-CV).

| File         | Output                   | For                                                                   |
| ------------ | ------------------------ | --------------------------------------------------------------------- |
| `resume.tex` | `Mahdi-Hamed-Resume.pdf` | Canada, Australia and similar markets: no photo, no personal details  |
| `cv.tex`     | `Mahdi-Hamed-CV.pdf`     | Jordan and the Gulf: photo, relocation to KSA/UAE/Qatar, availability |

Both share everything except the header: the content lives once in `sections/`, and `header.tex` has the two header layouts. Change content in `sections/` and both documents follow.

The résumé is also the "Download résumé" file on the website: after rebuilding, copy `build/Mahdi-Hamed-Resume.pdf` to `public/Mahdi-Hamed-Resume.pdf`. Keep the facts in step with `src/data/portfolio.ts`.

## Build

Needs LuaLaTeX (TeX Live 2023 or newer, with `latex-extra`, `fonts-extra` and `pictures`) and the Source Sans 3 fonts in `fonts/` installed on the system:

```bash
mkdir -p ~/.fonts && cp cv/fonts/*.otf ~/.fonts/ && fc-cache -f
```

```bash
./cv/build.sh
```

The PDFs land in `cv/build/` (not committed).

## Notes

- `awesome-cv.cls` is the upstream class (LPPL 1.3c) with two local changes, both marked in the file: `fontawesome5` instead of `fontawesome6` (no icons are used), and the `Node` renderer instead of `HarfBuzz`, because HarfBuzz writes hyphens into the PDF text as soft hyphens, which breaks applicant tracking systems' parsing.
- `photo.jpg` is used by the Gulf CV only.
- Source Sans 3 is © Adobe, under the SIL Open Font License (`fonts/LICENSE.md`).
