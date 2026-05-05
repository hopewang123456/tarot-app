/**
 * 塔罗牌完整数据（78张）
 * 韦特塔罗标准体系
 */

/**
 * 塔罗牌图片路径工具
 */
const IMG_BASE = 'https://raw.githubusercontent.com/hopewang123456/tarot-card-images/main';

function getCardImgPath(card) {
  const { id, suit } = card;
  // 大牌: 0m.jpg ~ 21m.jpg
  if (id >= 0 && id <= 21) return `${IMG_BASE}/major/${id}m.jpg`;
  // 小牌 + 宫廷牌通过 ID 范围判断
  const suitMap = {
    '权杖': 'wands', '圣杯': 'cups', '宝剑': 'swords', '星币': 'pentacles'
  };
  const suitKey = suitMap[suit];
  if (!suitKey) return null;

  // 数字牌: 1-10
  const num = id % 100;
  if (num >= 1 && num <= 10) return `${IMG_BASE}/${suitKey}/${num}${suitKey[0]}.jpg`;

  // 宫廷牌: k=国王 q=皇后 n=骑士 p=侍卫
  const courtMap = { '国王': 'k', '皇后': 'q', '骑士': 'n', '侍卫': 'p' };
  const courtKey = courtMap[card.type];
  if (courtKey) return `${IMG_BASE}/${suitKey}/${courtKey}${suitKey[0]}.jpg`;

  return null;
}

