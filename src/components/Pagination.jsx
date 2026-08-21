export default function Pagination({ page, totalPages, onChange }) {
  if (totalPages <= 1) return null

  return (
    <div className="pagination" aria-label="Idea pages">
      <button disabled={page === 1} onClick={() => onChange(page - 1)}>Previous</button>
      {Array.from({ length: totalPages }, (_, index) => index + 1).map((pageNumber) => (
        <button className={pageNumber === page ? 'active' : ''} key={pageNumber} onClick={() => onChange(pageNumber)}>{pageNumber}</button>
      ))}
      <button disabled={page === totalPages} onClick={() => onChange(page + 1)}>Next</button>
    </div>
  )
}
