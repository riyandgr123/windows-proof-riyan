// TOD per beat episode 03: siang kota/pasar (1-8, 10-19),
// senja teras kakek kalimat tanaman (9). Tanpa malam festival.
export const todForShot = (shot: number): 'rbxsoft' | 'golden' | 'rbxnight' | 'rbxnight-lit' =>
  shot === 9 ? 'golden' : 'rbxsoft';
