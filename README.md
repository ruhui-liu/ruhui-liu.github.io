# Ruhui Liu · Memory Circuits & AI Hardware

[English](https://ruhui-liu.github.io/) · [中文](https://ruhui-liu.github.io/zh.html) · [Research](https://ruhui-liu.github.io/research.html) · [Publications](https://ruhui-liu.github.io/publications.html)

This bilingual academic site is hosted on GitHub Pages. The root of the main branch contains the ready-to-serve HTML. Each project has its own English and Chinese page. The text, figures, publisher links and CVs remain available without JavaScript.

## Reading and sharing

Select the memory array, compute logic or interconnect on the homepage to follow a research question. The drawing is a conceptual plan view of a single die. The circular inset magnifies the array. It does not depict an actual chip layout or disclose a physical design.

Interactive examples illustrate [ANCHOR](https://ruhui-liu.github.io/anchor.html), [BLIN-CiM](https://ruhui-liu.github.io/blin-cim.html) and [hybrid SRAM](https://ruhui-liu.github.io/hybrid-sram.html). The examples explain the underlying ideas. Experimental conditions appear separately in each project.

Research and publication filters are reflected in the URL, so filtered lists can be shared. The [BibTeX file](https://ruhui-liu.github.io/Ruhui_Liu_Publications.bib) contains published papers only. Posters, accepted and submitted papers, work in preparation and patents are listed separately.

## Maintenance

1. Edit the public profile, projects, captions and bibliographic records in `data.js`. Match paper IDs with their corresponding projects and bibliographic records.
2. Edit the page templates, bilingual interface and demonstrations in `app.js`, the conceptual drawing in `figures.js`, and the typography, screen layouts and printing rules in `styles.css`. Maintain the stable page names in `pathOf`.
3. Run `node render.cjs` with a recent Node.js version to regenerate both languages, the sitemap, the favicon and the BibTeX file. No packages or build service are required.
4. Preview `index.html` in a browser, or run `python -m http.server 8000 --bind 127.0.0.1` from the repository root. Check both languages, search, project links and the two CVs before publishing.

Old fragment URLs such as `#project-anchor`, `#publications` and `?lang=zh` are supported. Fonts are served locally under the licenses in [assets/font-licenses.txt](assets/font-licenses.txt). There are no analytics or third-party embeds. Keep only public editions of the CV in this repository.

