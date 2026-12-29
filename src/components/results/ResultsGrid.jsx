import ResultsCard from './ResultsCard.jsx';
import EmptyResults from './EmptyResults.jsx';

export default function ResultsGrid({ results, onReset }) {
  if (results.length === 0) {
    return <EmptyResults onReset={onReset} />;
  }

  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {results.map((result, index) => (
        <ResultsCard key={result.id} result={result} delay={index * 45} />
      ))}
    </div>
  );
}