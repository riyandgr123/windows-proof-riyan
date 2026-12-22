// TOD per beat: siang (1-10), senja festival (11), malam padam (12-16), malam menyala (17-19)
export const todForShot = (shot: number): 'rbxsoft' | 'golden' | 'rbxnight' | 'rbxnight-lit' =>
  shot <= 10 ? 'rbxsoft' : shot === 11 ? 'golden' : shot <= 16 ? 'rbxnight' : 'rbxnight-lit';
