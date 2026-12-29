import { DATE_FILTERS } from '../../utils/eventFilters.js';
import OptionPills from './OptionPills.jsx';

export default function DateFilter({ value, onChange }) {
  return (
    <OptionPills
      label="Filter events by date"
      options={DATE_FILTERS}
      value={value}
      onChange={onChange}
    />
  );
}