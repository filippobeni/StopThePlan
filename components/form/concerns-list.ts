export interface Concern {
  id: string
  label: string
  placeholder: string
}

export const CONCERNS: Concern[] = [
  {
    id: 'traffic_parking',
    label: 'Impact on local traffic and parking',
    placeholder:
      'e.g. The junction at [road] already queues at peak times; this development adds X units with no road improvements proposed.',
  },
  {
    id: 'natural_light',
    label: 'Loss of natural light to neighbouring properties',
    placeholder:
      'e.g. The proposed extension would be directly south of my kitchen window and block light for most of the day.',
  },
  {
    id: 'noise_construction',
    label: 'Noise and disturbance during construction',
    placeholder: 'e.g. Construction would take place adjacent to a school during term time.',
  },
  {
    id: 'noise_operational',
    label: 'Noise and disturbance once built/occupied',
    placeholder:
      'e.g. The proposed use is a commercial kitchen operating until midnight in a residential street.',
  },
  {
    id: 'design_character',
    label: 'Design out of character with the area',
    placeholder:
      'e.g. The proposal is four storeys in a street of two-storey Victorian terraces.',
  },
  {
    id: 'privacy_overlooking',
    label: 'Impact on privacy / overlooking',
    placeholder:
      'e.g. The first-floor rear windows would look directly into our garden and ground-floor rooms.',
  },
  {
    id: 'overdevelopment',
    label: 'Overdevelopment / density too high',
    placeholder:
      'e.g. 40 units on a site that the local plan allocates for 15.',
  },
  {
    id: 'green_space_trees',
    label: 'Loss of green space or trees',
    placeholder: 'e.g. The site contains three mature oaks subject to a TPO.',
  },
  {
    id: 'flooding_drainage',
    label: 'Flooding or drainage concerns',
    placeholder:
      'e.g. Our road flooded twice last winter; this development would increase surface run-off.',
  },
  {
    id: 'infrastructure',
    label: 'Impact on local infrastructure',
    placeholder:
      'e.g. The local GP surgery is already at capacity; 80 new homes would worsen this significantly.',
  },
  {
    id: 'heritage_conservation',
    label: 'Heritage or conservation area impact',
    placeholder:
      'e.g. The site is within the [Name] Conservation Area and the proposed design does not respect the historic character.',
  },
  {
    id: 'agricultural_land',
    label: 'Loss of agricultural land',
    placeholder:
      'e.g. This is Grade 2 agricultural land — development should be directed to brownfield sites first.',
  },
  {
    id: 'protected_species',
    label: 'Impact on protected species or biodiversity',
    placeholder:
      'e.g. A bat survey was not included in the application documents despite known bat roosts on the site.',
  },
  {
    id: 'other',
    label: 'Other',
    placeholder: 'Describe your concern here.',
  },
]
