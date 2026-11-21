export function Footer() {
  return (
    <footer className="border-t border-border py-12 text-center font-mono text-sm text-muted-foreground">
      <div className="container mx-auto flex flex-col items-center justify-center gap-4 px-4">
        {/* Links */}
        <div className="flex justify-center gap-6 mb-4">
          <a
            href="https://github.com/Mani-QA"
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-primary"
          >
            GitHub
          </a>
        </div>
        
        <p className="mb-2">Built with ♥ by ManiG</p>
        
        {/* Tech stack */}
        <p>React • TypeScript • Tailwind CSS • Cloudflare Workers</p>
      </div>
    </footer>
  );
}
