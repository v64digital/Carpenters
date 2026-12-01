

export type ServiceCategory =
  | 'carpentry-installation'
  | 'renovation-interiors'
  | 'construction-structural'
  | 'outdoor';

export interface ServiceFaq {
  question: string;
  answer: string;
}

export interface Service {
  slug: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  iconKey: string;
  category: ServiceCategory;
  enabled: boolean;
  ownerConfirmed: boolean;
  seoTitle: string;
  seoDescription: string;
  includes: string[];
  considerations: string[];
  processSteps: string[];
  faqs: ServiceFaq[];
  relatedSlugs: string[];
}

export const categoryLabels: Record<ServiceCategory, string> = {
  'carpentry-installation': 'Carpentry & Installation',
  'renovation-interiors': 'Renovation & Interiors',
  'construction-structural': 'Construction & Structural',
  outdoor: 'Outdoor',
};

export const services: Service[] = [
  {
    slug: 'general-contracting',
    title: 'General Contracting',
    shortDescription: 'Coordinated project delivery from planning through completion.',
    fullDescription:
      'Our general contracting approach focuses on clear communication, careful sequencing, and dependable craftsmanship. Every project is treated as a partnership—scope is defined early, progress is transparent, and quality remains the priority. [Owner review: confirm exact capabilities and service boundaries.]',
    iconKey: 'building',
    category: 'construction-structural',
    enabled: true,
    ownerConfirmed: true,
    seoTitle: 'General Contracting | Excellent Carpenters',
    seoDescription:
      'Coordinated general contracting services with a focus on planning, communication, and quality craftsmanship.',
    includes: [
      'Project coordination and sequencing',
      'Trade coordination (where applicable)',
      'Progress communication',
      'Quality checkpoints',
    ],
    considerations: [
      'Clear scope definition improves estimate accuracy',
      'Site access and preparation details help scheduling',
      'Material selections affect timeline and cost',
    ],
    processSteps: [
      'Initial discussion of goals and constraints',
      'Scope outline and estimate',
      'Scheduling and preparation',
      'Work phase with regular updates',
      'Review and handover',
    ],
    faqs: [
      {
        question: 'What information helps produce a useful estimate?',
        answer:
          'Photos, approximate dimensions, preferred materials, and timing goals all help. [Owner to confirm preferred intake details.]',
      },
    ],
    relatedSlugs: ['home-remodeling', 'home-additions', 'structural-framing'],
  },
  {
    slug: 'commercial-services',
    title: 'Commercial Services',
    shortDescription: 'Practical carpentry and fit-out support for commercial spaces.',
    fullDescription:
      'Commercial projects benefit from predictable scheduling and clear communication. We approach commercial work with the same attention to detail as residential projects. [Owner review: confirm commercial capabilities and any licensing requirements.]',
    iconKey: 'briefcase',
    category: 'construction-structural',
    enabled: true,
    ownerConfirmed: true,
    seoTitle: 'Commercial Services | Excellent Carpenters',
    seoDescription: 'Carpentry and construction support for commercial environments.',
    includes: ['Fit-out support', 'Framing and finishes coordination', 'Site communication'],
    considerations: ['Access windows and business hours constraints', 'Code and inspection coordination needs clarification'],
    processSteps: ['Brief and site review', 'Scope and schedule proposal', 'Execution and handover'],
    faqs: [],
    relatedSlugs: ['general-contracting', 'metal-framing'],
  },
  {
    slug: 'home-remodeling',
    title: 'Home Remodeling',
    shortDescription: 'Thoughtful renovations that respect structure and everyday living.',
    fullDescription:
      'Home remodeling projects succeed when planning, communication, and craftsmanship stay aligned. We focus on practical improvements that feel intentional. [Owner review content.]',
    iconKey: 'home',
    category: 'renovation-interiors',
    enabled: true,
    ownerConfirmed: true,
    seoTitle: 'Home Remodeling | Excellent Carpenters',
    seoDescription: 'Home remodeling with careful planning and quality craftsmanship.',
    includes: ['Space planning discussion', 'Finish coordination', 'Sequenced renovation work'],
    considerations: ['Living arrangements during work', 'Existing structure conditions'],
    processSteps: ['Goals discussion', 'Scope definition', 'Estimate', 'Scheduling', 'Work and review'],
    faqs: [],
    relatedSlugs: ['kitchen-remodeling', 'bathroom-remodeling', 'custom-carpentry'],
  },
  {
    slug: 'custom-carpentry',
    title: 'Custom Carpentry',
    shortDescription: 'Bespoke woodwork tailored to your space and daily use.',
    fullDescription:
      'Custom carpentry brings purpose-built solutions—storage, features, and details that standard products cannot match. [Owner review: materials, joinery styles, and typical lead times.]',
    iconKey: 'hammer',
    category: 'carpentry-installation',
    enabled: true,
    ownerConfirmed: true,
    seoTitle: 'Custom Carpentry | Excellent Carpenters',
    seoDescription: 'Custom carpentry and purpose-built woodwork for homes and businesses.',
    includes: ['Design discussion', 'Material selection guidance', 'Precise fabrication and installation'],
    considerations: ['Accurate measurements and site conditions', 'Finish preferences'],
    processSteps: ['Consultation', 'Design and material choices', 'Fabrication', 'Installation'],
    faqs: [],
    relatedSlugs: ['built-in-cabinets', 'stairs', 'door-installation'],
  },
  {
    slug: 'built-in-cabinets',
    title: 'Built-in Cabinets',
    shortDescription: 'Integrated cabinetry designed for storage and lasting use.',
    fullDescription:
      'Built-in cabinets maximize space while matching the architecture of the room. [Owner review content.]',
    iconKey: 'cabinet',
    category: 'carpentry-installation',
    enabled: true,
    ownerConfirmed: true,
    seoTitle: 'Built-in Cabinets | Excellent Carpenters',
    seoDescription: 'Custom built-in cabinetry for efficient, tailored storage.',
    includes: ['Layout planning', 'Material and hardware selection', 'Installation'],
    considerations: ['Wall and floor conditions', 'Appliance clearances'],
    processSteps: ['Measure and plan', 'Confirm finishes', 'Build and install'],
    faqs: [],
    relatedSlugs: ['custom-carpentry', 'kitchen-remodeling'],
  },
  {
    slug: 'bathroom-remodeling',
    title: 'Bathroom Remodeling',
    shortDescription: 'Practical bathroom updates focused on function and finish quality.',
    fullDescription:
      'Bathroom remodeling requires careful sequencing around plumbing, waterproofing, and finishes. [Owner review: confirm plumbing scope and any partner trades.]',
    iconKey: 'bath',
    category: 'renovation-interiors',
    enabled: true,
    ownerConfirmed: true,
    seoTitle: 'Bathroom Remodeling | Excellent Carpenters',
    seoDescription: 'Bathroom remodeling with attention to planning, finishes, and daily use.',
    includes: ['Layout discussion', 'Finish coordination', 'Installation sequencing'],
    considerations: ['Existing plumbing locations', 'Ventilation', 'Accessibility preferences'],
    processSteps: ['Discussion', 'Scope', 'Estimate', 'Work', 'Handover'],
    faqs: [],
    relatedSlugs: ['tile-installation', 'home-remodeling'],
  },
  {
    slug: 'metal-framing',
    title: 'Metal Framing',
    shortDescription: 'Lightweight metal framing for partitions and structural support.',
    fullDescription:
      'Metal framing offers dimensional stability and efficiency for many interior and commercial applications. [Owner review content.]',
    iconKey: 'frame',
    category: 'construction-structural',
    enabled: true,
    ownerConfirmed: true,
    seoTitle: 'Metal Framing | Excellent Carpenters',
    seoDescription: 'Metal framing services for partitions and structural applications.',
    includes: ['Layout', 'Framing installation', 'Coordination with other trades'],
    considerations: ['Load requirements', 'Attachment details'],
    processSteps: ['Plan review', 'Installation', 'Inspection readiness'],
    faqs: [],
    relatedSlugs: ['structural-framing', 'drywall-installation'],
  },
  {
    slug: 'structural-framing',
    title: 'Structural Framing',
    shortDescription: 'Careful framing work that supports the integrity of the build.',
    fullDescription:
      'Structural framing sets the foundation for everything that follows. Accuracy and communication with the broader project team matter. [Owner review: confirm structural capabilities and engineering coordination.]',
    iconKey: 'structure',
    category: 'construction-structural',
    enabled: true,
    ownerConfirmed: true,
    seoTitle: 'Structural Framing | Excellent Carpenters',
    seoDescription: 'Structural framing with attention to accuracy and project coordination.',
    includes: ['Layout and setup', 'Framing installation', 'Coordination checkpoints'],
    considerations: ['Engineered drawings when required', 'Site conditions'],
    processSteps: ['Document review', 'Framing', 'Review'],
    faqs: [],
    relatedSlugs: ['general-contracting', 'home-additions'],
  },
  {
    slug: 'kitchen-remodeling',
    title: 'Kitchen Remodeling',
    shortDescription: 'Kitchen updates that balance workflow, storage, and finish quality.',
    fullDescription:
      'Kitchen remodeling benefits from clear priorities—layout, appliances, cabinetry, and surfaces. [Owner review content.]',
    iconKey: 'kitchen',
    category: 'renovation-interiors',
    enabled: true,
    ownerConfirmed: true,
    seoTitle: 'Kitchen Remodeling | Excellent Carpenters',
    seoDescription: 'Kitchen remodeling focused on function, storage, and lasting finishes.',
    includes: ['Layout discussion', 'Cabinet and finish coordination', 'Installation'],
    considerations: ['Appliance specifications', 'Plumbing and electrical locations'],
    processSteps: ['Goals', 'Scope', 'Estimate', 'Work', 'Handover'],
    faqs: [],
    relatedSlugs: ['built-in-cabinets', 'home-remodeling', 'tile-installation'],
  },
  {
    slug: 'deck-installation',
    title: 'Deck Installation',
    shortDescription: 'Outdoor deck construction designed for use and durability.',
    fullDescription:
      'A well-built deck extends living space outdoors. Material choice, structure, and finishing details all matter. [Owner review content.]',
    iconKey: 'deck',
    category: 'outdoor',
    enabled: true,
    ownerConfirmed: true,
    seoTitle: 'Deck Installation | Excellent Carpenters',
    seoDescription: 'Deck installation with attention to structure, materials, and outdoor use.',
    includes: ['Design discussion', 'Structure and surface installation', 'Finishing details'],
    considerations: ['Site grading and drainage', 'Material maintenance preferences'],
    processSteps: ['Site review', 'Design and materials', 'Build', 'Handover'],
    faqs: [],
    relatedSlugs: ['exterior-painting', 'stairs'],
  },
  {
    slug: 'stairs',
    title: 'Stairs',
    shortDescription: 'Stair construction and finishing that prioritizes safety and fit.',
    fullDescription:
      'Stairs require precise measurement, solid structure, and careful finishing. [Owner review content.]',
    iconKey: 'stairs',
    category: 'carpentry-installation',
    enabled: true,
    ownerConfirmed: true,
    seoTitle: 'Stairs | Excellent Carpenters',
    seoDescription: 'Stair construction and finishing with attention to safety and detail.',
    includes: ['Measurement and layout', 'Structure', 'Treads, risers, and railings as scoped'],
    considerations: ['Code requirements', 'Existing openings and levels'],
    processSteps: ['Measure', 'Fabricate/install', 'Finish'],
    faqs: [],
    relatedSlugs: ['custom-carpentry', 'home-remodeling'],
  },
  {
    slug: 'tile-installation',
    title: 'Tile Installation',
    shortDescription: 'Precise tile work for floors, walls, and wet areas.',
    fullDescription:
      'Tile installation depends on substrate preparation, layout accuracy, and quality setting materials. [Owner review content.]',
    iconKey: 'tile',
    category: 'renovation-interiors',
    enabled: true,
    ownerConfirmed: true,
    seoTitle: 'Tile Installation | Excellent Carpenters',
    seoDescription: 'Tile installation with focus on preparation, layout, and durable results.',
    includes: ['Substrate assessment', 'Layout', 'Setting and finishing'],
    considerations: ['Moisture conditions', 'Pattern and joint preferences'],
    processSteps: ['Prep', 'Layout', 'Install', 'Grout and clean'],
    faqs: [],
    relatedSlugs: ['bathroom-remodeling', 'kitchen-remodeling'],
  },
  {
    slug: 'interior-painting',
    title: 'Interior Painting',
    shortDescription: 'Clean interior painting with careful preparation and finish.',
    fullDescription:
      'Interior painting quality starts with surface preparation and ends with consistent application. [Owner review content.]',
    iconKey: 'paint',
    category: 'renovation-interiors',
    enabled: true,
    ownerConfirmed: true,
    seoTitle: 'Interior Painting | Excellent Carpenters',
    seoDescription: 'Interior painting with thorough preparation and consistent finishes.',
    includes: ['Surface preparation', 'Protection of surrounding areas', 'Application'],
    considerations: ['Existing surface condition', 'Color and sheen choices'],
    processSteps: ['Prep', 'Prime if needed', 'Paint', 'Touch-up'],
    faqs: [],
    relatedSlugs: ['exterior-painting', 'drywall-installation'],
  },
  {
    slug: 'exterior-painting',
    title: 'Exterior Painting',
    shortDescription: 'Exterior finishes that protect surfaces and refresh appearance.',
    fullDescription:
      'Exterior painting must account for weather exposure and proper surface preparation. [Owner review content.]',
    iconKey: 'paint-brush',
    category: 'outdoor',
    enabled: true,
    ownerConfirmed: true,
    seoTitle: 'Exterior Painting | Excellent Carpenters',
    seoDescription: 'Exterior painting focused on preparation, protection, and appearance.',
    includes: ['Surface assessment', 'Preparation', 'Application'],
    considerations: ['Weather windows', 'Existing coating condition'],
    processSteps: ['Inspect', 'Prep', 'Paint', 'Final check'],
    faqs: [],
    relatedSlugs: ['siding', 'deck-installation'],
  },
  {
    slug: 'drywall-installation',
    title: 'Drywall Installation',
    shortDescription: 'Drywall hanging and finishing for smooth, ready-to-paint surfaces.',
    fullDescription:
      'Good drywall work is invisible—flat, consistent, and ready for paint. [Owner review content.]',
    iconKey: 'wall',
    category: 'renovation-interiors',
    enabled: true,
    ownerConfirmed: true,
    seoTitle: 'Drywall Installation | Excellent Carpenters',
    seoDescription: 'Drywall installation and finishing for clean interior surfaces.',
    includes: ['Hanging', 'Taping and mudding', 'Sanding for paint readiness'],
    considerations: ['Framing condition', 'Desired finish level'],
    processSteps: ['Hang', 'Tape', 'Finish coats', 'Sand'],
    faqs: [],
    relatedSlugs: ['interior-painting', 'metal-framing'],
  },
  {
    slug: 'drop-ceiling-installation',
    title: 'Drop Ceiling Installation',
    shortDescription: 'Suspended ceiling systems for commercial and utility spaces.',
    fullDescription:
      'Drop ceilings provide access and a clean finished look in appropriate environments. [Owner review content.]',
    iconKey: 'ceiling',
    category: 'renovation-interiors',
    enabled: true,
    ownerConfirmed: true,
    seoTitle: 'Drop Ceiling Installation | Excellent Carpenters',
    seoDescription: 'Drop ceiling installation for functional, accessible finished ceilings.',
    includes: ['Grid layout', 'Tile or panel installation', 'Access considerations'],
    considerations: ['Existing services above', 'Height requirements'],
    processSteps: ['Layout', 'Install grid', 'Install panels'],
    faqs: [],
    relatedSlugs: ['commercial-services', 'drywall-installation'],
  },
  {
    slug: 'door-installation',
    title: 'Door Installation',
    shortDescription: 'Accurate door fitting for smooth operation and clean appearance.',
    fullDescription:
      'Proper door installation ensures alignment, operation, and finish quality. [Owner review content.]',
    iconKey: 'door',
    category: 'carpentry-installation',
    enabled: true,
    ownerConfirmed: true,
    seoTitle: 'Door Installation | Excellent Carpenters',
    seoDescription: 'Door installation with attention to fit, operation, and finish.',
    includes: ['Opening preparation', 'Hanging and adjustment', 'Hardware installation'],
    considerations: ['Existing frame condition', 'Hardware preferences'],
    processSteps: ['Measure', 'Prep', 'Install', 'Adjust'],
    faqs: [],
    relatedSlugs: ['window-installation', 'custom-carpentry'],
  },
  {
    slug: 'window-installation',
    title: 'Window Installation',
    shortDescription: 'Window fitting focused on seal, operation, and finish details.',
    fullDescription:
      'Window installation requires careful sealing, alignment, and finishing. [Owner review content.]',
    iconKey: 'window',
    category: 'carpentry-installation',
    enabled: true,
    ownerConfirmed: true,
    seoTitle: 'Window Installation | Excellent Carpenters',
    seoDescription: 'Window installation with attention to seal, fit, and finishing.',
    includes: ['Opening preparation', 'Installation', 'Sealing and trim'],
    considerations: ['Existing opening condition', 'Flashing details'],
    processSteps: ['Prep', 'Install', 'Seal', 'Finish'],
    faqs: [],
    relatedSlugs: ['door-installation', 'siding'],
  },
  {
    slug: 'carpet-installation',
    title: 'Carpet Installation',
    shortDescription: 'Carpet fitting with attention to seams, stretch, and transitions.',
    fullDescription:
      'Quality carpet installation depends on proper underlayment, stretching, and clean transitions. [Owner review content.]',
    iconKey: 'carpet',
    category: 'renovation-interiors',
    enabled: true,
    ownerConfirmed: true,
    seoTitle: 'Carpet Installation | Excellent Carpenters',
    seoDescription: 'Carpet installation focused on fit, seams, and transitions.',
    includes: ['Subfloor assessment', 'Installation', 'Transitions'],
    considerations: ['Existing floor condition', 'Pattern matching'],
    processSteps: ['Prep', 'Install', 'Trim and transitions'],
    faqs: [],
    relatedSlugs: ['hardwood-flooring', 'home-remodeling'],
  },
  {
    slug: 'hardwood-flooring',
    title: 'Hardwood Flooring',
    shortDescription: 'Hardwood installation and finishing for durable, attractive floors.',
    fullDescription:
      'Hardwood flooring requires acclimation, careful installation, and appropriate finishing. [Owner review content.]',
    iconKey: 'floor',
    category: 'renovation-interiors',
    enabled: true,
    ownerConfirmed: true,
    seoTitle: 'Hardwood Flooring | Excellent Carpenters',
    seoDescription: 'Hardwood flooring installation with attention to preparation and finish.',
    includes: ['Subfloor prep', 'Installation', 'Finishing as scoped'],
    considerations: ['Moisture levels', 'Species and finish choices'],
    processSteps: ['Prep', 'Install', 'Finish'],
    faqs: [],
    relatedSlugs: ['carpet-installation', 'home-remodeling'],
  },
  {
    slug: 'home-additions',
    title: 'Home Additions',
    shortDescription: 'Addition work planned around structure, flow, and existing home character.',
    fullDescription:
      'Home additions expand living space while connecting thoughtfully to the existing structure. [Owner review: confirm structural and permit-related capabilities.]',
    iconKey: 'addition',
    category: 'construction-structural',
    enabled: true,
    ownerConfirmed: true,
    seoTitle: 'Home Additions | Excellent Carpenters',
    seoDescription: 'Home addition projects with focus on planning, structure, and integration.',
    includes: ['Planning discussion', 'Structural coordination', 'Construction sequencing'],
    considerations: ['Foundation and structural requirements', 'Matching existing finishes'],
    processSteps: ['Concept', 'Scope', 'Estimate', 'Build', 'Handover'],
    faqs: [],
    relatedSlugs: ['general-contracting', 'structural-framing'],
  },
  {
    slug: 'siding',
    title: 'Siding',
    shortDescription: 'Exterior siding installation for protection and refreshed appearance.',
    fullDescription:
      'Siding protects the building envelope and defines exterior character. Proper preparation and detailing matter. [Owner review content.]',
    iconKey: 'siding',
    category: 'construction-structural',
    enabled: true,
    ownerConfirmed: true,
    seoTitle: 'Siding | Excellent Carpenters',
    seoDescription: 'Siding installation focused on weather protection and clean appearance.',
    includes: ['Surface preparation', 'Installation', 'Trim and detailing'],
    considerations: ['Existing sheathing and weather barrier', 'Material choice'],
    processSteps: ['Inspect', 'Prep', 'Install', 'Detail'],
    faqs: [],
    relatedSlugs: ['exterior-painting', 'window-installation'],
  },
];


export function getPublicServices(): Service[] {
  return services.filter((s) => s.enabled && s.ownerConfirmed);
}


export function getEnabledServices(): Service[] {
  return services.filter((s) => s.enabled);
}

export function getServiceBySlug(slug: string): Service | undefined {
  return services.find((s) => s.slug === slug);
}

export function getServicesByCategory(category: ServiceCategory): Service[] {
  return getEnabledServices().filter((s) => s.category === category);
}

export function getRelatedServices(slugs: string[]): Service[] {
  return slugs
    .map((slug) => getServiceBySlug(slug))
    .filter((s): s is Service => !!s && s.enabled);
}
