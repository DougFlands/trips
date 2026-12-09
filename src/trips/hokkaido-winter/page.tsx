import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowLeft, CalendarDays, CloudSnow, Footprints, MountainSnow, Snowflake, TrainFront, UtensilsCrossed } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { SyncedTable } from "@/components/synced-table";
import { OpenFreeMap } from "../../OpenFreeMap";
import type { Trip } from "../types";
import { buildHokkaidoMapPlaces, type HokkaidoMapPlace } from "./recommendation-map";
import { recommendationCities, dayPlans, nights, recommendations, stayAreas, type RecommendationCity } from "./trip";
import { sources } from "./sources";
import { FoodList } from "./food-list";
import { dayMeals, type DayMealSlot } from "./meals";
import { ticketGroups } from "./tickets";
import "./styles.css";

type HkgOvernightOption = {
  id: string;
  title: string;
  badge: string;
  badgeVariant: "default" | "outline";
  route: string;
  sectionLabel: string;
  items: Array<{ label: string; text: string }>;
  note: string;
};

const hkgOvernightIntro = [
  {
    label: "中转前提",
    text: "按行李直挂、免入境空侧中转规划；实际休息时长待香港段航班确定。",
  },
  {
    label: "落地先免费洗澡（L5 到达层）",
    text: "务必先洗澡、再过中转安检上 L6 出发层（进入出发层后通常无法返回）。T1 到达层 L5 有两处 24 小时免费淋浴：优先 43 号闸口附近（空间较大、人相对少，部分攻略称 42 号附近）；备选 12 号闸口附近（较小、易排队）。免费提供洗发水、沐浴露、吹风机；毛巾自带或在门口售货机购买。",
  },
  {
    label: "随身必带（勿托运）",
    text: "羽绒服（当被子防夜间冷气）、眼罩、耳塞、英标转换插头、拖鞋、毛巾、换洗衣物。",
  },
];

const hkgOvernightOptions: HkgOvernightOption[] = [
  {
    id: "free-resting-lounge",
    title: "免费休息区过夜",
    badge: "省钱",
    badgeVariant: "default",
    route: "L5 免费淋浴 → 中转安检 → L6 出发层 → Resting Lounge 躺椅",
    sectionLabel: "推荐点位（L6 出发层）",
    items: [
      {
        label: "首选",
        text: "5、6、7 号登机口附近（躺椅较舒服，且靠近 1 号贵宾厅，满位方便直接转方案二）",
      },
      {
        label: "备选",
        text: "24、26 号 / 44、45、47、48 号 / 64、65、66、69 号登机口；天际走廊（Sky Bridge）附近也可留意",
      },
    ],
    note: "零额外费用；公共区域灯光和人声靠眼罩、耳塞隔绝。",
  },
  {
    id: "lounge-24h",
    title: "24 小时贵宾厅过夜",
    badge: "付费 / 用券",
    badgeVariant: "outline",
    route: "L5 免费淋浴 → 中转安检 → L6 出发层 → 1 号或 60 号环亚贵宾厅",
    sectionLabel: "贵宾厅选择",
    items: [
      {
        label: "1 号登机口环亚（24 小时）",
        text: "首选，靠近主航站楼前段与 5–7 号休息区，有沙发、充电口",
      },
      {
        label: "60 号登机口环亚（24 小时）",
        text: "1 号满员或登机口偏远时备选",
      },
      {
        label: "35 号登机口环亚（06:00–次日 01:00）",
        text: "不通宵，不选",
      },
    ],
    note: "普通入场券进厅洗澡多需另付费，仍先在 L5 免费洗完；贵宾厅沙发未必比外面躺椅好睡。购第三方券前核实：可合法转让、适用厅号（1 号或 60 号）、停留时限及跨夜规则。",
  },
];

const reminders = [
  { icon: CalendarDays, title: "记准两场雪节的开幕日期", text: "札幌雪祭为 2月4日–11日，小樽雪灯之路为 2月6日–13日。2月5日晚小樽还没有正式雪灯，2月6日起 17:00–21:00 点灯，紧邻运河的港口广场同步开放世界汤品美食节与雪圈滑梯。", sources: ["O1", "O2", "O28"] },
  { icon: TrainFront, title: "函馆往返转场预留半天", text: "2月2日从函馆到札幌车程约 4 小时，实际下午才开始游玩。特急北斗全车指定席，需提前订座；下雪天出发前先查列车运行状态。", sources: ["O7", "O9", "O10"] },
  { icon: MountainSnow, title: "索道停运就直接取消登山", text: "函馆山冬季封路，无法打车上山；去天狗山前先看当天能见度。一日游已注明有珠山索道 1月12日–3月13日停运，本次不安排登有珠山。", sources: ["O3", "O4", "O5", "N29"] },
  { icon: CloudSnow, title: "去朝里和发寒，看清列车是否停靠", text: "2月5日乘 09:25 普通列车可停朝里，2月7日乘 08:55 普通列车可停发寒；注意 09:33 快速 Airport 31号不停朝里，09:22 快速 Airport 52号不停发寒。", sources: ["N17", "N19"] },
  { icon: Footprints, title: "雪坡慢走，随时进室内取暖", text: "务必穿防滑防水鞋；路面结冰时果断缩短坡道步行段。室外雪景与室内休息交替安排，累了直接删掉可选景点。", sources: ["T02", "T13", "K09"] },
  { icon: Snowflake, title: "冬季天黑早，不硬追满行程", text: "札幌 2月4日约 16:50 日落。白天优先留给户外雪景，晚上通常 20:00 左右收尾；朝里若遇风雪就不下车，把时间留给小樽。", sources: ["O14"] },
];

