/**
 * Apple-style scroll choreography.
 *
 * One object travels the whole page. Each section owns a keyframe, and the
 * scene interpolates between them as the visitor scrolls — so the object
 * reframes itself for every section instead of sitting still.
 *
 * x/y are in world units, scale is a multiplier, rotation is in radians.
 */
export type SceneKeyframe = {
  /** Section element id this keyframe belongs to. */
  id: string;
  x: number;
  y: number;
  z: number;
  scale: number;
  rotX: number;
  rotY: number;
};

export const sceneKeyframes: SceneKeyframe[] = [
  // Hero — sits high and behind the headline so it haloes the name rather than
  // landing on the tagline and CTAs, which stay on clean black.
  // y/scale are derived from the measured hero layout: the headline block sits
  // ~22% above viewport centre, which is 1.35 world units at this depth.
  { id: "top", x: 0, y: 1.3, z: -1.2, scale: 0.78, rotX: -0.12, rotY: 0.4 },
  // About — steps aside so the bio column reads cleanly.
  { id: "about", x: 1.5, y: -0.1, z: -1.2, scale: 0.72, rotX: 0.1, rotY: 1.5 },
  // Services — crosses to the other side.
  { id: "services", x: -1.7, y: 0.1, z: -1.6, scale: 0.62, rotX: -0.25, rotY: 2.7 },
  // Experience — recedes behind the timeline.
  { id: "experience", x: 1.6, y: 0, z: -2.2, scale: 0.55, rotX: 0.2, rotY: 3.9 },
  // Projects — furthest back, the grid is the hero here.
  { id: "projects", x: -1.5, y: -0.15, z: -2.8, scale: 0.48, rotX: -0.15, rotY: 5.2 },
  // Skills — drifts back in.
  { id: "skills", x: 1.4, y: 0.1, z: -2.0, scale: 0.58, rotX: 0.25, rotY: 6.4 },
  // FAQ — quiet, low and small.
  { id: "faq", x: -1.3, y: -0.05, z: -2.4, scale: 0.5, rotX: -0.1, rotY: 7.5 },
  // Contact — returns toward centre but stays back and small, so it frames the
  // closing CTA instead of sitting on top of it.
  { id: "contact", x: 1.1, y: -0.15, z: -2.3, scale: 0.56, rotX: 0.05, rotY: 8.6 },
];
