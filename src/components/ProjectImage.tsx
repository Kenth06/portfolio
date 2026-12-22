import type { Project, Shot } from "../content";

const ROOT = `${import.meta.env.BASE_URL}projects`;

export const isPhone = (shot: Shot) => shot.file.endsWith("-phone");

export function ProjectImage({ project, sizes, className = "" }: { project: Project; sizes: string; className?: string }) {
  if (!project.imageAlt) return null;
  const base = `${ROOT}/${project.slug}`;
  const { width, height } = project.imageSize ?? { width: 2000, height: 1250 };
  return (
    <img
      src={`${base}.webp`}
      srcSet={`${base}-800.webp 800w, ${base}.webp ${width}w`}
      sizes={sizes}
      alt={project.imageAlt}
      width={width}
      height={height}
      loading="lazy"
      decoding="async"
      className={`h-auto w-full bg-surface outline outline-1 -outline-offset-1 outline-line ${className}`}
    />
  );
}

export function ProjectShot({ project, shot, sizes, eager = false }: { project: Project; shot: Shot; sizes: string; eager?: boolean }) {
  const base = `${ROOT}/${project.slug}/${shot.file}`;
  return (
    <img
      key={base}
      src={`${base}.webp`}
      srcSet={isPhone(shot) ? undefined : `${base}-800.webp 800w, ${base}.webp ${shot.width}w`}
      sizes={sizes}
      alt={`${project.title}: ${shot.caption}`}
      width={shot.width}
      height={shot.height}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      className="block h-auto w-full bg-surface"
    />
  );
}
