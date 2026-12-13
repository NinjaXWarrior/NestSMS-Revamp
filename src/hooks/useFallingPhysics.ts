"use client";

import { useEffect, type RefObject } from "react";
import Matter from "matter-js";

interface FallingPhysicsOptions {
  enabled: boolean;
  gravity: number;
  mouseConstraintStiffness: number;
  hasChildren: boolean;
  /** If true, children start at the top of the canvas and fall down. Default: false */
  startFromTop?: boolean;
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
    const width = contentRect.width;
    const height = contentRect.height;

    if (width <= 0 || height <= 0) return;

    const originX = contentRect.left - containerRect.left;
    const originY = contentRect.top - containerRect.top;

    canvasContainer.style.left = `${originX}px`;
    canvasContainer.style.top = `${originY}px`;
    canvasContainer.style.width = `${width}px`;
    canvasContainer.style.height = `${height}px`;

    const { Engine, World, Bodies, Runner, Mouse, MouseConstraint } = Matter;

    // Sleeping lets settled bodies stop simulating; grabbing or collisions wake them.
    const engine = Engine.create({ enableSleeping: true });
    engine.world.gravity.y = gravity;

    const boundaryOptions = {
      isStatic: true,
      render: { fillStyle: "transparent" },
    } as const;

    const floor = Bodies.rectangle(width / 2, height + 25, width, 50, boundaryOptions);
    const leftWall = Bodies.rectangle(-25, height / 2, 50, height, boundaryOptions);
    const rightWall = Bodies.rectangle(width + 25, height / 2, 50, height, boundaryOptions);
    const ceiling = Bodies.rectangle(width / 2, -25, width, 50, boundaryOptions);

    const elements = hasChildren
      ? Array.from(content.children)
      : Array.from(content.querySelectorAll("span"));

    const bodies = elements.map((elem) => {
      const node = elem as HTMLElement;
      const rect = node.getBoundingClientRect();

      const x = rect.left - contentRect.left + rect.width / 2;
      // If startFromTop is true, place elements at the top of the canvas
      // Otherwise use their original DOM position
      const y = startFromTop
        ? rect.height / 2 + 10 // Start near top (10px padding from top)
        : rect.top - contentRect.top + rect.height / 2;

      const body = Bodies.rectangle(x, y, rect.width || 1, rect.height || 1, {
        render: { fillStyle: "transparent" },
        restitution: 0.65,
        frictionAir: 0.02,
        friction: 0.2,
      });

      Matter.Body.setVelocity(body, {
        x: (Math.random() - 0.5) * 3,
        y: 0,
      });
      Matter.Body.setAngularVelocity(body, (Math.random() - 0.5) * 0.04);

      // Position via transform only, so per-frame updates skip layout.
      node.style.position = "absolute";
      node.style.left = "0px";
      node.style.top = "0px";
      node.style.transform = `translate(${x}px, ${y}px) translate(-50%, -50%)`;
      node.style.willChange = "transform";

      return { elem: node, body };
    });

    const mouse = Mouse.create(container);
    const mouseConstraint = MouseConstraint.create(engine, {
      mouse,
      constraint: {
        stiffness: mouseConstraintStiffness,
        damping: 0.2,
        render: { visible: false },
      },
    });

    World.add(engine.world, [
      floor,
      leftWall,
      rightWall,
      ceiling,
      mouseConstraint,
      ...bodies.map(({ body }) => body),
    ]);

    const runner = Runner.create();

    // Prevent the browser from creating a native drag ghost image when the
    // user clicks and moves on any child element (images are draggable by default).
    const handleDragStart = (e: DragEvent) => e.preventDefault();
    const handleMouseDown = (e: MouseEvent) => {
      // Only prevent default for primary button clicks to stop native image drag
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

    // Release any active drag when the mouse button is released anywhere on the
    // page (including outside the canvas). Without this, Matter.js never sees
    // the mouseup if the pointer leaves the container, so the body stays
    // locked to the cursor.
    const handleWindowMouseUp = () => {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      (mouseConstraint as any).body = null;
      mouse.button = -1;
    };
    window.addEventListener("mouseup", handleWindowMouseUp);

    let animationFrameId = 0;
    const updateLoop = () => {
      bodies.forEach(({ body, elem }) => {
        if (body.isSleeping) return;
        const { x, y } = body.position;
        elem.style.transform = `translate(${x}px, ${y}px) translate(-50%, -50%) rotate(${body.angle}rad)`;
      });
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
      stop();
      window.removeEventListener("mouseup", handleWindowMouseUp);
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
