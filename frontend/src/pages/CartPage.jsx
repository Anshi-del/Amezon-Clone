import CartItem from "../components/CartItem/CartItem";
import CartSummary from "../components/CartSummary/CartSummary";

function CartPage({ cart, onQuantityChange, onRemove }) {
  if (!cart.items?.length) {
    return <div className="empty-state">Your cart is empty.</div>;
  }

  return (
    <section className="two-column-layout">
      <div className="stack-list">
        <h1>Shopping Cart</h1>
        {cart.items.map((item) => (
          <CartItem
            item={item}
            key={item.id}
            onQuantityChange={onQuantityChange}
            onRemove={onRemove}
          />
        ))}
      </div>
      <CartSummary totals={cart.totals} />
    </section>
  );
}

export default CartPage;
