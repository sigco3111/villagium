#!/bin/bash
# build and copy to docs/ for GitHub Pages (main /docs)
set -e
npx vite build
rm -rf docs && cp -r dist docs && touch docs/.nojekyll
