(() => {
  "use strict";

  window.createPortfolioKeyframes3D = function createPortfolioKeyframes3D({ canvas } = {}) {
    const THREE = window.THREE;
    if (!THREE || !canvas) return null;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const coarsePointer = window.matchMedia("(pointer: coarse)");
    const saveData = Boolean(navigator.connection?.saveData);
    const geometries = createGeometries(THREE);
    const materials = new Set();
    const stages = [];
    const frames = [];
    const works = {};
    const pipeline = [];
    const CV_FRAME_INTERVAL = 1000 / 30;
    const CONTACT_FOLLOW_SCALE = .6;
    const markerPlacement = {
      parent: canvas.parentNode,
      nextSibling: canvas.nextSibling,
      className: canvas.className,
      style: canvas.getAttribute("style")
    };
    let cv = null;
    let hero = null;
    let about = null;
    let contact = null;
    let intersectionObserver = null;
    let resizeObserver = null;
    let animationFrame = 0;
    let cvRenderTimer = 0;
    let disposed = false;
    let contextLost = false;
    let canvasActivated = false;

    function createStage(name, parent, owner, options = {}) {
      if (!parent || !owner) return null;
      const stageCanvas = options.canvas || document.createElement("canvas");
      stageCanvas.classList.add("local-webgl-keyframe");
      stageCanvas.setAttribute("aria-hidden", "true");
      stageCanvas.dataset.keyframeStage = name;
      Object.assign(stageCanvas.style, options.canvasStyle || {});
      parent.prepend(stageCanvas);

      const scene = new THREE.Scene();
      const camera = options.orthographic
        ? new THREE.OrthographicCamera(-1, 1, 1, -1, .1, 20000)
        : new THREE.PerspectiveCamera(45, 1, .1, 20000);
      const ambientLight = new THREE.AmbientLight(0xffffff, .68);
      const keyLight = new THREE.DirectionalLight(0xffffff, .92);
      const fillLight = new THREE.DirectionalLight(0xb8c5d8, .2);
      scene.add(ambientLight, keyLight, fillLight);

      const stage = {
        name,
        parent,
        owner,
        canvas: stageCanvas,
        scene,
        camera,
        keyLight,
        fillLight,
        frames: [],
        renderer: null,
        visible: false,
        dirty: true,
        needsLayout: true,
        width: 0,
        height: 0,
        pixelRatio: 0,
        orthographic: Boolean(options.orthographic),
        pixelRatioMultiplier: options.pixelRatioMultiplier || 1,
        ratioLimit: options.ratioLimit || 1.25,
        lowPowerRatioLimit: options.lowPowerRatioLimit || 1,
        pixelBudget: options.pixelBudget || 1600000,
        primary: stageCanvas === canvas
      };
      stages.push(stage);
      return stage;
    }

    const overscanStyle = {
      left: "-32%",
      top: "-32%",
      width: "164%",
      height: "164%"
    };
    const cvElement = document.querySelector("[data-cv-keyframe]");
    const cvWidget = document.querySelector("[data-cv-widget]");
    const heroElement = document.querySelector('[data-section-kf="hero"]');
    const motionElement = document.querySelector('[data-showcase-kf="motion"]');
    const aiElement = document.querySelector('[data-showcase-kf="ai"]');
    const pipelineTrack = document.querySelector("[data-pipeline-track]");
    const aboutElement = document.querySelector('[data-section-kf="about"]');
    const contactElement = document.querySelector('[data-section-kf="contact"]');
    const contactSection = document.querySelector("#contact");

    const stageMap = {
      cv: createStage("cv", cvElement, cvWidget, {
        ratioLimit: 1.5,
        lowPowerRatioLimit: 1,
        pixelBudget: 220000,
        canvasStyle: {
          left: "-20px",
          top: "-20px",
          width: "min(320px, calc(100vw - 4px))",
          height: "104px",
          zIndex: "0"
        }
      }),
      hero: createStage("hero", heroElement, document.querySelector("[data-hero]"), {
        canvas,
        canvasStyle: overscanStyle
      }),
      motion: createStage("motion", motionElement, document.querySelector('[data-showcase="motion"]'), {
        canvasStyle: overscanStyle
      }),
      ai: createStage("ai", aiElement, document.querySelector('[data-showcase="ai"]'), {
        canvasStyle: overscanStyle
      }),
      pipeline: createStage("pipeline", pipelineTrack, document.querySelector("[data-pipeline-story]"), {
        orthographic: true,
        pixelRatioMultiplier: 1.62,
        ratioLimit: 3.25,
        lowPowerRatioLimit: 1.5,
        pixelBudget: 5000000,
        canvasStyle: { left: "0", top: "0", width: "100%", height: "100%", zIndex: "0" }
      }),
      about: createStage("about", aboutElement, document.querySelector("[data-about-section]"), {
        canvasStyle: overscanStyle
      }),
      contact: createStage("contact", contactSection, contactSection, {
        canvasStyle: { left: "0", top: "0", width: "100%", height: "100%", zIndex: "2" }
      })
    };

    function makeMaterial(color, { cut = false } = {}) {
      const material = new THREE.MeshPhongMaterial({
        color,
        flatShading: true,
        shininess: cut ? 38 : 92,
        specular: cut ? 0x101715 : 0x25282d,
        side: THREE.FrontSide
      });
      materials.add(material);
      return material;
    }

    function darken(color, amount = .7) {
      return new THREE.Color(color).multiplyScalar(amount).getHex();
    }

    function createHalf(side, color) {
      const group = new THREE.Group();
      const outerMaterial = makeMaterial(color);
      const cutMaterial = makeMaterial(darken(color, .68), { cut: true });
      group.add(
        new THREE.Mesh(geometries[`${side}Outer`], outerMaterial),
        new THREE.Mesh(geometries[`${side}Cut`], cutMaterial)
      );
      return { group, materials: [outerMaterial, cutMaterial] };
    }

    function registerFrame(frame, stage) {
      if (!frame?.element || !stage) return null;
      frame.stage = stage;
      frame.anchor = new THREE.Group();
      frame.motion = new THREE.Group();
      frame.anchor.add(frame.motion);
      frame.anchor.visible = false;
      frame.scale = 1;
      frame.opacity = 1;
      frame.ready = false;
      frame.sizeFactor ??= .88;
      stage.scene.add(frame.anchor);
      stage.frames.push(frame);
      frames.push(frame);
      return frame;
    }

    function createHorizontalFrame(element, stage, colors, options = {}) {
      const frame = registerFrame({
        element,
        materials: [],
        sizeFactor: options.sizeFactor
      }, stage);
      if (!frame) return null;

      const top = createHalf("top", colors[0]);
      const bottom = createHalf("bottom", colors[1]);
      frame.topPivot = new THREE.Group();
      frame.bottomPivot = new THREE.Group();
      frame.topPivot.position.y = 1;
      frame.bottomPivot.position.y = -1;
      top.group.position.y = -1;
      bottom.group.position.y = 1;
      frame.topPivot.add(top.group);
      frame.bottomPivot.add(bottom.group);
      frame.motion.add(frame.topPivot, frame.bottomPivot);
      frame.materials.push(...top.materials, ...bottom.materials);
      frame.topCutMaterial = top.materials[1];
      frame.bottomCutMaterial = bottom.materials[1];
      return frame;
    }

    function createSideFrame(element, stage, colors, options = {}) {
      const frame = registerFrame({
        element,
        materials: [],
        sizeFactor: options.sizeFactor
      }, stage);
      if (!frame) return null;

      const left = createHalf("left", colors[0]);
      const right = createHalf("right", colors[1]);
      frame.leftHalf = left.group;
      frame.rightHalf = right.group;
      frame.motion.add(frame.leftHalf, frame.rightHalf);
      frame.materials.push(...left.materials, ...right.materials);
      return frame;
    }

    function createCvPyramidFrame(element, stage, color, options = {}) {
      const frame = registerFrame({
        element,
        materials: [],
        sizeFactor: options.sizeFactor
      }, stage);
      if (!frame) return null;

      const pyramid = createHalf("top", color);
      pyramid.materials[0].side = THREE.DoubleSide;
      frame.pyramidPivot = new THREE.Group();
      pyramid.group.position.y = -1;
      frame.pyramidPivot.add(pyramid.group);
      frame.motion.add(frame.pyramidPivot);
      frame.cutMaterial = pyramid.materials[1];
      frame.materials.push(...pyramid.materials);
      return frame;
    }

    cv = createCvPyramidFrame(cvElement, stageMap.cv, 0xee967f, {
      sizeFactor: .76
    });
    if (cv) {
      const initiallyOpen = cvWidget?.classList.contains("is-open");
      cv.open = initiallyOpen ? 1 : 0;
      cv.targetOpen = cv.open;
      cv.spin = .28;
      cv.transition = null;
      cv.lastTime = performance.now();
      cv.lastFrameAt = 0;
      cv.bottomSplitPixels = 230;
    }

    hero = createSideFrame(heroElement, stageMap.hero, [0xb06f5e, 0x7f554c], {
      sizeFactor: .44
    });
    if (hero) {
      hero.turn = 0;
      hero.splitPixels = 0;
    }

    works.motion = createHorizontalFrame(
      motionElement,
      stageMap.motion,
      [0xb38a3f, 0x826a38]
    );
    works.ai = createHorizontalFrame(
      aiElement,
      stageMap.ai,
      [0x667fb0, 0x4f6388]
    );

    const pipelineColors = [
      [0x99785f, 0x6f5949],
      [0x607392, 0x46556e],
      [0x78906d, 0x596b52],
      [0xa06f82, 0x755361],
      [0x766b92, 0x574f6c]
    ];
    document.querySelectorAll("[data-pipeline-node]").forEach((node, index) => {
      const frame = createHorizontalFrame(
        node.querySelector(".stage-symbol"),
        stageMap.pipeline,
        pipelineColors[index] || pipelineColors[pipelineColors.length - 1]
      );
      if (frame) {
        frame.progress = 0;
        frame.opacity = index === 0 ? 1 : 0;
        pipeline.push(frame);
      }
    });

    about = createHorizontalFrame(aboutElement, stageMap.about, [0x916b9c, 0x6f5379]);
    if (about) about.progress = 0;

    contact = createSideFrame(contactElement, stageMap.contact, [0x4f827c, 0x3d625e]);
    if (contact) {
      contact.merge = 0;
      contact.readyToFollow = false;
      contact.pointer = { x: 0, y: 0, scale: 1 };
      contact.follower = null;
      contact.activeLink = null;
      contact.targetNeedsRefresh = true;
      contact.targetRefreshImmediate = true;
    }

    if (!frames.length) {
      restoreCanvases();
      Object.values(geometries).forEach((geometry) => geometry.dispose());
      return null;
    }

    function markDirty(stage) {
      if (stage) stage.dirty = true;
    }

    function ensureRenderer(stage) {
      if (!stage || disposed || contextLost) return false;
      if (stage.renderer) return true;
      try {
        stage.renderer = new THREE.WebGLRenderer({
          canvas: stage.canvas,
          alpha: true,
          antialias: true,
          powerPreference: "low-power",
          premultipliedAlpha: true
        });
        stage.renderer.setClearColor(0x000000, 0);
        stage.renderer.setPixelRatio(1);
        stage.canvas.addEventListener("webglcontextlost", handleContextLost);
        stage.needsLayout = true;
        return true;
      } catch (error) {
        console.warn("WebGL keyframes are unavailable; keeping the CSS fallback.", error);
        dispose();
        return false;
      }
    }

    function setFrameOpacity(frame, value) {
      if (!frame) return;
      const nextOpacity = clamp(value);
      frame.opacity = nextOpacity;
      frame.anchor.visible = nextOpacity > .002;
      frame.materials.forEach((material) => {
        const translucent = nextOpacity < .999;
        if (material.transparent !== translucent) {
          material.transparent = translucent;
          material.depthWrite = !translucent;
          material.needsUpdate = true;
        }
        material.opacity = nextOpacity;
      });
      markDirty(frame.stage);
    }

    function localBox(element, ancestor) {
      if (!element || !ancestor) return null;
      if (element === ancestor) {
        return {
          left: 0,
          top: 0,
          width: element.offsetWidth,
          height: element.offsetHeight
        };
      }

      let left = 0;
      let top = 0;
      let node = element;
      while (node && node !== ancestor) {
        left += node.offsetLeft || 0;
        top += node.offsetTop || 0;
        node = node.offsetParent;
      }
      if (node === ancestor) {
        return {
          left,
          top,
          width: element.offsetWidth,
          height: element.offsetHeight
        };
      }

      // This fallback runs only during an explicit layout refresh, never per scroll frame.
      const elementRect = element.getBoundingClientRect();
      const ancestorRect = ancestor.getBoundingClientRect();
      const scaleX = ancestorRect.width / (ancestor.offsetWidth || ancestorRect.width || 1);
      const scaleY = ancestorRect.height / (ancestor.offsetHeight || ancestorRect.height || 1);
      return {
        left: (elementRect.left - ancestorRect.left) / (scaleX || 1),
        top: (elementRect.top - ancestorRect.top) / (scaleY || 1),
        width: elementRect.width / (scaleX || 1),
        height: elementRect.height / (scaleY || 1)
      };
    }

    function sizeCvCanvas(stage) {
      if (!stage || stage !== stageMap.cv || !cvElement) return;
      const parentRect = stage.parent.getBoundingClientRect();
      const viewportWidth = document.documentElement.clientWidth || window.innerWidth || 320;
      const leftOverscan = 20;
      const rightInset = 4;
      const minimumWidth = Math.max(96, Math.round(parentRect.width + leftOverscan * 2));
      const availableWidth = viewportWidth - parentRect.left + leftOverscan - rightInset;
      const width = Math.round(clamp(availableWidth, minimumWidth, 320));
      const height = Math.round(clamp(parentRect.height + 40, 96, 120));
      stage.canvas.style.left = `${-leftOverscan}px`;
      stage.canvas.style.top = "-20px";
      stage.canvas.style.width = `${width}px`;
      stage.canvas.style.height = `${height}px`;
    }

    function layoutStage(stage) {
      if (!stage || !ensureRenderer(stage)) return false;
      sizeCvCanvas(stage);
      const width = Math.max(1, Math.round(stage.canvas.clientWidth));
      const height = Math.max(1, Math.round(stage.canvas.clientHeight));
      const ratioLimit = coarsePointer.matches || saveData
        ? stage.lowPowerRatioLimit
        : stage.ratioLimit;
      const desiredRatio = (window.devicePixelRatio || 1) * stage.pixelRatioMultiplier;
      const pixelBudgetRatio = Math.sqrt(stage.pixelBudget / Math.max(1, width * height));
      const nextRatio = Math.max(.75, Math.min(desiredRatio, ratioLimit, pixelBudgetRatio));

      if (width !== stage.width || height !== stage.height || nextRatio !== stage.pixelRatio) {
        stage.width = width;
        stage.height = height;
        stage.pixelRatio = nextRatio;
        stage.renderer.setPixelRatio(nextRatio);
        stage.renderer.setSize(width, height, false);
        if (stage.orthographic) {
          stage.camera.left = -width / 2;
          stage.camera.right = width / 2;
          stage.camera.top = height / 2;
          stage.camera.bottom = -height / 2;
          stage.camera.position.set(0, 0, 1000);
        } else {
          stage.camera.aspect = width / height;
          stage.camera.position.set(
            0,
            0,
            (height / 2) / Math.tan(THREE.MathUtils.degToRad(stage.camera.fov / 2))
          );
        }
        stage.camera.updateProjectionMatrix();
        stage.keyLight.position.set(-width * .28, height * .42, stage.camera.position.z * .85);
        stage.fillLight.position.set(width * .32, -height * .24, stage.camera.position.z * .46);
      }

      const canvasLeft = stage.canvas.offsetLeft;
      const canvasTop = stage.canvas.offsetTop;
      stage.frames.forEach((frame) => {
        const box = localBox(frame.element, stage.parent);
        if (!box || box.width < 1 || box.height < 1) {
          frame.anchor.visible = false;
          return;
        }
        frame.localBox = box;
        frame.scale = Math.max(1, Math.min(box.width, box.height) * frame.sizeFactor / 4);
        frame.anchor.scale.setScalar(frame.scale);
        frame.anchor.position.set(
          box.left + box.width / 2 - canvasLeft - width / 2,
          height / 2 - (box.top + box.height / 2 - canvasTop),
          0
        );
        if (frame === cv) {
          const originX = box.left + box.width / 2 - canvasLeft;
          const halfRadius = frame.scale * 2;
          frame.bottomSplitPixels = Math.max(
            0,
            Math.min(230, width - originX - halfRadius - 8)
          );
        }
        frame.anchor.visible = frame.opacity > .002;
      });
      stage.needsLayout = false;
      stage.dirty = true;
      if (stage === stageMap.contact && contact) contact.targetNeedsRefresh = true;
      return true;
    }

    function containMotion(frame, horizontalRadius, verticalRadius, targetRadius = 2.22) {
      if (!frame) return;
      const envelope = Math.max(2, horizontalRadius, verticalRadius);
      frame.motion.scale.setScalar(Math.min(1, targetRadius / envelope));
    }

    function applyHeroPose() {
      if (!hero) return;
      const split = hero.scale ? hero.splitPixels / hero.scale : 0;
      hero.motion.rotation.set(0, hero.turn, 0);
      hero.motion.scale.setScalar(1);
      hero.leftHalf.position.set(-split, 0, 0);
      hero.rightHalf.position.set(split, 0, 0);
    }

    function applyCvPose() {
      if (!cv) return;
      const open = cv.open;
      const scale = cv.scale || 1;
      const turn = Math.PI / 2 * open;
      const depthArc = Math.sin(Math.PI * open) * .32;
      cv.motion.rotation.set(0, 0, 0);
      cv.motion.scale.setScalar(1);
      cv.pyramidPivot.position.set(-5 * open / scale, 0, depthArc);
      cv.pyramidPivot.rotation.set(0, cv.spin * (1 - open), turn);
      if (cv.cutMaterial) {
        cv.cutMaterial.transparent = open > .001;
        cv.cutMaterial.opacity = 1 - open;
        cv.cutMaterial.depthWrite = open < .98;
      }
    }

    function applyPipelinePose(frame) {
      const progress = easeInOutCubic(frame.progress);
      const angle = Math.PI * progress;
      const clearance = collisionFreeClearance(angle);
      const groupY = Math.PI / 2 * progress;
      const halfY = 1 + clearance + Math.abs(Math.cos(angle)) + 2 * Math.abs(Math.sin(angle));
      const halfZ = Math.abs(Math.sin(angle)) + 2 * Math.abs(Math.cos(angle));
      const halfX = 2 * Math.abs(Math.cos(groupY)) + halfZ * Math.abs(Math.sin(groupY));
      containMotion(frame, halfX, halfY);
      frame.motion.rotation.set(0, groupY, 0);
      frame.topPivot.rotation.set(angle, 0, 0);
      frame.bottomPivot.rotation.set(-angle, 0, 0);
      frame.topPivot.position.set(0, 1 + clearance, 0);
      frame.bottomPivot.position.set(0, -1 - clearance, 0);
    }

    function applyAboutPose() {
      if (!about) return;
      const progress = easeInOutCubic(about.progress);
      const angle = Math.PI * progress;
      const clearance = collisionFreeClearance(angle);
      const groupY = Math.PI * progress;
      const groupZ = Math.PI / 2 * progress;
      const halfY = 1 + clearance + Math.abs(Math.cos(angle)) + 2 * Math.abs(Math.sin(angle));
      const halfZ = Math.abs(Math.sin(angle)) + 2 * Math.abs(Math.cos(angle));
      const afterY = 2 * Math.abs(Math.cos(groupY)) + halfZ * Math.abs(Math.sin(groupY));
      const halfX = afterY * Math.abs(Math.cos(groupZ)) + halfY * Math.abs(Math.sin(groupZ));
      const afterZ = afterY * Math.abs(Math.sin(groupZ)) + halfY * Math.abs(Math.cos(groupZ));
      containMotion(about, halfX, afterZ);
      about.motion.rotation.set(0, groupY, groupZ);
      about.topPivot.rotation.set(angle, 0, 0);
      about.bottomPivot.rotation.set(-angle, 0, 0);
      about.topPivot.position.set(0, 1 + clearance, 0);
      about.bottomPivot.position.set(0, -1 - clearance, 0);
    }

    function applyContactPose() {
      if (!contact) return;
      const separated = 1 - contact.merge;
      const followScale = contact.pointer.scale ?? 1;
      containMotion(contact, 2, 2 + 2.4 * separated);
      contact.motion.rotation.set(0, 0, 0);
      contact.leftHalf.position.set(0, 2.4 * separated, 0);
      contact.rightHalf.position.set(
        contact.pointer.x + 2 * (1 - followScale),
        -2.4 * separated + contact.pointer.y,
        0
      );
      contact.leftHalf.rotation.set(0, 0, 0);
      contact.rightHalf.rotation.set(0, 0, 0);
      contact.rightHalf.scale.setScalar(followScale);
    }

    function applyStaticPoses() {
      applyCvPose();
      applyHeroPose();
      pipeline.forEach(applyPipelinePose);
      applyAboutPose();
      applyContactPose();
    }

    function normalizeAngle(angle) {
      return Math.atan2(Math.sin(angle), Math.cos(angle));
    }

    function clearCvRenderTimer() {
      if (!cvRenderTimer) return;
      window.clearTimeout(cvRenderTimer);
      cvRenderTimer = 0;
    }

    function scheduleCvRender(delay = CV_FRAME_INTERVAL) {
      if (
        cvRenderTimer
        || disposed
        || contextLost
        || document.hidden
        || !cv?.stage.visible
      ) return;
      cvRenderTimer = window.setTimeout(() => {
        cvRenderTimer = 0;
        requestRender();
      }, Math.max(0, delay));
    }

    function sampleCvTransition(time) {
      if (!cv?.transition) return false;
      const transition = cv.transition;
      const raw = clamp((time - transition.startedAt) / transition.duration);
      cv.open = lerp(
        transition.from,
        transition.to,
        easeInOutCubic(raw)
      );
      if (raw >= 1) {
        cv.open = transition.to;
        cv.transition = null;
      }
      return true;
    }

    function updateCvAnimation(time) {
      if (!cv) return false;
      if (!cv.stage.visible) {
        cv.lastTime = time;
        clearCvRenderTimer();
        return false;
      }

      const idleRotation = !reducedMotion.matches && !saveData;
      const needsMotion = idleRotation || Boolean(cv.transition);
      if (!needsMotion) {
        cv.lastTime = time;
        clearCvRenderTimer();
        return false;
      }

      const sinceLastFrame = cv.lastFrameAt
        ? time - cv.lastFrameAt
        : CV_FRAME_INTERVAL;
      if (sinceLastFrame < CV_FRAME_INTERVAL - 1) {
        scheduleCvRender(CV_FRAME_INTERVAL - sinceLastFrame);
        return false;
      }

      clearCvRenderTimer();
      const elapsedSeconds = Math.min(
        .08,
        Math.max(0, (time - cv.lastTime) / 1000)
      );
      cv.lastTime = time;
      cv.lastFrameAt = time;
      if (idleRotation) {
        cv.spin = normalizeAngle(cv.spin + elapsedSeconds * .52);
      }
      sampleCvTransition(time);
      markDirty(cv.stage);
      scheduleCvRender(CV_FRAME_INTERVAL);
      return false;
    }

    function updateWorksAnimations(time) {
      let active = false;
      Object.values(works).forEach((frame) => {
        const animation = frame?.animation;
        if (!animation) return;
        const raw = clamp((time - animation.startedAt) / animation.duration);
        const progress = easeInOutQuint(raw);
        const opening = Math.sin(Math.PI * progress);
        const direction = animation.direction;
        frame.topPivot.position.set(-1.3 * opening, 1, 0);
        frame.bottomPivot.position.set(1.3 * opening, -1, 0);
        frame.topPivot.rotation.y = animation.fromTopY + Math.PI * progress * direction;
        frame.bottomPivot.rotation.y = animation.fromBottomY - Math.PI * progress * direction;
        frame.motion.rotation.x = .08 * opening;
        containMotion(frame, 2 + 1.3 * opening, 2);
        markDirty(frame.stage);

        if (raw >= .5 && !animation.midpointCalled) {
          animation.midpointCalled = true;
          animation.onMidpoint?.();
        }

        if (raw >= 1) {
          frame.topPivot.position.set(0, 1, 0);
          frame.bottomPivot.position.set(0, -1, 0);
          frame.topPivot.rotation.y = normalizeAngle(animation.fromTopY + Math.PI * direction);
          frame.bottomPivot.rotation.y = normalizeAngle(animation.fromBottomY - Math.PI * direction);
          frame.motion.rotation.x = 0;
          frame.motion.scale.setScalar(1);
          frame.animation = null;
          animation.onComplete?.();
        } else {
          active = true;
        }
      });
      return active;
    }

    function settleWorksAnimations() {
      Object.values(works).forEach((frame) => {
        const animation = frame?.animation;
        if (!animation) return;
        frame.topPivot.position.set(0, 1, 0);
        frame.bottomPivot.position.set(0, -1, 0);
        frame.topPivot.rotation.y = normalizeAngle(
          animation.fromTopY + Math.PI * animation.direction
        );
        frame.bottomPivot.rotation.y = normalizeAngle(
          animation.fromBottomY - Math.PI * animation.direction
        );
        frame.motion.rotation.x = 0;
        frame.motion.scale.setScalar(1);
        frame.animation = null;
        if (!animation.midpointCalled) animation.onMidpoint?.();
        animation.onComplete?.();
      });
    }

    function contactTarget(link) {
      if (!contact || !link?.isConnected || !contact.localBox || !contact.scale) {
        return { x: 0, y: 0, scale: 1 };
      }
      const linkBox = localBox(link, stageMap.contact.parent);
      if (!linkBox) return { x: 0, y: 0, scale: 1 };
      const keyframeCenterX = contact.localBox.left + contact.localBox.width / 2;
      const keyframeCenterY = contact.localBox.top + contact.localBox.height / 2;
      const linkRight = linkBox.left + linkBox.width;
      const linkCenterY = linkBox.top + linkBox.height / 2;
      return {
        x: (linkRight + 18 - keyframeCenterX) / contact.scale - 2 * (1 - CONTACT_FOLLOW_SCALE),
        y: -(linkCenterY - keyframeCenterY) / contact.scale,
        scale: CONTACT_FOLLOW_SCALE
      };
    }

    function beginContactFollower(target, immediate = false) {
      if (!contact) return;
      const targetScale = target.scale ?? 1;
      const followsSameTarget = contact.follower
        && Math.abs(contact.follower.toX - target.x) < .001
        && Math.abs(contact.follower.toY - target.y) < .001
        && Math.abs(contact.follower.toScale - targetScale) < .001;
      if (!immediate && followsSameTarget) return;
      const alreadyThere = Math.abs(contact.pointer.x - target.x) < .001
        && Math.abs(contact.pointer.y - target.y) < .001
        && Math.abs((contact.pointer.scale ?? 1) - targetScale) < .001;
      if (immediate || reducedMotion.matches || alreadyThere) {
        contact.follower = null;
        contact.pointer.x = target.x;
        contact.pointer.y = target.y;
        contact.pointer.scale = targetScale;
        markDirty(contact.stage);
        requestRender();
        return;
      }
      const distance = Math.hypot(
        target.x - contact.pointer.x,
        target.y - contact.pointer.y
      );
      contact.follower = {
        fromX: contact.pointer.x,
        fromY: contact.pointer.y,
        toX: target.x,
        toY: target.y,
        fromScale: contact.pointer.scale ?? 1,
        toScale: targetScale,
        duration: clamp(160 + distance * 18, 180, 260),
        startedAt: performance.now()
      };
      requestRender();
    }

    function updateContactFollower(time) {
      if (!contact?.follower) return false;
      const follower = contact.follower;
      const raw = clamp((time - follower.startedAt) / follower.duration);
      const progress = smoothstep(raw);
      contact.pointer.x = lerp(follower.fromX, follower.toX, progress);
      contact.pointer.y = lerp(follower.fromY, follower.toY, progress);
      contact.pointer.scale = lerp(follower.fromScale, follower.toScale, progress);
      markDirty(contact.stage);
      if (raw >= 1) {
        contact.pointer.x = follower.toX;
        contact.pointer.y = follower.toY;
        contact.pointer.scale = follower.toScale;
        contact.follower = null;
        return false;
      }
      return true;
    }

    function refreshContactTarget(immediate = false) {
      if (!contact) return;
      contact.targetNeedsRefresh = false;
      const target = contact.activeLink
        ? contactTarget(contact.activeLink)
        : { x: 0, y: 0, scale: 1 };
      beginContactFollower(target, immediate);
    }

    function activateStage(stage) {
      stage.frames.forEach((frame) => {
        if (frame.ready) return;
        frame.ready = true;
        frame.element.classList.add("keyframe-3d-ready");
      });
      if (!canvasActivated) {
        canvasActivated = true;
        document.documentElement.classList.add("has-webgl-keyframes");
      }
    }

    function render(time = performance.now()) {
      animationFrame = 0;
      if (disposed || contextLost || document.hidden) return;
      try {
        updateCvAnimation(time);
        const worksActive = updateWorksAnimations(time);
        const contactActive = updateContactFollower(time);

        stages.forEach((stage) => {
          if (!stage.visible) return;
          if (stage.needsLayout && !layoutStage(stage)) return;
          if (stage === stageMap.contact && contact?.targetNeedsRefresh) {
            const immediate = contact.targetRefreshImmediate;
            contact.targetRefreshImmediate = false;
            refreshContactTarget(immediate);
          }
        });

        // Layout establishes the pixel-to-world scale used by the hero split
        // and the contact follower, so poses are applied only after it is current.
        applyStaticPoses();

        stages.forEach((stage) => {
          if (!stage.visible) return;
          if (!stage.dirty || !stage.renderer) return;
          stage.renderer.render(stage.scene, stage.camera);
          stage.dirty = false;
          activateStage(stage);
        });

        if (worksActive || contactActive) requestRender();
      } catch (error) {
        console.warn("WebGL keyframe rendering stopped; restoring the CSS fallback.", error);
        dispose();
      }
    }

    function requestRender() {
      if (disposed || contextLost || document.hidden || animationFrame) return;
      animationFrame = requestAnimationFrame(render);
    }

    function renderNow() {
      if (disposed || contextLost || document.hidden) return;
      if (animationFrame) cancelAnimationFrame(animationFrame);
      animationFrame = 0;
      render(performance.now());
    }

    function setHeroPose({ turn = 0, splitPixels = 0 } = {}) {
      if (!hero) return;
      hero.turn = turn;
      hero.splitPixels = splitPixels;
      markDirty(hero.stage);
      requestRender();
    }

    function setCvOpen(open, { immediate = false } = {}) {
      if (!cv) return;
      const target = open ? 1 : 0;
      const now = performance.now();
      sampleCvTransition(now);
      cv.targetOpen = target;

      if (
        immediate
        || reducedMotion.matches
        || saveData
        || Math.abs(target - cv.open) < .001
      ) {
        cv.open = target;
        cv.transition = null;
      } else {
        const distance = Math.abs(target - cv.open);
        cv.transition = {
          from: cv.open,
          to: target,
          startedAt: now,
          duration: 720 * Math.max(.45, distance)
        };
      }

      cv.lastTime = now;
      cv.lastFrameAt = 0;
      clearCvRenderTimer();
      markDirty(cv.stage);
      requestRender();
    }

    function playWorks(technique, callbacks = {}) {
      const frame = works[technique];
      if (!frame || frame.animation) return false;
      const direction = technique === "ai" ? -1 : 1;

      if (reducedMotion.matches) {
        frame.topPivot.rotation.y = normalizeAngle(frame.topPivot.rotation.y + Math.PI * direction);
        frame.bottomPivot.rotation.y = normalizeAngle(frame.bottomPivot.rotation.y - Math.PI * direction);
        callbacks.onMidpoint?.();
        callbacks.onComplete?.();
        markDirty(frame.stage);
        requestRender();
        return true;
      }

      frame.animation = {
        fromTopY: frame.topPivot.rotation.y,
        fromBottomY: frame.bottomPivot.rotation.y,
        direction,
        duration: 1700,
        startedAt: performance.now(),
        midpointCalled: false,
        onMidpoint: callbacks.onMidpoint,
        onComplete: callbacks.onComplete
      };
      markDirty(frame.stage);
      requestRender();
      return true;
    }

    function setPipelinePose(index, progress, opacity = 1) {
      const frame = pipeline[index];
      if (!frame) return;
      frame.progress = clamp(progress);
      setFrameOpacity(frame, opacity);
      requestRender();
    }

    function setAboutPose(progress) {
      if (!about) return;
      about.progress = clamp(progress);
      markDirty(about.stage);
      requestRender();
    }

    function setContactPose(progress) {
      if (!contact) return;
      const wasReady = contact.readyToFollow;
      contact.merge = clamp(progress);
      contact.readyToFollow = wasReady ? contact.merge >= .68 : contact.merge >= .78;
      if (!contact.readyToFollow && !contact.activeLink) {
        contact.follower = null;
        contact.pointer.x = 0;
        contact.pointer.y = 0;
        contact.pointer.scale = 1;
      } else if (!wasReady && contact.readyToFollow && contact.activeLink) {
        contact.targetNeedsRefresh = true;
        contact.targetRefreshImmediate = false;
      }
      markDirty(contact.stage);
      requestRender();
    }

    function setContactLink(link) {
      if (!contact) return;
      const nextLink = link?.isConnected ? link : null;
      if (contact.activeLink === nextLink && !contact.targetNeedsRefresh) return;
      contact.activeLink = nextLink;
      if (contact.stage.needsLayout || !contact.localBox) {
        contact.targetNeedsRefresh = true;
        contact.targetRefreshImmediate = false;
        requestRender();
        return;
      }
      refreshContactTarget(false);
    }

    function refreshLayout() {
      stages.forEach((stage) => {
        stage.needsLayout = true;
        stage.dirty = true;
      });
      if (contact) {
        contact.targetNeedsRefresh = true;
        contact.targetRefreshImmediate = true;
      }
      requestRender();
    }

    function handleVisibilityChange() {
      if (!document.hidden) requestRender();
    }

    function handleReducedMotionChange(event) {
      if (event.matches) {
        settleWorksAnimations();
        if (cv) {
          cv.open = cv.targetOpen;
          cv.transition = null;
          cv.lastTime = performance.now();
          cv.lastFrameAt = 0;
          clearCvRenderTimer();
        }
        if (contact?.follower) {
          contact.pointer.x = contact.follower.toX;
          contact.pointer.y = contact.follower.toY;
          contact.pointer.scale = contact.follower.toScale;
          contact.follower = null;
        }
      }
      stages.forEach((stage) => markDirty(stage));
      requestRender();
    }

    function restoreFallback() {
      document.documentElement.classList.remove("has-webgl-keyframes");
      frames.forEach((frame) => {
        frame.ready = false;
        frame.element.classList.remove("keyframe-3d-ready");
      });
      canvasActivated = false;
    }

    function restoreCanvases() {
      stages.forEach((stage) => {
        if (!stage.primary) {
          stage.canvas.remove();
          return;
        }
        stage.canvas.className = markerPlacement.className;
        if (markerPlacement.style == null) stage.canvas.removeAttribute("style");
        else stage.canvas.setAttribute("style", markerPlacement.style);
        delete stage.canvas.dataset.keyframeStage;
        if (markerPlacement.parent) {
          const sibling = markerPlacement.nextSibling?.parentNode === markerPlacement.parent
            ? markerPlacement.nextSibling
            : null;
          markerPlacement.parent.insertBefore(stage.canvas, sibling);
        }
      });
    }

    function dispose() {
      if (disposed) return;
      disposed = true;
      if (animationFrame) cancelAnimationFrame(animationFrame);
      animationFrame = 0;
      clearCvRenderTimer();
      intersectionObserver?.disconnect();
      resizeObserver?.disconnect();
      settleWorksAnimations();
      if (contact) contact.follower = null;
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      reducedMotion.removeEventListener?.("change", handleReducedMotionChange);
      stages.forEach((stage) => {
        stage.canvas.removeEventListener("webglcontextlost", handleContextLost);
        try {
          stage.renderer?.dispose();
        } catch {
          // A lost context can reject cleanup; the CSS fallback is already restored below.
        }
        stage.renderer = null;
      });
      restoreFallback();
      materials.forEach((material) => material.dispose());
      Object.values(geometries).forEach((geometry) => geometry.dispose());
      restoreCanvases();
      canvas.dispatchEvent(new CustomEvent("keyframes3d:disposed"));
    }

    function handleContextLost(event) {
      event.preventDefault();
      contextLost = true;
      dispose();
    }

    document.addEventListener("visibilitychange", handleVisibilityChange);
    reducedMotion.addEventListener?.("change", handleReducedMotionChange);

    if ("IntersectionObserver" in window) {
      intersectionObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          const stage = stages.find((candidate) => candidate.owner === entry.target);
          if (!stage) return;
          stage.visible = entry.isIntersecting;
          if (stage.visible) {
            stage.dirty = true;
            requestRender();
          }
        });
      }, { rootMargin: "180px 0px", threshold: 0 });
      stages.forEach((stage) => intersectionObserver.observe(stage.owner));
    } else {
      stages.forEach((stage) => {
        stage.visible = true;
      });
    }

    if ("ResizeObserver" in window) {
      resizeObserver = new ResizeObserver((entries) => {
        entries.forEach((entry) => {
          stages.forEach((stage) => {
            if (stage.parent !== entry.target) return;
            stage.needsLayout = true;
            stage.dirty = true;
          });
        });
        requestRender();
      });
      stages.forEach((stage) => resizeObserver.observe(stage.parent));
    }

    applyStaticPoses();
    requestRender();

    return {
      setCvOpen,
      setHeroPose,
      playWorks,
      setPipelinePose,
      setAboutPose,
      setContactPose,
      setContactLink,
      refreshLayout,
      requestRender,
      renderNow,
      dispose
    };
  };

  function createGeometries(THREE) {
    const radius = 2;
    const center = [0, 0, 0];
    const top = [0, radius, 0];
    const right = [radius, 0, 0];
    const bottom = [0, -radius, 0];
    const left = [-radius, 0, 0];
    const front = [0, 0, radius];
    const back = [0, 0, -radius];

    const faces = {
      topOuter: [
        [front, right, top],
        [front, top, left],
        [back, left, top],
        [back, top, right]
      ],
      bottomOuter: [
        [front, left, bottom],
        [front, bottom, right],
        [back, right, bottom],
        [back, bottom, left]
      ],
      topCut: [
        [center, right, front],
        [center, back, right],
        [center, left, back],
        [center, front, left]
      ],
      bottomCut: [
        [center, front, right],
        [center, right, back],
        [center, back, left],
        [center, left, front]
      ],
      leftOuter: [
        [front, left, bottom],
        [front, top, left],
        [back, bottom, left],
        [back, left, top]
      ],
      rightOuter: [
        [front, right, top],
        [front, bottom, right],
        [back, top, right],
        [back, right, bottom]
      ],
      leftCut: [
        [center, top, front],
        [center, front, bottom],
        [center, bottom, back],
        [center, back, top]
      ],
      rightCut: [
        [center, front, top],
        [center, bottom, front],
        [center, back, bottom],
        [center, top, back]
      ]
    };

    return Object.fromEntries(Object.entries(faces).map(([name, triangles]) => {
      const geometry = new THREE.BufferGeometry();
      geometry.setAttribute(
        "position",
        new THREE.Float32BufferAttribute(triangles.flat(2), 3)
      );
      geometry.computeVertexNormals();
      return [name, geometry];
    }));
  }

  function collisionFreeClearance(angle) {
    const clamped = Math.min(Math.PI, Math.max(0, angle));
    const sine = Math.sin(clamped);
    return 2.04 * sine - .4 * sine * sine;
  }

  function easeInOutCubic(value) {
    const progress = clamp(value);
    return progress < .5
      ? 4 * Math.pow(progress, 3)
      : 1 - Math.pow(-2 * progress + 2, 3) / 2;
  }

  function easeInOutQuint(value) {
    const progress = clamp(value);
    return progress < .5
      ? 16 * Math.pow(progress, 5)
      : 1 - Math.pow(-2 * progress + 2, 5) / 2;
  }

  function smoothstep(value) {
    const progress = clamp(value);
    return progress * progress * (3 - 2 * progress);
  }

  function clamp(value, min = 0, max = 1) {
    return Math.min(max, Math.max(min, value));
  }

  function lerp(from, to, progress) {
    return from + (to - from) * progress;
  }
})();
