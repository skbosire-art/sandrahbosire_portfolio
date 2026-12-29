import { useTheme } from "next-themes";
import { Toaster as Sonner, toast } from "sonner";

type ToasterProps = React.ComponentProps<typeof Sonner>;

const Toaster = ({ ...props }: ToasterProps) => {
  const { theme = "system" } = useTheme();

  return (
    <Sonner
      theme={theme as ToasterProps["theme"]}
      className="toaster group"
      toastOptions={{
        classNames: {
          toast:
            "group toast !rounded-card !border-border !bg-surface !text-cream !shadow-none motion-reduce:!transition-none",
          description: "group-[.toast]:text-muted-foreground",
          actionButton: "action-primary !min-h-11 !rounded-button",
          cancelButton: "action-secondary !min-h-11 !rounded-button",
        },
      }}
      {...props}
    />
  );
};

export { Toaster, toast };
