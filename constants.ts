import { Type } from "@google/genai";

export interface Scene {
  id: string;
  title: string;
  subtitle?: string;
  description: string;
  images: string[];
  notes?: string;
}

export const SCENES: Scene[] = [
  {
    id: "prologue",
    title: "序幕：清晨",
    subtitle: "春意盎然",
    description: "强调区分梦境与现实。清晨的雾气笼罩着山峦，繁花盛开，绿意盎然。",
    images: [
      "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=1000"
    ],
    notes: "强调区分梦境与现实。影像应具有呼吸感，雾气的流动速度需配合现场管弦乐的节奏。"
  },
  {
    id: "shangyuan",
    title: "上元佳节",
    description: "繁华的古镇之夜，万家灯火，孔明灯升空，营造出热闹而又梦幻的节日氛围。",
    images: [
      "https://images.unsplash.com/photo-1513151233558-d860c5398176?auto=format&fit=crop&q=80&w=1000"
    ],
    notes: "灯火的明灭应有随机性，孔明灯的上升路径需避开舞台中央的演员。"
  },
  {
    id: "psychological",
    title: "杜丽娘心理时空",
    subtitle: "《陌生人》",
    description: "层层高墙虚影与“三从四德”等礼教文字动态缠绕，具象化礼教束缚。",
    images: [
      "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&q=80&w=1000"
    ],
    notes: "层层高墙虚影与“三从四德”等礼教文字动态缠绕，具象化礼教束缚。"
  },
  {
    id: "dream",
    title: "游园·惊梦",
    description: "以镜像的大花为核心视觉，赋予花朵呼吸感，配合梦境的朦胧与诗意，避免写实，突出超现实感。",
    images: [
      "https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&q=80&w=1000"
    ],
    notes: "以镜像的大花为核心视觉，赋予花朵呼吸感，配合梦境的朦胧与诗意，避免写实，突出超现实感。"
  },
  {
    id: "illness",
    title: "诘病",
    description: "提线木偶的操控线光影、不断变换的华服纹样虚影，配合丽娘日渐憔悴的面部轮廓渐变。",
    images: [
      "https://images.unsplash.com/photo-1516280440614-37939bbacd81?auto=format&fit=crop&q=80&w=1000"
    ],
    notes: "提线木偶的操控线光影、不断变换的华服纹样虚影，配合丽娘日渐憔悴的面部轮廓渐变。"
  },
  {
    id: "judgment",
    title: "冥判",
    subtitle: "阎罗殿",
    description: "地府场景：暗蓝色调的地府烟雾，巨大的生死簿与判官笔虚影，鬼差穿梭的动态剪影。",
    images: [
      "https://images.unsplash.com/photo-1505506819717-0d3a236f00c4?auto=format&fit=crop&q=80&w=1000"
    ],
    notes: "时代背景：战火纷飞的宋金战场为基底，加入硝烟、断壁残垣的城池与如潮水般的游魂虚影，呼应靖康之变的乱世底色。"
  },
  {
    id: "old-place",
    title: "故地",
    subtitle: "梅花观",
    description: "破败景象：满地疮痍的市井虚影、枯梅枝桠的晃动光影、寒风卷雪的动态效果。",
    images: [
      "https://images.unsplash.com/photo-1478720568477-152d9b164e26?auto=format&fit=crop&q=80&w=1000"
    ],
    notes: "破败景象：满地疮痍的市井虚影、枯梅枝桠的晃动光影、寒风卷雪的动态效果。"
  },
  {
    id: "rebirth",
    title: "回生",
    description: "太极八卦图的旋转光影，还魂香的烟雾动态，金色的还魂微光轨迹。",
    images: [
      "https://images.unsplash.com/photo-1507413245164-6160d8298b31?auto=format&fit=crop&q=80&w=1000"
    ],
    notes: "太极八卦图的旋转光影，还魂香的烟雾动态，金色的还魂微光轨迹。"
  },
  {
    id: "wedding",
    title: "大婚",
    description: "漫天梅花落的红色光影，合婚庚帖的文字虚影。",
    images: [
      "https://images.unsplash.com/photo-1528605248644-14dd04022da1?auto=format&fit=crop&q=80&w=1000"
    ],
    notes: "漫天梅花落的红色光影，合婚庚帖的文字虚影。"
  }
];
