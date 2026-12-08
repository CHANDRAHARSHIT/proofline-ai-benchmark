const STATUS_STYLES = {
  online: { bg: '#e6f4ea', color: '#137333', label: 'Online' },
  busy: { bg: '#fce8e6', color: '#c5221f', label: 'In a Call' },
  away: { bg: '#fef7e0', color: '#b06000', label: 'Away' },
};

export default function StatusBadge({ status = 'online' }) {
  const current = Object.hasOwn(STATUS_STYLES, status)
    ? STATUS_STYLES[status]
    : STATUS_STYLES.online;

  return (
    <span
      style={{
        display: 'inline-block',
        padding: '4px 10px',
        borderRadius: '12px',
        backgroundColor: current.bg,
        color: current.color,
        fontSize: '13px',
        fontWeight: 600,
      }}
    >
      {current.label}
    </span>
  );
}
