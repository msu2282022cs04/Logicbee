import {
  BrainCircuit,
  Globe,
  Layers,
  Smartphone,
  TrendingUp,
  Workflow,
} from 'lucide-react';
import type { ServiceDetail } from '../data/servicesData';

interface ServiceIconProps {
  name: ServiceDetail['iconName'];
  className?: string;
}

export function ServiceIcon({ name, className = 'h-6 w-6' }: ServiceIconProps) {
  switch (name) {
    case 'Globe':
      return <Globe className={className} aria-hidden="true" />;
    case 'Smartphone':
      return <Smartphone className={className} aria-hidden="true" />;
    case 'BrainCircuit':
      return <BrainCircuit className={className} aria-hidden="true" />;
    case 'Workflow':
      return <Workflow className={className} aria-hidden="true" />;
    case 'TrendingUp':
      return <TrendingUp className={className} aria-hidden="true" />;
    case 'Layers':
      return <Layers className={className} aria-hidden="true" />;
  }
}
