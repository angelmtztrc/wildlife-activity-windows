import { cva, VariantProps } from 'cva';

const button = cva(
  'inline-flex items-center justify-center uppercase border border-border bg-secondary font-medium px-4 py-2 text-sm w-full tracking-wider text-secondary-foreground hover:bg-secondary/80 hover:text-primary transition-colors ease-in duration-200 cursor-pointer',
  {
    variants: {
      disabled: {
        true: 'opacity-50 cursor-not-allowed hover:bg-secondary',
        false: null
      }
    },
    defaultVariants: {
      disabled: false
    }
  }
);
interface ButtonProps
  extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'disabled'>,
    VariantProps<typeof button> {}

const Button = ({ className, disabled, ...props }: ButtonProps) => {
  return (
    <button className={button({ className, disabled })} {...props}></button>
  );
};

export default Button;
