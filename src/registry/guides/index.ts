import { OFFICE_GUIDES } from "./office";
import { AUDIO_GUIDES } from "./audio";
import { PLAN_2026_GUIDES } from "./plan2026";
import { DEV_GUIDES } from "./dev";
import { EVERYDAY_GUIDES } from "./everyday";
import { WORK_GUIDES } from "./work";
import { CONVERTER_GUIDES } from "./converters";
import { CONVERTER_GUIDES_2 } from "./converters2";
import { HASH_GUIDES } from "./hashes";
import { HASH_GUIDES_2 } from "./hashes2";
import { UNIT_GUIDES } from "./units";
import { MONEY_GUIDES } from "./money";
import { TEXT_GUIDES_2 } from "./text2";
import { PDF_GUIDES_2 } from "./pdf2";
import { IMAGE_GUIDES_2 } from "./image2";
import { VIDEO_GUIDES_2 } from "./video2";
import { AUDIO_GUIDES_2 } from "./audio2";
import { IMAGE_GUIDES } from "./image";
import { MATH_GUIDES } from "./math";
import { MEDIA_GUIDES } from "./media";
import { PDF_GUIDES } from "./pdf";
import { TEXT_GUIDES } from "./text";
import { TOP_GUIDES_1 } from "./top1";
import { TOP_GUIDES_2 } from "./top2";
import { TOP_GUIDES_3 } from "./top3";
import { TOP_GUIDES_4 } from "./top4";
import { TOP_GUIDES_5 } from "./top5";
import { TOP_GUIDES_6 } from "./top6";
import { TOP_GUIDES_7 } from "./top7";
import { TOP_GUIDES_8 } from "./top8";
import { TOP_GUIDES_9 } from "./top9";
import { TOP_GUIDES_10 } from "./top10";
import { TOP_GUIDES_11 } from "./top11";
import { TOP_GUIDES_12 } from "./top12";
import { TOP_GUIDES_13 } from "./top13";
import { TOP_GUIDES_14 } from "./top14";
import { TOP_GUIDES_15 } from "./top15";
import { TOP_GUIDES_16 } from "./top16";
import { TOP_GUIDES_17 } from "./top17";
import { TOP_GUIDES_18 } from "./top18";
import { TOP_GUIDES_19 } from "./top19";
import { TOP_GUIDES_20 } from "./top20";
import { TOP_GUIDES_21 } from "./top21";
import { TOP_GUIDES_22 } from "./top22";
import { TOP_GUIDES_23 } from "./top23";
import { TOP_GUIDES_24 } from "./top24";
import { TOP_GUIDES_25 } from "./top25";
import { TOP_GUIDES_26 } from "./top26";
import { TOP_GUIDES_27 } from "./top27";
import { TOP_GUIDES_28 } from "./top28";
import { TOP_GUIDES_29 } from "./top29";
import { TOP_GUIDES_30 } from "./top30";
import { TOP_GUIDES_31 } from "./top31";
import { TOP_GUIDES_32 } from "./top32";
import { TOP_GUIDES_33 } from "./top33";
import { TOP_GUIDES_34 } from "./top34";
import { TOP_GUIDES_35 } from "./top35";
import { TOP_GUIDES_36 } from "./top36";
import { TOP_GUIDES_37 } from "./top37";
import { TOP_GUIDES_38 } from "./top38";
import { TOP_GUIDES_39 } from "./top39";
import { TOP_GUIDES_40 } from "./top40";
import { TOP_GUIDES_41 } from "./top41";
import { TOP_GUIDES_42 } from "./top42";
import { TOP_GUIDES_43 } from "./top43";
import { TOP_GUIDES_44 } from "./top44";
import { TOP_GUIDES_45 } from "./top45";
import { TOP_GUIDES_46 } from "./top46";
import { TOP_GUIDES_47 } from "./top47";
import { TOP_GUIDES_48 } from "./top48";
import { TOP_GUIDES_49 } from "./top49";
import { TOP_GUIDES_50 } from "./top50";
import { TOP_GUIDES_51 } from "./top51";
import { TOP_GUIDES_52 } from "./top52";
import { TOP_GUIDES_53 } from "./top53";
import { TOP_GUIDES_54 } from "./top54";
import { TOP_GUIDES_55 } from "./top55";
import { TOP_GUIDES_56 } from "./top56";
import { TOP_GUIDES_57 } from "./top57";
import { TOP_GUIDES_58 } from "./top58";
import { TOP_GUIDES_59 } from "./top59";
import { TOP_GUIDES_60 } from "./top60";
import { TOP_GUIDES_61 } from "./top61";
import { TOP_GUIDES_62 } from "./top62";
import { TOP_GUIDES_63 } from "./top63";
import { TOP_GUIDES_64 } from "./top64";
import { TOP_GUIDES_65 } from "./top65";
import { TOP_GUIDES_66 } from "./top66";
import { TOP_GUIDES_67 } from "./top67";
import { TOP_GUIDES_68 } from "./top68";
import { TOP_GUIDES_69 } from "./top69";
import { TOP_GUIDES_70 } from "./top70";
import { TOP_GUIDES_71 } from "./top71";
import { TOP_GUIDES_72 } from "./top72";
import { TOP_GUIDES_73 } from "./top73";
import { TOP_GUIDES_74 } from "./top74";
import { TOP_GUIDES_75 } from "./top75";
import { TOP_GUIDES_76 } from "./top76";
import { TOP_GUIDES_77 } from "./top77";
import { TOP_GUIDES_78 } from "./top78";
import { TOP_GUIDES_79 } from "./top79";
import { TOP_GUIDES_80 } from "./top80";
import { TOP_GUIDES_81 } from "./top81";
import { TOP_GUIDES_82 } from "./top82";
import { TOP_GUIDES_83 } from "./top83";
import { TOP_GUIDES_84 } from "./top84";
import { TOP_GUIDES_85 } from "./top85";
import { TOP_GUIDES_86 } from "./top86";
import { TOP_GUIDES_87 } from "./top87";
import { TOP_GUIDES_88 } from "./top88";
import { TOP_GUIDES_89 } from "./top89";
import { TOP_GUIDES_90 } from "./top90";
import { TOP_GUIDES_91 } from "./top91";
import { TOP_GUIDES_92 } from "./top92";
import type { Guide } from "./types";

