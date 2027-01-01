/** "Hashrate (TH/s)": field labels are printed in capitals, and capitals would turn the unit into "TH/S" and "$/KWH". */
export function UnitLabel({ text, unit }: { text: string; unit: string }) {
    return <><span>{text}</span> <span className="label-unit">({unit})</span></>;
}
