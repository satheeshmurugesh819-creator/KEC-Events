import ClubCard from './ClubCard.jsx';
import EmptyClubs from './EmptyClubs.jsx';

export default function ClubGrid({ clubs, onReset }) {
  if (clubs.length === 0) {
    return <EmptyClubs onReset={onReset} />;
  }

  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {clubs.map((club, index) => (
        <ClubCard key={club.id} club={club} delay={index * 45} />
      ))}
    </div>
  );
}