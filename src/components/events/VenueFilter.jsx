import { DEFAULT_VENUE } from '../../utils/eventFilters.js';
import FilterSelect from './FilterSelect.jsx';

export default function VenueFilter({ value, onChange, venues }) {
  const options = [DEFAULT_VENUE, ...venues];
  return (
    <FilterSelect label="Venue" value={value} onChange={onChange} options={options} />
  );
}