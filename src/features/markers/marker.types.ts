import type { NormalizedMapPoint } from "@/features/map/map.types";

export type PoiCategory =
  | "base_spot"
  | "resource"
  | "egg"
  | "dungeon"
  | "merchant"
  | "skill_fruit"
  | "boss"
  | "fast_travel"
  | "chest"
  | "danger"
  | "personal_note"
  | "friend_base"
  | "route_stop"
  | "other";

export type UserMarker = {
  id: string;
  name: string;
  category: PoiCategory;
  position: NormalizedMapPoint;
  notes: string;
  tags: string[];
  createdAt: string;
  updatedAt: string;
};
