import { Fragment } from 'react';
import { Button } from '../Button';
import styles from './Pagination.module.scss';

export interface PaginationProps {
  page: number;
  pageCount: number;
  onPageChange: (page: number) => void;
  label?: string;
}

function visiblePages(page: number, pageCount: number) {
  if (pageCount <= 7) {
    return Array.from({ length: pageCount }, (_, index) => index + 1);
  }

  const start = Math.min(Math.max(page - 1, 2), pageCount - 3);
  return [1, start, start + 1, start + 2, pageCount];
}

export function Pagination({
  page,
  pageCount,
  onPageChange,
  label = 'Пагинация',
}: PaginationProps) {
  if (pageCount < 2) return null;

  const current = Math.min(Math.max(page, 1), pageCount);
  const pages = visiblePages(current, pageCount);

  return (
    <nav aria-label={label} className={styles.root}>
      <Button
        size="sm"
        variant="secondary"
        aria-label="Предыдущая страница"
        disabled={current === 1}
        onClick={() => onPageChange(current - 1)}
      >
        <span aria-hidden="true">←</span>
      </Button>
      {pages.map((item, index) => (
        <Fragment key={item}>
          {index > 0 && item - pages[index - 1] > 1 && <span aria-hidden="true">…</span>}
          <Button
            size="sm"
            variant="secondary"
            aria-label={`Страница ${item}`}
            aria-current={item === current ? 'page' : undefined}
            onClick={item === current ? undefined : () => onPageChange(item)}
          >
            {item}
          </Button>
        </Fragment>
      ))}
      <Button
        size="sm"
        variant="secondary"
        aria-label="Следующая страница"
        disabled={current === pageCount}
        onClick={() => onPageChange(current + 1)}
      >
        <span aria-hidden="true">→</span>
      </Button>
    </nav>
  );
}
