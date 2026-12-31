import CopyButton from './CopyButton';

interface CodeBlockProps {
  code: string;
  copyLabel: string;
}

export default function CodeBlock({ code, copyLabel }: CodeBlockProps) {
  return (
    <div className="flex min-w-0 items-start gap-2 rounded-lg bg-dark-deep p-2 text-left">
      <pre className="min-w-0 flex-1 whitespace-pre-wrap px-3 py-2.5 text-sm leading-6 text-zinc-100 [overflow-wrap:anywhere]">
        <code>{code}</code>
      </pre>
      <CopyButton value={code} label={copyLabel} />
    </div>
  );
}
