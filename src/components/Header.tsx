import ThemeToggle from "./ThemeToggle";
import CartIcon from "./CartIcon";

export default function Header() {
  return (
    <header>
      <h1>MiniShop</h1>
      <ThemeToggle />
      <CartIcon />
    </header>
  );
}
