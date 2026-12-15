import { NextRequest, NextResponse } from "next/server";

const DEFAULT_RETAIL_EXE_URL =
  "https://github.com/projectsatriowings/atriowings-retail-download/releases/latest/download/Atriowings-Retail-Setup.exe";
const DEFAULT_TEXTILE_EXE_URL =
  "https://github.com/projectsatriowings/atriowings-textile-download/releases/latest/download/Atriowings-Textile-Setup.exe";
const DEFAULT_RESTAURANT_EXE_URL =
  "https://github.com/projectsatriowings/atriowings-restaurant-download/releases/latest/download/Atriowings-Restaurant-Setup.exe";

export function GET(request: NextRequest) {
  const edition = request.nextUrl.searchParams.get("edition")?.toLowerCase().trim();

  if (edition === "textile") {
    const target = process.env.TEXTILE_EXE_URL?.trim() || DEFAULT_TEXTILE_EXE_URL;
    return NextResponse.redirect(target, 302);
  }

  if (edition === "restaurant" || edition === "cafe") {
    const target = process.env.RESTAURANT_EXE_URL?.trim() || DEFAULT_RESTAURANT_EXE_URL;
    return NextResponse.redirect(target, 302);
  }

  if (edition === "retail" || edition === "supermarket" || edition === "grocery") {
    const target = process.env.RETAIL_EXE_URL?.trim() || DEFAULT_RETAIL_EXE_URL;
    return NextResponse.redirect(target, 302);
  }

  return NextResponse.json(
    {
      error:
        "Invalid edition. Use ?edition=retail, ?edition=supermarket, ?edition=textile, or ?edition=restaurant.",
    },
    { status: 400 }
  );
}
