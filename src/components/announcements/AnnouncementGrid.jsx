import AnnouncementCard from './AnnouncementCard.jsx';
import EmptyAnnouncements from './EmptyAnnouncements.jsx';

export default function AnnouncementGrid({ announcements, onReset }) {
  if (announcements.length === 0) {
    return <EmptyAnnouncements onReset={onReset} />;
  }

  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {announcements.map((announcement, index) => (
        <AnnouncementCard
          key={announcement.id}
          announcement={announcement}
          delay={index * 45}
        />
      ))}
    </div>
  );
}