const TAROT_DECK = {
  // ========== 22张大阿尔卡纳 ==========
  major: [
    {
      id: 0, name: '愚人', nameEn: 'The Fool',
      element: '风', elementSym: '🌬️', planet: '天王星', planetSym: '♅', zodiac: '水瓶座', zodiacSym: '♒',
      upright: '天真单纯、冒险、自由、开始、活在当下、随性、大智若愚',
      reversed: '不负责、草率冲动、三分钟热度、没目标、逃避、贪玩',
      desc: '愚人站在悬崖边上昂着头向前，身后背着行囊，旁边的小狗正在狂吠。他象征着一段新旅程的开始，充满无限可能。',
      imgEmoji: '🃏'
    },
    {
      id: 1, name: '魔术师', nameEn: 'The Magician',
      element: '风', elementSym: '🌬️', planet: '水星', planetSym: '☿', zodiac: '双子座', zodiacSym: '♊',
      upright: '开始、创造、沟通、聪明机敏、自信、好开端、万事俱备',
      reversed: '自恋、以自我为中心、画大饼、花言巧语、光说不做',
      desc: '魔术师右手执权杖指天、左手指地，桌上摆放四元素法器。他象征着将想法转化为现实的能力。',
      imgEmoji: '🎩'
    },
    {
      id: 2, name: '女祭司', nameEn: 'The High Priestess',
      element: '水', elementSym: '💧', planet: '月亮', planetSym: '☽', zodiac: '巨蟹座', zodiacSym: '♋',
      upright: '智慧、理性、旁观者、被动、关注内在、冷静、柏拉图式恋爱',
      reversed: '过于内向、社恐、敏感、拧巴、内心封闭、表达不畅',
      desc: '女祭司端坐在黑白两柱之间，背后是充满果实的布幔，脚下有一弯残月。她象征着内在的智慧和直觉。',
      imgEmoji: '🌙'
    },
    {
      id: 3, name: '皇后', nameEn: 'The Empress',
      element: '土', elementSym: '🌍', planet: '金星', planetSym: '♀', zodiac: '金牛座', zodiacSym: '♉',
      upright: '丰收、热情、母性、物质丰富、享受、收获、孕育、爱美',
      reversed: '过分重视物质、虚荣、妒忌、唠叨、不孕育、没收获',
      desc: '皇后右手握着权杖坐在柔软的椅子上，面容温柔。她代表着大地的丰饶和母性的庇护。',
      imgEmoji: '👑'
    },
    {
      id: 4, name: '皇帝', nameEn: 'The Emperor',
      element: '火', elementSym: '🔥', planet: '火星', planetSym: '♂', zodiac: '白羊座', zodiacSym: '♈',
      upright: '权威、地位、掌控、领导力、务实理性、有主见、负责',
      reversed: '大男子主义、自私、不讲道理、画大饼、没担当',
      desc: '皇帝端坐在石椅上，身着铠甲，手握权杖。他象征着权威、秩序和父亲般的保护。',
      imgEmoji: '🏛️'
    },
    {
      id: 5, name: '教皇', nameEn: 'The Hierophant',
      element: '土', elementSym: '🌍', planet: '金星', planetSym: '♀', zodiac: '金牛座', zodiacSym: '♉',
      upright: '传统、信仰、指引、贵人相助、教育、按部就班、遇良师',
      reversed: '固执、控制欲、不遵守约束、父母反对、过度依赖他人',
      desc: '教皇端坐在两柱之间，手持三重十字权杖。他象征着精神上的指引和传统的智慧传承。',
      imgEmoji: '⛪'
    },
    {
      id: 6, name: '恋人', nameEn: 'The Lovers',
      element: '风', elementSym: '🌬️', planet: '水星', planetSym: '☿', zodiac: '双子座', zodiacSym: '♊',
      upright: '选择、爱情、和谐、吸引力、关系进展、平等交流',
      reversed: '分离、冲突、诱惑、关系破裂、价值观不合',
      desc: '一对男女站在大天使的祝福下，身后是生命之树。这张牌代表着重要的选择和爱的结合。',
      imgEmoji: '💑'
    },
    {
      id: 7, name: '战车', nameEn: 'The Chariot',
      element: '水', elementSym: '💧', planet: '月亮', planetSym: '☽', zodiac: '巨蟹座', zodiacSym: '♋',
      upright: '意志力、胜利、征服、突破、控制、前进、学成毕业',
      reversed: '失控、挫败、缺乏自律、方向迷失',
      desc: '一位战士驾驶着黑白双狮拉动的战车。他象征着用意志力驾驭对立的力量，获得胜利。',
      imgEmoji: '⚔️'
    },
    {
      id: 8, name: '力量', nameEn: 'Strength',
      element: '火', elementSym: '🔥', planet: '太阳', planetSym: '☉', zodiac: '狮子座', zodiacSym: '♌',
      upright: '内在力量、勇气、耐心、以柔克刚、自我控制、新的开始',
      reversed: '软弱、缺乏自信、情绪失控、滥用力量',
      desc: '一位女子轻轻合上狮子的嘴，神态从容。她象征着以温柔和智慧驯服内在野性的力量。',
      imgEmoji: '🦁'
    },
    {
      id: 9, name: '隐士', nameEn: 'The Hermit',
      element: '土', elementSym: '🌍', planet: '水星', planetSym: '☿', zodiac: '处女座', zodiacSym: '♍',
      upright: '内省、寻找、独处、指导、智慧、深思熟虑、隐秘时期',
      reversed: '孤独、孤立、固执、退缩、拒绝帮助',
      desc: '一位老人手持灯笼站在山顶，独自在黑暗中寻找真理。他象征着内省和内在的智慧。',
      imgEmoji: '🏮'
    },
    {
      id: 10, name: '命运之轮', nameEn: 'Wheel of Fortune',
      element: '火', elementSym: '🔥', planet: '木星', planetSym: '♃',
      upright: '转变、循环、命运、好运、契机、新阶段、积累',
      reversed: '坏运、阻力、中断、失去控制、错误的转折',
      desc: '巨大的轮盘上刻有四种神秘符号，四周是四元素的神兽。它象征着命运的起承转合。',
      imgEmoji: '🎡'
    },
    {
      id: 11, name: '正义', nameEn: 'Justice',
      element: '风', elementSym: '🌬️', planet: '金星', planetSym: '♀', zodiac: '天秤座', zodiacSym: '♎',
      upright: '公平、真相、因果、平衡、法律、合理决定、公正判断',
      reversed: '不公、偏见、逃避责任、错误裁决',
      desc: '正义女神手持天平和宝剑，端坐在石柱之间。她代表着公正的裁决和因果的平衡。',
      imgEmoji: '⚖️'
    },
    {
      id: 12, name: '倒吊人', nameEn: 'The Hanged Man',
      element: '水', elementSym: '💧', planet: '海王星', planetSym: '♆',
      upright: '牺牲、新视角、暂停、换位思考、内在觉醒、反省',
      reversed: '拖延、不愿牺牲、无谓牺牲、抗拒放下',
      desc: '一个人被倒吊在T形架上，神态安详。他以全新的角度看待世界，象征着自愿的牺牲。',
      imgEmoji: '🙃'
    },
    {
      id: 13, name: '死神', nameEn: 'Death',
      element: '水', elementSym: '💧', planet: '冥王星', planetSym: '♇', zodiac: '天蝎座', zodiacSym: '♏',
      upright: '结束、新生、放下、蜕变、不可抗力改变',
      reversed: '抗拒改变、停滞、恐惧、半途而废',
      desc: '身披铠甲的骷髅骑士骑着白马前行，国王倒在地上。Death不代表实际死亡，而是结束与新生。',
      imgEmoji: '💀'
    },
    {
      id: 14, name: '节制', nameEn: 'Temperance',
      element: '火', elementSym: '🔥', planet: '木星', planetSym: '♃', zodiac: '射手座', zodiacSym: '♐',
      upright: '平衡、调和、适度、自制、融合、平静对待',
      reversed: '失衡、过度、无节制、冲突、缺乏耐心',
      desc: '天使一只脚踩在水中，一只脚踩在岸上，将水在两个圣杯之间流动。象征着平衡与调和。',
      imgEmoji: '🌟'
    },
    {
      id: 15, name: '恶魔', nameEn: 'The Devil',
      element: '土', elementSym: '🌍', planet: '土星', planetSym: '♄', zodiac: '摩羯座', zodiacSym: '♑',
      upright: '束缚、物质、执念、欲望、沉迷、上瘾',
      reversed: '解脱、觉醒、放下执念、释放、重获自由',
      desc: '恶魔高坐在石台上，一男一女被锁链束缚在下方。它象征着物质世界的束缚和欲望的诱惑。',
      imgEmoji: '😈'
    },
    {
      id: 16, name: '高塔', nameEn: 'The Tower',
      element: '火', elementSym: '🔥', planet: '火星', planetSym: '♂',
      upright: '突变、崩塌、觉醒、颠覆、措手不及的剧变',
      reversed: '避免灾难、抵抗改变、危机延续',
      desc: '闪电击中了高塔的顶端，两个人从塔上坠落。它象征着旧有结构的突然崩塌和觉醒。',
      imgEmoji: '🗼'
    },
    {
      id: 17, name: '星星', nameEn: 'The Star',
      element: '风', elementSym: '🌬️', planet: '天王星', planetSym: '♅', zodiac: '水瓶座', zodiacSym: '♒',
      upright: '希望、疗愈、灵感、平静、信心、方向、重生',
      reversed: '失望、绝望、缺乏灵感、失去信心',
      desc: '一位女子跪在水边，将水倒入池塘和地面。头顶八颗星星闪烁。她象征着希望和疗愈。',
      imgEmoji: '⭐'
    },
    {
      id: 18, name: '月亮', nameEn: 'The Moon',
      element: '水', elementSym: '💧', planet: '海王星', planetSym: '♆', zodiac: '双鱼座', zodiacSym: '♓',
      upright: '恐惧、幻觉、潜意识、焦虑、不安、未知',
      reversed: '释放恐惧、看清真相、克服幻觉',
      desc: '月亮高悬夜空，狼和狗对着月亮嚎叫，龙虾从水中爬出。她象征着潜意识中的恐惧和幻觉。',
      imgEmoji: '🌙'
    },
    {
      id: 19, name: '太阳', nameEn: 'The Sun',
      element: '火', elementSym: '🔥', planet: '太阳', planetSym: '☉',
      upright: '成功、喜悦、活力、胜利、成就、健康、正能量',
      reversed: '暂时的挫折、缺乏热情、小阻碍',
      desc: '一个孩子骑着白马，在向日葵田中欢笑。太阳在头顶照耀。这张牌象征着快乐和成功。',
      imgEmoji: '☀️'
    },
    {
      id: 20, name: '审判', nameEn: 'Judgement',
      element: '火', elementSym: '🔥', planet: '冥王星', planetSym: '♇',
      upright: '觉醒、评估、重生、因果报应、召唤、赦免',
      reversed: '自我怀疑、拒绝觉醒、害怕改变、逃避审判',
      desc: '天使吹响号角，棺材中的人们苏醒站立。它象征着觉醒、评估和重获新生。',
      imgEmoji: '📯'
    },
    {
      id: 21, name: '世界', nameEn: 'The World',
      element: '土', elementSym: '🌍', planet: '土星', planetSym: '♄',
      upright: '完成、整合、圆满、达成、旅行、成就、灵性满足',
      reversed: '未完成、不完整、失望、缺乏完成感',
      desc: '一位女子在月桂花环中起舞，四角是四元素的神兽。她代表着圆满的完成和灵性的满足。',
      imgEmoji: '🌍'
    }
  ],

  // ========== 56张小阿尔卡纳 ==========
  wands: [
    // 权杖组 - 火元素 - 行动、创造、激情
    { id: 101, name: '权杖一', nameEn: 'Ace of Wands', suit: '权杖', element: '火', elementSym: '🔥',
      upright: '新开始、动力、目标明确、掌控、创造力', reversed: '能量消退、计划延迟、迷茫', desc: '一只手中握着带叶片的权杖从云中伸出。象征着新的开始和创造的力量。' },
    { id: 102, name: '权杖二', nameEn: 'Two of Wands', suit: '权杖', element: '火', elementSym: '🔥',
      upright: '权衡抉择、规划进步、未来计划', reversed: '考虑不周、选择困难、退缩', desc: '一位商人手持地球仪站在城墙上眺望远方。面临重要的选择和规划。' },
    { id: 103, name: '权杖三', nameEn: 'Three of Wands', suit: '权杖', element: '火', elementSym: '🔥',
      upright: '前进扩展、远见领导、旅行合作', reversed: '延误阻碍、目光狭隘、退缩', desc: '商人站在海岸边，看着远方的船只。象征着扩张和远见。' },
    { id: 104, name: '权杖四', nameEn: 'Four of Wands', suit: '权杖', element: '火', elementSym: '🔥',
      upright: '安稳和睦、欢庆成功、放松收获', reversed: '不稳定、冲突、无收获', desc: '四根权杖撑起花环，人们在下方欢庆。象征着稳定和庆祝。' },
    { id: 105, name: '权杖五', nameEn: 'Five of Wands', suit: '权杖', element: '火', elementSym: '🔥',
      upright: '竞争争执、多样化、比赛挑战', reversed: '妥协和解、让步、良性互动', desc: '五个人挥舞权杖互相争斗。象征着竞争和冲突。' },
    { id: 106, name: '权杖六', nameEn: 'Six of Wands', suit: '权杖', element: '火', elementSym: '🔥',
      upright: '胜利自信、领导、好消息、进展', reversed: '失利落寞、自我中心、放弃', desc: '骑士骑着白马凯旋，众人夹道欢迎。象征着胜利和认可。' },
    { id: 107, name: '权杖七', nameEn: 'Seven of Wands', suit: '权杖', element: '火', elementSym: '🔥',
      upright: '坚持不放弃、防御、挑战优势', reversed: '放弃、不堪重负、认输', desc: '一个人站在高处，挥舞权杖抵挡下方的攻击。象征着坚持立场。' },
    { id: 108, name: '权杖八', nameEn: 'Eight of Wands', suit: '权杖', element: '火', elementSym: '🔥',
      upright: '快速进展、自由流动、行动加速', reversed: '迟滞、阻碍、方向错误', desc: '八根权杖在空中飞速前进。象征着快速的发展和进展。' },
    { id: 109, name: '权杖九', nameEn: 'Nine of Wands', suit: '权杖', element: '火', elementSym: '🔥',
      upright: '坚韧、警惕、最后防线、坚持', reversed: '精疲力尽、偏执、放弃', desc: '一名受伤的战士手拄权杖，身后立着八根。象征最后的坚持。' },
    { id: 110, name: '权杖十', nameEn: 'Ten of Wands', suit: '权杖', element: '火', elementSym: '🔥',
      upright: '压力过度、承载太多、责任', reversed: '放下负担、重新审视、释放', desc: '一个人艰难地抱着十根权杖前行。象征着过度的负担和责任。' }
  ],

  cups: [
    // 圣杯组 - 水元素 - 情感、关系、直觉
    { id: 201, name: '圣杯一', nameEn: 'Ace of Cups', suit: '圣杯', element: '水', elementSym: '💧',
      upright: '情感涌现、新恋情、直觉丰沛', reversed: '情感压抑、空想、错过', desc: '一只手中托着溢满的圣杯，白鸽衔着圣饼降入杯中。象征着情感的满溢。' },
    { id: 202, name: '圣杯二', nameEn: 'Two of Cups', suit: '圣杯', element: '水', elementSym: '💧',
      upright: '平等关系、相爱、友谊、结合', reversed: '分手、不平等、分离', desc: '一对男女手持圣杯相向而立，上方有赫尔墨斯之杖。象征着平等的爱情。' },
    { id: 203, name: '圣杯三', nameEn: 'Three of Cups', suit: '圣杯', element: '水', elementSym: '💧',
      upright: '庆祝、友谊、欢聚、收获', reversed: '过度享乐、小团体、流言', desc: '三位女子举起圣杯欢舞。象征着友谊、庆祝和丰收。' },
    { id: 204, name: '圣杯四', nameEn: 'Four of Cups', suit: '圣杯', element: '水', elementSym: '💧',
      upright: '厌倦、冥想、冷漠、内省', reversed: '新机会、觉醒、行动', desc: '一个人坐在树下，面对三个圣杯，云端伸出一只手递来第四个。象征着对现状的厌倦。' },
    { id: 205, name: '圣杯五', nameEn: 'Five of Cups', suit: '圣杯', element: '水', elementSym: '💧',
      upright: '失望、悲伤、遗憾、失落', reversed: '接受、走出悲伤、重获希望', desc: '身穿黑色斗篷的人低头看着三个倒下的圣杯，身后两个圣杯依然站立。象征着失落和遗憾。' },
    { id: 206, name: '圣杯六', nameEn: 'Six of Cups', suit: '圣杯', element: '水', elementSym: '💧',
      upright: '回忆、怀旧、纯真、馈赠', reversed: '执着过去、停滞不前、不切实际', desc: '两个孩子在一个小镇中，一个孩子将圣杯中的花递给另一个。象征着纯洁和回忆。' },
    { id: 207, name: '圣杯七', nameEn: 'Seven of Cups', suit: '圣杯', element: '水', elementSym: '💧',
      upright: '幻想、选择过多、白日梦', reversed: '明确目标、脚踏实地、现实', desc: '云雾中浮现七个圣杯，各自装着不同的东西。象征着幻想和过多的选择。' },
    { id: 208, name: '圣杯八', nameEn: 'Eight of Cups', suit: '圣杯', element: '水', elementSym: '💧',
      upright: '离开、寻找、放弃、前行', reversed: '逃避、迷失、停滞不前', desc: '一个人背对着堆叠的八个圣杯，在月光下走向远山。象征着放下过去追寻更高的目标。' },
    { id: 209, name: '圣杯九', nameEn: 'Nine of Cups', suit: '圣杯', element: '水', elementSym: '💧',
      upright: '满足、享乐、愿望达成、幸福', reversed: '肤浅享乐、自满、不满足', desc: '一个人坐在长凳上，背后九个圣杯排列成行。象征着愿望的实现和满足。' },
    { id: 210, name: '圣杯十', nameEn: 'Ten of Cups', suit: '圣杯', element: '水', elementSym: '💧',
      upright: '圆满幸福、家庭和睦、美满', reversed: '不满足、家庭矛盾、表面和谐', desc: '彩虹下幸福的一家四口，十个圣杯排列在彩虹中。象征着情感上的圆满。' }
  ],

  swords: [
    // 宝剑组 - 风元素 - 思想、智慧、冲突
    { id: 301, name: '宝剑一', nameEn: 'Ace of Swords', suit: '宝剑', element: '风', elementSym: '🌬️',
      upright: '新想法、突破、理智决定、真理', reversed: '混乱、误解、坏消息', desc: '一只手从云端中握着一把直立宝剑，顶端有王冠。象征着清晰的思维和真理。' },
    { id: 302, name: '宝剑二', nameEn: 'Two of Swords', suit: '宝剑', element: '风', elementSym: '🌬️',
      upright: '僵局、逃避、难以抉择', reversed: '释放、面对、信息浮现', desc: '一位蒙眼女子手持两把交叉的宝剑端坐。象征着难以抉择的困境。' },
    { id: 303, name: '宝剑三', nameEn: 'Three of Swords', suit: '宝剑', element: '风', elementSym: '🌬️',
      upright: '心碎、痛苦、悲伤、伤害', reversed: '疗愈、释放痛苦、宽恕', desc: '三把剑穿透一颗心脏，背景是阴雨的天空。象征着心碎和情感上的痛苦。' },
    { id: 304, name: '宝剑四', nameEn: 'Four of Swords', suit: '宝剑', element: '风', elementSym: '🌬️',
      upright: '休息、沉思、静养、疗愈', reversed: '恢复、行动、不安', desc: '一个人躺在教堂中的石棺上，三把剑挂在墙上，身下一把。象征着休养和沉思。' },
    { id: 305, name: '宝剑五', nameEn: 'Five of Swords', suit: '宝剑', element: '风', elementSym: '🌬️',
      upright: '争端、自私、挫败、损失', reversed: '和解、妥协、放下争端', desc: '一个人抱着三把剑回头看着远处两个失意的人。象征着冲突中的胜负。' },
    { id: 306, name: '宝剑六', nameEn: 'Six of Swords', suit: '宝剑', element: '风', elementSym: '🌬️',
      upright: '过渡、疗愈、离开困境', reversed: '抗拒改变、停滞不前', desc: '船夫载着乘客和六把剑渡过水面。象征着从困境走向疗愈的过渡。' },
    { id: 307, name: '宝剑七', nameEn: 'Seven of Swords', suit: '宝剑', element: '风', elementSym: '🌬️',
      upright: '策略、欺骗、偷偷行动', reversed: '坦诚、坦白、明智选择', desc: '一个人偷走五把剑，留下两把在原地。象征着策略和隐蔽的行动。' },
    { id: 308, name: '宝剑八', nameEn: 'Eight of Swords', suit: '宝剑', element: '风', elementSym: '🌬️',
      upright: '束缚、自我限制、困境', reversed: '释放觉醒、突破限制', desc: '一位蒙眼女子被八把剑包围。象征着自我限制和困境。' },
    { id: 309, name: '宝剑九', nameEn: 'Nine of Swords', suit: '宝剑', element: '风', elementSym: '🌬️',
      upright: '噩梦、焦虑、失眠、担忧', reversed: '释放恐惧、重获希望', desc: '一个人从床上坐起，双手掩面，九把剑悬于墙上。象征着焦虑和噩梦。' },
    { id: 310, name: '宝剑十', nameEn: 'Ten of Swords', suit: '宝剑', element: '风', elementSym: '🌬️',
      upright: '绝望、结束、谷底、痛苦', reversed: '绝处逢生、转机', desc: '一个人被十把剑刺穿，趴在黑暗的海边。象征着绝望的谷底。' }
  ],

  pentacles: [
    // 星币组 - 土元素 - 金钱、物质、工作
    { id: 401, name: '星币一', nameEn: 'Ace of Pentacles', suit: '星币', element: '土', elementSym: '🌍',
      upright: '财富机会、新投资、务实', reversed: '错失机会、财务浪费', desc: '一只手中托着一枚大星币，背景是花园小径。象征着财富和新机会的开始。' },
    { id: 402, name: '星币二', nameEn: 'Two of Pentacles', suit: '星币', element: '土', elementSym: '🌍',
      upright: '平衡收支、多任务处理', reversed: '失衡、财务混乱、分心', desc: '一个杂技演员正在抛接两枚星币，背景是起伏的船只。象征着生活的平衡。' },
    { id: 403, name: '星币三', nameEn: 'Three of Pentacles', suit: '星币', element: '土', elementSym: '🌍',
      upright: '团队合作、学习、技能', reversed: '缺乏规划、效率低下', desc: '一位工匠在教堂中工作，旁边有设计师和修士。象征着合作和技艺。' },
    { id: 404, name: '星币四', nameEn: 'Four of Pentacles', suit: '星币', element: '土', elementSym: '🌍',
      upright: '守财、稳定、控制、储蓄', reversed: '吝啬、过度控制、财务损失', desc: '一个人紧抱一枚星币，脚踩两枚，头顶一枚。象征着守财和控制。' },
    { id: 405, name: '星币五', nameEn: 'Five of Pentacles', suit: '星币', element: '土', elementSym: '🌍',
      upright: '贫困、困难、孤立、生病', reversed: '改善、精神富足、希望', desc: '两个人赤脚在雪中走过教堂的窗外。象征着物质上的匮乏。' },
    { id: 406, name: '星币六', nameEn: 'Six of Pentacles', suit: '星币', element: '土', elementSym: '🌍',
      upright: '慈善、分享、公平、给予', reversed: '不平等、债务、贪婪', desc: '一位商人向跪着的穷人分发钱币。象征着分享和慈善。' },
    { id: 407, name: '星币七', nameEn: 'Seven of Pentacles', suit: '星币', element: '土', elementSym: '🌍',
      upright: '评估、耐心等待、收获', reversed: '失望、努力未果、不满足', desc: '一个人靠在锄头上，看着星币在藤蔓上生长。象征着等待收获和评估。' },
    { id: 408, name: '星币八', nameEn: 'Eight of Pentacles', suit: '星币', element: '土', elementSym: '🌍',
      upright: '勤奋、技能提升、专注', reversed: '平庸、无目标、浮躁', desc: '一位工匠正在专注地雕刻星币。象征着专注、勤奋和技能的磨炼。' },
    { id: 409, name: '星币九', nameEn: 'Nine of Pentacles', suit: '星币', element: '土', elementSym: '🌍',
      upright: '独立、奢华、自给自足', reversed: '孤独、守财奴、不满足', desc: '一位贵妇站在葡萄园中，手上站着一只戴头罩的猎鹰。象征着富足和独立。' },
    { id: 410, name: '星币十', nameEn: 'Ten of Pentacles', suit: '星币', element: '土', elementSym: '🌍',
      upright: '财富圆满、家族传承、成就', reversed: '破产、家族纷争', desc: '老人坐在拱门下，身边是家人和十枚星币。象征着财富和家族的传承。' }
  ],

  // ========== 16张宫廷牌 ==========
  court: [
    // 权杖宫廷
    { id: 501, name: '权杖侍卫', nameEn: 'Page of Wands', suit: '权杖', type: '侍卫',
      upright: '开拓、有冲劲、刚起步、好奇心', reversed: '缺乏方向、拖延、不成熟', desc: '一个年轻人手持权杖，眺望远方。象征开拓和好奇心。' },
    { id: 502, name: '权杖骑士', nameEn: 'Knight of Wands', suit: '权杖', type: '骑士',
      upright: '冲动、精力旺盛、冒险、行动力强', reversed: '急躁、失去热情、半途而废', desc: '骑士全副武装骑在马上，高举权杖。象征行动和冒险。' },
    { id: 503, name: '权杖皇后', nameEn: 'Queen of Wands', suit: '权杖', type: '皇后',
      upright: '热情自信、有魅力、果断、温暖', reversed: '嫉妒、自私、不安全感', desc: '皇后手持向日葵和权杖，坐在宝座上。象征热情和自信。' },
    { id: 504, name: '权杖国王', nameEn: 'King of Wands', suit: '权杖', type: '国王',
      upright: '有勇有谋、务实、成功人士、领导力', reversed: '专制、傲慢、不切实际', desc: '国王手持权杖坐在宝座上，身后是火焰和蜥蜴。象征成功的领导者。' },
    // 圣杯宫廷
    { id: 505, name: '圣杯侍卫', nameEn: 'Page of Cups', suit: '圣杯', type: '侍卫',
      upright: '不受约束、随性、创意、直觉', reversed: '不切实际、逃避、情绪化', desc: '年轻人好奇地看着圣杯中跃出的鱼。象征创意和直觉。' },
    { id: 506, name: '圣杯骑士', nameEn: 'Knight of Cups', suit: '圣杯', type: '骑士',
      upright: '浪漫、追求、邀请、理想主义', reversed: '不切实际、善变、失望', desc: '骑士手持圣杯风度翩翩地骑马前行。象征追求和浪漫。' },
    { id: 507, name: '圣杯皇后', nameEn: 'Queen of Cups', suit: '圣杯', type: '皇后',
      upright: '温柔、善解人意、情感丰富、直觉强', reversed: '敏感多疑、依赖、情绪化', desc: '皇后手持装饰精美的圣杯，凝视着杯中的水。象征温柔和直觉。' },
    { id: 508, name: '圣杯国王', nameEn: 'King of Cups', suit: '圣杯', type: '国王',
      upright: '沉稳、包容、有同理心、成熟', reversed: '情感压抑、喜怒无常、双重标准', desc: '国王手持圣杯和权杖，坐在波涛汹涌的海上宝座。象征情感上的成熟。' },
    // 宝剑宫廷
    { id: 509, name: '宝剑侍卫', nameEn: 'Page of Swords', suit: '宝剑', type: '侍卫',
      upright: '思维活跃、好奇心、计划、沟通', reversed: '善变、不专注、毒舌', desc: '年轻人手持宝剑，迎接风中的挑战。象征思维的活跃。' },
    { id: 510, name: '宝剑骑士', nameEn: 'Knight of Swords', suit: '宝剑', type: '骑士',
      upright: '行动力强、果断、直率、快速', reversed: '冲动、鲁莽、伤害他人', desc: '骑士高举宝剑骑着战马冲锋。象征快速的行动和决断。' },
    { id: 511, name: '宝剑皇后', nameEn: 'Queen of Swords', suit: '宝剑', type: '皇后',
      upright: '理性、独立、清晰思维、有洞察力', reversed: '冷漠、刻薄、孤单', desc: '皇后手持宝剑，面容严肃。象征理性和独立的思考。' },
    { id: 512, name: '宝剑国王', nameEn: 'King of Swords', suit: '宝剑', type: '国王',
      upright: '理性、讲逻辑、专业人士、权威', reversed: '不近人情、滥用权力、冷酷', desc: '国王手持宝剑，严肃端坐。象征理智和权威。' },
    // 星币宫廷
    { id: 513, name: '星币侍卫', nameEn: 'Page of Pentacles', suit: '星币', type: '侍卫',
      upright: '学习、务实、勤奋、脚踏实地', reversed: '拖延、浪费、不切实际', desc: '年轻人双手托着星币，专注地凝视。象征学习和务实的态度。' },
    { id: 514, name: '星币骑士', nameEn: 'Knight of Pentacles', suit: '星币', type: '骑士',
      upright: '稳重、可靠、耐心、勤劳', reversed: '停滞、固执、懒惰', desc: '骑士手持星币骑在马上，扎根不动。象征稳重和责任感。' },
    { id: 515, name: '星币皇后', nameEn: 'Queen of Pentacles', suit: '星币', type: '皇后',
      upright: '务实、富足、照顾他人、经营', reversed: '依赖、占有欲强、物质至上', desc: '皇后手持星币，身边是丰饶的大自然。象征富足和务实。' },
    { id: 516, name: '星币国王', nameEn: 'King of Pentacles', suit: '星币', type: '国王',
      upright: '成功、富有、稳重、商业头脑', reversed: '贪婪、固执、物质主义', desc: '国王手持权杖和星币，坐在布满葡萄的宝座上。象征物质上的成功。' }
  ]
};

