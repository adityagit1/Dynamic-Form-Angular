export interface FormField {
  key: string;
  label: string;
  type: 'text' | 'password' | 'dropdown' | 'checkbox' | 'radio' | 'date';
  options?: { label: string; value: any }[];
  required?: boolean; // Visual flag for asterisk

  // Validation Configuration
  // We can expand this to support built-in Angular validators
  validation?: {
    required?: boolean;
    email?: boolean;
    minLength?: number;
    maxLength?: number;
    pattern?: string | RegExp;
  };

  // Generic Props for the underlying component (placeholder, icon, etc.)
  props?: {
    placeholder?: string;
    icon?: string;
    styleClass?: string;
    multiselect?: boolean; // Enable multiple selection for dropdowns
    [key: string]: any; // Allow other properties
  };

  // This is the "Senior" part: Conditional Logic
  hideIf?: (formValue: any) => boolean;
  // Dynamic Layout & Styling
  colSpan?: number; // e.g., 12, 6, 4
  className?: string; // e.g., 'my-custom-class'
}