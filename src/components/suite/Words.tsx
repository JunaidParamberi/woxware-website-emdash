/** @jsxImportSource preact */
// Splits a heading into words so each can rise into view on its own (see the
// [data-words] rules in suite.css). Rendered on the server, so hydration and
// screen readers see the same plain words.
export default function Words({ t, from = 0 }: { t: string; from?: number }) {
  return <>{t.split(' ').map((w, i) => <><span class="wd" style={`--i:${from + i}`}><span>{w}</span></span>{' '}</>)}</>;
}
