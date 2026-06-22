import extractoLogo from "../assets/Extracto.svg";
import daccessLogo from "../assets/Daccess.svg";
import { useBackendStatus } from "../hooks/useBackendStatus";

export default function Header() {
  const status = useBackendStatus();

  const dot = {
    checking: "bg-yellow-400 animate-pulse",
    online: "bg-green-400",
    offline: "bg-rose-500",
  }[status];
  
  const label = {
    checking: "Connecting...",
    online: "Online",
    offline: "Offline",
  }[status];

  return (
    <header className="sticky top-0 z-20 flex items-center justify-between border-b border-line bg-surface/80 px-10 py-5 backdrop-blur">
      <div className="flex h-12 w-40 items-center justify-start">
        <img
          src={extractoLogo}
          alt="Extracto"
          className="h-full w-full object-contain object-left"
        />
      </div>

      {/* Backend status */}
      <div className="flex items-center gap-2">
        <span className={`h-2 w-2 rounded-full ${dot}`} />
        <span className="font-mono text-[11px] tracking-widest text-muted">
          {label}
        </span>
      </div>

      <div className="flex h-12 w-40 items-center justify-end">
        <img
          src={daccessLogo}
          alt="Daccess"
          className="h-full w-full object-contain object-right"
        />
      </div>
    </header>
  );
}
