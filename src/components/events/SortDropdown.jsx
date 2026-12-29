import { SORT_OPTIONS } from '../../utils/eventFilters.js';
import FilterSelect from './FilterSelect.jsx';

export default function SortDropdown({ value, onChange }) {
  return <FilterSelect label="Sort By" value={value} onChange={onChange} options={SORT_OPTIONS} />;
}