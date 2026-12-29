import Icon from '../ui/Icon.jsx';
import { announcementScopeLabel, announcementScheduleRows, formatAnnouncementDate } from '../../utils/announcementUtils.js';

const PRIORITY_BADGE = {
  Urgent: 'bg-rose-600 text-white',
  Important: 'bg-amber-100 text-amber-800 ring-1 ring-amber-300',
};

const hasUsableLink = (url) => Boolean(url) && url !== '#';

export default function AnnouncementDetails({ announcement }) {
  const scope = announcementScopeLabel(announcement);
  const priority =
    announcement.priority && announcement.priority !== 'Normal'
      ? announcement.priority
      : null;
  const documentUrl = hasUsableLink(announcement.documentUrl)
    ? announcement.documentUrl
    : '';
  const officialLink = hasUsableLink(announcement.officialLink)
    ? announcement.officialLink
    : '';

  // Category-specific dates take precedence; only legacy categories fall back to
  // the generic published/updated dates. Empty rows are filtered out.
  const schedule = announcementScheduleRows(announcement);
  const dateRows =
    schedule.length > 0
      ? schedule
      : [
          { label: 'Published', value: announcement.publishedDate },
          { label: 'Updated', value: announcement.updatedDate },
        ].filter((row) => row.value);

  const rows = [
    { label: 'Category', value: announcement.category },
    { label: 'Applies To', value: scope },
    ...dateRows,
    { label: 'Department', value: announcement.department },
    { label: 'Organizer', value: announcement.organizer },
    { label: 'Expires On', value: formatAnnouncementDate(announcement.expiryDate) },
  ].filter((row) => row.value);

  return (
    <>
      {announcement.important && (
        <div className="animate-fade-up flex items-start gap-3 rounded-2xl border border-red-200 bg-red-50 p-5">
          <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-xl bg-red-600 text-white">
            <Icon name="flag" size="sm" />
          </span>
          <div>
            <p className="font-display text-sm font-bold text-red-700">
              Important Announcement
            </p>
            <p className="mt-1 text-sm leading-relaxed text-red-800/80">
              Please read this announcement carefully and share it with those who may need it.
            </p>
          </div>
        </div>
      )}

      {priority && (
        <div className="mt-6 flex flex-wrap items-center gap-2">
          <span className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wider ${PRIORITY_BADGE[priority] || PRIORITY_BADGE.Important}`}>
            {priority} Priority
          </span>
        </div>
      )}

      {rows.length > 0 && (
        <div className="mt-8 animate-fade-up delay-100">
          <dl className="rounded-3xl bg-white p-6 font-display shadow-sm ring-1 ring-slate-100">
            <div className="grid gap-x-6 gap-y-4 sm:grid-cols-2">
              {rows.map((row) => (
                <div key={row.label}>
                  <dt className="text-[0.68rem] font-semibold uppercase tracking-wider text-brand-600">
                    {row.label}
                  </dt>
                  <dd className="mt-1 text-sm font-medium text-brand-950">
                    {row.value}
                  </dd>
                </div>
              ))}
            </div>
          </dl>
        </div>
      )}

      <section
        aria-label="Full announcement"
        className="mt-10 animate-fade-up delay-100"
      >
        <h2 className="font-display text-lg font-bold text-brand-950">
          Details
        </h2>
        <div className="mt-4 space-y-4">
          {(announcement.fullDescription || announcement.description || '')
            .split('\n\n')
            .filter(Boolean)
            .map((paragraph, index) => (
              <p key={index} className="text-base leading-relaxed text-slate-600">
                {paragraph}
              </p>
            ))}
        </div>
      </section>

      {announcement.examInstructions && (
        <section
          aria-label="Exam instructions"
          className="mt-8 animate-fade-up delay-100"
        >
          <h2 className="font-display text-lg font-bold text-brand-950">
            Exam Instructions
          </h2>
          <div className="mt-4 space-y-3">
            {announcement.examInstructions
              .split('\n')
              .filter(Boolean)
              .map((line, index) => (
                <p key={index} className="text-base leading-relaxed text-slate-600">
                  {line}
                </p>
              ))}
          </div>
        </section>
      )}

      {(documentUrl || officialLink) && (
        <div className="mt-8 flex animate-fade-up flex-wrap gap-3 delay-200">
          {documentUrl && (
            <a
              href={documentUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-brand-600 px-6 py-3 text-sm font-semibold text-white shadow-md shadow-brand-600/20 transition-all duration-300 hover:bg-brand-700"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M12 3v12M7 10l5 5 5-5" />
                <path d="M5 21h14" />
              </svg>
              Download Attachment
            </a>
          )}
          {officialLink && (
            <a
              href={officialLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-brand-50 px-6 py-3 text-sm font-semibold text-brand-700 ring-1 ring-brand-200 transition-all duration-300 hover:bg-brand-600 hover:text-white"
            >
              <Icon name="external" size="sm" />
              Official Link
            </a>
          )}
        </div>
      )}
    </>
  );
}
