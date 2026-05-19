const STORAGE_KEY = "avro-theme"
const DEFAULT_THEME = "shadcn"

// Apply as early as possible to avoid a flash of the default palette
const saved = localStorage.getItem(STORAGE_KEY) ?? DEFAULT_THEME
document.documentElement.setAttribute("data-avro-theme", saved)

document.addEventListener("nav", () => {
  const current = localStorage.getItem(STORAGE_KEY) ?? DEFAULT_THEME
  document.documentElement.setAttribute("data-avro-theme", current)

  const select = document.querySelector("#avro-theme-select") as HTMLSelectElement | null
  if (!select) return

  select.value = current

  const onChange = (e: Event) => {
    const value = (e.target as HTMLSelectElement).value
    document.documentElement.setAttribute("data-avro-theme", value)
    localStorage.setItem(STORAGE_KEY, value)
  }

  select.addEventListener("change", onChange)
  window.addCleanup(() => select.removeEventListener("change", onChange))
})
