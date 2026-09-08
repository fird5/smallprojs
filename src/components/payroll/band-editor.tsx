import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import type { CommunityFundBand } from "@/lib/payroll/types";

let seq = 0;
function newId(prefix: string): string {
  seq += 1;
  return `${prefix}-${Date.now()}-${seq}`;
}

export function BandEditor({
  bands,
  onChange,
  idPrefix,
}: {
  bands: CommunityFundBand[];
  onChange: (bands: CommunityFundBand[]) => void;
  idPrefix: string;
}) {
  function update(id: string, patch: Partial<CommunityFundBand>) {
    onChange(bands.map((b) => (b.id === id ? { ...b, ...patch } : b)));
  }
  function remove(id: string) {
    onChange(bands.filter((b) => b.id !== id));
  }
  function add() {
    onChange([...bands, { id: newId(idPrefix), maxWage: 0, amount: 0 }]);
  }

  return (
    <div className="space-y-2">
      <div className="grid grid-cols-[1fr_1fr_auto] gap-2 text-xs font-medium text-fg-muted">
        <span>Wage up to (S$)</span>
        <span>Contribution (S$)</span>
        <span />
      </div>
      {bands.map((b) => (
        <div key={b.id} className="grid grid-cols-[1fr_1fr_auto] items-center gap-2">
          <Input
            type="number"
            step="1"
            value={b.maxWage}
            onChange={(e) => update(b.id, { maxWage: Number(e.target.value) })}
          />
          <Input
            type="number"
            step="0.01"
            value={b.amount}
            onChange={(e) => update(b.id, { amount: Number(e.target.value) })}
          />
          <Button size="sm" variant="ghost" onClick={() => remove(b.id)} type="button">
            ✕
          </Button>
        </div>
      ))}
      <Button size="sm" variant="secondary" type="button" onClick={add}>
        + Add band
      </Button>
    </div>
  );
}
