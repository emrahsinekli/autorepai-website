import { Link } from "@/i18n/routing";
import Image from "next/image";

export function Logo({ withText = true }: { withText?: boolean }) {
  return (
    <Link href="/" className="flex items-center gap-2.5 group">
      <Image
        src="/logo.svg"
        alt="AISiteVolt"
        width={36}
        height={36}
        priority
        className="w-9 h-9 rounded-xl shadow-md shadow-brand-500/30 group-hover:shadow-brand-500/50 transition"
      />
      {withText && (
        <div className="flex flex-col leading-none">
          <span className="font-display font-bold text-lg tracking-tight">AISiteVolt</span>
          <span className="text-[11px] font-medium text-ink-400 uppercase tracking-wider">
            AI for WordPress
          </span>
        </div>
      )}
    </Link>
  );
}
