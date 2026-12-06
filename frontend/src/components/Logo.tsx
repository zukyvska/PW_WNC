export default function Logo() {
  return (
    <div className="flex items-center gap-2">
      <svg width="28" height="28" viewBox="0 0 28 28" aria-hidden="true">
        <rect x="3" y="6" width="5" height="18" rx="2.5" transform="rotate(12 5.5 15)" fill="#7a9a56" />
        <rect x="11" y="4" width="5" height="20" rx="2.5" transform="rotate(12 13.5 14)" fill="#476230" />
        <rect x="19" y="6" width="5" height="18" rx="2.5" transform="rotate(12 21.5 15)" fill="#a9c08a" />
      </svg>
      <span className="text-3xl font-semibold tracking-tight text-moss-900">
        deskly<span className="text-clay-500">.</span>
      </span>
    </div>
  );
}
