import * as THREE from "three";
import gsap from "gsap";

export const MOSAIC_VERTEX_SHADER = `
  varying vec2 vUv;

  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

export const MOSAIC_FRAGMENT_SHADER = `
  precision mediump float;

  uniform vec2 u_mouse;
  uniform vec2 u_resolution;
  uniform float u_gridSize;
  uniform float u_strength;
  uniform float u_time;
  uniform sampler2D u_texture;
  uniform float u_randomValue;
  uniform vec2 u_aspect;
  uniform float u_hasTexture;
  varying vec2 vUv;

  float random(vec2 st) {
    return fract(sin(dot(st.xy, vec2(12.9898, 78.233))) * u_randomValue);
  }

  vec2 applyObjectCover(vec2 uv, float planeAspect, float mediaAspect) {
    vec2 scale = vec2(1.0);
    if (mediaAspect > planeAspect) {
      scale.x = planeAspect / mediaAspect;
    } else if (mediaAspect < planeAspect) {
      scale.y = mediaAspect / planeAspect;
    }
    return (uv - 0.5) * scale + 0.5;
  }

  void main() {
    float safePlaneAspect = max(u_aspect.x, 0.001);
    float safeMediaAspect = max(u_aspect.y, 0.001);

    vec2 gridSize = vec2(u_gridSize, u_gridSize);
    vec2 gridCoord = floor(vUv * gridSize) / gridSize;
    vec2 gridCenter = gridCoord + 0.5 / gridSize;

    vec2 mouseDist = (u_mouse - gridCenter) * gridSize;
    vec2 aspectCorrection = safePlaneAspect >= 1.0
      ? vec2(1.0, 1.0 / safePlaneAspect)
      : vec2(safePlaneAspect, 1.0);

    float distToMouse = length(mouseDist * aspectCorrection);
    float effectStrength = 1.0 - smoothstep(0.0, u_gridSize * 0.4, distToMouse);

    vec2 offset = mouseDist * effectStrength * u_strength;

    vec2 distortedUv = vUv;
    if (abs(mouseDist.x * aspectCorrection.x) > abs(mouseDist.y * aspectCorrection.y)) {
      distortedUv.x += offset.x / gridSize.x;
    } else {
      distortedUv.y += offset.y / gridSize.y;
    }

    float randomness = random(gridCoord);
    float randomDelay = randomness * 1.0;
    float fadeInEffect = smoothstep(0.0, 1.0, u_time - randomDelay);

    distortedUv = clamp(distortedUv, vec2(0.0), vec2(1.0));
    vec2 coverUv = applyObjectCover(distortedUv, safePlaneAspect, safeMediaAspect);

    vec4 texColor = texture2D(u_texture, coverUv);
    vec3 rgb = mix(vec3(0.0), texColor.rgb, fadeInEffect);
    float alpha = fadeInEffect * u_hasTexture * texColor.a;

    gl_FragColor = vec4(rgb, alpha);
    #include <colorspace_fragment>
    if (texColor.a < 0.999) {
      gl_FragColor.rgb *= texColor.a;
    }
  }
