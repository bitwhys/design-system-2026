import { useTheme, type ModePreference } from "@/components/theme-provider"

const PREFERENCES: ModePreference[] = ["light", "system", "dark"]

export function ModeToggle() {
  const { preference, setPreference } = useTheme()
  return (
    <div className="flex items-center rounded-md border border-gray-6 bg-gray-2 p-0.5 gap-0.5">
      {PREFERENCES.map((p) => (
        <button
          key={p}
          onClick={() => setPreference(p)}
          className={[
            "rounded px-2.5 py-1 text-xs font-medium capitalize transition-colors",
            preference === p
              ? "bg-gray-1 text-gray-12 shadow-sm border border-gray-6"
              : "text-gray-10 hover:text-gray-12",
          ].join(" ")}
        >
          {p}
        </button>
      ))}
    </div>
  )
}