const routeQa = [
  {
    question: "大通公园雪祭什么时候开始？",
    answer: "2027年2月4日（周四）开幕，2月11日结束。本行程安排 2月4日逛开幕日，2月7日下午回札幌后也可补看。",
    sources: ["O1"],
  },
  {
    question: "小樽雪灯之路什么时候开始？",
    answer: "2027年2月6日（周六）开幕，2月13日结束。2月5日晚还没有正式雪灯，想看的话至少要留到 2月6日傍晚；紧邻小樽运河的港口广场（おたるポートスクエア）在 2月6日–13日每日 17:00–21:00 同步举办世界汤品美食节与雪圈滑梯（免费入场、餐饮另付，具体菜单与雪圈价格待官方公布）。",
    sources: ["O2", "O28", "O29"],
  },
  {
    question: "落地当晚住哪里？第二天早上怎么去函馆？",
    answer: "1月30日抵达后住千岁站附近。1月31日约 07:45–08:00 退房出门，先乘 08:40–08:43 的快速 Airport 32号从千岁到南千岁，预留 29 分钟换乘，再坐 09:12–12:33 的特急北斗6号直达函馆。注意特急北斗不停千岁站、也不进新千岁机场；08:19 的北斗84号为临时列车，尚未确认当天是否运行，不作备选。",
    sources: ["N05", "N14", "N22"],
  },
  {
    question: "2月2日到札幌，还能玩一整天吗？",
    answer: "按推荐的 08:56–12:41 特急北斗5号，中午才到札幌，适合安排半天轻游：先在札幌站寄存行李，逛北海道大学南部校园与旧道厅外观，再回站取行李前往西线9条酒店；如果车站寄存已满，就先去酒店放箱，并相应精简下午景点。狸小路留到 2月4日。从札幌站到酒店打车每车单程预算约 ¥2,000–3,200，默认优先走地下步行街换乘市电。",
    sources: ["N16", "O1"],
  },
  {
    question: "2月5日怎么经朝里去小樽？在小樽住几晚？",
    answer: "约 08:00 从西线9条酒店出发，乘市电到西4丁目后走地下步行街到札幌站。先乘 09:25 普通列车 156M 到朝里，短停看海后乘 10:42 普通列车 162M 到小樽。到站后先去小樽站前酒店存包，再接驳到音乐盒堂本馆，由南向北逛堺町通与小樽运河。如果当天风雪大或需要随身带大箱，就取消朝里短停、直达小樽。小樽住 2月5日、6日两晚。",
    sources: ["N17", "O2", "O3"],
  },
  {
    question: "去小樽这两晚，能把大行李箱留在札幌吗？",
    answer: "提前问札幌酒店能否在 2月5日退房后寄存到 2月7日。能寄存就带小包去小樽，7日游园后回酒店取箱，再去千岁。若酒店无法寄存，5日带大箱直达小樽，取消朝里短停。7日先到札幌站存箱再去游园，傍晚取箱后乘 JR 去千岁。",
    sources: ["N10"],
  },
  {
    question: "2月7日怎么顺路去白色恋人公园？哪些车不停站？",
    answer: "从小樽站乘 08:55 普通列车 149M，约 09:32 在「发寒站（発寒）」下车，打车去白色恋人公园（每车单程 ¥1,000–1,800）。若报价超过 ¥3,000、站前无车或需要先存大箱，就坐到札幌站，再换地铁经大通到宫之泽，游园顺延。游玩后回札幌取箱，傍晚从札幌站乘 JR 到千岁站。09:22 快速 Airport 52号不停发寒。",
    sources: ["N17", "N19", "N30", "N31"],
  },
  {
    question: "朝里、发寒的到站时间准吗？现场能寄存行李吗？",
    answer: "JR 官方时刻表在这两站标注的是发车时间，列车实际到站会早 1–2 分钟，因此行程里写成“约 10:05”“约 09:32”；返程乘车时请按发车时间提前到站台候车。白色恋人公园内有免费寄存柜，但尺寸和空位无法保证；朝里站按无寄存条件规划，只建议带随身小包短停。",
    sources: ["N17", "N19", "N32"],
  },
  {
    question: "2月3日的一日游怎么预订？包含泡温泉和有珠山吗？",
    answer: "候选冬季一日游适用期为 2027年1月30日–2月23日，但 2月3日余位仍待确认。行程于 08:30 在札幌电视塔集合，约 18:20 返回；基础团费 ¥7,600 起，支笏湖冰涛节平日门票 ¥1,000 及当天餐费另计。预订时选“湖畔A线”，不含温泉泡汤；产品页面已明确注明有珠山索道 1月12日–3月13日停运，不安排上山。",
    sources: ["N29"],
  },
  {
    question: "冰涛节能看到夜景吗？函馆山夜景有几次机会？",
    answer: "候选一日游预计 2月3日 16:10–17:10 停留在支笏湖冰涛节，傍晚亮灯效果与道路情况以现场为准。函馆山夜景默认安排在 2月1日、衔接元町步行线；如果 1月31日天气更晴朗，就把元町＋函馆山调到 1月31日、五棱郭调到 2月1日，同时缩短或取消金森红砖仓库与旧公会堂。若两天索道均停运，则取消夜景。",
    sources: ["N29", "N02", "O4", "O5"],
  },
  {
    question: "打车预算怎么计算？超过 ¥3,000 怎么办？",
    answer: "页面中所有打车预算均按普通出租车“每车单程”总价估算，不按人均拆分。各段参考：札幌站↔西线9条 ¥2,000–3,200（默认乘公共交通）；酒店↔电视塔或圆山公园/神宫 ¥1,800–2,800；发寒站→白色恋人公园 ¥1,000–1,800；小樽站前→音乐盒堂本馆粗估 ¥1,200–2,000。因具体酒店门牌未定，以上均为预算区间而非实际叫车报价；上车前请查看含迎车、预约等费用的全额预估价，超过 ¥3,000 优先改乘公共交通。冬季雪天低速等候可能继续加价，2027年出发前请再复核。",
    sources: ["N34", "N35"],
  },
];

