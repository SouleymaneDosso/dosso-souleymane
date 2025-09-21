// Results/index.jsx
export function formatJobList(title, listLength, index) {
  if (index === listLength - 1) {
    return title
  }
  return `${title},`
}

function Results() {
  // Ici, tu aurais resultsData et theme qui viendraient de ton contexte ou API
  // mais ce n’est pas important pour notre premier test
  return (
    <div>
      <h1>Résultats</h1>
    </div>
  )
}

export default Results
