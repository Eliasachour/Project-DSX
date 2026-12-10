#!/usr/bin/env python3
"""Construit dist/ : un site statique prêt à héberger (GitHub Pages, Netlify, Cloudflare Pages, nginx…).

  src/index.html      gabarit, avec des <!-- @include partials/x.html -->
  src/partials/*.html morceaux de balisage
  src/css/*.css       styles (ordre de chargement dans index.html)
  src/js/*.js         scripts classiques, partagent la portée globale (ordre dans index.html)
  public/             fichiers servis tels quels (core WebAssembly, démo)
"""
import pathlib, re, shutil, sys
root = pathlib.Path(__file__).parent
src, pub, dist = root / "src", root / "public", root / "dist"

def include(text, base):
    def sub(m):
        return include((base / m.group(1)).read_text(encoding="utf-8"), base)
    return re.sub(r"<!--\s*@include\s+(\S+)\s*-->", sub, text)

def main():
    shutil.rmtree(dist, ignore_errors=True)
    dist.mkdir(parents=True)
    page = include((src / "index.html").read_text(encoding="utf-8"), src)
    head = ('<!doctype html>\n<html lang="fr">\n<head>\n<meta charset="utf-8">\n'
            '<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">\n'
            '<style>:root{color-scheme:light}html,body{margin:0}</style>\n</head>\n<body>\n')
    (dist / "index.html").write_text(head + page + "\n</body>\n</html>\n", encoding="utf-8")
    for d in ("css", "js"):
        shutil.copytree(src / d, dist / d)
    shutil.copytree(pub, dist, dirs_exist_ok=True)
    (dist / ".nojekyll").write_text("")
    print("OK ->", dist)

if __name__ == "__main__":
    main()
