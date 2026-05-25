function Header({ tasks }) {
  const total = tasks.length;
  const completed = tasks.filter((t) => t.completed).length;

  return (
    <header className="header">
      <h1>Task Manager</h1>
      {total > 0 && (
        <span className="task-count">
          {total} task{total !== 1 ? 's' : ''} ({completed} completed)
        </span>
      )}
    </header>
  );
}

export default Header;
