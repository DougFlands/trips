import { cityNames } from "./trip";

export const foodAreas = [...cityNames, "余市", "白老", "新千岁机场"] as const;

export const foodSources = {
  airportFirst: {
    title: "北海道第一站：新千岁机场✈️",
    author: "savokiii",
    url: "https://www.douyin.com/video/7697995755377963098",
  },
  airportShopping: {
    title: "北海道機場真好逛",
    author: "Roy趴趴照",
    url: "https://www.douyin.com/video/7707301402759332196",
  },
  solo: {
    title: "一个人去北海道都吃了什么（合集）",
    author: "一颗桦梅糖",
    url: "https://www.douyin.com/note/7704602016932367579",
  },
  eats: {
    title: "关于我在北海道吃什么",
    author: "Kookiexxx",
    url: "https://www.douyin.com/note/7703108768120873690",
  },
} as const;

export interface FoodPlace {
  id: string;
  city: (typeof foodAreas)[number];
  name: string;
  description: string;
  mapUrl?: string;
  tabelogScore?: number;
  tabelogUrl?: string;
  tabelogCheckedAt?: string;
  source?: keyof typeof foodSources;
}

// Tabelog scores and branch URLs verified on 2026-11-30 or the date specified per entry; entries below 3.40 are excluded.
// Locations come from the notes and verified Google Maps / Tabelog records.
// Unnamed airport snack candidates cannot be matched to a single Tabelog store and are kept with explicit caveats.
export const foodPlaces: FoodPlace[] = [
  { id: "airport-milk-stand", tabelogScore: 3.59, tabelogUrl: "https://tabelog.com/en/hokkaido/A0107/A010701/1064256/", city: "新千岁机场", name: "MILK STAND 北海道興農社", description: "提供多款北海道牧场牛乳与软冰淇淋，分享者偏爱咖啡味；具体柜台楼层与当季供应以现场为准。", source: "airportFirst" },
  { id: "airport-milk-dessert", tabelogScore: 3.55, tabelogUrl: "https://tabelog.com/en/hokkaido/A0107/A010701/1034351/", city: "新千岁机场", name: "KINOTOYA 牛乳冰淇淋、芝士乳酪塔", description: "奶味浓郁、排队人较多，对应新千歳空港店（原工厂店已闭店，前往时认准在营门店）。", source: "airportFirst" },
  { id: "airport-snow", tabelogScore: 3.51, tabelogUrl: "https://tabelog.com/en/hokkaido/A0107/A010701/1078521/", city: "新千岁机场", name: "SNOW 伴手礼（[SNOW] CHEESE／SNOWS）", description: "热门机场伴手礼候选（[SNOW] CHEESE 3.51，SNOWS ANA FESTA 3.54），具体限购与库存以现场为准。", source: "airportFirst" },
  { id: "airport-ramen", tabelogScore: 3.48, tabelogUrl: "https://tabelog.com/en/hokkaido/A0107/A010701/1051201/", city: "新千岁机场", name: "拉面道场 · 弟子屈ラーメン", description: "集合多家北海道拉面馆，分享者先后尝试了叉烧味噌拉面（弟子屈ラーメン）与黄油玉米拉面（第二家店名待确认）。", source: "airportFirst" },
  { id: "airport-calbee", tabelogScore: 3.42, tabelogUrl: "https://tabelog.com/en/hokkaido/A0107/A010701/1036020/", city: "新千岁机场", name: "卡乐比现炸薯条（Calbee+）", description: "主打现炸酥脆口感，建议趁热吃；具体柜台、营业时间与价格待现场确认。", source: "airportFirst" },
  { id: "airport-pudding", city: "新千岁机场", name: "布丁、蛋糕甜品套餐", description: "包含布丁以及蛋糕配冰淇淋、咖啡牛奶的甜品套餐；原笔记未标具体店名，暂无法核对 Tabelog 评分。", source: "airportFirst" },
  { id: "airport-cake-melon", city: "新千岁机场", name: "蛋糕、哈密瓜伴手礼", description: "可留意蛋糕试吃与哈密瓜土特产（画面出现过花畑牧场）；原笔记未标具体柜台，暂无法核对 Tabelog 评分。", source: "airportShopping" },
  { id: "airport-corn-bread", city: "新千岁机场", name: "牛奶玉米面包", description: "机场面包候选，分享者偏爱咖喱口味；原笔记未标所属商户，暂无法核对 Tabelog 评分。", source: "airportShopping" },
  { id: "airport-meat-patty", city: "新千岁机场", name: "大肉饼", description: "主打分量扎实，分享时参考价 ¥500；原笔记未标所属商户，暂无法核对 Tabelog 评分。", source: "airportShopping" },
  { id: "picante", tabelogScore: 3.65, tabelogUrl: "https://tabelog.com/en/hokkaido/A0101/A010201/1000060/", mapUrl: "https://www.google.com/maps/search/?api=1&query=Picante%20Soup%20curry%20%E6%9C%AD%E5%B9%8C%E5%B8%82%E5%8C%97%E5%8C%BA%E5%8C%9713%E6%9D%A1%E8%A5%BF3%E4%B8%81%E7%9B%AE2-23", city: "札幌", name: "PICANTE · 北13条店", description: "位于北13条西3丁目的汤咖喱店，紧邻北海道大学，很适合和逛校园安排在一起。", source: "solo" },
  { id: "sankosha", tabelogScore: 3.59, tabelogUrl: "https://tabelog.com/en/hokkaido/A0101/A010103/1000247/", mapUrl: "https://www.google.com/maps/search/?api=1&query=%E3%81%99%E3%81%8D%E7%84%BC%E4%B8%89%E5%85%89%E8%88%8D&query_place_id=ChIJqQPDBYQpC18RAkrf-PoJQvE", city: "札幌", name: "三光舎寿喜烧", description: "薄野的寿喜烧正餐馆，位于南4条西2丁目レコルトサッポロ二楼，也适合一人用餐。", source: "solo" },
  { id: "sasaki", tabelogScore: 3.56, tabelogUrl: "https://tabelog.com/en/hokkaido/A0101/A010102/1057627/", mapUrl: "https://www.google.com/maps/search/?api=1&query=%E3%83%91%E3%83%95%E3%82%A7%E3%80%81%E7%8F%88%E7%90%B2%E3%80%81%E9%85%92%E3%80%81%E4%BD%90%E3%80%85%E6%9C%A8&query_place_id=ChIJq6o2AIMpC18RWWxDKMY9IUc", city: "札幌", name: "Parfait 佐佐木", description: "主打札幌特色夜巴菲、咖啡与小酒，位于南2条西1丁目，适合作为市中心逛街后的甜品一站。", source: "solo" },
  { id: "espresso-dworks", tabelogScore: 3.51, tabelogUrl: "https://tabelog.com/en/hokkaido/A0101/A010103/1076745/", mapUrl: "https://www.google.com/maps/search/?api=1&query=Espresso%20D%20Works%20COCONO%20SUSUKINO%20%E6%9C%AD%E5%B9%8C%E5%B8%82%E4%B8%AD%E5%A4%AE%E5%8C%BA%E5%8D%974%E6%9D%A1%E8%A5%BF4%E4%B8%81%E7%9B%AE1", city: "札幌", name: "Espresso D’Works · COCONO SUSUKINO", description: "位于薄野南4条西4丁目 COCONO SUSUKINO 商场内的咖啡馆，逛街走累时适合进来歇脚。", source: "solo" },
  { id: "hokudai-marche", tabelogScore: 3.49, tabelogCheckedAt: "2026-12-07", tabelogUrl: "https://tabelog.com/en/hokkaido/A0101/A010101/1056554/", mapUrl: "https://www.google.com/maps/search/?api=1&query=%E5%8C%97%E5%A4%A7%E3%83%9E%E3%83%AB%E3%82%B7%E3%82%A7Caf%C3%A9%26Labo&query_place_id=ChIJB0BD1AspC18RFtt-x4Ig3O8", city: "札幌", name: "HOKUDAI MARCHE Café & Labo", description: "北海道大学百年纪念会馆一楼的咖啡馆，店标为猫头鹰。午餐人均 ¥1,000–1,999。", source: "solo" },
  { id: "lecker", tabelogScore: 3.47, tabelogUrl: "https://tabelog.com/en/hokkaido/A0101/A010101/1072021/", mapUrl: "https://www.google.com/maps/search/?api=1&query=LECKER%20%E3%83%AC%E3%83%83%E3%82%AB%E3%83%BC%20%E6%9C%AD%E5%B9%8C%E5%B8%82%E4%B8%AD%E5%A4%AE%E5%8C%BA%E5%8C%972%E6%9D%A1%E8%A5%BF3%E4%B8%81%E7%9B%AE%20%E6%9C%AD%E5%B9%8C%E3%83%95%E3%82%B3%E3%82%AF%E7%94%9F%E5%91%BD%E8%B6%8A%E5%B1%B1%E3%83%93%E3%83%AB", city: "札幌", name: "LECKER レッカー", description: "主打炙烤与西餐，位于北2条西3丁目札幌フコク生命越山大楼，可搭配札幌站周边行程。", source: "solo" },
  { id: "hamakko", tabelogScore: 3.47, tabelogUrl: "https://tabelog.com/en/hokkaido/A0101/A010101/1061233/", mapUrl: "https://www.google.com/maps/search/?api=1&query=%E6%B5%9C%E3%81%A3%E5%AD%90+%E8%AA%AD%E5%A3%B2%E5%8C%97%E6%B5%B7%E9%81%93%E3%83%93%E3%83%AB%E5%BA%97&query_place_id=ChIJWTXLmC0pC18RuKWvCtDs0Yk", city: "札幌", name: "浜っ子 · 读卖北海道大楼店", description: "札幌站附近的居酒屋，位于北4条西4丁目地下1层；前往时注意认准「读卖北海道大楼店」。", source: "solo" },
  { id: "utari", tabelogScore: 3.44, tabelogUrl: "https://tabelog.com/en/hokkaido/A0101/A010103/1001912/", mapUrl: "https://www.google.com/maps/search/?api=1&query=Robatayaki%20Utari%20%E6%9C%AD%E5%B9%8C%E5%B8%82%E4%B8%AD%E5%A4%AE%E5%8C%BA%E5%8D%975%E6%9D%A1%E8%A5%BF5%E4%B8%81%E7%9B%AE1-7", city: "札幌", name: "炉端烧 Utari", description: "位于薄野南5条西5丁目的炉端烧居酒屋，想吃日式炭火烤物时可以作为晚餐备选。", source: "solo" },
  { id: "uokichi", tabelogScore: 3.43, tabelogUrl: "https://tabelog.com/en/hokkaido/A0101/A010103/1060037/", mapUrl: "https://www.google.com/maps/search/?api=1&query=%E7%85%AE%E7%84%9A%E3%81%8D%E5%B1%8B+%E9%AD%9A%E5%90%89&query_place_id=ChIJlyGttc0pC18RKCuGeqThKhc", city: "札幌", name: "煮焚き屋 魚吉", description: "薄野一带的居酒屋，位于南3条西4丁目シルバービル地下 1 层，入口在摩斯汉堡下方。", source: "solo" },
  { id: "kikuyo-honten", tabelogScore: 3.49, tabelogUrl: "https://tabelog.com/en/hokkaido/A0105/A010501/1000258/", mapUrl: "https://www.google.com/maps/search/?api=1&query=%E6%B5%B7%E9%AE%AE%E4%B8%BC+%E3%81%8D%E3%81%8F%E3%82%88%E9%A3%9F%E5%A0%82+%E5%87%BD%E9%A4%A8%E6%9C%9D%E5%B8%82%E6%9C%AC%E5%BA%97&query_place_id=ChIJadmlA6Lznl8Rj1O3VQThFYM", city: "函馆", name: "きくよ食堂 · 函馆朝市本店", description: "函馆朝市人气海鲜丼老店，分享者推荐海胆、蟹肉、鲑鱼籽与干贝，评价清甜鲜嫩；原笔记未写具体分店，地图链接指向朝市本店。", source: "eats" },
  { id: "lucky-pierrot-bay", tabelogScore: 3.49, tabelogUrl: "https://tabelog.com/en/hokkaido/A0105/A010501/1000019/", mapUrl: "https://www.google.com/maps/search/?api=1&query=%E3%83%A9%E3%83%83%E3%82%AD%E3%83%BC%E3%83%94%E3%82%A8%E3%83%AD+%E3%83%99%E3%82%A4%E3%82%A8%E3%83%AA%E3%82%A2%E6%9C%AC%E5%BA%97&query_place_id=ChIJL_ypUKjznl8RO_ABCovmrvU", city: "函馆", name: "幸运小丑汉堡 · 湾区本店", description: "函馆限定汉堡连锁，分享者点经典油淋炸鸡汉堡套餐加单点汉堡，称炸鸡偏甜多汁、分量大且实惠；原笔记未写具体分店，地图指向金森仓库旁的湾区本店。", source: "eats" },
  { id: "letao-honten", tabelogScore: 3.55, tabelogUrl: "https://tabelog.com/en/hokkaido/A0106/A010601/1000304/", mapUrl: "https://www.google.com/maps/search/?api=1&query=%E3%83%AB%E3%82%BF%E3%82%AA%E6%9C%AC%E5%BA%97&query_place_id=ChIJA__BjVrgCl8R_mYZYGfWn3I", city: "小樽", name: "LeTAO 小樽洋菓子铺 · 本店", description: "堺町通南端童话十字路口人气甜品店，1楼买伴手礼、2楼可堂食蛋糕套餐；分享者偏爱草莓蛋糕、评价不甜腻，并提醒去晚了部分限定会售罄（原笔记未写分店，地图指向本店）。", source: "eats" },
  { id: "gentilhomme", city: "札幌", name: "Le Gentilhomme（ル・ジャンティオム）", description: "正统法餐老店，使用北海道食材。午餐 ¥10,000–14,999，晚餐 ¥15,000–19,999。", tabelogScore: 3.59, tabelogUrl: "https://tabelog.com/hokkaido/A0101/A010103/1000009/", tabelogCheckedAt: "2026-12-07", mapUrl: "https://www.google.com/maps/search/?api=1&query=%E3%83%AB%E3%83%BB%E3%82%B8%E3%83%A3%E3%83%B3%E3%83%86%E3%82%A3%E3%82%AA%E3%83%A0%20%E5%8C%97%E6%B5%B7%E9%81%93%20%E6%9C%AD%E5%B9%8C" },
  { id: "suzuran", city: "札幌", name: "麺屋 すずらん", description: "薄野拉面店，适合夜宵。人均 ¥1,000–1,999。", tabelogScore: 3.64, tabelogUrl: "https://tabelog.com/hokkaido/A0101/A010103/1040041/", tabelogCheckedAt: "2026-12-07", mapUrl: "https://www.google.com/maps/search/?api=1&query=%E9%BA%BA%E5%B1%8B%20%E3%81%99%E3%81%9A%E3%82%89%E3%82%93%20%E5%8C%97%E6%B5%B7%E9%81%93%20%E6%9C%AD%E5%B9%8C" },
  { id: "seichiya-otaru", city: "小樽", name: "世壱屋 · 小樽運河店", description: "海胆饭与海鲜丼，位于堺町通附近。午餐人均 ¥6,000–7,999。", tabelogScore: 3.40, tabelogUrl: "https://tabelog.com/hokkaido/A0106/A010601/1070911/", tabelogCheckedAt: "2026-12-07", mapUrl: "https://www.google.com/maps/search/?api=1&query=%E3%81%86%E3%81%AB%E5%B0%82%E9%96%80%E5%BA%97%E4%B8%96%E5%A3%B1%E5%B1%8B%20%E5%B0%8F%E6%A8%BD%E9%81%8B%E6%B2%B3%E5%BA%97%20%E5%8C%97%E6%B5%B7%E9%81%93%20%E5%B0%8F%E6%A8%BD" },
  { id: "yamanaka-otaru", city: "小樽", name: "山中牧場 · 小樽店", description: "北海道牛乳与软冰淇淋，冰淇淋百名店（2026）。人均 ¥999 以内。", tabelogScore: 3.62, tabelogUrl: "https://tabelog.com/hokkaido/A0106/A010601/1007557/", tabelogCheckedAt: "2026-12-07", mapUrl: "https://www.google.com/maps/search/?api=1&query=%E5%B1%B1%E4%B8%AD%E7%89%A7%E5%A0%B4%20%E5%B0%8F%E6%A8%BD%E5%BA%97%20%E5%8C%97%E6%B5%B7%E9%81%93%20%E5%B0%8F%E6%A8%BD" },
  { id: "fumoto", city: "函馆", name: "料亭 冨茂登", description: "老牌日式料亭，获《米其林指南北海道2017》一星。午晚餐人均 ¥10,000–14,999。", tabelogScore: 3.50, tabelogUrl: "https://tabelog.com/hokkaido/A0105/A010501/1003044/", tabelogCheckedAt: "2026-12-07", mapUrl: "https://www.google.com/maps/search/?api=1&query=%E6%96%99%E4%BA%AD%20%E5%86%A8%E8%8C%82%E7%99%BB%20%E5%87%BD%E9%A4%A8%20%E5%8C%97%E6%B5%B7%E9%81%93%20%E5%87%BD%E9%A4%A8" },
  { id: "rita-kitchen", city: "余市", name: "RITA’S KITCHEN · 余市蒸馏所", description: "余市蒸馏所内餐厅，提供北海道食材与苏格兰风味料理。午餐人均 ¥3,000–3,999。", tabelogScore: 3.49, tabelogUrl: "https://tabelog.com/hokkaido/A0106/A010602/1074573/", tabelogCheckedAt: "2026-12-07", mapUrl: "https://www.google.com/maps/search/?api=1&query=RESTAURANT%20RITA'S%20KITCHEN%20%E4%BD%99%E5%B8%82%20%E5%8C%97%E6%B5%B7%E9%81%93%20%E4%BD%99%E5%B8%82" },
  { id: "koropokkuru", city: "札幌", name: "北海料理 古艪帆来（コロポックル）", description: "薄野北海道料理居酒屋，海鲜、蟹料理及创作料理。晚餐人均 ¥6,000–7,999。", tabelogScore: 3.49, tabelogUrl: "https://tabelog.com/hokkaido/A0101/A010103/1003744/", tabelogCheckedAt: "2026-12-07", mapUrl: "https://www.google.com/maps/search/?api=1&query=%E3%82%B3%E3%83%AD%E3%83%9D%E3%83%83%E3%82%AF%E3%83%AB%20%E5%8C%97%E6%B5%B7%E9%81%93%20%E6%9C%AD%E5%B9%8C" },
  { id: "parfaiteria-pal", city: "札幌", name: "夜パフェ専門店 Parfaiteria PaL", description: "薄野夜芭菲专门店。人均 ¥2,000–2,999。", tabelogScore: 3.59, tabelogUrl: "https://tabelog.com/hokkaido/A0101/A010103/1049420/", tabelogCheckedAt: "2026-12-07", mapUrl: "https://www.google.com/maps/search/?api=1&query=%E5%A4%9C%E3%83%91%E3%83%95%E3%82%A7%E5%B0%82%E9%96%80%E5%BA%97%20%E3%83%91%E3%83%95%E3%82%A7%E3%83%86%E3%83%AA%E3%82%A2%20%E3%83%91%E3%83%AB%20%E5%8C%97%E6%B5%B7%E9%81%93%20%E6%9C%AD%E5%B9%8C" },
  { id: "nanakamado", city: "札幌", name: "夜パフェ専門店 ななかま堂", description: "和风夜芭菲专门店。人均 ¥3,000–3,999。", tabelogScore: 3.57, tabelogUrl: "https://tabelog.com/hokkaido/A0101/A010103/1055816/", tabelogCheckedAt: "2026-12-07", mapUrl: "https://www.google.com/maps/search/?api=1&query=%E5%A4%9C%E3%83%91%E3%83%95%E3%82%A7%E5%B0%82%E9%96%80%E5%BA%97%E3%81%AA%E3%81%AA%E3%81%8B%E3%81%BE%E5%A0%82%20%E5%8C%97%E6%B5%B7%E9%81%93%20%E6%9C%AD%E5%B9%8C" },
  { id: "parfaiteria-mil", city: "札幌", name: "夜パフェ専門店 Parfaiteria miL", description: "狸小路夜芭菲专门店。人均 ¥2,000–2,999。", tabelogScore: 3.49, tabelogUrl: "https://tabelog.com/hokkaido/A0101/A010102/1057878/", tabelogCheckedAt: "2026-12-07", mapUrl: "https://www.google.com/maps/search/?api=1&query=%E5%A4%9C%E3%83%91%E3%83%95%E3%82%A7%E5%B0%82%E9%96%80%E5%BA%97%20%E3%83%91%E3%83%95%E3%82%A7%E3%83%86%E3%83%AA%E3%82%A2%20%E3%83%9F%E3%83%AB%20%E5%8C%97%E6%B5%B7%E9%81%93%20%E6%9C%AD%E5%B9%8C" },
  { id: "mermaid-coffee", city: "札幌", name: "Mermaid Coffee Roasters · 札幌店", description: "狸小路咖啡馆。人均 ¥1,000–1,999。", tabelogScore: 3.46, tabelogUrl: "https://tabelog.com/hokkaido/A0101/A010103/1073029/", tabelogCheckedAt: "2026-12-07", mapUrl: "https://www.google.com/maps/search/?api=1&query=%E3%83%9E%E3%83%BC%E3%83%A1%E3%82%A4%E3%83%89%20%E3%82%B3%E3%83%BC%E3%83%92%E3%83%BC%20%E3%83%AD%E3%83%BC%E3%82%B9%E3%82%BF%E3%83%BC%E3%82%BA%20%E6%9C%AD%E5%B9%8C%E5%BA%97%20%E5%8C%97%E6%B5%B7%E9%81%93%20%E6%9C%AD%E5%B9%8C" },
  { id: "morihico", city: "札幌", name: "森彦 MORIHICO. · 圆山本店", description: "圆山公园附近的古民家咖啡馆。人均 ¥1,000–1,999。", tabelogScore: 3.68, tabelogUrl: "https://tabelog.com/hokkaido/A0101/A010105/1000080/", tabelogCheckedAt: "2026-12-07", mapUrl: "https://www.google.com/maps/search/?api=1&query=%E6%A3%AE%E5%BD%A6%20%E6%9C%AC%E5%BA%97%20%E5%8C%97%E6%B5%B7%E9%81%93%20%E6%9C%AD%E5%B9%8C" },
  { id: "ushinosato", city: "白老", name: "牛の里", description: "白老牛炭火烤肉、牛排与汉堡肉饼。午餐人均 ¥2,000–2,999，牛排另计。", tabelogScore: 3.44, tabelogUrl: "https://tabelog.com/hokkaido/A0108/A010802/1007936/", tabelogCheckedAt: "2026-12-07", mapUrl: "https://www.google.com/maps/search/?api=1&query=%E7%89%9B%E3%81%AE%E9%87%8C%20%E7%99%BD%E8%80%81%20%E5%8C%97%E6%B5%B7%E9%81%93%20%E7%99%BD%E8%80%81" },
  { id: "kamuy", city: "札幌", name: "HOKKAIDO CUISINE KAMUY", description: "大通附近的北海道食材法餐与自然派葡萄酒。午餐 ¥4,000–4,999，晚餐 ¥10,000–14,999。", tabelogScore: 3.51, tabelogUrl: "https://tabelog.com/hokkaido/A0101/A010102/1069245/", tabelogCheckedAt: "2026-12-07", mapUrl: "https://www.google.com/maps/search/?api=1&query=%E5%8C%97%E6%B5%B7%E9%81%93%E3%82%AD%E3%83%A5%E3%82%A4%E3%82%B8%E3%83%BC%E3%83%8C%20%E3%82%AB%E3%83%A0%E3%82%A4%20%E5%8C%97%E6%B5%B7%E9%81%93%20%E6%9C%AD%E5%B9%8C" },
  { id: "jingu-chaya", city: "札幌", name: "神宮茶屋 · 福レ餅", description: "北海道神宫内，主打现烤福レ餅。人均 ¥999 以内。", tabelogScore: 3.51, tabelogUrl: "https://tabelog.com/hokkaido/A0101/A010105/1064770/", tabelogCheckedAt: "2026-12-07", mapUrl: "https://www.google.com/maps/search/?api=1&query=%E7%A5%9E%E5%AE%AE%E8%8C%B6%E5%B1%8B%20%E5%8C%97%E6%B5%B7%E9%81%93%E7%A5%9E%E5%AE%AE%20%E5%8C%97%E6%B5%B7%E9%81%93%20%E6%9C%AD%E5%B9%8C" },
  { id: "rokkatei-jingu", city: "札幌", name: "六花亭 神宮茶屋店 · 判官さま", description: "北海道神宫内的六花亭，名物为现烤荞麦粉红豆馅饼「判官さま」。人均 ¥999 以内。", tabelogScore: 3.42, tabelogUrl: "https://tabelog.com/hokkaido/A0101/A010105/1009652/", tabelogCheckedAt: "2026-12-07", mapUrl: "https://www.google.com/maps/search/?api=1&query=%E5%85%AD%E8%8A%B1%E4%BA%AD%20%E7%A5%9E%E5%AE%AE%E8%8C%B6%E5%B1%8B%E5%BA%97%20%E5%8C%97%E6%B5%B7%E9%81%93%20%E6%9C%AD%E5%B9%8C" },
];
