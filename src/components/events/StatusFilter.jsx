import { EVENT_STATUSES } from '../../data/events.js';
import { DEFAULT_STATUS } from '../../utils/eventFilters.js';
import OptionPills from './OptionPills.jsx';

const STATUS_OPTIONS = [DEFAULT_STATUS, ...EVENT_STATUSES];

export default function StatusFilter({ value, onChange }) {
  return (
    <OptionPills
      label="Filter events by status"
      options={STATUS_OPTIONS}
      value={value}
      onChange={onChange}
    />
  );
}