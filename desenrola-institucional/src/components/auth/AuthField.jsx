const BASE_INPUT_CLASSES =
  'h-11 w-full rounded-lg border bg-white text-[16px] text-[#2b2929] outline-none transition-all duration-200 placeholder:text-[#b3adad] focus:ring-2 sm:text-[13px]';

function FieldShell({ id, label, error, hint, children }) {
  return (
    <div className="w-full">
      <label
        className="mb-1.5 block text-[11.5px] font-semibold tracking-[0.01em] text-[#3f3a3a]"
        htmlFor={id}
      >
        {label}
      </label>
      {children}
      {error ? (
        <p
          className="mt-1.5 flex items-start gap-1 text-[10.5px] font-medium leading-snug text-[#b42318]"
          id={`${id}-error`}
          role="alert"
        >
          <span className="material-symbols-outlined mt-px text-[13px]">error</span>
          <span>{error}</span>
        </p>
      ) : hint ? (
        <p className="mt-1.5 text-[10.5px] leading-snug text-[#8a8383]" id={`${id}-hint`}>
          {hint}
        </p>
      ) : null}
    </div>
  );
}

function stateClasses(error) {
  return error
    ? 'border-[#e2a6a1] focus:border-[#c4463c] focus:ring-[#c4463c]/10'
    : 'border-[#e7e2e2] focus:border-[#7a1212] focus:ring-[#7a1212]/10';
}

export function AuthInput({
  id,
  label,
  icon,
  trailing,
  error,
  hint,
  className = '',
  ...inputProps
}) {
  return (
    <FieldShell error={error} hint={hint} id={id} label={label}>
      <div className="relative">
        {icon ? (
          <span className="material-symbols-outlined pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[18px] text-[#a39b9b]">
            {icon}
          </span>
        ) : null}
        <input
          aria-describedby={error ? `${id}-error` : hint ? `${id}-hint` : undefined}
          aria-invalid={Boolean(error)}
          className={`${BASE_INPUT_CLASSES} ${stateClasses(error)} ${
            icon ? 'pl-10' : 'pl-3'
          } ${trailing ? 'pr-11' : 'pr-3'} ${className}`}
          id={id}
          {...inputProps}
        />
        {trailing ? (
          <div className="absolute right-2 top-1/2 -translate-y-1/2">{trailing}</div>
        ) : null}
      </div>
    </FieldShell>
  );
}

export function AuthSelect({
  id,
  label,
  icon,
  error,
  hint,
  placeholder = 'Selecione',
  options = [],
  className = '',
  ...selectProps
}) {
  const hasValue = Boolean(selectProps.value);
  const normalizedOptions = options.map((option) =>
    typeof option === 'string' ? { value: option, label: option } : option
  );

  return (
    <FieldShell error={error} hint={hint} id={id} label={label}>
      <div className="relative">
        {icon ? (
          <span className="material-symbols-outlined pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[18px] text-[#a39b9b]">
            {icon}
          </span>
        ) : null}
        <select
          aria-describedby={error ? `${id}-error` : hint ? `${id}-hint` : undefined}
          aria-invalid={Boolean(error)}
          className={`${BASE_INPUT_CLASSES} ${stateClasses(error)} appearance-none ${
            icon ? 'pl-10' : 'pl-3'
          } pr-9 ${hasValue ? 'text-[#2b2929]' : 'text-[#b3adad]'} ${className}`}
          id={id}
          {...selectProps}
        >
          <option disabled value="">
            {placeholder}
          </option>
          {normalizedOptions.map((option) => (
            <option disabled={option.disabled} key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <span className="material-symbols-outlined pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[18px] text-[#8f8787]">
          expand_more
        </span>
      </div>
    </FieldShell>
  );
}
