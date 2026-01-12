import { Label } from '@radix-ui/react-label';
import clsx from 'clsx';
import { cva, VariantProps } from 'cva';

const input = cva(
  'px-3 py-2 border bg-background outline-none focus:border-primary text-foreground text-sm transition-colors ease-in duration-200',
  {
    variants: {
      disabled: {
        false: null,
        true: 'opacity-40 cursor-not-allowed'
      },
      error: {
        false: 'border-border',
        true: 'border-accent focus:border-accent'
      }
    },
    defaultVariants: {
      disabled: false,
      error: false
    }
  }
);

interface InputProps
  extends Omit<
      React.InputHTMLAttributes<HTMLInputElement>,
      'disabled' | 'size'
    >,
    Omit<VariantProps<typeof input>, 'error'> {
  label?: string;
  error?: string;
}

const Input = ({
  id,
  className,
  disabled,
  label,
  error,
  ...props
}: InputProps) => {
  return (
    <fieldset className="flex flex-col gap-2">
      <Label
        htmlFor={id}
        className={clsx(
          'text-xs uppercase text-muted-foreground tracking-wider',
          {
            'opacity-40 cursor-not-allowed': disabled
          }
        )}
      >
        {label}
      </Label>

      <input
        id={id}
        className={input({ className, disabled, error: !!error })}
        disabled={disabled || undefined}
        {...props}
      />
      {error && <p className="text-xs text-accent uppercase">{error}</p>}
    </fieldset>
  );
};

export default Input;