/**
 * 获取全部78张牌（平铺数组）
 */
function getAllCards() {
  const all = [];
  // 大牌
  TAROT_DECK.major.forEach(c => all.push({ ...c, type: '大阿尔卡纳', suit: '大牌' }));
  // 小牌
  TAROT_DECK.wands.forEach(c => all.push({ ...c, type: '小阿尔卡纳' }));
  TAROT_DECK.cups.forEach(c => all.push({ ...c, type: '小阿尔卡纳' }));
  TAROT_DECK.swords.forEach(c => all.push({ ...c, type: '小阿尔卡纳' }));
  TAROT_DECK.pentacles.forEach(c => all.push({ ...c, type: '小阿尔卡纳' }));
  // 宫廷牌 — 保留原始 type（国王/皇后/骑士/侍卫）用于图片映射
  TAROT_DECK.court.forEach(c => all.push({ ...c, type: c.type }));
  return all;
}

/**
 * 抽牌函数
 * @param {number} count - 抽牌张数
 * @param {boolean} allowReversed - 是否允许逆位（默认true）
 * @returns {Array} 抽到的牌（含正逆位）
 */
function drawCards(count, allowReversed = true) {
  const allCards = getAllCards();
  const shuffled = [...allCards].sort(() => Math.random() - 0.5);
  const selected = shuffled.slice(0, count);
  return selected.map(card => ({
    ...card,
    isReversed: allowReversed ? Math.random() < 0.5 : false,
    drawTime: new Date().toISOString()
  }));
}

