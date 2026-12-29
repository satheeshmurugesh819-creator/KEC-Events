import CampusUpdateCard from './CampusUpdateCard.jsx';
import EmptyCampusUpdates from './EmptyCampusUpdates.jsx';

export default function CampusUpdateGrid({ updates, onReset }) {
  if (!updates || updates.length === 0) {
    return <EmptyCampusUpdates onReset={onReset} />;
  }

  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {updates.map((update, index) => (
        <CampusUpdateCard
          key={update.id}
          update={update}
          delay={Math.min(index * 60, 360)}
        />
      ))}
    </div>
  );
}
