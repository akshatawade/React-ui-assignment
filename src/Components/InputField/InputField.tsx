import React, { useId, useMemo, useState } from "react";
import { cn } from "../../utils/cn";
import type { ChangeEvent } from "react";

export interface InputFieldProps {
  value?: string;
  onChange?: (e: ChangeEvent<HTMLInputElement>) => void;
  label?: string;
  placeholder?: string;
  helperText?: string;
  errorMessage?: string;
  disabled?: boolean;
  invalid?: boolean;
  variant?: "filled" | "outlined" | "ghost";
  size?: "sm" | "md" | "lg";
  type?: "text" | "password";
  loading?: boolean;
  clearable?: boolean;
  className?: string;
  name?: string;
  /** Optional Add button */
  showAddButton?: boolean;
  onAddClick?: () => void;
  addButtonText?: string;
}

const sizeStyles = {
  sm: "h-10 text-sm px-3 rounded-md",
  md: "h-14 text-base px-4 rounded-lg",
  lg: "h-16 text-lg px-5 rounded-xl",
};

const variantStyles = {
  filled:
    "bg-pink-50 dark:bg-gray-800 border border-transparent focus:border-blue-500 focus:bg-white dark:focus:bg-gray-700 shadow-md transition-all duration-300",
  outlined:
    "bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-1 focus:ring-blue-200 dark:focus:ring-blue-300 shadow-sm transition-all duration-300",
  ghost:
    "bg-transparent border-b border-gray-300 dark:border-gray-600 focus:border-blue-500 transition-all duration-300",
};

export const InputField: React.FC<InputFieldProps> = ({
  value,
  onChange,
  label,
  placeholder,
  helperText,
  errorMessage,
  disabled = false,
  invalid = false,
  variant = "outlined",
  size = "md",
  type = "text",
  loading = false,
  clearable = false,
  className,
  name,
  showAddButton = false,
  onAddClick,
  addButtonText = "Add",
}) => {
  const reactId = useId();
  const [uncontrolled, setUncontrolled] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const isControlled = value !== undefined;
  const currentValue = isControlled ? value : uncontrolled;

  const describedById = useMemo(() => {
    if (invalid && errorMessage) return `${reactId}-error`;
    if (helperText) return `${reactId}-help`;
    return undefined;
  }, [invalid, errorMessage, helperText, reactId]);

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (!isControlled) setUncontrolled(e.target.value);
    onChange?.(e);
  };

  const handleClear = () => {
    if (isControlled) {
      const event = { target: { value: "" } } as ChangeEvent<HTMLInputElement>;
      onChange?.(event);
    } else {
      setUncontrolled("");
    }
  };

  const isPassword = type === "password";

  return (
    <div className={cn("flex flex-col w-full max-w-xs relative", className)}>
      {label && (
        <label htmlFor={reactId} className="mb-2 text-lg font-medium text-gray-700 dark:text-gray-200">
          {label}
        </label>
      )}

      <div className="relative flex items-center w-full max-w-md">
        <input
          id={reactId}
          name={name}
          type={isPassword && !showPassword ? "password" : "text"}
          value={currentValue}
          onChange={handleChange}
          placeholder={placeholder}
          disabled={disabled || loading}
          aria-invalid={invalid || undefined}
          aria-describedby={describedById}
          className={cn(
            "peer w-full outline-none placeholder-gray-400 dark:placeholder-gray-400 text-gray-900 dark:text-gray-100 transition-all duration-300 disabled:cursor-not-allowed disabled:opacity-60 focus:ring-2 focus:ring-blue-300",
            sizeStyles[size],
            variantStyles[variant],
            invalid && "border-red-500 focus:border-red-500 focus:ring-1 focus:ring-red-300",
            "pr-10 hover:shadow-lg dark:hover:shadow-gray-700",
            loading && "bg-gray-100 dark:bg-gray-700 animate-pulse"
          )}
        />

        {/* Clear button */}
        {clearable && currentValue && !loading && (
          <button
            type="button"
            onClick={handleClear}
            aria-label="Clear input"
            className="absolute right-10 p-1 text-gray-500 hover:text-gray-700 dark:hover:text-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-300"
          >
            ✕
          </button>
        )}

        {/* Password toggle button */}
        {isPassword && !loading && (
          <button
            type="button"
            onClick={() => setShowPassword((s) => !s)}
            aria-label={showPassword ? "Hide password" : "Show password"}
            className="absolute right-3 p-1 text-gray-500 hover:text-gray-700 dark:hover:text-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-300"
          >
            {showPassword ? "🙈" : "👁️"}
          </button>
        )}
      </div>

      <div className="min-h-[1.5rem] mt-2 text-base text-gray-600 dark:text-gray-400">
        {invalid && errorMessage ? (
          <p id={`${reactId}-error`} className="text-red-600 dark:text-red-500">{errorMessage}</p>
        ) : helperText ? (
          <p id={`${reactId}-help`}>{helperText}</p>
        ) : null}
      </div>

      {/* Optional Add Button */}
      {showAddButton && onAddClick && (
        <button
          onClick={onAddClick}
           className="mt-3 bg-blue-500 hover:bg-blue-600 text-white font-semibold py-1 px-3 rounded w-full max-w-md mx-auto transition-all duration-300"
        >
          {addButtonText}
        </button>
      )}
    </div>
  );
};
