<script setup>
import { ref, onMounted, onUnmounted } from "vue";
import { ArrowUpRight } from "lucide-vue-next";

defineProps({
  imageSrc: {
    type: String,
    default: "/assets/hero-art.webp",
  },
  imageAlt: {
    type: String,
    default: "Interactive dark cyan digital network topology visualization",
  },
  featuredLabel: {
    type: String,
    required: true,
  },
  highlights: {
    type: Array,
    required: true,
  },
});

const cardRef = ref(null);
const canvasRef = ref(null);
const isHovered = ref(false);
const pointer = ref({ x: 0.5, y: 0.5, px: -999, py: -999 });

let rafId = null;
let nodes = [];
let width = 0;
let height = 0;
let resizeObserver = null;

function isReducedMotion() {
  return (
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

function initNodes(w, h) {
  const count = Math.max(18, Math.min(34, Math.floor((w * h) / 18000)));
  nodes = Array.from({ length: count }, (_, idx) => ({
    x: ((idx * 137.5) % 100) * 0.01 * w,
    y: ((idx * 73.1 + 19) % 100) * 0.01 * h,
    vx: (((idx % 5) - 2) * 0.14) || 0.16,
    vy: ((((idx + 2) % 5) - 2) * 0.14) || -0.14,
    r: idx % 4 === 0 ? 2.6 : 1.7,
  }));
}

function resizeCanvas() {
  const canvas = canvasRef.value;
  const card = cardRef.value;
  if (!canvas || !card) return;
  const rect = card.getBoundingClientRect();
  width = Math.max(1, Math.floor(rect.width));
  height = Math.max(1, Math.floor(rect.height));
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = width * dpr;
  canvas.height = height * dpr;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  initNodes(width, height);
}

function drawFrame() {
  const canvas = canvasRef.value;
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  ctx.clearRect(0, 0, width, height);

  const linkDist = isHovered.value ? 155 : 115;
  const cursorDist = 190;
  const px = pointer.value.px;
  const py = pointer.value.py;

  for (const n of nodes) {
    n.x += n.vx * (isHovered.value ? 1.45 : 0.75);
    n.y += n.vy * (isHovered.value ? 1.45 : 0.75);

    if (n.x < 8 || n.x > width - 8) n.vx *= -1;
    if (n.y < 8 || n.y > height - 8) n.vy *= -1;

    // Gentle magnetic attraction toward cursor when hovering
    if (isHovered.value && px > 0 && py > 0) {
      const dx = px - n.x;
      const dy = py - n.y;
      const dist = Math.hypot(dx, dy);
      if (dist > 36 && dist < cursorDist) {
        n.x += (dx / dist) * 0.25;
        n.y += (dy / dist) * 0.25;
      }
    }
  }

  // Node-to-node links
  for (let i = 0; i < nodes.length; i++) {
    for (let j = i + 1; j < nodes.length; j++) {
      const a = nodes[i];
      const b = nodes[j];
      const d = Math.hypot(a.x - b.x, a.y - b.y);
      if (d < linkDist) {
        const alpha = (1 - d / linkDist) * (isHovered.value ? 0.34 : 0.16);
        ctx.strokeStyle = `rgba(97, 245, 225, ${alpha.toFixed(3)})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
      }
    }
  }

  // Cursor-to-node interactive links
  if (isHovered.value && px > 0 && py > 0) {
    for (const n of nodes) {
      const d = Math.hypot(n.x - px, n.y - py);
      if (d < cursorDist) {
        const alpha = (1 - d / cursorDist) * 0.65;
        ctx.strokeStyle = `rgba(97, 245, 225, ${alpha.toFixed(3)})`;
        ctx.lineWidth = 1.25;
        ctx.beginPath();
        ctx.moveTo(px, py);
        ctx.lineTo(n.x, n.y);
        ctx.stroke();
      }
    }

    // Cursor node pulse
    ctx.fillStyle = "rgba(97, 245, 225, 0.9)";
    ctx.beginPath();
    ctx.arc(px, py, 3.2, 0, Math.PI * 2);
    ctx.fill();
  }

  // Draw nodes
  for (const n of nodes) {
    const nearCursor =
      isHovered.value && Math.hypot(n.x - px, n.y - py) < cursorDist;
    ctx.fillStyle = nearCursor
      ? "rgba(245, 245, 245, 0.95)"
      : "rgba(97, 245, 225, 0.62)";
    ctx.beginPath();
    ctx.arc(n.x, n.y, nearCursor ? n.r + 1 : n.r, 0, Math.PI * 2);
    ctx.fill();
  }

  rafId = window.requestAnimationFrame(drawFrame);
}

function handlePointerMove(event) {
  const card = cardRef.value;
  if (!card) return;
  const rect = card.getBoundingClientRect();
  const px = event.clientX - rect.left;
  const py = event.clientY - rect.top;
  pointer.value = {
    x: Math.max(0, Math.min(1, px / Math.max(1, rect.width))),
    y: Math.max(0, Math.min(1, py / Math.max(1, rect.height))),
    px,
    py,
  };
}

function handleMouseEnter(event) {
  isHovered.value = true;
  handlePointerMove(event);
}

function handleMouseLeave() {
  isHovered.value = false;
  pointer.value = { x: 0.5, y: 0.5, px: -999, py: -999 };
}

onMounted(() => {
  if (typeof window === "undefined" || isReducedMotion()) return;
  resizeCanvas();
  if (typeof ResizeObserver !== "undefined" && cardRef.value) {
    resizeObserver = new ResizeObserver(() => resizeCanvas());
    resizeObserver.observe(cardRef.value);
  }
  if (canvasRef.value?.getContext("2d")) {
    rafId = window.requestAnimationFrame(drawFrame);
  }
});

onUnmounted(() => {
  if (rafId !== null && typeof window !== "undefined") {
    window.cancelAnimationFrame(rafId);
  }
  resizeObserver?.disconnect();
});
</script>

<template>
  <div
    ref="cardRef"
    data-testid="hero-network-card"
    class="group relative overflow-hidden rounded-[2rem] bg-canvas md:rounded-[2.75rem]"
    @mouseenter="handleMouseEnter"
    @mousemove="handlePointerMove"
    @mouseleave="handleMouseLeave"
  >
    <!-- Base Network Artwork with Subtle Mouse-Tracked Parallax -->
    <img
      :src="imageSrc"
      :alt="imageAlt"
      class="h-[280px] w-full object-cover transition-transform duration-500 ease-out will-change-transform sm:h-[400px] lg:h-[480px]"
      :style="
        isHovered
          ? {
              transform: `scale(1.06) translate3d(${((0.5 - pointer.x) * 18).toFixed(1)}px, ${((0.5 - pointer.y) * 12).toFixed(1)}px, 0)`,
            }
          : { transform: 'scale(1.01) translate3d(0, 0, 0)' }
      "
    />

    <!-- Interactive Live Network Constellation Canvas Overlay -->
    <canvas
      ref="canvasRef"
      aria-hidden="true"
      class="pointer-events-none absolute inset-0 h-full w-full"
    />

    <!-- Cursor-Tracked Cyan Radial Spotlight -->
    <div
      aria-hidden="true"
      class="pointer-events-none absolute inset-0 transition-opacity duration-300"
      :class="isHovered ? 'opacity-100' : 'opacity-0'"
      :style="{
        background: `radial-gradient(360px circle at ${(pointer.x * 100).toFixed(1)}% ${(pointer.y * 100).toFixed(1)}%, rgba(97, 245, 225, 0.16), transparent 65%)`,
      }"
    />

    <!-- Seamless Edge Dissolve + Bottom Contrast Scrim -->
    <div
      aria-hidden="true"
      class="pointer-events-none absolute inset-0 bg-gradient-to-t from-canvas via-canvas/20 to-transparent"
      style="box-shadow: inset 0 0 64px 28px var(--color-canvas)"
    />

    <!-- Quick-Jump Featured Work Strip -->
    <div
      class="absolute inset-x-4 bottom-4 z-10 flex flex-wrap items-center justify-between gap-3 sm:inset-x-8 sm:bottom-7"
    >
      <div class="flex flex-wrap items-center gap-2">
        <span
          class="mr-1 font-mono text-[11px] font-medium uppercase tracking-wider text-lime"
        >
          {{ featuredLabel }}
        </span>
        <RouterLink
          v-for="item in highlights"
          :key="item.slug"
          :to="{ name: 'project-detail', params: { slug: item.slug } }"
          class="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-canvas/85 px-3.5 py-1.5 text-xs font-medium text-ink-light backdrop-blur-md transition-colors hover:border-lime hover:bg-lime hover:text-ink-dark"
        >
          <span>{{ item.title.split("—")[0].trim() }}</span>
          <ArrowUpRight class="h-3.5 w-3.5" aria-hidden="true" />
        </RouterLink>
      </div>
    </div>
  </div>
</template>
