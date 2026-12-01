export default function CartSummary({ items, user }) {
  const subtotal = items.reduce((acc, item) => acc + item.price * item.qty, 0);
  const discount = subtotal > 100 ? subtotal * 0.1 : 0;
  const total = subtotal - discount;

  return (
    <div style={{ padding: '12px', border: '1px solid #ddd', marginTop: '12px' }}>
      <h3>Order Summary for {user.name}</h3>
      <p>Delivering to: {user.shipping.city}, {user.shipping.zip}</p>
      <ul>
        {items.map((item) => (
          <li key={item.id}>{item.title} x {item.qty} = ${item.price * item.qty}</li>
        ))}
      </ul>
      <strong>Total Payable: ${total.toFixed(2)}</strong>
    </div>
  );
}