"use client";

import { useEffect, type RefObject } from "react";
import Matter from "matter-js";

interface PhysicsBody {
  position: { x: number; y: number };
  velocity: { x: number; y: number };
  angle: number;
  bounds: { min: { x: number; y: number }; max: { x: number; y: number } };
}

interface FallingPhysicsOptions {
  enabled: boolean;
  gravity: number;
  mouseConstraintStiffness: number;
  hasChildren: boolean;
  /** If true, children start at the top of the canvas and fall down. Default: false */
  startFromTop?: boolean;
}

const WALL_THICKNESS = 240;
const PAD_X = 10;
const PAD_TOP = 6;
const PAD_BOTTOM = 10;
const MAX_SPEED = 18;

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

function parsePositiveNumber(raw: string | undefined, fallback: number): number {
  const parsed = Number(raw);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : fallback;
}

export function useFallingPhysics(
  containerRef: RefObject<HTMLDivElement | null>,
  contentRef: RefObject<HTMLDivElement | null>,
  canvasRef: RefObject<HTMLDivElement | null>,
  {
    enabled,
    gravity,
    mouseConstraintStiffness,
    hasChildren,
    startFromTop = false,
  }: FallingPhysicsOptions,
) {
  useEffect(() => {
    if (!enabled) return;

    const container = containerRef.current;
    const content = contentRef.current;
    const canvasContainer = canvasRef.current;

    if (!container || !content || !canvasContainer) return;

    const containerRect = container.getBoundingClientRect();
    const contentRect = content.getBoundingClientRect();
    let width = contentRect.width;
    let height = contentRect.height;

    if (width <= 0 || height <= 0) return;

    let originX = contentRect.left - containerRect.left;
    let originY = contentRect.top - containerRect.top;

    canvasContainer.style.left = `${originX}px`;
    canvasContainer.style.top = `${originY}px`;
    canvasContainer.style.width = `${width}px`;
    canvasContainer.style.height = `${height}px`;

    const { Engine, World, Bodies, Body, Events, Runner, Mouse, MouseConstraint, Sleeping } =
      Matter;

    // Sleeping lets settled bodies stop simulating; grabbing or collisions wake them.
    const engine = Engine.create({ enableSleeping: true });
    engine.world.gravity.y = gravity;
    engine.positionIterations = 10;
    engine.velocityIterations = 8;

    const wallOptions = {
      isStatic: true,
      restitution: 0.35,
      friction: 0.3,
      slop: 0.01,
      render: { fillStyle: "transparent" },
    } as const;

    const buildWalls = (w: number, h: number) => {
      const spanW = w + WALL_THICKNESS * 2;
      const spanH = h + WALL_THICKNESS * 2;
      return [
        Bodies.rectangle(
          w / 2,
          h - PAD_BOTTOM + WALL_THICKNESS / 2,
          spanW,
          WALL_THICKNESS,
          wallOptions,
        ),
        Bodies.rectangle(w / 2, PAD_TOP - WALL_THICKNESS / 2, spanW, WALL_THICKNESS, wallOptions),
        Bodies.rectangle(PAD_X - WALL_THICKNESS / 2, h / 2, WALL_THICKNESS, spanH, wallOptions),
        Bodies.rectangle(w - PAD_X + WALL_THICKNESS / 2, h / 2, WALL_THICKNESS, spanH, wallOptions),
      ];
    };

    let walls = buildWalls(width, height);

    const elements = hasChildren
      ? Array.from(content.children)
      : Array.from(content.querySelectorAll("span"));

    const count = Math.max(1, elements.length);
    const slotWidth = Math.max(1, (width - PAD_X * 2) / count);

    const bodies = elements.map((elem, index) => {
      const node = elem as HTMLElement;

      // Clear any layout/rotation overrides before measuring unrotated layout dimensions.
      node.style.position = "absolute";
      node.style.left = "0px";
      node.style.top = "0px";
      node.style.right = "auto";
      node.style.bottom = "auto";
      node.style.rotate = "none";

      const rect = node.getBoundingClientRect();
      const baseW = node.offsetWidth || rect.width || 1;
      const baseH = node.offsetHeight || rect.height || 1;

      const shape = node.dataset.physicsShape;
      const scaleX = parsePositiveNumber(node.dataset.physicsScaleX, 1);
      const scaleY = parsePositiveNumber(node.dataset.physicsScaleY, 1);
      const radius = Number(node.dataset.physicsRadius) || 0;

      const bodyW = Math.max(8, baseW * scaleX);
      const bodyH = Math.max(8, baseH * scaleY);
      const halfW = bodyW / 2;
      const halfH = bodyH / 2;

      const maxX = Math.max(PAD_X + halfW, width - PAD_X - halfW);
      const maxY = Math.max(PAD_TOP + halfH, height - PAD_BOTTOM - halfH);

      const x = startFromTop
        ? clamp(PAD_X + slotWidth * (index + 0.5), PAD_X + halfW, maxX)
        : clamp(rect.left - contentRect.left + rect.width / 2, PAD_X + halfW, maxX);
      const y = startFromTop
        ? clamp(PAD_TOP + halfH + (index % 2) * 14, PAD_TOP + halfH, maxY)
        : clamp(rect.top - contentRect.top + rect.height / 2, PAD_TOP + halfH, maxY);

      const bodyOpts = {
        render: { fillStyle: "transparent" },
        restitution: 0.45,
        friction: 0.35,
        frictionStatic: 0.5,
        frictionAir: 0.015,
        slop: 0.01,
      };

      const body =
        shape === "circle"
          ? Bodies.circle(x, y, Math.min(bodyW, bodyH) / 2, bodyOpts)
          : Bodies.rectangle(
              x,
              y,
              bodyW,
              bodyH,
              radius > 0 ? { ...bodyOpts, chamfer: { radius } } : bodyOpts,
            );

      Body.setVelocity(body, {
        x: (Math.random() - 0.5) * 1.5,
        y: 0,
      });
      Body.setAngularVelocity(body, (Math.random() - 0.5) * 0.03);

      node.style.transform = `translate(${x}px, ${y}px) translate(-50%, -50%)`;
      node.style.willChange = "transform";

      return {
        elem: node,
        body,
        lastX: Number.NaN,
        lastY: Number.NaN,
        lastAngle: Number.NaN,
      };
    });

    const clampBodyInsideBounds = (body: PhysicsBody) => {
      const minX = PAD_X;
      const maxX = Math.max(PAD_X + 1, width - PAD_X);
      const minY = PAD_TOP;
      const maxY = Math.max(PAD_TOP + 1, height - PAD_BOTTOM);

      let dx = 0;
      let dy = 0;
      if (body.bounds.min.x < minX) dx = minX - body.bounds.min.x;
      else if (body.bounds.max.x > maxX) dx = maxX - body.bounds.max.x;

      if (body.bounds.min.y < minY) dy = minY - body.bounds.min.y;
      else if (body.bounds.max.y > maxY) dy = maxY - body.bounds.max.y;

      if (dx !== 0 || dy !== 0) {
        Body.setPosition(body, {
          x: body.position.x + dx,
          y: body.position.y + dy,
        });
        Body.setVelocity(body, {
          x: dx !== 0 ? -body.velocity.x * 0.25 : body.velocity.x,
          y: dy !== 0 ? -body.velocity.y * 0.25 : body.velocity.y,
        });
      }
    };

    const wakeAllBodies = () => {
      bodies.forEach(({ body }) => Sleeping.set(body, false));
    };

    const mouse = Mouse.create(container);
    Mouse.setOffset(mouse, { x: -originX, y: -originY });

    // Do not hijack page scrolling when the wheel moves over the physics card.
    const mouseWheelHandler = (mouse as unknown as { mousewheel?: EventListener }).mousewheel;
    if (mouseWheelHandler) {
      container.removeEventListener("wheel", mouseWheelHandler);
    }

    const mouseConstraint = MouseConstraint.create(engine, {
      mouse,
      constraint: {
        stiffness: mouseConstraintStiffness,
        damping: 0.2,
        render: { visible: false },
      },
    });

    World.add(engine.world, [...walls, mouseConstraint, ...bodies.map(({ body }) => body)]);

    Events.on(mouseConstraint, "startdrag", wakeAllBodies);
    Events.on(mouseConstraint, "enddrag", wakeAllBodies);

    const handleBeforeUpdate = () => {
      const minMouseX = PAD_X + 12;
      const maxMouseX = Math.max(minMouseX, width - PAD_X - 12);
      const minMouseY = PAD_TOP + 12;
      const maxMouseY = Math.max(minMouseY, height - PAD_BOTTOM - 12);

      mouse.position.x = clamp(mouse.position.x, minMouseX, maxMouseX);
      mouse.position.y = clamp(mouse.position.y, minMouseY, maxMouseY);

      for (const { body } of bodies) {
        const vx = body.velocity.x;
        const vy = body.velocity.y;
        const speed = Math.hypot(vx, vy);
        if (speed > MAX_SPEED) {
          const factor = MAX_SPEED / speed;
          Body.setVelocity(body, { x: vx * factor, y: vy * factor });
        }
      }
    };

    const handleAfterUpdate = () => {
      for (const { body } of bodies) {
        clampBodyInsideBounds(body);
      }
    };

    Events.on(engine, "beforeUpdate", handleBeforeUpdate);
    Events.on(engine, "afterUpdate", handleAfterUpdate);

    const runner = Runner.create();

    const resizeObserver = new ResizeObserver(() => {
      const nextContainerRect = container.getBoundingClientRect();
      const nextContentRect = content.getBoundingClientRect();
      if (nextContentRect.width <= 0 || nextContentRect.height <= 0) return;

      width = nextContentRect.width;
      height = nextContentRect.height;
      originX = nextContentRect.left - nextContainerRect.left;
      originY = nextContentRect.top - nextContainerRect.top;

      canvasContainer.style.left = `${originX}px`;
      canvasContainer.style.top = `${originY}px`;
      canvasContainer.style.width = `${width}px`;
      canvasContainer.style.height = `${height}px`;
      Mouse.setOffset(mouse, { x: -originX, y: -originY });

      World.remove(engine.world, walls);
      walls = buildWalls(width, height);
      World.add(engine.world, walls);

      wakeAllBodies();
      for (const { body } of bodies) {
        clampBodyInsideBounds(body);
      }
    });
    resizeObserver.observe(content);

    // Prevent the browser from creating a native drag ghost image when the
    // user clicks and moves on any child element (images are draggable by default).
    const handleDragStart = (e: DragEvent) => e.preventDefault();
    const handleMouseDown = (e: MouseEvent) => {
      if (e.button === 0) e.preventDefault();
    };
    container.addEventListener("dragstart", handleDragStart);
    container.addEventListener("mousedown", handleMouseDown);

    // Mark every physics child as non-draggable at the DOM level
    bodies.forEach(({ elem }) => {
      elem.setAttribute("draggable", "false");
      elem.querySelectorAll("img, a").forEach((child) => {
        (child as HTMLElement).setAttribute("draggable", "false");
      });
    });

    // Release any active drag when the pointer is released anywhere on the page.
    const handleWindowPointerRelease = () => {
      const mc = mouseConstraint as unknown as {
        body: PhysicsBody | null;
        constraint?: { bodyB: PhysicsBody | null };
      };
      mc.body = null;
      if (mc.constraint) mc.constraint.bodyB = null;
      mouse.button = -1;
    };
    window.addEventListener("mouseup", handleWindowPointerRelease);
    window.addEventListener("pointerup", handleWindowPointerRelease);

    let animationFrameId = 0;
    const updateLoop = () => {
      for (const item of bodies) {
        const { x, y } = item.body.position;
        const angle = item.body.angle;
        if (x === item.lastX && y === item.lastY && angle === item.lastAngle) continue;
        item.lastX = x;
        item.lastY = y;
        item.lastAngle = angle;
        item.elem.style.transform = `translate(${x}px, ${y}px) translate(-50%, -50%) rotate(${angle}rad)`;
      }
      animationFrameId = requestAnimationFrame(updateLoop);
    };

    // Run the simulation only while the container is on screen.
    let running = false;
    const start = () => {
      if (running) return;
      running = true;
      Runner.run(runner, engine);
      updateLoop();
    };
    const stop = () => {
      if (!running) return;
      running = false;
      Runner.stop(runner);
      cancelAnimationFrame(animationFrameId);
    };
    const visibilityObserver = new IntersectionObserver(([entry]) =>
      entry.isIntersecting ? start() : stop(),
    );
    visibilityObserver.observe(container);

    return () => {
      visibilityObserver.disconnect();
      resizeObserver.disconnect();
      stop();
      Events.off(mouseConstraint, "startdrag", wakeAllBodies);
      Events.off(mouseConstraint, "enddrag", wakeAllBodies);
      Events.off(engine, "beforeUpdate", handleBeforeUpdate);
      Events.off(engine, "afterUpdate", handleAfterUpdate);
      window.removeEventListener("mouseup", handleWindowPointerRelease);
      window.removeEventListener("pointerup", handleWindowPointerRelease);
      container.removeEventListener("dragstart", handleDragStart);
      container.removeEventListener("mousedown", handleMouseDown);
      Mouse.clearSourceEvents(mouse);
      World.clear(engine.world, false);
      Engine.clear(engine);
    };
  }, [
    enabled,
    gravity,
    mouseConstraintStiffness,
    hasChildren,
    startFromTop,
    containerRef,
    contentRef,
    canvasRef,
  ]);
}
