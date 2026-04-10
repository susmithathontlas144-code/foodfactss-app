function SavedPage({ saved, dispatch }) {
  if (saved.length === 0) return <p>No saved items</p>

  return (
    <div>
      {saved.map(item => (
        <div key={item.code}>
          <h3>{item.product_name}</h3>
          <button onClick={() => dispatch({ type: 'REMOVE', code: item.code })}>
            Remove
          </button>
        </div>
      ))}
    </div>
  )
}