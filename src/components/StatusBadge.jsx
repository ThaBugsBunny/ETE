const colors = {
  Submitted: 'status-submitted',
  'Under Review': 'status-review',
  Approved: 'status-approved',
  Prototype: 'status-prototype',
  Implemented: 'status-implemented',
}

export default function StatusBadge({ status }) {
  return <span className={`status-badge ${colors[status] || 'status-submitted'}`}>{status}</span>
}
