import CartSummary from './CartSummary';

function App() {
  const sampleItems = [{ id: 1, title: 'Mechanical Keyboard', price: 120, qty: 1 }];
  const currentUser = { name: 'Harshit' };

  return (
    <div style={{ padding: '20px' }}>
      <h1>Team Store</h1>
      <CartSummary items={sampleItems} user={currentUser} />
    </div>
  );
}

export default App;