export { cn } from "cn"
// "Deadpool & Wolverine" -> "deadpool-wolverine"; "安い" -> "" (falls back to bare id)
export function slugify(title: string): string {
  return title
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function mediaHref(basePath: string, { id, title }: { id: number; title: string }): string {
  const slug = slugify(title);
  return `${basePath}/${id}${slug ? `-${slug}` : ""}`;
}