`;

export interface MosaicUniforms {
  [uniform: string]: THREE.IUniform<unknown>;
  u_mouse: THREE.IUniform<THREE.Vector2>;
  u_resolution: THREE.IUniform<THREE.Vector2>;
  u_gridSize: THREE.IUniform<number>;
  u_strength: THREE.IUniform<number>;
  u_time: THREE.IUniform<number>;
  u_texture: THREE.IUniform<THREE.Texture>;
  u_randomValue: THREE.IUniform<number>;
  u_aspect: THREE.IUniform<THREE.Vector2>;
  u_hasTexture: THREE.IUniform<number>;
}

/**
 * Allocates the initial uniform table for a single WebGL mosaic plane.
 */
export function createMosaicUniforms(
  fallbackTexture: THREE.Texture,
  gridSize: number,
  resolutionW: number,
  resolutionH: number,
  planeAspect: number
): MosaicUniforms {
  return {
    u_mouse: { value: new THREE.Vector2(0.5, 0.5) },
    u_resolution: { value: new THREE.Vector2(resolutionW, resolutionH) },
    u_gridSize: { value: gridSize },
    u_strength: { value: 0.0 },
    u_time: { value: 0.0 },
    u_texture: { value: fallbackTexture },
    u_randomValue: {
      value: 43758.5453123 + Math.random() * (103758.5453123 - 43758.5453123),
    },
    u_aspect: { value: new THREE.Vector2(Math.max(planeAspect, 0.001), 1.0) },
    u_hasTexture: { value: 0.0 },
  };
}

/**
 * Attaches cursor-driven mosaic ripple uniforms to a DOM element and returns a cleanup callback.
 */
export function bindMosaicHover(
  hitTarget: HTMLElement,
  coordElement: HTMLElement,
  uniforms: MosaicUniforms
): () => void {
  let needsSnapOnEntry = true;
  let isStrengthRamping = false;
  let firstMoveDelayPending = true;
  let decayTween: gsap.core.Tween | null = null;

  const isTouchMode = () =>
    document.documentElement.classList.contains("touch");

  const onMouseEnter = () => {
    if (isTouchMode()) return;
    isStrengthRamping = false;
    firstMoveDelayPending = true;
  };

  const onMouseMove = (e: MouseEvent) => {
    if (isTouchMode()) return;
    const rect = coordElement.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;

    const mouseX = (e.clientX - rect.left) / rect.width;
    const mouseY = 1.0 - (e.clientY - rect.top) / rect.height;

    const mouseDuration = needsSnapOnEntry ? 0 : 0.3;
    needsSnapOnEntry = false;

    const strengthDelay = firstMoveDelayPending ? 0.2 : 0;
    firstMoveDelayPending = false;

    if (decayTween) {
      decayTween.kill();
      decayTween = null;
    }

    if (!isStrengthRamping) {
      isStrengthRamping = true;
      gsap.to(uniforms.u_strength, {
        value: 0.8,
        duration: 0.6,
        delay: strengthDelay,
        ease: "power2.out",
        overwrite: true,
      });
    }

    gsap.to(uniforms.u_mouse.value, {
      x: mouseX,
      y: mouseY,
      duration: mouseDuration,
      ease: "power2.out",
      overwrite: true,
      onComplete: () => {
        isStrengthRamping = false;
        decayTween = gsap.to(uniforms.u_strength, {
          value: 0.0,
          duration: 0.6,
          delay: 0.3,
          ease: "power2.out",
          overwrite: "auto",
        });
      },
    });
  };

  const onMouseLeave = () => {
    needsSnapOnEntry = true;
    isStrengthRamping = false;
    firstMoveDelayPending = true;
    if (decayTween) {
      decayTween.kill();
      decayTween = null;
    }
    gsap.killTweensOf(uniforms.u_mouse.value);
    gsap.to(uniforms.u_strength, {
      value: 0.0,
      duration: 0.6,
      ease: "power2.out",
      overwrite: true,
    });
  };

  hitTarget.addEventListener("mouseenter", onMouseEnter, { passive: true });
  hitTarget.addEventListener("mousemove", onMouseMove, { passive: true });
  hitTarget.addEventListener("mouseleave", onMouseLeave, { passive: true });

  return () => {
    hitTarget.removeEventListener("mouseenter", onMouseEnter);
    hitTarget.removeEventListener("mousemove", onMouseMove);
    hitTarget.removeEventListener("mouseleave", onMouseLeave);
    if (decayTween) {
      decayTween.kill();
      decayTween = null;
    }
    gsap.killTweensOf(uniforms.u_mouse.value);
    gsap.killTweensOf(uniforms.u_strength);
  };
}
