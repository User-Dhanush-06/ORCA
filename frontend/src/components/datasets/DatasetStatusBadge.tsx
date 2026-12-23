import { Badge, type BadgeVariant } from '../ui/Badge';

interface DatasetStatusBadgeProps {
  status: string;
}

export function DatasetStatusBadge({ status }: DatasetStatusBadgeProps) {
  const normalized = (status || '').trim().toUpperCase();

  let variant: BadgeVariant = 'neutral';
  if (normalized === 'UPLOADED' || normalized === 'READY' || normalized === 'COMPLETED') {
    variant = 'success';
  } else if (normalized === 'PROCESSING' || normalized === 'PENDING') {
    variant = 'blue';
  } else if (normalized === 'FAILED' || normalized === 'ERROR') {
    variant = 'danger';
  }

  return (
    <Badge variant={variant} dot>
      {normalized || 'UNKNOWN'}
    </Badge>
  );
}
