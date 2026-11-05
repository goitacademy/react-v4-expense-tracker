import { ButtonLink } from "@/components/Button/ButtonLink";
import { MessagePanel } from "@/components/MessagePanel/MessagePanel";

export default function ExpenseNotFound() {
  return (
    <MessagePanel
      title="Expense not found"
      text="It may have been deleted, or the link is wrong."
    >
      <ButtonLink href="/expenses" variant="secondary">
        Back to expenses
      </ButtonLink>
    </MessagePanel>
  );
}
