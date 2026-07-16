interface Props {
  value: number
  onChange?: (stars: number) => void
  readOnly?: boolean
}

const STARS = [1, 2, 3, 4, 5]

export function StarRating({ value, onChange, readOnly = false }: Props) {
  return (
    <div className={`star-rating${readOnly ? ' star-rating-readonly' : ''}`}>
      {STARS.map((n) => (
        <button
          key={n}
          type="button"
          className={`star${n <= value ? ' star-filled' : ''}`}
          disabled={readOnly}
          onClick={() => onChange?.(n)}
          aria-label={`${n} star${n > 1 ? 's' : ''}`}
          aria-pressed={n <= value}
        >
          ★
        </button>
      ))}
    </div>
  )
}
