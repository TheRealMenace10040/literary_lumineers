import { USERS, type UserName } from '../users'

interface Props {
  onSelect: (user: UserName) => void
}

export function UserPicker({ onSelect }: Props) {
  return (
    <div className="user-picker">
      <h1>📚 Literary Lumineers</h1>
      <p>Who's rating today?</p>
      <div className="user-picker-options">
        {USERS.map((user) => (
          <button
            key={user}
            type="button"
            className="user-picker-button"
            onClick={() => onSelect(user)}
          >
            {user}
          </button>
        ))}
      </div>
    </div>
  )
}
