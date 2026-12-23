import { getMovies } from "@/lib/movie";

export async function GET(request: Request) {
  const page = Number(new URL(request.url).searchParams.get("page")) || 1;
  const genre = Number(new URL(request.url).searchParams.get("genre")) || undefined;
  return Response.json(await getMovies(Math.min(Math.max(page, 1), 500), genre));
}
