"use client";

import { useState } from "react";
import { Trash2 } from "lucide-react";
import { deleteExpenseAction } from "@/actions/expenses";
import { Button } from "@/components/Button/Button";

type DeleteButtonProps = {
  expenseId: string;
};

export function DeleteButton({ expenseId }: DeleteButtonProps) {
  const [isDeleting, setIsDeleting] = useState(false);

  const handleClick = async () => {
    setIsDeleting(true);
    await deleteExpenseAction(expenseId);
  };

  return (
    <Button variant="danger" disabled={isDeleting} onClick={handleClick}>
      <Trash2 size={18} />
      {isDeleting ? "Deleting…" : "Delete"}
    </Button>
  );
}
