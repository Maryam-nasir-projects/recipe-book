export default function Header({ favCount }) {
  return (
    <header className="header">
      <h1>My Recipe Book</h1>
      <span className="badge">{favCount} favourites</span>
    </header>
  );
}