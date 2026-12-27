/** The space images: loaded one by one, and faded in over the drawn sky. */
import * as THREE from "three";
import { EYE_IMAGES, type EyeImage } from "./sky-shader";

const FOLDER = "/images/play/wormhole";
/** What each part of the picture needs, in the order of the shader's uImages. */
const PARTS: readonly (readonly EyeImage[])[] = [["uOurSky"], ["uOtherSky"], ["uEarth", "uMars", "uSaturn", "uRings"]];
const FADE_SECONDS = 1.2;

export type LoadImage = (url: string) => Promise<THREE.Texture>;

const fromNetwork: LoadImage = async (url) => {
  const texture = await new THREE.TextureLoader().loadAsync(url);
  // The shader reads rows from the top, and picks the size itself.
  texture.flipY = false;
  texture.wrapS = THREE.RepeatWrapping;
  texture.minFilter = THREE.LinearMipmapLinearFilter;
  texture.colorSpace = THREE.NoColorSpace;
  return texture;
};

export class SkyImages {
  readonly textures = new Map<EyeImage, THREE.Texture>();
  /** How far each part has faded in, 0 to 1. */
  readonly shown: [number, number, number] = [0, 0, 0];
  /** Part of the images that came or failed. */
  progress = 0;
  private gone = false;

  constructor(
    small: boolean,
    private readonly onProgress: (progress: number) => void,
    /** Puts the image on the GPU while the loader still covers the picture. */
    upload: (texture: THREE.Texture) => void,
    load: LoadImage = fromNetwork,
  ) {
    let done = 0;
    for (const [, name, file] of EYE_IMAGES) {
      const url = `${FOLDER}/${file}${small && file.endsWith("sky") ? "-small" : ""}.webp`;
      void load(url)
        .then((texture) => {
          if (this.gone) return texture.dispose();
          upload(texture);
          this.textures.set(name, texture);
        })
        // The drawn sky stays in its place.
        .catch((error: unknown) => console.error("[wormhole] image did not load", url, error))
        .finally(() => {
          if (this.gone) return;
          done += 1;
          this.progress = done / EYE_IMAGES.length;
          this.onProgress(this.progress);
        });
    }
  }

  get settled() {
    return this.progress >= 1;
  }

  /** Fades in what has come; at once while nobody sees the picture yet. */
  step(seconds: number, hidden: boolean) {
    PARTS.forEach((names, i) => {
      if (!names.every((name) => this.textures.has(name))) return;
      this.shown[i] = hidden ? 1 : Math.min(1, this.shown[i] + seconds / FADE_SECONDS);
    });
  }

  dispose() {
    this.gone = true;
    for (const texture of this.textures.values()) texture.dispose();
    this.textures.clear();
  }
}
