import Link from "next/link";
import { Shield, ExternalLink, Globe } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-[#1e2d47] bg-[#0D1220]">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-[#6D4AFF] to-[#00D4FF]">
                <Shield className="h-5 w-5 text-white" />
              </div>
              <span className="font-heading text-lg font-bold text-white">
                MLBB Counter Intelligence
              </span>
            </div>
            <p className="text-sm text-[#8899BB] max-w-xs">
              Master every matchup. The ultimate Mobile Legends companion for
              heroes, builds, counters, and item strategies.
            </p>
            <div className="flex gap-3 mt-4">
              <a
                href="https://github.com"
                className="p-2 rounded-lg bg-white/5 text-[#8899BB] hover:text-white hover:bg-white/10 transition-colors"
                aria-label="GitHub"
                target="_blank"
                rel="noopener noreferrer"
              >
                <ExternalLink className="h-4 w-4" />
              </a>
              <a
                href="https://twitter.com"
                className="p-2 rounded-lg bg-white/5 text-[#8899BB] hover:text-white hover:bg-white/10 transition-colors"
                aria-label="Twitter"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Globe className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="text-sm font-semibold text-white mb-4">Navigate</h3>
            <ul className="space-y-2">
              {[
                { href: "/heroes", label: "Heroes" },
                { href: "/items", label: "Items" },
                { href: "/counter", label: "Counter Finder" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-[#8899BB] hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Data */}
          <div>
            <h3 className="text-sm font-semibold text-white mb-4">
              Data Source
            </h3>
            <ul className="space-y-2">
              <li>
                <a
                  href="https://github.com/p3hndrx/MLBB-API"
                  className="text-sm text-[#8899BB] hover:text-white transition-colors"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  MLBB-API (p3hndrx)
                </a>
              </li>
              <li>
                <span className="text-sm text-[#8899BB]">Community Data</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-[#1e2d47] pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-[#4a5a7a]">
            © {new Date().getFullYear()} MLBB Counter Intelligence. Not
            affiliated with Moonton.
          </p>
          <p className="text-xs text-[#4a5a7a]">
            Mobile Legends: Bang Bang™ is a trademark of Moonton Technology Co.,
            Ltd.
          </p>
        </div>
      </div>
    </footer>
  );
}
