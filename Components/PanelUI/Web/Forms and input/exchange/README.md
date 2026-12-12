# Exchange (`exchange`) — PanelUI Web

An amount in one currency and what it comes to in another, in two cards that swap places with one press.

- **Category:** Forms and input
- **Library:** PanelUI Web (`panelui-web@0.21.0`, MIT, Khalid Abdi)
- **Source:** https://github.com/panel-ui/PanelUI/blob/a52e645138fa22ce6eb1d6cc8534208f092e924e/packages/web/src/components/exchange/index.tsx
- **Fetched:** 2026-12-12 at commit `a52e645138fa22ce6eb1d6cc8534208f092e924e`
- **npm dependencies:** ` ? `, ` label=`, ` | `, `,
    });
    setTurns((count) => count + 1);
    requestAnimationFrame(animateSwap);
  }, [commit, animateSwap]);

  const choose = useCallback(
    (side: ExchangeSide, code: string) => {
      const current = latest.current.value;
      const other: ExchangeSide = side === `, `,
  }));
  const controlled = valueProp !== undefined;
  const value: Required<ExchangeValue> = controlled ? { side: `, `, ...valueProp } : inner;

  const latest = useRef({ value, controlled, onValueChange });
  latest.current = { value, controlled, onValueChange };
  const commit = useCallback((next: Required<ExchangeValue>) => {
    if (!latest.current.controlled) setInner(next);
    latest.current.onValueChange?.(next);
  }, []);

  const byCode = useMemo(() => new Map(currencies.map((currency) => [currency.code, currency])), [currencies]);

  const convertWith = useCallback(
    (amount: number, from: string, to: string) => {
      if (from === to) return amount;
      if (convert) return convert(amount, from, to);
      const a = rates?.[from];
      const b = rates?.[to];
      return a && b ? (amount `, `;
      `, `;
    const result: Record<ExchangeSide, number | null> = {
      from: null,
      to: null,
    };
    result[value.side] = value.amount;
    if (value.amount !== null) {
      const worked = convertWith(value.amount, value[value.side], value[other]);
      result[other] = Number.isFinite(worked) ? roundTo(worked, decimalsOf(byCode.get(value[other]))) : null;
    }
    return result;
  }, [value, convertWith, byCode]);

  const rate = useMemo(() => {
    const forward = convertWith(1, value.from, value.to);
    const back = convertWith(1, value.to, value.from);
    return {
      from: Number.isFinite(forward) ? forward : null,
      to: Number.isFinite(back) ? back : null,
    };
  }, [value.from, value.to, convertWith]);

  const [picking, setPickingState] = useState<ExchangeSide | null>(null);
  const [turns, setTurns] = useState(0);
  const cards = useRef<Record<ExchangeSide, HTMLElement | null>>({
    from: null,
    to: null,
  });
  const pills = useRef<Record<ExchangeSide, HTMLButtonElement | null>>({
    from: null,
    to: null,
  });

  const setPicking = useCallback((side: ExchangeSide | null) => {
    setPickingState((current) => {
      `, `]);
  const decimals = decimalsOf(currency);
  const labelId = useId();

  `, `tailwind-variants`, `}<`
- **Internal imports:** `../scroll-area`, `./parse`
- **Exports:** `Exchange`, `ExchangeColor`, `ExchangeCurrency`, `ExchangeField`, `ExchangeFieldProps`, `ExchangeProps`, `ExchangeSide`, `ExchangeSwap`, `ExchangeSwapProps`, `ExchangeValue`, `exchangeVariants`, `parseAmount`

## Install

With the shadcn CLI (documented as text; not run by the pull script):

```bash
npx shadcn@latest add @panelui/exchange
```

Or from npm as `panelui-web/exchange`, or copy this folder into your project and resolve sibling/shared imports (`../../_shared/lib/cn.ts` backs the `cn` helper).

## Usage

```tsx
import { Exchange } from "@/components/panelui/exchange"
```

```tsx
<Exchange currencies={currencies} rates={rates} defaultValue={{ from: 'USD', to: 'EUR', amount: 100 }}>
  <Exchange.Field side="from" label="You pay" />
  <Exchange.Swap />
  <Exchange.Field side="to" label="You receive" />
</Exchange>
```

Full props, variants and notes: see `reference.md` in this folder (the exact
upstream component reference).

## License

MIT, from [panel-ui/PanelUI](https://github.com/panel-ui/PanelUI). See
`../../../LICENSE-PanelUI.md`. The source files here are exact upstream copies;
keep the license notice with them.
