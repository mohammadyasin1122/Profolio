/**
 * Minimal typings for the untyped `threejs-components` ESM build.
 * Only the surface this project actually uses is declared.
 */
declare module "threejs-components/build/cursors/tubes1.min.js" {
  export type TubesInstance = {
    tubes: {
      setColors: (colors: string[]) => void;
      setLightsColors: (colors: string[]) => void;
    };
    dispose: () => void;
  };

  export type TubesConfig = {
    tubes?: {
      colors?: string[];
      lights?: {
        intensity?: number;
        colors?: string[];
      };
    };
  };

  export default function TubesCursor(
    canvas: HTMLCanvasElement,
    config?: TubesConfig,
  ): TubesInstance;
}
