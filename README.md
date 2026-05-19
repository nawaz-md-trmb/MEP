# Trimble Estimation MEP — Product Overview

Internal presentation website for Trimble Estimation MEP.

## Adding Product Screenshots

Place your screenshots in the `public/screens/` folder using these filenames:

| File | Screen |
|------|--------|
| `screen-1.png` | Screenshot 1 |
| `screen-2.png` | Screenshot 2 |
| `screen-3.png` | Screenshot 3 |
| `screen-4.png` | Screenshot 4 |

Then update the labels and descriptions in `components/Screens.tsx`.

## Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

## Deployment

1. Create a new GitHub repo at [github.com/new](https://github.com/new)
2. Run:
   ```bash
   cd ~/Documents/estimation-mep
   git remote set-url origin https://YOUR_TOKEN@github.com/YOUR_USERNAME/YOUR_REPO.git
   git push -u origin main
   ```
3. Go to [vercel.com](https://vercel.com) → Add New Project → import the repo → Deploy
