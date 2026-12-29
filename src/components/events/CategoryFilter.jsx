import { CATEGORY_FILTERS } from '../../data/events.js';
import OptionPills from './OptionPills.jsx';

export default function CategoryFilter({ value, onChange }) {
  return (
    <OptionPills
      label="Filter events by category"
      options={CATEGORY_FILTERS}
      value={value}
      onChange={onChange}
    />
  );
}