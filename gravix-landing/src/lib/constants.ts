import {
  Layers,
  LayoutGrid,
  Cog,
  Droplet,
  Wrench,
  Hammer,
  CheckCircle,
  RefreshCw,
  Scale,
  Briefcase,
  Handshake,
  Network,
  Shield,
} from 'lucide-react';

export const BRAND = {
  name: 'GRAVIX',
  trademark: 'GRAVIX\u2122',
  tagline: 'Bonding industrial performance with precision chemistry',
  parent: 'GlueMasters Industrial Solutions Portfolio',
  email: 'procurement@gravix-adhesives.com',
  phone: '+1 (800) 555-BOND',
};

export const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Industries', href: '#industries' },
  { label: 'Products', href: '#products' },
  { label: 'Partnership', href: '#partnership' },
  { label: 'Contact', href: '#contact' },
];

export const MARKETS = [
  {
    icon: Layers,
    title: 'Cabinetry & Woodworking',
    description: 'Structural assemblies, edge bonding, veneer applications',
  },
  {
    icon: LayoutGrid,
    title: 'Flooring Installation',
    description: 'Subfloor prep, transition bonding, repair systems',
  },
  {
    icon: Cog,
    title: 'Manufacturing & Assembly',
    description: 'Production line adhesives, component bonding, fixture assembly',
  },
  {
    icon: Droplet,
    title: 'Aquascaping & Structural Rockwork',
    description: 'Hardscape bonding, coral fragging, underwater-cure formulations',
  },
  {
    icon: Wrench,
    title: 'Repair & Maintenance',
    description: 'MRO applications, field repairs, equipment maintenance',
  },
  {
    icon: Hammer,
    title: 'Fabrication Shops',
    description: 'Custom builds, prototyping, mixed-material assemblies',
  },
];

export const ADVANTAGES = [
  {
    icon: CheckCircle,
    title: 'Repeatable Cure Dynamics',
    description: 'Consistent set times across batches and environments',
  },
  {
    icon: RefreshCw,
    title: 'Controlled Viscosity Grades',
    description: 'From ultra-thin penetrating to thick gap-filling formulations',
  },
  {
    icon: Shield,
    title: 'Structural Bond Reliability',
    description: 'Engineered for load-bearing and stress applications',
  },
  {
    icon: Cog,
    title: 'Fast Set\u2014No Workflow Delay',
    description: 'Production-ready cure times that match line speeds',
  },
  {
    icon: Handshake,
    title: 'Supply Partnership Consistency',
    description: 'Reliable inventory, predictable lead times, dedicated support',
  },
  {
    icon: Layers,
    title: 'Material Compatibility Range',
    description: 'Formulations for plastics, metals, rubber, wood, and composites',
  },
];

export const PRODUCTS = [
  {
    name: 'Ultra-Thin',
    viscosity: '<5 cPs',
    color: 'from-gravix-gray-100 to-gravix-gray-200',
    applications: 'Tight-fitting joints, hairline cracks, capillary wicking applications',
    materialFit: 'Polished surfaces, close-tolerance assemblies, laminate bonding',
    jobProfile: 'Precision work, electronics, instrument assembly',
  },
  {
    name: 'Thin',
    viscosity: '5-50 cPs',
    color: 'from-gravix-gray-200 to-gravix-gray-400',
    applications: 'General assembly, porous material penetration, fast repairs',
    materialFit: 'Wood, MDF, plastics, rubber, leather',
    jobProfile: 'Woodworking, fabrication, production assembly',
  },
  {
    name: 'Medium',
    viscosity: '50-200 cPs',
    color: 'from-gravix-steel to-gravix-slate',
    applications: 'Vertical surfaces, slight gap filling, controlled placement',
    materialFit: 'Mixed materials, uneven surfaces, structural bonds',
    jobProfile: 'Cabinetry, flooring, general manufacturing',
  },
  {
    name: 'Thick / Gel',
    viscosity: '200+ cPs',
    color: 'from-gravix-slate to-gravix-charcoal',
    applications: 'Gap filling, porous substrates, vertical/overhead bonding',
    materialFit: 'Rough surfaces, dissimilar materials, heavy assemblies',
    jobProfile: 'Construction, rockwork, heavy fabrication',
  },
];

export const PARTNERSHIP_PILLARS = [
  {
    icon: RefreshCw,
    title: 'Batch-to-Batch Reliability',
    description: 'Predictable performance across every shipment',
  },
  {
    icon: Scale,
    title: 'Scalability',
    description: 'From pilot runs to full production volumes',
  },
  {
    icon: Briefcase,
    title: 'Portfolio Coverage',
    description: 'Complete viscosity range from a single supplier',
  },
  {
    icon: Handshake,
    title: 'Procurement Alignment',
    description: 'Flexible terms, documentation support, long-term agreements',
  },
  {
    icon: Network,
    title: 'Distributor Enablement',
    description: 'Channel support, training resources, co-marketing',
  },
  {
    icon: Shield,
    title: 'Supply Security',
    description: 'Strategic inventory, backup production capacity',
  },
];

export const CTA_OPTIONS = [
  {
    title: 'Request Pricing Access',
    description: 'Get distributor-tier pricing and availability',
    primary: true,
  },
  {
    title: 'Distributor Inquiry',
    description: 'Become a GRAVIX channel partner',
    primary: false,
  },
  {
    title: 'Private Label Opportunities',
    description: 'Custom formulations and packaging programs',
    primary: false,
  },
];
