import { useState } from "react"
import {
  type ChromaticScale,
  type GrayScale,
  type RadiusScale,
  type ScalingValue,
} from "@/components/theme-provider"
import { cx } from "@/lib/utils"

export interface ThemeConfig {
  gray: GrayScale
  primary: ChromaticScale
  accent: ChromaticScale
  supporting: ChromaticScale
  radius: RadiusScale
  scaling: ScalingValue
}

export const DEFAULT_THEME_CONFIG: ThemeConfig = {
  gray: "sand",
  primary: "amber",
  accent: "cyan",
  supporting: "indigo",
  radius: "medium",
  scaling: "100%",
}

const GRAY_SCALES: GrayScale[] = [
  "gray",
  "mauve",
  "olive",
  "sage",
  "sand",
  "slate",
]

const CHROMATIC_SCALES: ChromaticScale[] = [
  "gray",
  "amber",
  "blue",
  "bronze",
  "brown",
  "crimson",
  "cyan",
  "gold",
  "grass",
  "green",
  "indigo",
  "iris",
  "jade",
  "lime",
  "mint",
  "orange",
  "pink",
  "plum",
  "purple",
  "red",
  "ruby",
  "sky",
  "teal",
  "tomato",
  "violet",
  "yellow",
]

const RADIUS_OPTIONS: RadiusScale[] = [
  "none",
  "small",
  "medium",
  "large",
  "full",
]
const SCALING_OPTIONS: ScalingValue[] = ["90%", "95%", "100%", "105%", "110%"]

// Gray scale options need their own var names since --gray-* is aliased by the theme
const GRAY_DISPLAY_VARS: Record<GrayScale, string> = {
  gray: "--gray-9",
  mauve: "--mauve-9",
  olive: "--olive-9",
  sage: "--sage-9",
  sand: "--sand-9",
  slate: "--slate-9",
}

function SwatchRow<T extends string>({
  label,
  options,
  value,
  getVar,
  onChange,
}: {
  label: string
  options: readonly T[]
  value: T
  getVar: (opt: T) => string
  onChange: (v: T) => void
}) {
  return (
    <div className="space-y-1.5">
      <p className="text-[10px] font-medium uppercase tracking-widest text-gray-9">
        {label}
      </p>
      <div className="flex flex-wrap gap-1">
        {options.map((opt) => (
          <button
            key={opt}
            title={opt}
            onClick={() => onChange(opt)}
            className={cx(
              "h-3.5 w-3.5 rounded-full transition-transform",
              value === opt
                ? "scale-125 outline outline-2 outline-offset-1 outline-gray-12"
                : "hover:scale-110",
            )}
            style={{ backgroundColor: `var(${getVar(opt)})` }}
          />
        ))}
      </div>
    </div>
  )
}

function PillRow<T extends string>({
  label,
  options,
  value,
  onChange,
}: {
  label: string
  options: readonly T[]
  value: T
  onChange: (v: T) => void
}) {
  return (
    <div className="space-y-1.5">
      <p className="text-[10px] font-medium uppercase tracking-widest text-gray-9">
        {label}
      </p>
      <div className="flex flex-wrap gap-1">
        {options.map((opt) => (
          <button
            key={opt}
            onClick={() => onChange(opt)}
            className={cx(
              "rounded px-1.5 py-0.5 text-[10px] transition-colors",
              value === opt
                ? "bg-gray-9 text-gray-1"
                : "bg-gray-a3 text-gray-11 hover:bg-gray-a4",
            )}
          >
            {opt}
          </button>
        ))}
      </div>
    </div>
  )
}

interface ThemeControlsProps {
  config: ThemeConfig
  onChange: (config: ThemeConfig) => void
}

export function ThemeControls({ config, onChange }: ThemeControlsProps) {
  const [open, setOpen] = useState(false)

  function set<K extends keyof ThemeConfig>(key: K, value: ThemeConfig[K]) {
    onChange({ ...config, [key]: value })
  }

  return (
    <div>
      <button
        onClick={() => setOpen((o) => !o)}
        className="flex w-full items-center justify-between text-[11px] font-medium text-gray-10 hover:text-gray-12"
      >
        <span>Theme</span>
        <svg
          width="10"
          height="10"
          viewBox="0 0 10 10"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={cx("transition-transform", open ? "rotate-180" : "")}
        >
          <path d="M2 4l3 3 3-3" />
        </svg>
      </button>

      {open && (
        <div className="mt-3 space-y-3">
          <SwatchRow
            label="Gray"
            options={GRAY_SCALES}
            value={config.gray}
            getVar={(opt) => GRAY_DISPLAY_VARS[opt]}
            onChange={(v) => set("gray", v)}
          />
          <SwatchRow
            label="Primary"
            options={CHROMATIC_SCALES}
            value={config.primary}
            getVar={(opt) => `--${opt}-9`}
            onChange={(v) => set("primary", v)}
          />
          <SwatchRow
            label="Accent"
            options={CHROMATIC_SCALES}
            value={config.accent}
            getVar={(opt) => `--${opt}-9`}
            onChange={(v) => set("accent", v)}
          />
          <SwatchRow
            label="Supporting"
            options={CHROMATIC_SCALES}
            value={config.supporting}
            getVar={(opt) => `--${opt}-9`}
            onChange={(v) => set("supporting", v)}
          />
          <PillRow
            label="Radius"
            options={RADIUS_OPTIONS}
            value={config.radius}
            onChange={(v) => set("radius", v)}
          />
          <PillRow
            label="Scaling"
            options={SCALING_OPTIONS}
            value={config.scaling}
            onChange={(v) => set("scaling", v)}
          />
        </div>
      )}
    </div>
  )
}
