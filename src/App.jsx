import StatusBadge from './StatusBadge';

function App() {
  return (
    <div style={{ padding: '20px', display: 'flex', gap: '10px', alignItems: 'center' }}>
      <h1>Team Status</h1>
      <StatusBadge status="online" />
      <StatusBadge status="busy" />
      <StatusBadge status="away" />
    </div>
  );
}

export default App;