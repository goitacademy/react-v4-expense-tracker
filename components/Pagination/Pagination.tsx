import { ChevronLeft, ChevronRight } from "lucide-react";
import { createSerializer, parseAsInteger, parseAsString } from "nuqs/server";
import { ButtonLink } from "@/components/Button/ButtonLink";
import type { ExpensesQuery } from "@/types/expense";
import styles from "./Pagination.module.css";

const getExpensesUrl = createSerializer({
  search: parseAsString,
  category: parseAsString,
  month: parseAsString,
  page: parseAsInteger.withDefault(1),
});

type PaginationProps = {
  page: number;
  totalPages: number;
  filters: ExpensesQuery;
};

export function Pagination({ page, totalPages, filters }: PaginationProps) {
  const previousUrl = getExpensesUrl("/expenses", {
    ...filters,
    page: page - 1,
  });
  const nextUrl = getExpensesUrl("/expenses", { ...filters, page: page + 1 });

  return (
    <nav className={styles.pagination} aria-label="Pagination">
      {page > 1 && (
        <ButtonLink href={previousUrl} variant="secondary">
          <ChevronLeft size={18} />
          Previous
        </ButtonLink>
      )}
      <p className={styles.info}>
        Page <strong>{page}</strong> of {totalPages}
      </p>
      {page < totalPages && (
        <ButtonLink href={nextUrl} variant="secondary">
          Next
          <ChevronRight size={18} />
        </ButtonLink>
      )}
    </nav>
  );
}
