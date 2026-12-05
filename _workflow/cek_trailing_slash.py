#!/usr/bin/env python3
"""
Cek konsistensi trailing slash pada seluruh tautan internal.

Situs ini memakai trailing slash di semua URL halaman: build memakai
format 'directory', .htaccess melakukan 301 dari /path ke /path/, dan
canonical juga berakhiran '/'. Tautan internal yang ditulis tanpa slash
menambah satu lompatan 301 sekaligus membuat isi situs tidak konsisten.

Jalankan setelah `npm run build`:

    python3 _workflow/cek_trailing_slash.py

Keluar dengan kode 1 bila ditemukan tautan yang menyalahi aturan.
"""

import glob
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DIST = os.path.join(ROOT, 'dist')

# Berkas statis tidak boleh diberi trailing slash.
FILE_EXT = re.compile(r'\.(png|jpe?g|webp|avif|gif|svg|ico|css|js|json|xml|txt|'
                      r'webmanifest|html|woff2?|ttf|otf|pdf|zip|mp4)$', re.I)

# Halaman tanpa folder: tetap memakai slash (/kontak/), jadi tidak ada kecuali root.
ATTR = re.compile(r'(?:href|src|action|content)="(/[^"#?]*)"')


def main():
    if not os.path.isdir(DIST):
        print('dist/ belum ada, jalankan npm run build dulu.')
        return 1

    masalah = {}
    total = 0

    for berkas in glob.glob(os.path.join(DIST, '**', '*.html'), recursive=True):
        isi = open(berkas, encoding='utf-8').read()
        for cocok in ATTR.finditer(isi):
            url = cocok.group(1)
            total += 1
            if url == '/' or FILE_EXT.search(url):
                continue
            if not url.endswith('/'):
                rel = os.path.relpath(berkas, DIST)
                masalah.setdefault(url, set()).add(rel)

    print(f'{total} referensi internal diperiksa di {DIST}')
    if not masalah:
        print('ok: semua tautan internal memakai trailing slash')
        return 0

    print(f'\n{len(masalah)} path ditulis tanpa trailing slash:\n')
    for url in sorted(masalah):
        halaman = ', '.join(sorted(masalah[url])[:3])
        lain = '' if len(masalah[url]) <= 3 else f' (+{len(masalah[url]) - 3} halaman)'
        print(f'  {url}   muncul di {halaman}{lain}')

    print('\nPerbaiki dengan helper di src/lib/links.ts:')
    print('  serviceHref(slug), sectorHref(slug), articleHref(id), HREF.*, atau denganPath(path)')
    return 1


if __name__ == '__main__':
    sys.exit(main())
