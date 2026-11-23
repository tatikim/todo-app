export default function Footer({ title, children }) {
  return (
    <footer className="footer">
      <span className="todo-count">{title}</span>
      {children}    </footer>
  );
}
