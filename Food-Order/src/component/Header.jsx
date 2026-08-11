import { useContext } from "react";
import Logo from "../assets/logo.jpg";
import Button from "./UI/Button";
import cartContext from "../store/CartContext";
import userProgressContext from "../store/userProgressContext";

export default function Header() {
  const cartCtx = useContext(cartContext);
  const userProgressCtx = useContext(userProgressContext);

  const totalCartItems = cartCtx.items.reduce((totalNumbersOfItems, item) => {
    return totalNumbersOfItems + item.quantity;
  }, 0);

  function handleShowCart() {
    userProgressCtx.showCart();
  }

  return (
    <header id="main-header">
      <div id="title">
        <img src={Logo} alt="Logo" />
        <h1>Food Order App</h1>
      </div>
      <nav>
        {/* <button>Cart (0)</button> */}
        <Button textOnly className="cart-button" onClick={handleShowCart}>
          Cart ({totalCartItems})
        </Button>
      </nav>
    </header>
  );
}
