import type { Result } from '@/data/awards';

/** Green "W" for a title, red "P" for a podium finish. */
export default function ResultBadge({ result }: { result: Result }) {
  const win = result === 'champion';
  return (
    <span
      aria-label={win ? 'Win' : 'Podium'}
      className={`grid h-[34px] w-[34px] place-items-center font-anton text-lg ${win ? 'bg-green' : 'bg-red'}`}
    >
      {win ? 'W' : 'P'}
    </span>
  );
}
