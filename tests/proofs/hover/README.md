# My Work hover regression checks

Run `npm run build && node tests/proofs/hover/serve.mjs` from the repository
root with Node 24+. This serves the production build on port 4352 and
controls image response timing for the cold run. Stop it with Ctrl+C.

Use a fresh headless desktop session with normal motion. Run the cold case
first so the browser cannot reuse cached responses. Use a single tab.

```sh
agent-browser skills get core
session=$(agent-browser session id --scope worktree --prefix hover-proof)
for query in '?cold' ''; do
  agent-browser --session "$session" open "http://localhost:4352/$query"
  agent-browser --session "$session" wait '#work'
  agent-browser --session "$session" eval --stdin < tests/proofs/hover/check.js
done
for size in 800x300 800x352 767x800 768x800 212x400 1440x900; do
  agent-browser --session "$session" set viewport "${size%x*}" "${size#*x}"
  agent-browser --session "$session" eval --stdin < tests/proofs/hover/bounds.js
done
agent-browser --session "$session" eval --stdin < tests/proofs/hover/frames.js
agent-browser --session "$session" close
```

The cold run holds three image responses. It checks that the first loaded
image survives two pending replacements, a late response cannot take over,
the selected image appears after loading, and leaving prevents a late reopen.
A slow image can finish loading after its reveal animation ends.

The warm run pauses the exit at 175 ms and samples reversal at time zero.
It checks mouse and pen handoffs, repeated switches, canceled exits, and
cleanup when no transition starts. The preview must retain 30 outgoing
nodes across 30 switches, reuse the original nodes on all 29 returns, and
start reversal within 0.001 of the interrupted scale.

The bounds check measures the popup at each corner. At 800×300 it should
measure 301.5×268, with 16 px above and below. The other sizes cover the
desktop breakpoint, a narrow window, and the normal desktop size.
To check classic scrollbars in Chromium, pass `--hide-scrollbars false` on
the first open. Before the bounds checks, run the following in the same
session to reserve scrollbar space even on systems with overlay scrollbars.

```sh
agent-browser --session "$session" eval 'const style = document.createElement("style"); style.textContent = "::-webkit-scrollbar { width: 17px; height: 17px }"; document.head.append(style)'
```

The frame test alternates two rows for 120 animation frames. It reports the
number of distinct incoming nodes, wrong images at the next frame, and the
95th percentile interval between animation callbacks. Compare runs at the
same viewport and pixel density. These synthetic events do not measure
physical input latency or when pixels reach the display.
