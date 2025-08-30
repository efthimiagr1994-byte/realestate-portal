# Portal Ακινήτων — Next.js + Tailwind (MVP τύπου Spitogatos)

## Τοπική εκτέλεση
```bash
npm install
npm run dev
# άνοιξε http://localhost:3000
```

## Deploy στο Vercel
1. Πέρασε το project σε GitHub (ή ανέβασε zip).
2. Στο vercel.com: New Project → Import → Framework: Next.js → Deploy.
3. ( προαιρετικό ) Settings → Domains → πρόσθεσε το domain σου.

## Σημειώσεις
- Τα listings είναι demo (`sampleListings`) στο `components/RealEstateMVP.tsx`.
- Για δυναμικά δεδομένα: συνέδεσε Supabase/Firebase και κάνε fetch στον server (Next.js).
