declare module "threejs-components/build/cursors/tubes1.min.js" {
  export interface TubesApp {
    tubes: {
      setColors(colors: string[]): void;
      setLightsColors(colors: string[]): void;
    };
    dispose?: () => void;
  }

  export interface TubesOptions {
    tubes?: {
      colors?: string[];
      lights?: {
        intensity?: number;
        colors?: string[];
      };
    };
  }

  export default function TubesCursor(
    canvas: HTMLCanvasElement,
    options?: TubesOptions
  ): TubesApp;
}