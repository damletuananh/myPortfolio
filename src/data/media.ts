import type { MediaAsset } from "@/types";

/**
 * MEDIA ASSET REPLACEMENT NOTE:
 * Existing verified assets under `public/media/` (`mascot/*`, `projects/*.jpg`,
 * `videos/*.webm`) are mapped across the 6 authentic projects and Cún mascot slots
 * so every route loads cleanly today. Replace `project-01..06`, `wide-01..06`,
 * `project-01..06-detail`, and `videos/project-01/04/06.webm` with Tuan Anh's
 * final screenshots & demos.
 */

export const HERO_MEDIA: MediaAsset = {
  imageSrc: "/media/profile/tuan-anh-portrait.jpg",
  alt: "Studio portrait of Dam Le Tuan Anh, Software Engineering student at FPT University Ho Chi Minh City",
};

export const PROFILE_PORTRAIT_MEDIA: MediaAsset = {
  imageSrc: "/media/profile/tuan-anh-portrait.jpg",
  alt: "Studio portrait of Dam Le Tuan Anh, Software Engineering student at FPT University Ho Chi Minh City",
};

export const CONTACT_FOOTBALL_MEDIA: MediaAsset = {
  imageSrc: "/media/profile/football-with-friends.jpg",
  alt: "Dam Le Tuan Anh smiling outdoors with friends after playing football",
};

export const ABOUT_BIRD_MEDIA: MediaAsset = PROFILE_PORTRAIT_MEDIA;

export const ABOUT_MASCOT_MEDIA = PROFILE_PORTRAIT_MEDIA;

export const MID_MASCOT_MEDIA: MediaAsset = {
  imageSrc: "/media/mascot/mascot-mid.jpg",
  alt: "Studio portrait of Cún, Dam Le Tuan Anh's Vietnamese village dog emblem representing his 2006 Year of the Dog roots and childhood nickname",
};

export const FOOTER_BIRD_MEDIA: MediaAsset = {
  imageSrc: "/media/mascot/mascot-footer.jpg",
  alt: "Nocturnal view of Old Trafford under misty floodlights with a classic stitched leather football and crimson-and-white knit scarf by the touchline",
};

export const FOOTER_MASCOT_MEDIA = FOOTER_BIRD_MEDIA;

export const NOT_FOUND_BIRD_MEDIA: MediaAsset = {
  imageSrc: "/media/mascot/mascot-notfound.png",
  alt: "Museum darkfield macro photograph of an isolated canine skull specimen on pure black background",
};

export const NOT_FOUND_MASCOT_MEDIA = NOT_FOUND_BIRD_MEDIA;
