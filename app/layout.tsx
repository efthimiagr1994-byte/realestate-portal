export const metadata = {
  title: "Portal Ακινήτων — MVP",
  description: "MVP τύπου Spitogatos με Next.js + Tailwind",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="el">
      <body className="min-h-screen bg-slate-950 text-slate-100 selection:bg-indigo-500/30">
        {children}
      </body>
    </html>
  );
}
