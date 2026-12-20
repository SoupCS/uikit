import { Button, Input } from "@ui";

export interface Filters {
  search: string;
  gender: string;
  country: string;
  sortOrder: string;
}

interface UserFiltersProps {
  filters: Filters;
  countries: string[];
  onChange: (filters: Filters) => void;
  onReset: () => void;
}

export function UserFilters({ filters, countries, onChange, onReset }: UserFiltersProps) {
  return (
    <div className="users-toolbar">
      <Input
        label="Поиск"
        type="search"
        placeholder="По имени или email"
        value={filters.search}
        onChange={(event) => onChange({ ...filters, search: event.target.value })}
      />
      <label className="users-filter">
        Пол
        <select
          value={filters.gender}
          onChange={(event) => onChange({ ...filters, gender: event.target.value })}
        >
          <option value="">Любой</option>
          <option value="male">Мужчина</option>
          <option value="female">Женщина</option>
        </select>
      </label>
      <label className="users-filter">
        Страна
        <select
          value={filters.country}
          onChange={(event) => onChange({ ...filters, country: event.target.value })}
        >
          <option value="">Любая</option>
          {countries.map((country) => <option key={country}>{country}</option>)}
        </select>
      </label>
      <label className="users-filter">
        Возраст
        <select
          value={filters.sortOrder}
          onChange={(event) => onChange({ ...filters, sortOrder: event.target.value })}
        >
          <option value="">Без сортировки</option>
          <option value="asc">Сначала младше</option>
          <option value="desc">Сначала старше</option>
        </select>
      </label>
      <Button variant="secondary" onClick={onReset}>Сбросить</Button>
    </div>
  );
}
