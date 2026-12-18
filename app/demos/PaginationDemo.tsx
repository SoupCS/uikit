import { useState } from 'react';
import { Pagination } from '../../src';

const items = ['Ручка', 'Карандаш', 'Линейка', 'Ластик', 'Тетрадь', 'Альбом', 'Папка', 'Блокнот', 'Маркеры'];
const pageSize = 3;

export function PaginationDemo() {
  const [page, setPage] = useState(1);
  const start = (page - 1) * pageSize;
  const pageCount = Math.ceil(items.length / pageSize);

  return (
    <div className="panel demo-content">
      <ol className="pagination-items" start={start + 1}>
        {items.slice(start, start + pageSize).map((item) => <li key={item}>{item}</li>)}
      </ol>
      <Pagination page={page} pageCount={pageCount} onPageChange={setPage} />
    </div>
  );
}