function WinterPostcard() {
  return (
    <div className="winter-art" aria-hidden="true">
      <div className="postmark"><span>HOKKAIDO</span><b>2027</b><span>WINTER · JAPAN</span></div>
      <svg viewBox="0 0 520 300" fill="none" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
        <circle cx="113" cy="78" r="32" fill="var(--primary)" opacity=".8" />
        <g stroke="var(--foreground)" strokeWidth="1" opacity=".2">
          <path d="M0 72H70M0 83H61M0 94H70M386 180h134M400 190h120M414 200h106" />
        </g>
        <path d="M0 230 129 121 190 179 294 65 520 234v66H0Z" fill="var(--background)" />
        <path d="m129 121 61 58 104-114 226 169" stroke="var(--foreground)" strokeWidth="2" />
        <path d="m255 111 39-46 65 73-44-13-25 12-14-28Z" fill="var(--foreground)" opacity=".13" />
        <path d="M0 253q116-50 254-5t266-6" stroke="var(--foreground)" strokeWidth="1.5" />
        <path d="M0 272q116-40 254-5t266-6" stroke="var(--foreground)" opacity=".22" />
        <g fill="var(--foreground)">
          <path d="m63 234 17-15 17 15v22H63Zm45 6 14-12 14 12v16h-28Zm42-18 19-18 19 18v34h-38Zm47 17 13-13 13 13v17h-26Z" />
          <path d="M158 204v-17h4v17Zm-5-11h14v3h-14Z" />
        </g>
        <g fill="var(--background)"><path d="M76 236h8v10h-8Zm89-12h8v10h-8Zm-9 17h7v8h-7Zm19 0h7v8h-7Z" /></g>
        <g stroke="var(--foreground)" strokeWidth="1.5"><path d="M357 228v26m-13-9 13-20 13 20m-10-2 10-15 10 15m-10-15v26M410 222v33m-16-9 16-25 16 25" /></g>
        <g fill="var(--background)"><circle cx="205" cy="56" r="2" /><circle cx="389" cy="77" r="2" /><circle cx="69" cy="160" r="2" /><circle cx="447" cy="132" r="2" /></g>
      </svg>
      <span className="absolute bottom-4 right-5 font-mono text-[10px] tracking-[.2em]">43°N · 北海道</span>
    </div>
  );
}

