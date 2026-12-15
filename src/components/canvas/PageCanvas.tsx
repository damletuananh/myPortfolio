"use client";

import React, { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import * as THREE from "three";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  MOSAIC_FRAGMENT_SHADER,
  MOSAIC_VERTEX_SHADER,
  bindMosaicHover,
  createMosaicUniforms,
  type MosaicUniforms,
} from "@/lib/shaders/mosaic";

gsap.registerPlugin(ScrollTrigger);

interface PagePlaneItem {
  element: HTMLElement;
  scene: THREE.Scene;
  camera: THREE.PerspectiveCamera;
  geometry: THREE.PlaneGeometry;
  material: THREE.ShaderMaterial;
  uniforms: MosaicUniforms;
  dispose: () => void;
}

export function PageCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pathname = usePathname();

  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const emptyTextureRef = useRef<THREE.DataTexture | null>(null);
  const scenesRef = useRef<PagePlaneItem[]>([]);
  const dimensionsRef = useRef({
    width: 1,
    height: 1,
    canvasHeight: 301,
  });
  const ensureLoopRef = useRef<() => void>(() => {});

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: true,
        powerPreference: "high-performance",
        precision: "mediump",
        preserveDrawingBuffer: true,
      });
    } catch {
      document.documentElement.classList.add("no-webgl");
      return;
    }

    rendererRef.current = renderer;
    renderer.setClearColor(0x000000, 0);

    const emptyTexture = new THREE.DataTexture(
      new Uint8Array([0, 0, 0, 0]),
      1,
      1
    );
    emptyTexture.needsUpdate = true;
    emptyTextureRef.current = emptyTexture;

    const applySize = () => {
      const w = window.innerWidth || 1;
      const h = window.innerHeight || 1;
      const canvasH = h + 300;
      dimensionsRef.current = { width: w, height: h, canvasHeight: canvasH };

      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(w, canvasH, true);
      renderer.setClearColor(0x000000, 0);
      renderer.setScissorTest(false);
      renderer.clear();

      for (const item of scenesRef.current) {
        item.uniforms.u_resolution.value.set(w, h);
      }
    };

    applySize();

    const syncScrollTransform = () => {
      canvas.style.transform = `translate3d(0, ${window.scrollY}px, 0)`;
    };
    syncScrollTransform();

    const onResize = () => {
      const w = window.innerWidth || 1;
      const h = window.innerHeight || 1;
      const widthChanged = w !== dimensionsRef.current.width;
      const heightChanged = h !== dimensionsRef.current.height;
      const isTouchOnly = document.documentElement.classList.contains("touch");
      // Handle desktop height-only resizes cleanly while avoiding small mobile URL-bar jitter
      const isDesktopHeightResize = !isTouchOnly && w > 1080 && heightChanged;
      const isLargeHeightShift =
        Math.abs(h - dimensionsRef.current.height) > 160;

      if (widthChanged || isDesktopHeightResize || isLargeHeightShift) {
        applySize();
      }
    };

    window.addEventListener("resize", onResize);
    window.addEventListener("scroll", syncScrollTransform, { passive: true });

    let isRunning = false;

    const renderFrame = () => {
      const scenes = scenesRef.current;
      if (scenes.length === 0) {
        renderer.setClearColor(0x000000, 0);
        renderer.setScissorTest(false);
        renderer.clear();
        gsap.ticker.remove(renderFrame);
        isRunning = false;
        return;
      }

      syncScrollTransform();

      const { width: vw, canvasHeight } = dimensionsRef.current;

      renderer.setClearColor(0x000000, 0);
      renderer.setScissorTest(false);
      renderer.clear();
      renderer.setScissorTest(true);

      for (const item of scenes) {
        let rendered = false;

        if (
          item.uniforms.u_hasTexture.value >= 0.5 &&
          item.uniforms.u_time.value > 0.001
        ) {
          const rect = item.element.getBoundingClientRect();
          const w = rect.width;
          const h = rect.height;

          if (
            w > 0 &&
            h > 0 &&
            rect.bottom >= -100 &&
            rect.top <= canvasHeight - 100 &&
            rect.right >= 0 &&
            rect.left <= vw
          ) {
            const left = rect.left;
            const bottom = canvasHeight - (rect.bottom + 100);

            const scissorLeft = Math.max(0, left);
            const scissorBottom = Math.max(0, bottom);
            const scissorRight = Math.min(vw, left + w);
            const scissorTop = Math.min(canvasHeight, bottom + h);
            const scissorW = scissorRight - scissorLeft;
            const scissorH = scissorTop - scissorBottom;

            if (scissorW > 0 && scissorH > 0) {
              item.uniforms.u_aspect.value.x = w / h;

              renderer.setViewport(left, bottom, w, h);
              renderer.setScissor(scissorLeft, scissorBottom, scissorW, scissorH);
              renderer.render(item.scene, item.camera);
              rendered = true;
            }
          }
        }

        item.element.classList.toggle("webgl-active", rendered);
      }
    };

    ensureLoopRef.current = () => {
      if (!isRunning && scenesRef.current.length > 0) {
        isRunning = true;
        gsap.ticker.add(renderFrame);
      }
    };

    ensureLoopRef.current();

    return () => {
      gsap.ticker.remove(renderFrame);
      isRunning = false;
      ensureLoopRef.current = () => {};
      window.removeEventListener("resize", onResize);
      window.removeEventListener("scroll", syncScrollTransform);

      for (const item of scenesRef.current) {
        item.dispose();
      }
      scenesRef.current = [];

      emptyTexture.dispose();
      emptyTextureRef.current = null;
      renderer.dispose();
      rendererRef.current = null;
    };
  }, []);

  useEffect(() => {
    const renderer = rendererRef.current;
    const emptyTexture = emptyTextureRef.current;
    if (!renderer || !emptyTexture) return;

    let cancelled = false;
    let rafHandle = 0;

    const teardownScenes = () => {
      for (const item of scenesRef.current) {
        item.dispose();
      }
      scenesRef.current = [];
      if (rendererRef.current) {
        rendererRef.current.setClearColor(0x000000, 0);
        rendererRef.current.setScissorTest(false);
        rendererRef.current.clear();
      }
    };

    const buildSceneForElement = (
      el: HTMLElement,
      navRevealOffset = 0
    ): PagePlaneItem => {
      let disposed = false;
      let videoBound = false;
      const triggers: ScrollTrigger[] = [];
      const ownedTextures: THREE.Texture[] = [];
      let createdVideoEl: HTMLVideoElement | null = null;
      let boundVideoEl: HTMLVideoElement | null = null;

      const onVideoData = () => {
        if (disposed || videoBound || !boundVideoEl) return;
        if (
          boundVideoEl.readyState < HTMLMediaElement.HAVE_CURRENT_DATA ||
          boundVideoEl.videoWidth <= 0
        ) {
          return;
        }
        videoBound = true;
        boundVideoEl.removeEventListener("loadeddata", onVideoData);
        boundVideoEl.removeEventListener("canplay", onVideoData);

        const vidTex = new THREE.VideoTexture(boundVideoEl);
        vidTex.colorSpace = THREE.SRGBColorSpace;
        vidTex.generateMipmaps = true;
        vidTex.minFilter = THREE.LinearMipmapLinearFilter;
        vidTex.magFilter = THREE.LinearFilter;
        ownedTextures.push(vidTex);

        uniforms.u_texture.value = vidTex;
        uniforms.u_aspect.value.y =
          boundVideoEl.videoWidth / Math.max(boundVideoEl.videoHeight, 1);
        uniforms.u_hasTexture.value = 1.0;
        el.classList.add("hide");
        el.classList.remove("fallback-only");
        triggerPendingReveal();
      };

      const onVideoError = () => {
        if (disposed) return;
        loadImageTexture(true);
      };

      const imageSrc =
        el.getAttribute("data-image-src") ??
        el.getAttribute("data-image") ??
        "";
      const respImageSrc =
        el.getAttribute("data-resp-image-src") ??
        el.getAttribute("data-resp-image") ??
        "";
      const videoSrc =
        el.getAttribute("data-video-src") ??
        el.getAttribute("data-video") ??
        "";
      const biggerGrid =
        (el.getAttribute("data-bigger-grid") ??
          el.getAttribute("data-biggerGrid")) === "true";
      const delayAttr = parseFloat(el.getAttribute("data-delay") ?? "0") || 0;
      const isHeaderHero = el.classList.contains("loadCanvasHeaderBlock");

      const rect = el.getBoundingClientRect();
      const { width: vw, height: vh } = dimensionsRef.current;

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(50, 1, 1, 10);
      camera.position.z = 2.1;

      const geometry = new THREE.PlaneGeometry(2, 2, 50, 50);
      const uniforms = createMosaicUniforms(
        emptyTexture,
        biggerGrid ? 20.0 : 15.0,
        vw,
        vh,
        rect.width / Math.max(rect.height, 1)
      );

      const material = new THREE.ShaderMaterial({
        vertexShader: MOSAIC_VERTEX_SHADER,
        fragmentShader: MOSAIC_FRAGMENT_SHADER,
        uniforms,
        transparent: true,
        depthWrite: false,
      });

      const mesh = new THREE.Mesh(geometry, material);
      scene.add(mesh);

      const hitTarget =
        (el.classList.contains("mouseTrigger")
          ? el
          : el.closest<HTMLElement>(".mouseTrigger")) ?? el;
      const cleanupHover = bindMosaicHover(hitTarget, el, uniforms);

      let hasStartedLoad = false;
      let hasRevealed = false;
      let pendingReveal = false;
      let imageLoaded = false;

      const isAboveFold = isHeaderHero || rect.top < window.innerHeight * 0.95;

      const runRevealTween = () => {
        if (disposed || hasRevealed) return;
        hasRevealed = true;
        const navOffset = isAboveFold ? navRevealOffset : 0;
        const baseDelay = isHeaderHero ? 0.45 : 0.15;
        gsap.to(uniforms.u_time, {
          value: 3.0,
          duration: 2.0,
          delay: baseDelay + delayAttr + navOffset,
          ease: "power1.out",
          overwrite: "auto",
        });
      };

      const triggerPendingReveal = () => {
        if (disposed || hasRevealed || !pendingReveal) return;
        if (uniforms.u_hasTexture.value < 0.5) return;
        runRevealTween();
      };

      const triggerReveal = () => {
        if (disposed || hasRevealed) return;
        if (uniforms.u_hasTexture.value < 0.5) {
          pendingReveal = true;
          return;
        }
        runRevealTween();
      };

      const textureLoader = new THREE.TextureLoader();

      const loadImageTexture = (asFallback = false) => {
        if (disposed || imageLoaded) return;
        const isCompact = window.innerWidth <= 1080;
        const chosenSrc =
          isCompact && respImageSrc
            ? respImageSrc
            : imageSrc || respImageSrc;
        if (!chosenSrc) return;

        imageLoaded = true;
        textureLoader.load(
          chosenSrc,
          (tex) => {
            if (disposed) {
              tex.dispose();
              return;
            }
            // If VideoTexture already took over, keep video unless fallback
            if (
              !asFallback &&
              (videoBound ||
                (boundVideoEl &&
                  boundVideoEl.readyState >=
                    HTMLMediaElement.HAVE_CURRENT_DATA &&
                  boundVideoEl.videoWidth > 0))
            ) {
              tex.dispose();
              return;
            }
            tex.colorSpace = THREE.SRGBColorSpace;
            tex.generateMipmaps = true;
            tex.minFilter = THREE.LinearMipmapLinearFilter;
            tex.magFilter = THREE.LinearFilter;
            ownedTextures.push(tex);

            uniforms.u_texture.value = tex;
            const img = tex.image as HTMLImageElement | undefined;
            if (img && img.width && img.height) {
              uniforms.u_aspect.value.y = img.width / img.height;
            }
            uniforms.u_hasTexture.value = 1.0;
            el.classList.add("hide");
            el.classList.remove("fallback-only");
            triggerPendingReveal();
          },
          undefined,
          () => {
            imageLoaded = false;
            if (!disposed) {
              el.classList.add("fallback-only");
            }
          }
        );
      };

      const shouldUseVideo = window.innerWidth > 1080 && Boolean(videoSrc);

      const loadMedia = () => {
        if (disposed || hasStartedLoad) return;
        hasStartedLoad = true;
        el.classList.add("loaded");

        if (shouldUseVideo) {
          // Load poster image immediately so frame never flashes black while video buffers
          if (imageSrc) {
            loadImageTexture(false);
          }

          let videoEl = el.querySelector("video");
          if (!videoEl) {
            videoEl = document.createElement("video");
            videoEl.className = "playVideoCanvasOnScroll";
            videoEl.muted = true;
            videoEl.playsInline = true;
            videoEl.autoplay = true;
            videoEl.loop = true;
            videoEl.preload = "auto";
            videoEl.src = videoSrc;
            el.appendChild(videoEl);
            createdVideoEl = videoEl;
          } else {
            videoEl.muted = true;
            videoEl.playsInline = true;
            videoEl.loop = true;
            videoEl.preload = "auto";
            if (!videoEl.getAttribute("src") && !videoEl.currentSrc) {
              videoEl.src = videoSrc;
            }
          }

          boundVideoEl = videoEl;
          videoEl.addEventListener("loadeddata", onVideoData);
          videoEl.addEventListener("canplay", onVideoData);
          videoEl.addEventListener("error", onVideoError);

          if (videoEl.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA) {
            onVideoData();
          } else {
            videoEl.load();
          }

          videoEl.play().catch(() => {});

          const playTrigger = ScrollTrigger.create({
            trigger: el,
            start: "0% 120%",
            end: "120% 0%",
            onEnter: () => boundVideoEl?.play().catch(() => {}),
            onEnterBack: () => boundVideoEl?.play().catch(() => {}),
            onLeave: () => boundVideoEl?.pause(),
            onLeaveBack: () => boundVideoEl?.pause(),
          });
          triggers.push(playTrigger);
        } else {
          loadImageTexture(false);
        }
      };

      if (isHeaderHero) {
        loadMedia();
        triggerReveal();
      } else {
        if (!shouldUseVideo) {
          // Preload static card textures upfront so scrolling down reveals immediately
          loadMedia();
        } else {
          const loadTrigger = ScrollTrigger.create({
            trigger: el,
            start: "0% 250%",
            end: "0% 250%",
            once: true,
            onEnter: loadMedia,
            onEnterBack: loadMedia,
          });
          triggers.push(loadTrigger);

          if (rect.top < window.innerHeight * 2.5) {
            loadMedia();
          }
        }

        const revealTrigger = ScrollTrigger.create({
          trigger: el,
          start: "0% 92%",
          end: "0% 92%",
          once: true,
          onEnter: triggerReveal,
          onEnterBack: triggerReveal,
        });
        triggers.push(revealTrigger);

        if (rect.top < window.innerHeight * 0.92) {
          triggerReveal();
        }
      }

      const dispose = () => {
        disposed = true;
        videoBound = false;
        cleanupHover();
        gsap.killTweensOf(uniforms.u_time);
        el.classList.remove("hide", "loaded", "webgl-active", "fallback-only");

        for (const t of triggers) {
          t.kill();
        }

        if (boundVideoEl) {
          boundVideoEl.removeEventListener("loadeddata", onVideoData);
          boundVideoEl.removeEventListener("canplay", onVideoData);
          boundVideoEl.removeEventListener("error", onVideoError);
          boundVideoEl.pause();
          if (createdVideoEl) {
            createdVideoEl.removeAttribute("src");
            createdVideoEl.load();
            createdVideoEl.remove();
          }
          boundVideoEl = null;
          createdVideoEl = null;
        }

        for (const tex of ownedTextures) {
          tex.dispose();
        }
        geometry.dispose();
        material.dispose();
      };

      return {
        element: el,
        scene,
        camera,
        geometry,
        material,
        uniforms,
        dispose,
      };
    };

    const queryCanvasElements = () =>
      Array.from(
        document.querySelectorAll<HTMLElement>(
          ".innerCanvas:not(.errorCanvasWrapper .innerCanvas)"
        )
      ).filter(
        (el) =>
          el.getClientRects().length > 0 &&
          window.getComputedStyle(el).display !== "none"
      );

    const isSameElementList = (elements: HTMLElement[]) => {
      const existing = scenesRef.current;
      return (
        existing.length === elements.length &&
        existing.every((item, idx) => item.element === elements[idx])
      );
    };

    const rebuildScenes = (navRevealOffset = 0) => {
      if (cancelled) return;
      const elements = queryCanvasElements();

      if (isSameElementList(elements) && navRevealOffset === 0) {
        ScrollTrigger.refresh();
        ensureLoopRef.current();
        return;
      }

      teardownScenes();
      scenesRef.current = elements.map((el) =>
        buildSceneForElement(el, navRevealOffset)
      );
      ScrollTrigger.refresh();
      ensureLoopRef.current();
    };

    let mutationRaf = 0;

    if (!document.documentElement.classList.contains("is-changing")) {
      rafHandle = requestAnimationFrame(() => {
        rafHandle = 0;
        rebuildScenes(0);
      });
    }

    const onPageReady = (event: Event) => {
      if (rafHandle) {
        cancelAnimationFrame(rafHandle);
        rafHandle = 0;
      }
      if (mutationRaf) {
        cancelAnimationFrame(mutationRaf);
        mutationRaf = 0;
      }
      const detail = (
        event as CustomEvent<{ source?: string; revealOffset?: number }>
      ).detail;
      const navOffset =
        detail?.source === "nav"
          ? typeof detail.revealOffset === "number"
            ? detail.revealOffset
            : 0.25
          : 0;
      rebuildScenes(navOffset);
    };

    const pageContainer = document.getElementById("pageContainer");
    const domObserver = pageContainer
      ? new MutationObserver(() => {
          if (document.documentElement.classList.contains("is-changing")) {
            return;
          }
          if (isSameElementList(queryCanvasElements())) {
            return;
          }
          if (!rafHandle && !mutationRaf) {
            mutationRaf = requestAnimationFrame(() => {
              mutationRaf = 0;
              rebuildScenes(0);
            });
          }
        })
      : null;

    domObserver?.observe(pageContainer!, {
      childList: true,
      subtree: true,
    });
    window.addEventListener("portfolio:page-ready", onPageReady);

    return () => {
      cancelled = true;
      if (rafHandle) cancelAnimationFrame(rafHandle);
      if (mutationRaf) cancelAnimationFrame(mutationRaf);
      domObserver?.disconnect();
      window.removeEventListener("portfolio:page-ready", onPageReady);
      teardownScenes();
    };
  }, [pathname]);

  return (
    <div className="pageCanvasWrapper">
      <canvas ref={canvasRef} id="pageCanvas" />
    </div>
  );
}

export default PageCanvas;
