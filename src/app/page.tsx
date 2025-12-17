import StoreProvider from "./StoreProvider";
import { TreeContainer } from "@/components/tree/TreeContainer";

export default function Home() {
  return (
    <StoreProvider>
      <div className="min-h-screen bg-slate-50 font-[family-name:var(--font-geist-sans)] py-8">
        <header className="max-w-4xl mx-auto mb-8 px-4 text-center">
          <h1 className="text-3xl font-bold text-slate-900 mb-2">Recursive Tree Component</h1>
          <p className="text-slate-600">Built with Next.js, Redux Toolkit, and Tailwind CSS</p>
        </header>

        <main className="px-4">
          <TreeContainer />
        </main>

        <footer className="mt-16 text-center text-slate-400 text-sm">
          <p>© 2025 Tree Component Demo</p>
        </footer>
      </div>
    </StoreProvider>
  );
}
