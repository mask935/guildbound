import Button from "../ui/Button";
import { STORAGE_KEYS } from "../../lib/seed";
import { useToast } from "../ui/ToastContext";

export default function AppResetPanel() {
  const { showToast } = useToast();

  function handleReset() {
    const confirmed = window.confirm(
      "Reset Guildbound local data? This will clear progress, cart, guild systems, and inventory."
    );

    if (!confirmed) return;

    Object.values(STORAGE_KEYS).forEach((key) => {
      localStorage.removeItem(key);
    });

    showToast("Guildbound data reset. Refreshing app...", "warning");

    window.setTimeout(() => {
      window.location.reload();
    }, 700);
  }

  return (
    <div className="panel p-6">
      <p className="text-sm uppercase tracking-[0.2em] text-amber-300/80">System</p>
      <h3 className="mt-2 text-xl font-bold">Reset local app state</h3>
      <p className="mt-3 text-white/65">
        Useful for testing onboarding, reseeding mock data, or clearing your prototype state.
      </p>

      <div className="mt-5">
        <Button variant="secondary" onClick={handleReset}>
          Reset App Data
        </Button>
      </div>
    </div>
  );
}