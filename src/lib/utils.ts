const STAGGER = [
  "animate-fade-in stagger-1",
  "animate-fade-in stagger-2",
  "animate-fade-in stagger-3",
  "animate-fade-in stagger-4",
  "animate-fade-in stagger-5",
] as const;

export function staggerAnim(index: number): string {
  return STAGGER[Math.min(index, STAGGER.length - 1)];
}
