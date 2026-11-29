import Link from 'next/link';
import {
  getSwatchBgClass,
  MAX_ITEM_QUANTITY,
  money,
} from '@/helpers/catalog/catalog.schema';
import type { CartLine } from '@/types/domain';

interface CartItemRowProps {
  line: CartLine;
  onRemove: (productId: number) => void;
  onQuantityChange: (productId: number, value: string) => void;
}

export function CartItemRow({
  line,
  onRemove,
  onQuantityChange,
}: CartItemRowProps) {
  const maxOptions = Math.max(1, Math.min(MAX_ITEM_QUANTITY, line.stock));
  const bgClass = getSwatchBgClass(line.color);

  return (
    <article className="relative flex flex-wrap items-center gap-2.5 border-b border-line py-[25px] sm:flex-nowrap sm:gap-5">
      <Link
        href={`/shop/${line.slug}`}
        className={`grid h-[85px] w-[65px] shrink-0 place-items-center rounded-[5px] sm:h-[100px] sm:w-[85px] ${bgClass}`}
      >
        <img
          src={`/${line.emoji}.svg`}
          alt=""
          className="h-[55px] w-[55px] sm:h-[70px] sm:w-[70px]"
        />
      </Link>

      <div className="flex-1">
        <Link href={`/shop/${line.slug}`}>
          <b className="text-[12px] sm:text-[14px]">{line.name}</b>
        </Link>
        <small className="my-1.5 block text-[10px] text-muted sm:text-[11px]">
          {line.weight} · {money(line.priceCents)}
        </small>
        <button
          type="button"
          onClick={() => onRemove(line.productId)}
          className="self-start border-0 border-b border-current bg-transparent p-0 text-[11px] text-muted hover:text-ink"
        >
          Remove
        </button>
      </div>

      <label className="flex flex-col gap-[3px] text-[8px] sm:text-[9px]">
        <span>Quantity</span>
        <select
          aria-label={`Quantity for ${line.name}`}
          value={line.quantity}
          onChange={(event) =>
            onQuantityChange(line.productId, event.target.value)
          }
          className="w-12 rounded-[3px] border border-line bg-cream px-1 py-2 text-[12px] text-ink sm:w-[61px] sm:p-2.5"
        >
          {Array.from({ length: maxOptions }, (_, idx) => (
            <option key={idx + 1} value={idx + 1}>
              {idx + 1}
            </option>
          ))}
        </select>
      </label>

      <strong className="min-w-[45px] text-right text-[11px] sm:min-w-[55px] sm:text-[13px]">
        {money(line.priceCents * line.quantity)}
      </strong>
    </article>
  );
}
