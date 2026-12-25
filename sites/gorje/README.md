# Župnija Gorje

This private preview reads Slovenian copy from `src/content.ts`. The platform provides access control, engagement tracking and the shared order block. There is no CMS sync.

On a fresh checkout run `python3 prepare_assets.py` with Pillow installed before building. The script retrieves the private preview images and creates the three archived bulletin PDFs from the parish scans. See [credits](research/assets/LICENSE.md). Keep the resulting assets out of public Git. Include them in the protected deployment. Configure the project environment following .env.example. Never set the development bypass in Vercel.
