import CompetitiveMap from "./CompetitiveMap";

export function App() {
  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white antialiased">
      <a
        href="#landscape-main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-white focus:px-3 focus:py-2 focus:text-neutral-900 focus:shadow-lg"
      >
        Skip to strategic landscape
      </a>

      <main id="landscape-main">
        <CompetitiveMap />
      </main>
    </div>
  );
}
