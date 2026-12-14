import { useOverlay } from "./overlay";

export function Overlays() {
  const { toast: t } = useOverlay();
  return (
    <div className={`toast${t ? " on" : ""}`} role="status" aria-live="polite">
      {t?.text}
      {t?.action && (
        <button style={{ marginLeft: 10, textDecoration: "underline", fontWeight: 700 }} onClick={t.action.run}>
          {t.action.label}
        </button>
      )}
    </div>
  );
}