// ===== 星座/行星/元素符号映射（用于 getSymbol 函数） =====
const ZODIAC_SYMBOLS = {
  '白羊座':'♈','金牛座':'♉','双子座':'♊','巨蟹座':'♋',
  '狮子座':'♌','处女座':'♍','天秤座':'♎','天蝎座':'♏',
  '射手座':'♐','摩羯座':'♑','水瓶座':'♒','双鱼座':'♓'
};
const PLANET_SYMBOLS = {
  '太阳':'☉','月亮':'☽','水星':'☿','金星':'♀','火星':'♂',
  '木星':'♃','土星':'♄','天王星':'♅','海王星':'♆','冥王星':'♇'
};
const ELEMENT_SYMBOLS = {
  '火':'🔥','水':'💧','风':'🌬️','土':'🌍'
};

function getSymbol(card) {
  return {
    zodiacSym: ZODIAC_SYMBOLS[card.zodiac] || '',
    planetSym: PLANET_SYMBOLS[card.planet] || '',
    elementSym: ELEMENT_SYMBOLS[card.element] || ''
  };
}

// ===== 10种牌阵定义 =====
const TAROT_SPREADS = [
  { id: 'single', name: '单张指引', nameEn: 'Single Card',
    desc: '最简洁的方式，每日一张指引牌。适合快速了解某件事的整体能量。',
    cardCount: 1, positions: ['今日/问题整体指引'],
    usage: '运势、每日指引、快速决策参考', layout: 'single' },
  { id: 'three-general', name: '万能三张', nameEn: 'Three-Card General',
    desc: '最通用的三张牌阵，自由定义每张牌的解读方向。适合任何问题。',
    cardCount: 3, positions: ['主牌（核心能量）', '辅牌（辅助说明）', '辅牌（补充建议）'],
    usage: '任何问题、现状分析、趋势判断', layout: 'three-row' },
  { id: 'time-flow', name: '时间流', nameEn: 'Time Flow',
    desc: '按时间轴解读事件发展脉络。最适合预测一段时期内的趋势。',
    cardCount: 3, positions: ['过去（已发生的事实）', '现在（当前状况）', '未来（发展趋势）'],
    usage: '感情发展、事业规划、季度运势', layout: 'three-row' },
  { id: 'situation-action-result', name: '情况-行动-结果', nameEn: 'SAR',
    desc: '分析当前状况，给出行动建议，预测行动后的结果。',
    cardCount: 3, positions: ['当前状况', '建议行动', '行动后的结果'],
    usage: '决策参考、问题解决、行动规划', layout: 'three-row' },
  { id: 'mind-body-spirit', name: '身心灵', nameEn: 'Mind Body Spirit',
    desc: '从三个层面分析：思想（理智）、情感（心灵）、行动（身体）。',
    cardCount: 3, positions: ['思想/理智层面', '情感/心灵层面', '行动/身体层面'],
    usage: '自我探索、成长规划、平衡生活', layout: 'three-row' },
  { id: 'four-elements', name: '四元素', nameEn: 'Four Elements',
    desc: '从火（行动）、水（情感）、风（思想）、土（物质）四个维度全面分析。',
    cardCount: 4, positions: ['🔥 火：行动与激情', '💧 水：情感与直觉', '🌬️ 风：思想与沟通', '🌍 土：物质与稳定'],
    usage: '全面人生分析、重大决策、年度规划', layout: 'four-square' },
  { id: 'cross', name: '十字牌阵', nameEn: 'Cross Spread',
    desc: '五张牌呈十字形：核心、上方目标、下方基础、左侧过去、右侧未来。',
    cardCount: 5, positions: ['中心：问题核心', '上方：理想目标', '下方：现有基础', '左侧：过去影响', '右侧：未来发展'],
    usage: '深层问题分析、重大抉择、人生转折', layout: 'cross' },
  { id: 'lovers-cross', name: '恋人十字', nameEn: "Lovers' Cross",
    desc: '专门用于感情问题的五张牌阵，分析双方态度和关系发展。',
    cardCount: 5, positions: ['你的态度', '对方的态度', '过去的状况', '现在的状况', '未来的发展'],
    usage: '感情分析、分手复合、关系发展', layout: 'lovers-cross' },
  { id: 'two-choices', name: '二选一', nameEn: 'Two Choices',
    desc: '面对两个选择时使用，展示每个选择的发展趋势。',
    cardCount: 5, positions: ['现状', 'A选项的发展', 'A选项的结果', 'B选项的发展', 'B选项的结果'],
    usage: '职业选择、感情选择、人生岔路口', layout: 'two-choices' },
  { id: 'horseshoe', name: '马蹄铁', nameEn: 'Horseshoe Spread',
    desc: '七张牌呈马蹄形排列，全面分析事件的来龙去脉。',
    cardCount: 7, positions: ['过去', '现在', '隐藏因素', '阻碍/挑战', '外界影响', '希望/恐惧', '最终结果'],
    usage: '深度事件分析、复杂问题解析、人生重大课题', layout: 'horseshoe' }
];
