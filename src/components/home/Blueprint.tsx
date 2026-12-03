/** [FIG. 02] Device ⊃ browser tab ⊃ file ⊃ tool. The server path is cut. Drawn on scroll. */
const L = { pathLength: 1 } as const;
const i = (n: number) => ({ ["--i" as string]: n });

export function Blueprint() {
  return (
    <svg viewBox="0 0 640 420" className="bp" role="img" aria-label="Your file stays inside your browser tab on your device. The path to any server is cut.">
      <g className="bp-d" style={i(0)}>
        <rect x="16" y="16" width="440" height="388" rx="20" {...L} />
      </g>
      <text x="40" y="50" className="bp-t">YOUR DEVICE</text>
      <g className="bp-d" style={i(1)}>
        <rect x="52" y="76" width="368" height="292" rx="12" className="bp-fill" {...L} />
        <path d="M52 110h368" {...L} />
        <circle cx="72" cy="93" r="4" {...L} />
        <circle cx="86" cy="93" r="4" {...L} />
        <circle cx="100" cy="93" r="4" {...L} />
      </g>
      <text x="120" y="97" className="bp-t">unfck.site · this tab</text>
      <g className="bp-d" style={i(2)}>
        <path d="M96 160h66l24 24v116H96z" className="bp-fill" {...L} />
        <path d="M162 160v24h24" {...L} />
        <path d="M110 214h60M110 228h60M110 242h40" {...L} />
      </g>
      <text x="96" y="328" className="bp-t">your-file.pdf</text>
      <g className="bp-d bp-m" style={i(3)}>
        <path d="M200 232h56" {...L} />
        <path d="M248 225l8 7-8 7" {...L} />
        <circle cx="318" cy="232" r="48" {...L} />
        <circle cx="318" cy="232" r="16" {...L} />
        <path d="M318 176v12M318 276v12M262 232h12M362 232h12M278 192l9 9M349 263l9 9M358 192l-9 9M287 263l-9 9" {...L} />
      </g>
      <text x="270" y="318" className="bp-t bp-tm">the tool runs here</text>
      <g className="bp-d bp-cut" style={i(4)}>
        <path d="M456 210h110" strokeDasharray="5 7" {...L} />
      </g>
      <g className="bp-d bp-x" style={i(5)}>
        <path d="M494 192l34 34M528 192l-34 34" {...L} />
      </g>
      <g className="bp-d" style={i(6)}>
        <path d="M566 248c-16 0-26-11-26-24 0-14 11-24 25-24 5-16 19-26 35-26 20 0 36 15 38 34" {...L} />
      </g>
      <text x="548" y="282" className="bp-t">servers</text>
      <text x="548" y="300" className="bp-t bp-tm">never see it</text>
    </svg>
  );
}
