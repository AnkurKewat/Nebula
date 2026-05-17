"use client";

import { forwardRef, useCallback, useState, type ReactNode } from "react";

import { Button } from "@/components/ui/button";
import { Textarea, type TextareaProps } from "@/components/ui/textarea";
import { cn } from "@/utils/cn";

export interface PromptInputProps {
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  onSubmit?: () => void;
  placeholder?: string;
  hint?: ReactNode;
  submitLabel?: ReactNode;
  isSubmitting?: boolean;
  submitDisabled?: boolean;
  /** Shown on the same row as the submit button (e.g. token estimate) */
  meta?: ReactNode;
  textareaClassName?: string;
  className?: string;
  /** Forwarded to the textarea (except controlled keys) */
  textareaProps?: Omit<
    TextareaProps,
    "value" | "defaultValue" | "onChange" | "className"
  >;
}

export const PromptInput = forwardRef<HTMLTextAreaElement, PromptInputProps>(
  function PromptInput(
    {
      value: valueProp,
      defaultValue = "",
      onChange,
      onSubmit,
      placeholder,
      hint,
      submitLabel = "Run",
      isSubmitting,
      submitDisabled,
      meta,
      textareaClassName,
      className,
      textareaProps,
    },
    ref,
  ) {
    const isControlled = valueProp !== undefined;
    const [internal, setInternal] = useState(defaultValue);
    const value = isControlled ? valueProp : internal;

    const setValue = useCallback(
      (next: string) => {
        if (!isControlled) setInternal(next);
        onChange?.(next);
      },
      [isControlled, onChange],
    );

    return (
      <div className={cn("flex flex-col gap-2.5", className)}>
        <Textarea
          ref={ref}
          value={value}
          onChange={(event) => setValue(event.target.value)}
          placeholder={placeholder}
          className={cn("min-h-[44px] flex-1", textareaClassName)}
          {...textareaProps}
        />
        <div className="flex items-center justify-between gap-3 px-1">
          <div className="min-w-0 flex-1">
            {hint ? (
              <p className="truncate text-[11px] font-medium text-muted/50">{hint}</p>
            ) : null}
          </div>
          {onSubmit ? (
            <Button
              type="button"
              size="sm"
              className="h-8 min-w-[70px] px-3 text-[12px]"
              isLoading={isSubmitting}
              disabled={submitDisabled}
              onClick={() => onSubmit?.()}
            >
              {submitLabel}
            </Button>
          ) : null}
        </div>
      </div>
    );
  },
);
