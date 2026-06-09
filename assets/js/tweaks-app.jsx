/* ============================================================
   Tweaks panel app for index.html
   Applies tweak state to the existing (vanilla) DOM.
   ============================================================ */

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "italicEmphasis": true,
  "accent": "#CE1126",
  "displayFont": "Newsreader",
  "kicker": "A Faculty Workshop Series"
}/*EDITMODE-END*/;

const FONT_STACKS = {
  "Newsreader":   '"Newsreader", Georgia, "Times New Roman", serif',
  "Libre Caslon": '"Libre Caslon Display", Georgia, serif',
  "Spectral":     '"Spectral", Georgia, serif'
};

function applyTweaks(t) {
  const root = document.documentElement;
  root.style.setProperty("--red", t.accent);
  root.style.setProperty("--serif", FONT_STACKS[t.displayFont] || FONT_STACKS.Newsreader);
  root.style.setProperty("--em-style", t.italicEmphasis ? "italic" : "normal");
  const k = document.querySelector(".hero .kicker");
  if (k) k.textContent = t.kicker;
}

function TweaksApp() {
  const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);
  React.useEffect(() => { applyTweaks(t); }, [t]);

  return (
    <TweaksPanel>
      <TweakSection label="Hero headline" />
      <TweakToggle label="Italic emphasis" value={t.italicEmphasis}
        onChange={(v) => setTweak("italicEmphasis", v)} />
      <TweakText label="Kicker" value={t.kicker}
        onChange={(v) => setTweak("kicker", v)} />

      <TweakSection label="Brand" />
      <TweakColor label="Accent color" value={t.accent}
        options={["#CE1126", "#A50D1D", "#1E4D8C", "#C9A24B"]}
        onChange={(v) => setTweak("accent", v)} />
      <TweakSelect label="Display font" value={t.displayFont}
        options={["Newsreader", "Libre Caslon", "Spectral"]}
        onChange={(v) => setTweak("displayFont", v)} />
    </TweaksPanel>
  );
}

// Apply persisted/default tweaks immediately so the page reflects them even
// before the panel is activated by the host.
(function () {
  try {
    const saved = JSON.parse(localStorage.getItem("__tweaks") || "null");
    applyTweaks(Object.assign({}, TWEAK_DEFAULTS, saved || {}));
  } catch (e) { applyTweaks(TWEAK_DEFAULTS); }
})();

ReactDOM.createRoot(document.getElementById("tweaks-root")).render(<TweaksApp />);
