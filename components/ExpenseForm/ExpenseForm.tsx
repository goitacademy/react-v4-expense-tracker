"use client";

import { useEffect, useId } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import type { Category } from "@/types/expense";
import { expenseFormSchema, type ExpenseFormValues } from "@/schemas/expenses";
import { createExpenseAction } from "@/actions/expenses";
import { Button } from "@/components/Button/Button";
import { ButtonLink } from "@/components/Button/ButtonLink";
import styles from "./ExpenseForm.module.css";

type ExpenseFormProps = {
  categories: Category[];
};

export function ExpenseForm({ categories }: ExpenseFormProps) {
  const titleId = useId();
  const amountId = useId();
  const dateId = useId();
  const categorySelectId = useId();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(expenseFormSchema),
    mode: "onTouched",
    defaultValues: {
      title: "",
      amount: "",
      date: "",
      categoryId: "",
    },
  });

  useEffect(() => {
    return () => reset();
  }, [reset]);

  const handleFormSubmit = async (values: ExpenseFormValues) => {
    await createExpenseAction(values);
  };

  return (
    <form
      className={styles.form}
      noValidate
      onSubmit={handleSubmit(handleFormSubmit)}
    >
      <h1 className={styles.title}>New expense</h1>

      <div className="field">
        <label className="label" htmlFor={titleId}>
          Title
        </label>
        <input
          className="input"
          id={titleId}
          maxLength={100}
          aria-invalid={!!errors.title}
          aria-describedby={errors.title ? `${titleId}-error` : undefined}
          {...register("title")}
        />
        {errors.title && (
          <p className="fieldError" id={`${titleId}-error`}>
            {errors.title.message}
          </p>
        )}
      </div>

      <div className="field">
        <label className="label" htmlFor={amountId}>
          Amount, ₴
        </label>
        <input
          className="input"
          id={amountId}
          type="number"
          step="0.01"
          aria-invalid={!!errors.amount}
          aria-describedby={errors.amount ? `${amountId}-error` : undefined}
          {...register("amount")}
        />
        {errors.amount && (
          <p className="fieldError" id={`${amountId}-error`}>
            {errors.amount.message}
          </p>
        )}
      </div>

      <div className={styles.row}>
        <div className="field">
          <label className="label" htmlFor={dateId}>
            Date
          </label>
          <input
            className="input"
            id={dateId}
            type="date"
            aria-invalid={!!errors.date}
            aria-describedby={errors.date ? `${dateId}-error` : undefined}
            {...register("date")}
          />
          {errors.date && (
            <p className="fieldError" id={`${dateId}-error`}>
              {errors.date.message}
            </p>
          )}
        </div>

        <div className="field">
          <label className="label" htmlFor={categorySelectId}>
            Category
          </label>
          <select
            className="input"
            id={categorySelectId}
            aria-invalid={!!errors.categoryId}
            aria-describedby={
              errors.categoryId ? `${categorySelectId}-error` : undefined
            }
            {...register("categoryId")}
          >
            <option value="">Choose a category</option>
            {categories.map((category) => (
              <option key={category.id} value={category.id}>
                {category.name}
              </option>
            ))}
          </select>
          {errors.categoryId && (
            <p className="fieldError" id={`${categorySelectId}-error`}>
              {errors.categoryId.message}
            </p>
          )}
        </div>
      </div>

      <div className={styles.actions}>
        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Saving…" : "Save expense"}
        </Button>
        <ButtonLink href="/expenses" variant="ghost">
          Cancel
        </ButtonLink>
      </div>
    </form>
  );
}
