import type { ReactNode } from 'react'

const KEYWORDS = /^(await|const|if|throw|new|return|func|var|type|struct|err|nil|BEGIN|COMMIT|SELECT|FROM|WHERE|FOR|UPDATE|SET|AND)$/

/** Very small highlighter: comments, strings, keywords. Enough for short excerpts. */
function highlight(line: string): ReactNode[] {
  const out: ReactNode[] = []
  const comment = line.indexOf('//')
  const code = comment >= 0 ? line.slice(0, comment) : line
  const re = /("[^"]*"|`[^`]*`?|[A-Za-z_]+|\s+|.)/g
  let m: RegExpExecArray | null
  let k = 0
  while ((m = re.exec(code))) {
    const t = m[0]
    if (t.startsWith('"') || t.startsWith('`')) out.push(<span key={k++} className="text-ink">{t}</span>)
    else if (KEYWORDS.test(t)) out.push(<span key={k++} className="text-violet-text">{t}</span>)
    else out.push(t)
  }
  if (comment >= 0) out.push(<span key={k++} className="italic">{line.slice(comment)}</span>)
  return out
}

export function CodeBlock({ file, lines }: { file: string; lines: string[] }) {
  return (
    <div className="overflow-hidden rounded-[1.25rem] border border-line bg-raised/40">
      <div className="border-b border-line px-5 py-3 font-mono text-[0.78rem] text-ash">{file}</div>
      <pre className="overflow-x-auto px-5 py-4 font-mono text-[0.8rem] leading-[1.7] text-ash">
        <code>
          {lines.map((l, i) => (
            <div key={i} className="whitespace-pre">
              {l ? highlight(l) : ' '}
            </div>
          ))}
        </code>
      </pre>
    </div>
  )
}