export type { Block, Guide } from "./types";

/** Stamp every guide in a file with the date that file was last revised. */
const dated = (g: Record<string, Guide>, updated: string) => Object.fromEntries(Object.entries(g).map(([k, v]) => [k, { updated, ...v }]));

/** Hand-written guides by tool id. Tools without one fall back to generated copy. Update a file's date when you revise it. */
export const GUIDES: Record<string, Guide> = {
  ...dated(OFFICE_GUIDES, "2026-12-27"),
  ...dated(MATH_GUIDES, "2026-12-08"),
  ...dated(PLAN_2026_GUIDES, "2026-12-16"),
  ...dated(TEXT_GUIDES, "2026-12-08"),
  ...dated(AUDIO_GUIDES, "2026-12-08"),
  ...dated(PDF_GUIDES, "2026-12-08"),
  ...dated(IMAGE_GUIDES, "2026-12-08"),
  ...dated(MEDIA_GUIDES, "2026-12-08"),
  ...dated(DEV_GUIDES, "2026-12-08"),
  ...dated(EVERYDAY_GUIDES, "2026-12-08"),
  ...dated(WORK_GUIDES, "2026-12-08"),
  ...dated(CONVERTER_GUIDES, "2026-12-08"),
  ...dated(CONVERTER_GUIDES_2, "2026-12-08"), ...dated(HASH_GUIDES, "2026-12-08"), ...dated(HASH_GUIDES_2, "2026-12-09"), ...dated(UNIT_GUIDES, "2026-12-09"), ...dated(MONEY_GUIDES, "2026-12-09"), ...dated(TEXT_GUIDES_2, "2026-12-09"), ...dated(PDF_GUIDES_2, "2026-12-09"), ...dated(IMAGE_GUIDES_2, "2026-12-09"), ...dated(VIDEO_GUIDES_2, "2026-12-09"), ...dated(AUDIO_GUIDES_2, "2026-12-09"),
  ...dated(TOP_GUIDES_1, "2026-12-11"),
  ...dated(TOP_GUIDES_2, "2026-12-11"),
  ...dated(TOP_GUIDES_3, "2026-12-11"),
  ...dated(TOP_GUIDES_4, "2026-12-11"),
  ...dated(TOP_GUIDES_5, "2026-12-11"),
  ...dated(TOP_GUIDES_6, "2026-12-11"),
  ...dated(TOP_GUIDES_7, "2026-12-11"),
  ...dated(TOP_GUIDES_8, "2026-12-11"),
  ...dated(TOP_GUIDES_9, "2026-12-11"),
  ...dated(TOP_GUIDES_10, "2026-12-11"),
  ...dated(TOP_GUIDES_11, "2026-12-11"),
  ...dated(TOP_GUIDES_12, "2026-12-11"),
  ...dated(TOP_GUIDES_13, "2026-12-11"),
  ...dated(TOP_GUIDES_14, "2026-12-11"),
  ...dated(TOP_GUIDES_15, "2026-12-11"),
  ...dated(TOP_GUIDES_16, "2026-12-11"),
  ...dated(TOP_GUIDES_17, "2026-12-11"),
  ...dated(TOP_GUIDES_18, "2026-12-11"),
  ...dated(TOP_GUIDES_19, "2026-12-11"),
  ...dated(TOP_GUIDES_20, "2026-12-11"),
  ...dated(TOP_GUIDES_21, "2026-12-11"),
  ...dated(TOP_GUIDES_22, "2026-12-11"),
  ...dated(TOP_GUIDES_23, "2026-12-11"),
  ...dated(TOP_GUIDES_24, "2026-12-11"),
  ...dated(TOP_GUIDES_25, "2026-12-11"),
  ...dated(TOP_GUIDES_26, "2026-12-11"),
  ...dated(TOP_GUIDES_27, "2026-12-11"),
  ...dated(TOP_GUIDES_28, "2026-12-11"),
  ...dated(TOP_GUIDES_29, "2026-12-11"),
  ...dated(TOP_GUIDES_30, "2026-12-11"),
  ...dated(TOP_GUIDES_31, "2026-12-11"),
  ...dated(TOP_GUIDES_32, "2026-12-11"),
  ...dated(TOP_GUIDES_33, "2026-12-11"),
  ...dated(TOP_GUIDES_34, "2026-12-11"),
  ...dated(TOP_GUIDES_35, "2026-12-11"),
  ...dated(TOP_GUIDES_36, "2026-12-11"),
  ...dated(TOP_GUIDES_37, "2026-12-11"),
  ...dated(TOP_GUIDES_38, "2026-12-11"),
  ...dated(TOP_GUIDES_39, "2026-12-11"),
  ...dated(TOP_GUIDES_40, "2026-12-11"),
  ...dated(TOP_GUIDES_41, "2026-12-11"),
  ...dated(TOP_GUIDES_42, "2026-12-11"),
  ...dated(TOP_GUIDES_43, "2026-12-11"),
  ...dated(TOP_GUIDES_44, "2026-12-11"),
  ...dated(TOP_GUIDES_45, "2026-12-11"),
  ...dated(TOP_GUIDES_46, "2026-12-11"),
  ...dated(TOP_GUIDES_47, "2026-12-11"),
  ...dated(TOP_GUIDES_48, "2026-12-11"),
  ...dated(TOP_GUIDES_49, "2026-12-11"),
  ...dated(TOP_GUIDES_50, "2026-12-11"),
  ...dated(TOP_GUIDES_51, "2026-12-11"),
  ...dated(TOP_GUIDES_52, "2026-12-11"),
  ...dated(TOP_GUIDES_53, "2026-12-11"),
  ...dated(TOP_GUIDES_54, "2026-12-11"),
  ...dated(TOP_GUIDES_55, "2026-12-11"),
  ...dated(TOP_GUIDES_56, "2026-12-11"),
  ...dated(TOP_GUIDES_57, "2026-12-11"),
  ...dated(TOP_GUIDES_58, "2026-12-11"),
  ...dated(TOP_GUIDES_59, "2026-12-11"),
  ...dated(TOP_GUIDES_60, "2026-12-11"),
  ...dated(TOP_GUIDES_61, "2026-12-11"),
  ...dated(TOP_GUIDES_62, "2026-12-11"),
  ...dated(TOP_GUIDES_63, "2026-12-11"),
  ...dated(TOP_GUIDES_64, "2026-12-11"),
  ...dated(TOP_GUIDES_65, "2026-12-11"),
  ...dated(TOP_GUIDES_66, "2026-12-11"),
  ...dated(TOP_GUIDES_67, "2026-12-11"),
  ...dated(TOP_GUIDES_68, "2026-12-11"),
  ...dated(TOP_GUIDES_69, "2026-12-11"),
  ...dated(TOP_GUIDES_70, "2026-12-11"),
  ...dated(TOP_GUIDES_71, "2026-12-11"),
  ...dated(TOP_GUIDES_72, "2026-12-11"),
  ...dated(TOP_GUIDES_73, "2026-12-11"),
  ...dated(TOP_GUIDES_74, "2026-12-11"),
  ...dated(TOP_GUIDES_75, "2026-12-11"),
  ...dated(TOP_GUIDES_76, "2026-12-11"),
  ...dated(TOP_GUIDES_77, "2026-12-11"),
  ...dated(TOP_GUIDES_78, "2026-12-11"),
  ...dated(TOP_GUIDES_79, "2026-12-11"),
  ...dated(TOP_GUIDES_80, "2026-12-11"),
  ...dated(TOP_GUIDES_81, "2026-12-11"),
  ...dated(TOP_GUIDES_82, "2026-12-11"),
  ...dated(TOP_GUIDES_83, "2026-12-11"),
  ...dated(TOP_GUIDES_84, "2026-12-11"),
  ...dated(TOP_GUIDES_85, "2026-12-11"),
  ...dated(TOP_GUIDES_86, "2026-12-11"),
  ...dated(TOP_GUIDES_87, "2026-12-11"),
  ...dated(TOP_GUIDES_88, "2026-12-11"),
  ...dated(TOP_GUIDES_89, "2026-12-11"),
  ...dated(TOP_GUIDES_90, "2026-12-11"),
  ...dated(TOP_GUIDES_91, "2026-12-11"),
  ...dated(TOP_GUIDES_92, "2026-12-11"),
};
