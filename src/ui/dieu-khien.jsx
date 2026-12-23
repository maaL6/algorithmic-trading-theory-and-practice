// Nút điều khiển dùng chung cho mô phỏng. Đặt trong <div class="controls"> của bảng điện.
import { useId } from 'preact/hooks';

export function Slider({ value, onInput, onChange, min, max, step = 1, id, label, disabled, fmt = String }) {
  const auto = useId(), key = id ?? auto;
  return (
    <div class="slider">
      <label for={key}>{label}</label>
      <output for={key}>{fmt(value)}</output>
      <input id={key} type="range" min={min} max={max} step={step} value={value} disabled={disabled} aria-valuetext={fmt(value)}
        onInput={(e) => onInput?.(Number(e.currentTarget.value))} onChange={(e) => onChange?.(Number(e.currentTarget.value))} />
      <div class="slider-ends" aria-hidden="true"><span>{fmt(min)}</span><span>{fmt(max)}</span></div>
    </div>
  );
}

// Chọn một trong vài mức. options: [{ v, ten }] hoặc mảng giá trị.
export function Segments({ label, value, options, onChange, disabled }) {
  const name = useId();
  return (
    <fieldset class="seg" disabled={disabled}>
      <legend>{label}</legend>
      <div class="segments">
        {options.map((o) => { const v = o?.v ?? o, ten = o?.ten ?? String(o); return <label key={v} class={v === value ? 'on' : ''}><input type="radio" name={name} checked={v === value} onChange={() => onChange(v)} />{ten}</label>; })}
      </div>
    </fieldset>
  );
}

export function Switch({ label, note, checked, onChange, disabled }) {
  return (
    <label class={`switch ${checked ? 'on' : ''}`}>
      <input type="checkbox" role="switch" checked={checked} disabled={disabled} onChange={(e) => onChange(e.currentTarget.checked)} />
      <i aria-hidden="true" /><span>{label}{note && <small>{note}</small>}</span>
    </label>
  );
}
