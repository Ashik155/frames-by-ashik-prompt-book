export const colors = {
  bg: '#F5ECD7',
  ink: '#1C1C1E',
  gold: '#C9A84C',
  inkSoft: '#4A4A4D',
  cardBg: '#FBF6E9',
  shadow: '0 2px 12px rgba(28,28,30,0.06)',
} as const;

export const radius = '12px';

export const categoryLabels: Record<string, string> = {
  'couple-freestyle': 'Freestyle',
  'bride-solo': 'Bride Solo',
  'groom-solo': 'Groom Solo',
  'couple-wedding': 'Couple',
  'family-group': 'Family',
  'bridal-party': 'Bridal Party',
  'hindu-traditions': 'Hindu',
  'muslim-traditions': 'Muslim',
  'sikh-traditions': 'Sikh',
  'christian-traditions': 'Christian',
  'composition': 'Composition',
  'shy-icebreakers': 'Shy-Friendly',
};

export const categoryIntros: Record<string, string> = {
  "couple-freestyle": "Engagement sessions, golden hour, urban exploration — build chemistry before the wedding day.",
  "bride-solo": "Portraits that reveal who she is, not just what she's wearing.",
  "groom-solo": "Still, considered frames. Let him be a person, not a prop.",
  "couple-wedding": "The day itself — formals that don't feel formal, candid moments with a beginning and end.",
  "family-group": "Multi-generational frames that feel like heirlooms, not school photos.",
  "bridal-party": "Energy, chaos, friendship — direct the party without losing the fun.",
  "hindu-traditions": "Sacred moments of haldi, jaimala, pheras, and vidaai — shot with specific intention.",
  "muslim-traditions": "Nikah, sehrabandi, walima — moments of dua and quiet beauty.",
  "sikh-traditions": "Milni, anand karaj, laavan — the gurdwara's warm light and solemn joy.",
  "christian-traditions": "Processional to recessional — the moments that fill the edit.",
  "composition": "Technical prompts that teach a framing technique and apply it to a real moment.",
  "shy-icebreakers": "Activity-layered prompts that give the couple something to do, so their face stops performing.",
};
