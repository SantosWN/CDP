type HeaderProps = {
  month: string
  onMonthChange: (month: string) => void
  onSignOut: () => void
}

function Header({ month, onMonthChange, onSignOut }: HeaderProps) {
  return (
    <header className="app-header">
      <a className="brand" href="/" aria-label="Finanças One, início">
        <img
          className="brand-mark"
          src="./public/favicon64x64.ico "
          alt=""
          aria-hidden="true"
          width={36}
          height={36}
        />
        <span>CD<span className="brand-accent">P</span></span>
      </a>
      <label className="month-filter">
        <span>Período:</span>
        <input
          type="month"
          value={month}
          onChange={(event) => onMonthChange(event.target.value)}
        />
      </label>
      <button
        className="logout-button"
        type="button"
        onClick={onSignOut}
      >
        Sair
      </button>
    </header>
  )
}

export default Header
