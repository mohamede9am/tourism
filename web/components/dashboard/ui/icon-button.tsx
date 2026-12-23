import type { LucideIcon } from 'lucide-react';
import { Button } from './button';

interface IconButtonProps {
  readonly icon: LucideIcon;
  readonly label: string;
  readonly onClick: () => void;
  readonly disabled?: boolean;
  readonly danger?: boolean;
}

/** A button that is only an icon always carries its name, for the screen reader and as a tooltip. */
export function IconButton({ icon: Icon, label, onClick, disabled = false, danger = false }: IconButtonProps) {
  return (
    <Button
      variant="quiet"
      size="icon"
      onClick={onClick}
      disabled={disabled}
      aria-label={label}
      title={label}
      {...(danger ? { className: 'hover:text-danger' } : {})}
    >
      <Icon size={16} aria-hidden="true" />
    </Button>
  );
}
