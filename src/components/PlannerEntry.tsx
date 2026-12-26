"use client";

import { useSearchParams } from "next/navigation";
import { StickerPlanner } from "./StickerPlanner";
import { parsePlannerQuery } from "@/lib/planner-query";

export function PlannerEntry() {
  const params = useSearchParams();
  return <StickerPlanner key={params.toString()} initialRecipe={parsePlannerQuery(params)} />;
}
