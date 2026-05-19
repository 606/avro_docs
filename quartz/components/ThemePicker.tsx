// @ts-ignore
import themepickerScript from "./scripts/themepicker.inline"
import styles from "./styles/themepicker.scss"
import { QuartzComponent, QuartzComponentConstructor, QuartzComponentProps } from "./types"
import { classNames } from "../util/lang"

const THEMES: { value: string; label: string }[] = [
  { value: "shadcn", label: "shadcn" },
  { value: "terminal-light", label: "Terminal Light" },
  { value: "terminal-dark", label: "Terminal Dark" },
  { value: "rose-pine", label: "Rosé Pine" },
  { value: "github-dimmed", label: "GitHub Dimmed" },
  { value: "github-light", label: "GitHub Light" },
  { value: "minimal", label: "Minimal B/W" },
  { value: "sepia", label: "Sepia" },
  { value: "notion", label: "Notion" },
]

const ThemePicker: QuartzComponent = ({ displayClass }: QuartzComponentProps) => {
  return (
    <div class={classNames(displayClass, "theme-picker")}>
      <select id="avro-theme-select" aria-label="Theme">
        {THEMES.map((t) => (
          <option value={t.value}>{t.label}</option>
        ))}
      </select>
    </div>
  )
}

ThemePicker.beforeDOMLoaded = themepickerScript
ThemePicker.css = styles

export default (() => ThemePicker) satisfies QuartzComponentConstructor
