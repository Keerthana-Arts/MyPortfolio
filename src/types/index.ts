export interface ArtPiece {
  id: string;
  title: string;
  description: string;
  medium: string;
  year: string;
  catCommentary: string;
  color: string;
  generator: (ctx: CanvasRenderingContext2D, size: number, time: number) => void;
  animationType: 'breathe' | 'twinkle' | 'float' | 'none';
}