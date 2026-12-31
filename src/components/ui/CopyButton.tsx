'use client';

import { cn } from '@/utils/helpers';
import { useEffect, useState } from 'react';

type CopyStatus = 'idle' | 'copied' | 'failed';

interface CopyButtonProps {
  value: string;
  label: string;
  className?: string;
}

const statusText: Record<CopyStatus, string> = {
  idle: 'Copy',
  copied: 'Copied',
  failed: 'Copy failed',
};

export default function CopyButton({
  value,
  label,
  className,
}: CopyButtonProps) {
  const [status, setStatus] = useState<CopyStatus>('idle');

  useEffect(() => {
    if (status === 'idle') return undefined;

    const timer = setTimeout(() => setStatus('idle'), 2000);
    return () => clearTimeout(timer);
  }, [status]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setStatus('copied');
    } catch {
      setStatus('failed');
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={status === 'idle' ? label : undefined}
      className={cn(
        'min-h-11 shrink-0 rounded-sm px-3 text-sm font-medium text-blue-300 transition-colors hover:bg-white/10 hover:text-white',
        className
      )}
    >
      <span aria-live="polite">{statusText[status]}</span>
    </button>
  );
}