export function HokkaidoWinterPage({ trip }: { trip: Trip }) {
  const [activeRecommendationCity, setActiveRecommendationCity] = useState<"all" | RecommendationCity>("all");
  const [focusedRecommendationId, setFocusedRecommendationId] = useState<string | null>(null);
  const recommendationListRef = useRef<HTMLDivElement>(null);
  const mapPlaces = useMemo(() => buildHokkaidoMapPlaces(recommendations), []);
  const visibleMapPlaces = useMemo(() => activeRecommendationCity === "all"
    ? mapPlaces
    : mapPlaces.filter((place) => place.city === activeRecommendationCity), [activeRecommendationCity, mapPlaces]);

  useEffect(() => {
    if (!focusedRecommendationId) return;
    const container = recommendationListRef.current;
    const item = container?.querySelector<HTMLElement>(`[data-recommendation-id="${focusedRecommendationId}"]`);
    if (!container || !item) return;
    const top = item.offsetTop - (container.clientHeight - item.offsetHeight) / 2;
    const behavior: ScrollBehavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth";
    container.scrollTo({ top: Math.max(0, top), behavior });
  }, [focusedRecommendationId, activeRecommendationCity]);

  function focusRecommendation(place: HokkaidoMapPlace) {
    setFocusedRecommendationId(place.id);
  }

  function selectFromMap(id: string) {
    const place = mapPlaces.find((item) => item.id === id);
    if (!place) return;
    setActiveRecommendationCity(place.city);
    setFocusedRecommendationId(id);
  }

  function scrollPage(direction: -1 | 1) {
    window.scrollBy({ top: direction * Math.round(window.innerHeight * 0.5), behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
  }

  function sourceRefs(ids: string[]) {
    return ids.map((id) => {
      const source = sources.find((item) => item.sourceId === id);
      if (!source) return null;
      return <a key={id} href={source.url} target="_blank" rel="noreferrer" className="source-ref" aria-label={`查看来源 ${id}：${source.title}`} title={source.title} onClick={(event) => event.stopPropagation()}>{id}</a>;
    });
  }

  return (
    <div className="hokkaido-page min-h-screen bg-background text-foreground">
      <a href="#itinerary" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-30 focus:bg-background focus:p-3">跳到每日行程</a>
      <nav aria-label="页面导航" className="sticky top-0 z-20 border-b border-border bg-background/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-5 py-4 sm:px-8">
          <a href="/" className="flex items-center gap-2 text-sm"><ArrowLeft className="size-4" aria-hidden="true" /><span>旅行列表</span></a>
          <div className="flex flex-wrap items-center justify-end gap-x-3 gap-y-1 text-sm sm:gap-x-6"><a href="#itinerary">行程</a><a href="#hkg-overnight">香港过夜</a><a href="#places">景点</a><a href="#food">美食</a><a href="#reminders">提醒</a><a href="#qa">问答</a></div>
        </div>
      </nav>
      <div className="hokkaido-page-scroll-controls" aria-label="页面滚动">
        <button type="button" aria-label="向上滚动半页" onClick={() => scrollPage(-1)}>↑</button>
        <button type="button" aria-label="向下滚动半页" onClick={() => scrollPage(1)}>↓</button>
      </div>

      <main id="top" className="mx-auto max-w-6xl px-5 pb-16 pt-8 sm:px-8 sm:pt-12">
        <header className="postcard-cover">
          <div className="grid md:grid-cols-[1.15fr_1fr]">
            <div className="flex flex-col justify-center px-6 py-8 sm:px-10 sm:py-10">
              <p className="mb-5 flex items-center gap-3 font-mono text-xs tracking-[.16em] text-primary"><span className="h-px w-8 bg-primary" />HOKKAIDO / WINTER 2027</p>
              <h1 className="text-[clamp(2.3rem,5vw,3.6rem)] font-semibold leading-[1.2] tracking-tight">北海道<br /><span className="font-serif text-primary">冬季慢游</span></h1>
              <p className="mt-5 font-mono text-sm tracking-wider">{trip.fullDateRange}</p>
              <p className="mt-3 text-sm leading-7 text-muted-foreground">转场日约 7:00 起床 · 游玩日 8:30–9:00 出发 · 首晚和返程前一晚住千岁站附近</p>
            </div>
            <WinterPostcard />
          </div>
          <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-t border-dashed border-border px-6 py-5 sm:px-10">
            <div className="flex flex-wrap gap-x-5 gap-y-2">{nights.map(({ city, count }) => <span key={city} className="text-sm">{city} <b className="ml-1 font-mono text-xl text-primary">{count}</b> 晚</span>)}</div>
            <p className="text-xs text-muted-foreground">1月30日–2月7日共 9 晚 · 1月30日 16:30 抵达新千岁机场</p>
          </div>
        </header>

        <div className="my-8 flex flex-wrap items-center justify-center gap-x-3 gap-y-2 text-xs sm:my-10 sm:gap-x-5 sm:text-sm" aria-label="城市路线">
          <span>千岁</span><span aria-hidden="true" className="text-primary">→</span><span>函馆</span><span aria-hidden="true" className="text-primary">→</span><span>札幌（含洞爷湖·登别·支笏湖一日游）</span><span aria-hidden="true" className="text-primary">→</span><span>朝里·小樽</span><span aria-hidden="true" className="text-primary">→</span><span>白色恋人·札幌</span><span aria-hidden="true" className="text-primary">→</span><span>千岁·新千岁机场</span>
        </div>

        <section id="itinerary" aria-labelledby="itinerary-heading">
          <SectionHeading number="01" title="每天怎么走" id="itinerary-heading" description="所有时间均为日本当地时间 · 重点列车附前后备选班次 · 行李寄存、接驳与午晚餐（主选 + 2 备选）写在当天" />
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {dayPlans.map((day, index) => {
              const meals = dayMeals[day.date];
              return (
              <article key={day.date} id={`day-${day.date}`} className={index === dayPlans.length - 1 ? "md:col-span-2" : undefined}>
                <Card className="h-full gap-4">
                  <CardHeader>
                    <div className="mb-1 flex flex-wrap items-center justify-between gap-2">
                      <p className="font-mono text-sm text-primary"><time dateTime={`2027-${day.date}`}>{day.date.replace("-", ".")}</time><span className="ml-2 text-xs text-muted-foreground">{day.weekday}</span></p>
                      <Badge variant="outline">{day.city} · {day.pace}</Badge>
                    </div>
                    <CardTitle><h3>{day.title}</h3></CardTitle>
                    <CardDescription>{day.stay ? `住${day.stay} · ${stayAreas[day.stay]}` : "按航班安排"}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ol className="flex flex-col gap-3">
                      {day.slots.map((slot) => <li key={slot.time} className="grid grid-cols-[5.2rem_1fr] items-start gap-3 text-sm leading-6 sm:grid-cols-[6.7rem_1fr]">
                        <span className="pt-0.5 font-mono text-xs text-muted-foreground">{slot.time}</span>
                        <span>{slot.text}{slot.optional && <span className="ml-1.5 text-xs text-primary">〔可选〕</span>}</span>
                      </li>)}
                    </ol>
                    <p className="mt-4 border-t border-dashed pt-3 text-xs leading-6 text-muted-foreground"><span className="font-semibold text-foreground">行李 · </span>{day.luggage}</p>
                    {day.trains?.map((train) => (
                      <div key={train.route} className="mt-4 rounded-md border border-border bg-muted/30 p-3 text-xs leading-6">
                        <p className="font-semibold">{train.route} · 列车参考</p>
                        <dl className="mt-2 grid grid-cols-[3.5rem_minmax(0,1fr)] gap-x-2 gap-y-1">
                          <dt className="text-muted-foreground">提前</dt><dd>{train.earlier}</dd>
                          <dt className="font-semibold text-primary">推荐</dt><dd className="font-semibold text-primary">{train.recommended}</dd>
                          <dt className="text-muted-foreground">延后</dt><dd>{train.later}</dd>
                        </dl>
                        <p className="mt-2 text-muted-foreground">{train.note}</p>
                        <div className="mt-2 flex flex-wrap gap-2">{sourceRefs(train.sources)}</div>
                      </div>
                    ))}
                    {meals && meals.length > 0 && (
                      <>
                        <hr className="my-4 border-0 border-t border-dashed border-foreground/30" />
                        <DayMealsSection meals={meals} />
                      </>
                    )}
                  </CardContent>
                  <CardFooter className="mt-auto flex-col items-start gap-2 border-t border-dashed">
                    <p className="text-xs leading-6 text-muted-foreground"><span className="font-semibold text-foreground">说明 · </span>{day.note}</p>
                    {day.sources && <div className="flex flex-wrap gap-2">{sourceRefs(day.sources)}</div>}
                  </CardFooter>
                </Card>
              </article>
              );
            })}
          </div>
          <p className="mt-4 text-xs leading-6 text-muted-foreground">打车预算均按普通出租车“每车单程”估算（非人均、非固定报价），仅按酒店所在片区测算；其中札幌参考现行运价，小樽短途为粗略估算。上车前请先确认含迎车、预约等附加费在内的全额预估价，超过 ¥3,000 优先改乘公共交通。冬季加价、雪天拥堵等候、车型及酒店具体门牌都会影响实际费用。公共交通费用按成人每人计算，各段接驳预算详见下方“打车预算”标签。{sourceRefs(["N34", "N35"])}</p>
          <p className="mt-4 text-xs leading-6 text-muted-foreground">JR 列车时刻按 2026年11月20–21日核验的现行时刻表规划，2027年出行前请再次复核。2月3日一日游已公布冬季路线，余位仍待确认；特急北斗全车指定席，需提前订座，改乘其他班次前请先办理改签。朝里、发寒两站的“约到站时间”是按时刻表发车时间推算的参考值；停靠站已逐班核对，雪天请为换乘、取票和寄存留足余量。</p>
        </section>

        <section id="hkg-overnight" aria-labelledby="hkg-overnight-heading" className="mt-14 sm:mt-20">
          <SectionHeading number="02" title="香港过夜方案" id="hkg-overnight-heading" />
          <div className="mt-6 rounded-[2px] border border-dashed border-border bg-card p-5 sm:p-6">
            <dl className="flex flex-col gap-3 text-sm leading-7">
              {hkgOvernightIntro.map((item) => (
                <div key={item.label} className="grid gap-1 sm:grid-cols-[12rem_1fr] sm:gap-4">
                  <dt className="font-semibold text-foreground">{item.label}</dt>
                  <dd className="text-muted-foreground">{item.text}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            {hkgOvernightOptions.map((option) => (
              <article key={option.id}>
                <Card className="h-full gap-4">
                  <CardHeader>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <CardTitle><h3>{option.title}</h3></CardTitle>
                      <Badge variant={option.badgeVariant}>{option.badge}</Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="flex flex-col gap-4">
                    <div className="rounded-[2px] border border-border bg-muted/30 px-3 py-2 text-xs leading-6">
                      <span className="font-semibold text-foreground">动线 · </span>
                      <span className="text-foreground">{option.route}</span>
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-muted-foreground">{option.sectionLabel}</p>
                      <ul className="mt-2 flex flex-col gap-2 text-sm leading-6">
                        {option.items.map((item) => (
                          <li key={item.label}>
                            <span className="font-semibold text-foreground">{item.label}：</span>
                            <span>{item.text}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </CardContent>
                  <CardFooter className="mt-auto border-t border-dashed">
                    <p className="text-xs leading-6 text-muted-foreground">
                      <span className="font-semibold text-foreground">说明 · </span>
                      {option.note}
                    </p>
                  </CardFooter>
                </Card>
              </article>
            ))}
          </div>
        </section>

        <section id="places" aria-labelledby="places-heading" className="mt-14 sm:mt-20">
          <SectionHeading number="03" title="哪些景点值得去" id="places-heading" description="按本次冬季慢游节奏排序：优先安排经典核心，可选景点看当天体力，可省景点不必强行补齐。" />
          <div className="hokkaido-recommendation-map mt-6">
            <p className="mb-2 text-xs text-muted-foreground">地图点位说明：山岳类标在索道山麓站，五棱郭标在五棱郭塔；街区与园区为区域参考点，实际导航请核对入口。札幌电视塔与 JR 塔 T38、伏见稻荷神社与头大佛均已分开标点。</p>
            <OpenFreeMap
              places={visibleMapPlaces}
              focusPlaceId={focusedRecommendationId}
              onSelectPlace={selectFromMap}
              label="北海道推荐景点地图"
              fitMaxZoom={9}
              focusZoom={14}
            />
          </div>
          <Tabs
            value={activeRecommendationCity}
            onValueChange={(value) => {
              const next = value === "all" || recommendationCities.includes(value as RecommendationCity) ? value as "all" | RecommendationCity : "all";
              setActiveRecommendationCity(next);
              setFocusedRecommendationId(null);
            }}
            className="mt-6 gap-5"
          >
            <TabsList variant="line" className="grid w-full grid-cols-4 group-data-[orientation=horizontal]/tabs:h-auto sm:grid-cols-7" aria-label="选择城市">
              <TabsTrigger value="all">全部<span className="font-mono text-xs">{mapPlaces.length}</span></TabsTrigger>
              {recommendationCities.map((city) => <TabsTrigger key={city} value={city}>{city}<span className="font-mono text-xs">{recommendations[city].length}</span></TabsTrigger>)}
            </TabsList>
            <TabsContent value={activeRecommendationCity} forceMount>
              <div ref={recommendationListRef} className="hokkaido-recommendation-list">
                {(activeRecommendationCity === "all" ? recommendationCities : [activeRecommendationCity]).map((city) => (
                  <section key={city} aria-labelledby={`recommendation-${city}`}>
                    <h3 id={`recommendation-${city}`} className="flex items-baseline justify-between border-t border-foreground/50 px-1 py-3 text-sm font-semibold">
                      <span>{city}</span><span className="font-mono text-xs text-muted-foreground">{recommendations[city].length} 个点</span>
                    </h3>
                    <ol>
                      {recommendations[city].map((place, index) => {
                        const mapPlace = mapPlaces.find((item) => item.id === place.id);
                        if (!mapPlace) return null;
                        const isScheduled = place.schedule.includes("已安排");
                        return <li key={place.id} data-recommendation-id={place.id} className={`grid grid-cols-[2rem_1fr] gap-3 border-b border-dashed border-border py-5 sm:grid-cols-[3rem_1fr] sm:gap-5 sm:py-6 ${focusedRecommendationId === place.id ? "hokkaido-recommendation-item-active" : ""}`}>
                          <span className="font-mono text-xl text-primary/80 sm:text-2xl">{String(index + 1).padStart(2, "0")}</span>
                          <div
                            className="min-w-0 cursor-pointer rounded-sm focus-visible:outline-2 focus-visible:outline-primary focus-visible:outline-offset-4"
                            role="button"
                            tabIndex={0}
                            aria-label={`在地图上查看${place.name}`}
                            onClick={() => focusRecommendation(mapPlace)}
                            onKeyDown={(event) => {
                              if (event.key === "Enter" || event.key === " ") {
                                event.preventDefault();
                                focusRecommendation(mapPlace);
                              }
                            }}
                          >
                            <div className="flex flex-wrap items-center gap-x-3 gap-y-2"><h4 className="text-base font-semibold sm:text-lg">{place.name}</h4><Badge variant={place.priority === "优先" ? "default" : place.priority === "可选" ? "secondary" : "outline"}>{place.condition ?? place.priority}</Badge>{!isScheduled && <Badge variant="outline" className="border-primary/60 text-primary">{place.day ? "备选" : "未安排"}</Badge>}</div>
                            <div className="mt-2 flex flex-wrap items-center gap-x-5 gap-y-1 text-xs"><span className="font-mono text-muted-foreground">{place.duration}</span>{place.day ? <a href={`#day-${place.day}`} className="text-primary underline decoration-primary/40 underline-offset-4" onClick={(event) => event.stopPropagation()}>{place.schedule} ↗</a> : <span className="text-muted-foreground">{place.schedule}</span>}</div>
                            <p className="mt-2 text-sm leading-7">{place.reason}</p>
                            <div className="mt-2 flex flex-wrap items-center gap-2"><span className="text-[11px] text-muted-foreground">参考来源</span>{sourceRefs(place.sources)}</div>
                          </div>
                        </li>;
                      })}
                    </ol>
                  </section>
                ))}
              </div>
            </TabsContent>
          </Tabs>
          <p className="mt-4 text-xs leading-6 text-muted-foreground">以上排序结合本次冬季慢游节奏整理。游玩时长默认不含酒店往返交通；山顶项目已包含接驳与排队时间，堺町通总时长已包含沿途子景点。</p>
        </section>

        <section id="food" aria-labelledby="food-heading" className="mt-14 scroll-mt-24 sm:mt-20">
          <SectionHeading number="04" title="吃点什么" id="food-heading" description="按城市与机场分类查找 · 可核验门店均已按 Tabelog ≥ 3.4 筛选 · 部分门店附人均预算（日元）" />
          <FoodList />
        </section>

        <section id="stays" aria-labelledby="stays-heading" className="mt-14 scroll-mt-24 sm:mt-20">
          <div className="mb-6">
            <h2 id="stays-heading" className="text-2xl font-semibold tracking-tight sm:text-3xl">住宿与预订记录</h2>
            <p className="mt-3 text-sm leading-7 text-muted-foreground">用来集中记录酒店、民宿和预订信息。输入编辑密码后，双击单元格即可填写，内容自动保存。</p>
          </div>
          <SyncedTable id="hokkaido-stays" title="北海道住宿" hideWhenLocked />
        </section>

        <section id="tickets" aria-labelledby="tickets-heading" className="mt-14 scroll-mt-24 sm:mt-20">
          <SectionHeading number="05" title="哪些票要先买" id="tickets-heading" description="门票与公共交通按成人每人计价 · 打车按每车单程估算 · 金额均为日元 · JR 全程单独购票" />
          <Tabs defaultValue="rail" className="mt-6 gap-5">
            <TabsList variant="line" className="grid w-full max-w-3xl grid-cols-3 group-data-[orientation=horizontal]/tabs:h-auto sm:grid-cols-5" aria-label="购票类型">
              {ticketGroups.map((group) => <TabsTrigger key={group.id} value={group.id}>{group.label}</TabsTrigger>)}
            </TabsList>
            {ticketGroups.map((group) => (
              <TabsContent key={group.id} value={group.id}>
                <ul className="grid gap-4 md:grid-cols-2">
                  {group.items.map((ticket) => (
                    <li key={ticket.name} className="flex min-w-0 flex-col gap-3 rounded-lg border border-border bg-card p-4 sm:p-5">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="text-base font-semibold">{ticket.name}</h3>
                        <Badge variant={ticket.status === "提前订" ? "default" : ticket.status === "按需预约" ? "secondary" : "outline"}>{ticket.status}</Badge>
                      </div>
                      <p className="text-xs text-muted-foreground">使用日期：{ticket.date}</p>
                      <p className="font-mono text-sm text-primary">{ticket.price}</p>
                      <p className="text-sm leading-6"><span className="font-semibold">购票时机 · </span>{ticket.timing}</p>
                      <p className="text-sm leading-6 text-muted-foreground">{ticket.note}</p>
                      <div className="mt-auto flex flex-wrap items-center gap-2"><span className="text-xs text-muted-foreground">参考来源</span>{sourceRefs(ticket.sources)}</div>
                    </li>
                  ))}
                </ul>
                <p className="mt-4 text-xs leading-6 text-muted-foreground">{group.note}</p>
              </TabsContent>
            ))}
          </Tabs>
          <p className="mt-4 text-xs leading-6 text-muted-foreground">已公布票价与规则核验于 2026年11月20–21日，2027年出行前请再次复核；打车费用仅为预算区间，一日游价格与余位以实际选定日期为准。JR 车票开售时间为北京时间 09:00（日本时间 10:00）；行程中的集合、乘车与游览时间均为日本当地时间。</p>
        </section>

        <section id="reminders" aria-labelledby="reminders-heading" className="mt-14 sm:mt-20">
          <SectionHeading number="06" title="出发前，记这几件事" id="reminders-heading" description="冬季行程容易受风雪影响，天气不好就果断精简景点，把时间留给吃饭、休息和交通缓冲。" />
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {reminders.map(({ icon: Icon, title, text, sources: ids }) => <Alert key={title} role="note">
              <Icon aria-hidden="true" /><AlertTitle>{title}</AlertTitle><AlertDescription><p>{text}</p><div className="mt-2 flex flex-wrap gap-2">{sourceRefs(ids)}</div></AlertDescription>
            </Alert>)}
          </div>
        </section>

        <section id="qa" aria-labelledby="qa-heading" className="mt-14 sm:mt-20">
          <SectionHeading number="07" title="常见问题" id="qa-heading" description="集中说明城市顺序、行李寄存、换乘要点以及天气不好时的调整方式。" />
          <Accordion type="multiple" className="mt-4">
            {routeQa.map(({ question, answer, sources: ids }) => <AccordionItem key={question} value={question}>
              <AccordionTrigger>{question}</AccordionTrigger>
              <AccordionContent>
                <p className="leading-7">{answer}</p>
                <div className="mt-3 flex flex-wrap items-center gap-2"><span className="text-[11px] text-muted-foreground">参考来源</span>{sourceRefs(ids)}</div>
              </AccordionContent>
            </AccordionItem>)}
          </Accordion>
        </section>
        <footer className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-foreground/40 pt-6 text-xs text-muted-foreground"><span className="font-mono tracking-widest">HOKKAIDO · WINTER 2027</span><a href="#top">回到顶部 ↑</a></footer>
      </main>
    </div>
  );
}

function DayMealsSection({ meals }: { meals: DayMealSlot[] }) {
  return (
    <div className="space-y-3 text-xs leading-5" aria-label="当日午晚餐安排">
      <div className="flex items-center justify-between gap-2">
        <p className="flex items-center gap-1.5 font-semibold text-foreground">
          <UtensilsCrossed className="size-3.5 text-primary" aria-hidden="true" />
          <span>用餐安排</span>
        </p>
        <span className="font-mono text-[11px] text-muted-foreground">主选 + 2 备选 · Tabelog 实查</span>
      </div>
      <div className="divide-y divide-dashed divide-border">
        {meals.map((meal) => (
          <div key={meal.type} className="space-y-2 py-2.5 first:pt-0 last:pb-0">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-xs">
                <span className="font-semibold text-foreground">{meal.type}</span>
                <span className="text-muted-foreground"> · {meal.area}</span>
              </p>
              {meal.splurge && <Badge variant="secondary" className="px-1.5 py-0 text-[11px]">¥10,000 级</Badge>}
            </div>
            <div className="rounded-[2px] border border-border/80 bg-muted/35 px-3 py-2">
              <p className="flex flex-wrap items-baseline gap-x-1.5 gap-y-0.5 text-xs leading-5">
                <span className="font-semibold text-primary">主选</span>
                <a href={meal.primary.mapUrl} target="_blank" rel="noreferrer" title={`在谷歌地图查看${meal.primary.name}`} className="font-semibold text-foreground underline decoration-border underline-offset-4 hover:text-primary">
                  {meal.primary.name} ↗
                </a>
                <span className="text-muted-foreground">· {meal.primary.cuisine}</span>
              </p>
              <p className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px] text-muted-foreground">
                <a href={meal.primary.tabelogUrl} target="_blank" rel="noreferrer" title={`在 Tabelog 查看${meal.primary.name}`} className="font-mono text-primary underline decoration-primary/40 underline-offset-4 hover:text-foreground">
                  Tabelog {meal.primary.score.toFixed(2)} ↗
                </a>
                <span>{meal.primary.budget}</span>
                <span>· {meal.primary.access}</span>
              </p>
              <p className="mt-0.5 text-[11px] text-muted-foreground">
                {meal.primary.hours}{meal.primary.note ? ` · ${meal.primary.note}` : ""}
              </p>
            </div>
            <ul className="space-y-1.5 pl-0.5">
              {meal.backups.map((pick, idx) => (
                <li key={pick.name} className="text-[11px] leading-5 text-muted-foreground">
                  <span className="font-semibold text-foreground">备选{idx + 1} </span>
                  <a href={pick.mapUrl} target="_blank" rel="noreferrer" title={`在谷歌地图查看${pick.name}`} className="font-medium text-foreground underline decoration-border underline-offset-4 hover:text-primary">
                    {pick.name} ↗
                  </a>
                  <span> · {pick.cuisine} · </span>
                  <a href={pick.tabelogUrl} target="_blank" rel="noreferrer" title={`在 Tabelog 查看${pick.name}`} className="font-mono text-foreground/80 underline decoration-border underline-offset-4 hover:text-primary">
                    {pick.score.toFixed(2)} ↗
                  </a>
                  <span> · {pick.budget} · {pick.hours}{pick.note ? `（${pick.note}）` : ""}</span>
                </li>
              ))}
            </ul>
            {meal.tip && <p className="text-[11px] leading-5 text-muted-foreground">备注：{meal.tip}</p>}
          </div>
        ))}
      </div>
    </div>
  );
}

function SectionHeading({ number, title, id, description }: { number: string; title: string; id: string; description?: string }) {
  return <div><div className="flex items-baseline gap-3"><span className="font-mono text-xs text-primary">{number} /</span><h2 id={id} className="text-2xl font-semibold tracking-tight sm:text-3xl">{title}</h2></div>{description && <p className="mt-3 text-sm leading-7 text-muted-foreground">{description}</p>}</div>;
}
