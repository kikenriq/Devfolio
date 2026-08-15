/**
 * Applies the stored theme before first paint so the page never flashes the
 * wrong colours. Runs as a blocking inline script — deliberately tiny.
 */
const script = `
(function () {
  try {
    // Dark is the brand default; only an explicit visitor choice flips it.
    var stored = localStorage.getItem('theme');
    if (stored === 'light') document.documentElement.classList.add('light');
  } catch (e) {}
})();
`;

export default function ThemeScript() {
  return <script dangerouslySetInnerHTML={{ __html: script }} />;
}
