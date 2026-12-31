import { Armchair, Check } from "lucide-react";
import { TABLES } from "./mockData/Tables";

type TableFloorProps = {
  bookedTables: number[]; // booked aana table numbers
  guests: number; // evlo per varaanga
  selectedTable: number | null;
  onSelect: (tableNo: number) => void;
};

export default function TableFloor({
  bookedTables,
  guests,
  selectedTable,
  onSelect,
}: TableFloorProps) {
  return (
    <div>
      <div className="table-floor">
        {TABLES.map((table) => {
          // Ovvoru table kum 3 vishayam check pannurom
          const isBooked = bookedTables.includes(table.tableNo);
          const isTooSmall = table.seats < guests;
          const isSelected = selectedTable === table.tableNo;
          const isDisabled = isBooked || isTooSmall;

          // Chinna label
          let label = `${table.seats} seats`;
          if (isBooked) label = "Booked";
          else if (isTooSmall) label = "Too small";

          // Status padi color
          let color = "border-matcha bg-matcha/30 hover:-translate-y-0.5 hover:bg-matcha/60";
          if (isDisabled) color = "cursor-not-allowed border-border bg-muted text-muted-foreground opacity-60";
          if (isSelected) color = "border-espresso bg-espresso text-cream";

          return (
            <button
              key={table.tableNo}
              type="button"
              disabled={isDisabled}
              aria-pressed={isSelected}
              aria-label={`Table ${table.tableNo}, ${label}`}
              onClick={() => onSelect(table.tableNo)}
              className={`flex flex-col items-center gap-0.5 rounded-xl border py-2 transition ${color}`}
            >
              {isSelected ? <Check size={16} /> : <Armchair size={16} />}
              <span className="text-[12px] font-bold">T{table.tableNo}</span>
              <span className="text-[9px]">{label}</span>
            </button>
          );
        })}

        <p className="floor-label col-span-5 mt-2">Entrance · Warm welcome</p>
      </div>

      {/* Legend */}
      <div className="mt-3 flex flex-wrap justify-center gap-5 text-[11px] text-muted-foreground">
        <span className="flex items-center gap-2">
          <i className="h-3 w-3 rounded-full border border-matcha bg-matcha/40" /> Available
        </span>
        <span className="flex items-center gap-2">
          <i className="h-3 w-3 rounded-full border border-border bg-muted" /> Booked / too small
        </span>
        <span className="flex items-center gap-2">
          <i className="h-3 w-3 rounded-full bg-espresso" /> Selected
        </span>
      </div>
    </div>
  );
}