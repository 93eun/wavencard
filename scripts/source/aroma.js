const LINE_URL = "https://line.me/R/ti/p/@171obltq";

const {useState: useState, useEffect: useEffect, useRef: useRef} = React;

const _PAYLOAD = [
    "1|檸檬|Lemon|citrus|代表著清晰、明亮與秩序。",
    "2|甜橙|Sweet Orange|citrus|代表著純真、溫暖與陽光般的豐盛。",
    "3|佛手柑|Bergamot|citrus|代表著釋放、流動與溫柔的陽光。",
    "4|檸檬香茅|Lemongrass|citrus|代表著啟動、煥然一新與斷捨離。",
    "25|葡萄柚|Grapefruit|citrus|代表著輕盈、流動與自我的欣賞。",
    "5|薄荷|Peppermint|herb|代表著洞察、清醒與打破僵局。",
    "6|澳洲尤加利|Eucalyptus Radiata|herb|代表著寬闊、流動與呼吸的空間。",
    "7|茶樹|Tea Tree|herb|代表著純淨、界線與獨立的自我。",
    "8|桉油醇迷迭香|Rosemary Ct. Cineole|herb|代表著自信、記憶與自我認同。",
    "9|甜馬鬱蘭|Sweet Marjoram|herb|代表著平衡、陪伴與內在的安寧。",
    "10|玫瑰草|Palmarosa|herb|代表著柔韌、適應與隨遇而安。",
    "21|苦橙葉|Petitgrain|herb|代表著梳理、釋放與心靈的餘裕。",
    "22|快樂鼠尾草|Clary Sage|herb|代表著直覺、靈感與打破框架。",
    "26|綠花白千層|Niaouli|herb|代表著淨化、強化與清晰的防禦。",
    "27|甜茴香|Sweet Fennel|herb|代表著消化、表達與落實的勇氣。",
    "28|月桂|Bay Laurel|herb|代表著榮耀、突破與跨越自我懷疑。",
    "29|松紅梅|Manuka|herb|代表著溫柔的防禦、修復與深層安定。",
    "30|沉香醇百里香|Thyme Ct. Linalool|herb|代表著溫和的勇氣、韌性與純真力量。",
    "31|甜羅勒|Sweet Basil|herb|代表著專注、直覺與理清混亂。",
    "32|馬鞭草酮迷迭香|Rosemary Ct. Verbenone|herb|代表著更新、排解與溫柔的蛻變。",
    "33|穗花薰衣草|Spike Lavender|herb|代表著行動力、通透與堅強的支撐。",
    "11|真正薰衣草|True Lavender|flower|代表著母愛、包容與無條件的呵護。",
    "12|波旁天竺葵|Geranium Bourbon|flower|代表著和諧、平衡與情緒的調節。",
    "13|羅馬洋甘菊|Roman Chamomile|flower|代表著天真、守護與純淨的寧靜。",
    "14|完全依蘭|Ylang Ylang Complete|flower|代表著熱情、魅力與生命的歡愉。",
    "23|大馬士革玫瑰|Damask Rose|flower|代表著愛、自我接納與心輪的綻放。",
    "34|茉莉|Jasmine Absolute|flower|代表著自信、魅惑與暗夜裡的星光。",
    "35|永久花|Helichrysum|flower|代表著化瘀、金色的修復與不凋的生命力。",
    "36|橙花|Neroli|flower|代表著純潔、救贖與高頻的平靜。",
    "37|德國洋甘菊|German Chamomile|flower|代表著冷卻、釋懷與深藍色的平靜。",
    "15|薑|Ginger|wood|代表著勇氣、實踐與內在的溫暖。",
    "16|絲柏|Cypress|wood|代表著疏通、流動與重生的力量。",
    "17|乳香|Frankincense|wood|代表著智慧、安定與靈魂的視野。",
    "18|廣藿香|Patchouli|wood|代表著穩定、踏實與開運的能量。",
    "19|大西洋雪松|Atlas Cedarwood|wood|代表著力量、穩重與中軸的建立。",
    "20|岩蘭草|Vetiver|wood|代表著滋養、定心與深度的休息。",
    "24|檀香|Sandalwood|wood|代表著靜心、慈悲與歲月的從容。",
    "38|胡蘿蔔籽|Carrot Seed|wood|代表著滋養、再生與撥雲見日。",
    "39|沒藥|Myrrh|wood|代表著靜默、內省與靈魂的癒合。",
    "40|岩玫瑰|Cistus / Labdanum|wood|代表著止痛、修補與穿越風暴的魄力。",
    "41|赤松|Scotch Pine|wood|代表著骨氣、耐力與高山般的格局。",
    "42|杜松|Juniper Berry|wood|代表著淨化、排解與心靈的斷捨離。",
    "43|花梨木|Rosewood|wood|代表著溫潤、無私的接納與歲月靜好。",
    "44|穗甘松|Spikenard|wood|代表著臣服、寬恕與靈魂的安息。",
    "45|黑胡椒|Black Pepper|wood|代表著點燃、果敢與突破框架的動能。",
    "46|纈草|Valerian|wood|代表著徹底關機、深沉安眠與卸下武裝。",
    "47|丁香|Clove Bud|wood|代表著界線、熱情與不再委曲求全。",
    "48|膠冷杉|Balsam Fir|wood|代表著純淨、希望與冬日裡的溫暖庇護。",
    "49|黑雲杉|Black Spruce|wood|代表著回充、韌性與深層的底氣。",
    "50|肉桂|Cinnamon Bark / Leaf|wood|代表著生命之火、熱情與創造的喜悅。",
    "51|安息香|Benzoin|wood|代表著甜美的呵護、安全感與柔軟的包覆。"
].map(entry => {
    const [id, name, enName, category, message] = entry.split("|");
    return { id: Number(id), name, enName, category, message };
});

const CARDS_BY_ID = new Map(_PAYLOAD.map(card => [card.id, card]));

const REFLECTION_QUESTIONS = {
    citrus: "今天有哪件事，整理清楚一點就會更輕鬆？",
    herb: "今天的我，需要留一點空間給什麼？",
    flower: "如果對自己溫柔一點，今天我會怎麼做？",
    wood: "今天有什麼小事，能讓我感覺更安定？"
};

const META = {
    citrus: {
        t: "\u679c\u9999\u8abf \xb7 Citrus",
        n: "\u524d\u8abf Top Note \xb7 \u8f15\u76c8\u9583\u8000\u7684\u6668\u5149\u5206\u5b50",
        h: "\u6e05\u8106\u5fae\u9178\u7684\u679c\u76ae\u7cbe\u6cb9\u9999\u6c23\u6b63\u5728\u8166\u6d77\u4e2d\u8df3\u8e8d...",
        dk: "from-[#201606]/95 via-[#120c04]/95 to-[#070402]/98 border-amber-400/40 text-amber-50 shadow-[0_0_60px_rgba(245,158,11,0.16)]",
        lt: "from-[#FFFDF8] via-[#FCF4E1] to-[#F3E5C8] border-amber-700/40 text-stone-800 shadow-[0_20px_60px_rgba(180,83,9,0.12)]"
    },
    herb: {
        t: "\u8349\u672c\u8207\u8449\u7247 \xb7 Herb & Leaf",
        n: "\u4e2d\u8abf Heart Note \xb7 \u7a7f\u900f\u80f8\u8154\u7684\u7fe0\u7da0\u5fae\u98a8",
        h: "\u63c9\u788e\u65b0\u9bae\u8449\u7247\u822c\u7684\u6e05\u900f\u8349\u672c\u9999\u6c23\u6b63\u7de9\u7de9\u6563\u958b...",
        dk: "from-[#071a13]/95 via-[#05100c]/95 to-[#030604]/98 border-emerald-400/40 text-amber-50 shadow-[0_0_60px_rgba(16,185,129,0.16)]",
        lt: "from-[#FAFDFB] via-[#EBF6F0] to-[#DCECE3] border-emerald-800/35 text-stone-800 shadow-[0_20px_60px_rgba(4,120,87,0.12)]"
    },
    flower: {
        t: "\u82b1\u9999\u8abf \xb7 Floral",
        n: "\u4e2d\u5f8c\u8abf Heart Note \xb7 \u6eab\u67d4\u5305\u8986\u7684\u82b1\u74e3\u5410\u606f",
        h: "\u5fae\u98a8\u62c2\u904e\u82b1\u74e3\u7684\u99a5\u90c1\u82ac\u82b3\u6b63\u8f15\u67d4\u5730\u7e5a\u7e5e\u9f3b\u606f...",
        dk: "from-[#210b12]/95 via-[#120609]/95 to-[#070304]/98 border-rose-400/40 text-amber-50 shadow-[0_0_60px_rgba(244,63,94,0.16)]",
        lt: "from-[#FFFBFB] via-[#FBECEF] to-[#F4DCE2] border-rose-800/35 text-stone-800 shadow-[0_20px_60px_rgba(190,18,60,0.12)]"
    },
    wood: {
        t: "\u6728\u8cea\u3001\u6839\u90e8\u8207\u6a39\u8102 \xb7 Wood & Resin",
        n: "\u5f8c\u8abf Base Note \xb7 \u6df1\u9083\u7dbf\u9577\u7684\u5927\u5730\u5e95\u860a",
        h: "\u6eab\u6f64\u6c89\u7a69\u7684\u6728\u8cea\u8207\u7425\u73c0\u6a39\u8102\u9999\u6c23\u6b63\u7de9\u7de9\u6c89\u6fb1...",
        dk: "from-[#1e1209]/95 via-[#110a05]/95 to-[#070402]/98 border-amber-500/40 text-amber-50 shadow-[0_0_60px_rgba(217,119,6,0.18)]",
        lt: "from-[#FBF9F5] via-[#F2E9DC] to-[#E5D7C3] border-amber-900/40 text-stone-800 shadow-[0_20px_60px_rgba(120,53,15,0.14)]"
    }
};

const Icon = ({d: d, c: c = "w-4 h-4 shrink-0"}) => React.createElement("svg", {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "1.3",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    className: c
}, d);

const Corner = ({c: c}) => React.createElement("svg", {
    viewBox: "0 0 60 60",
    fill: "none",
    stroke: "currentColor",
    className: c
}, React.createElement("path", {
    d: "M2 58V20C2 10 10 2 20 2H58",
    strokeWidth: ".85"
}), React.createElement("path", {
    d: "M5.5 58V22C5.5 12.9 12.9 5.5 22 5.5H58",
    strokeWidth: ".4"
}), React.createElement("path", {
    d: "M5.5 40C5.5 20 20 5.5 40 5.5",
    strokeWidth: ".65"
}), React.createElement("path", {
    d: "M12 12C20 16 24 24 20 30C16 34 10 30 12 24C14 20 20 22 18 26",
    strokeWidth: ".55"
}), React.createElement("circle", {
    cx: "10",
    cy: "10",
    r: "1.3",
    fill: "currentColor"
}));

const Divider = ({c: c}) => React.createElement("svg", {
    viewBox: "0 0 280 20",
    fill: "none",
    stroke: "currentColor",
    className: c
}, React.createElement("line", {
    x1: "8",
    y1: "10",
    x2: "106",
    y2: "10",
    strokeWidth: ".45",
    opacity: ".6"
}), React.createElement("line", {
    x1: "174",
    y1: "10",
    x2: "272",
    y2: "10",
    strokeWidth: ".45",
    opacity: ".6"
}), React.createElement("path", {
    d: "M106 10C118 10 124 3 132 7C135 9 133 13 130 12M174 10C162 10 156 3 148 7C145 9 147 13 150 12",
    strokeWidth: ".6"
}), React.createElement("polygon", {
    points: "140,2 144,10 140,18 136,10",
    strokeWidth: ".65",
    fill: "currentColor",
    fillOpacity: ".15"
}), React.createElement("circle", {
    cx: "140",
    cy: "10",
    r: "1.2",
    fill: "currentColor"
}));

const CardBack = ({type: type, c: c}) => React.createElement("svg", {
    viewBox: "0 0 140 210",
    fill: "none",
    stroke: "currentColor",
    className: c
}, React.createElement("path", {
    d: "M8 198V66A62 62 0 0 1 132 66V198Z",
    strokeWidth: ".85"
}), React.createElement("path", {
    d: "M12 194V66A58 58 0 0 1 128 66V194Z",
    strokeWidth: ".4"
}), React.createElement("path", {
    d: "M16 190V66A54 54 0 0 1 124 66V190Z",
    strokeWidth: ".35",
    strokeDasharray: "1.5 2",
    opacity: ".65"
}), React.createElement("circle", {
    cx: "70",
    cy: "72",
    r: "46",
    strokeWidth: ".75"
}), React.createElement("circle", {
    cx: "70",
    cy: "72",
    r: "39",
    strokeWidth: "1.6",
    strokeDasharray: "1 2.8",
    opacity: ".6"
}), React.createElement("circle", {
    cx: "70",
    cy: "72",
    r: "35",
    strokeWidth: ".4"
}), React.createElement("path", {
    d: "M20 186C20 152 50 142 70 118C90 142 120 152 120 186",
    strokeWidth: ".65",
    opacity: ".85"
}), React.createElement("path", {
    d: "M32 186C36 160 54 152 70 132C86 152 104 160 108 186",
    strokeWidth: ".45",
    opacity: ".65"
}), React.createElement("line", {
    x1: "70",
    y1: "118",
    x2: "70",
    y2: "188",
    strokeWidth: ".5",
    opacity: ".7"
}), React.createElement("polygon", {
    points: "70,130 72.5,134 70,138 67.5,134",
    fill: "currentColor"
}), type === "sun" && React.createElement("g", null, React.createElement("line", {
    x1: "70",
    y1: "32",
    x2: "70",
    y2: "112",
    strokeWidth: ".45",
    opacity: ".6"
}), React.createElement("line", {
    x1: "30",
    y1: "72",
    x2: "110",
    y2: "72",
    strokeWidth: ".45",
    opacity: ".6"
}), React.createElement("line", {
    x1: "42",
    y1: "44",
    x2: "98",
    y2: "100",
    strokeWidth: ".45",
    opacity: ".6"
}), React.createElement("line", {
    x1: "42",
    y1: "100",
    x2: "98",
    y2: "44",
    strokeWidth: ".45",
    opacity: ".6"
}), React.createElement("path", {
    d: "M70 44Q75.5 61 70 72Q64.5 61 70 44ZM70 100Q75.5 83 70 72Q64.5 83 70 100ZM42 72Q59 66.5 70 72Q59 77.5 42 72ZM98 72Q81 66.5 70 72Q81 77.5 98 72Z",
    fill: "currentColor",
    fillOpacity: ".15",
    strokeWidth: ".65"
}), React.createElement("circle", {
    cx: "70",
    cy: "72",
    r: "10.5",
    fill: "currentColor",
    fillOpacity: ".12",
    strokeWidth: ".75"
}), React.createElement("circle", {
    cx: "70",
    cy: "72",
    r: "2.2",
    fill: "currentColor"
})), type === "moon" && React.createElement("g", null, React.createElement("circle", {
    cx: "70",
    cy: "72",
    r: "27",
    strokeWidth: ".35",
    strokeDasharray: "1.5 1.5",
    opacity: ".5"
}), React.createElement("path", {
    d: "M75 42A30 30 0 1 0 75 102A35 35 0 0 1 75 42Z",
    fill: "currentColor",
    fillOpacity: ".15",
    strokeWidth: ".8"
}), React.createElement("path", {
    d: "M78 59L80.8 67.2L89 70L80.8 72.8L78 81L75.2 72.8L67 70L75.2 67.2Z",
    strokeWidth: ".6",
    fill: "currentColor",
    fillOpacity: ".2"
})), type === "star" && React.createElement("g", null, React.createElement("polygon", {
    points: "70,36 76.5,63.5 104,72 76.5,80.5 70,108 63.5,80.5 36,72 63.5,63.5",
    fill: "currentColor",
    fillOpacity: ".15",
    strokeWidth: ".75"
}), React.createElement("polygon", {
    points: "70,43 73.5,66.5 97,72 73.5,77.5 70,101 66.5,77.5 43,72 66.5,66.5",
    strokeWidth: ".45",
    transform: "rotate(45 70 72)"
}), React.createElement("circle", {
    cx: "70",
    cy: "72",
    r: "15.5",
    strokeWidth: ".4"
}), React.createElement("circle", {
    cx: "70",
    cy: "72",
    r: "2.2",
    fill: "currentColor"
})));

const Distiller = ({step: step, lt: lt}) => {
    const g1 = lt ? "#92400E" : "#EAB308", g2 = lt ? "#B45309" : "#FEF9C3", g3 = lt ? "#78350F" : "#A16207", fl = lt ? "rgba(180,83,9,.06)" : "rgba(250,204,21,.06)";
    return React.createElement("div", {
        className: "flex flex-col items-center justify-center py-4 a-fade select-none w-full"
    }, React.createElement("div", {
        className: "relative w-[260px] h-[320px] shrink-0 mx-auto"
    }, React.createElement("svg", {
        viewBox: "0 0 260 320",
        fill: "none",
        className: "w-full h-full overflow-visible"
    }, React.createElement("defs", null, React.createElement("linearGradient", {
        id: "gL",
        x1: "0",
        y1: "0",
        x2: "1",
        y2: "1"
    }, React.createElement("stop", {
        offset: "0%",
        stopColor: g2
    }), React.createElement("stop", {
        offset: "50%",
        stopColor: g1
    }), React.createElement("stop", {
        offset: "100%",
        stopColor: g3
    })), React.createElement("radialGradient", {
        id: "dG",
        cx: "35%",
        cy: "35%",
        r: "65%"
    }, React.createElement("stop", {
        offset: "0%",
        stopColor: "#FFF"
    }), React.createElement("stop", {
        offset: "35%",
        stopColor: g2
    }), React.createElement("stop", {
        offset: "75%",
        stopColor: g1
    }), React.createElement("stop", {
        offset: "100%",
        stopColor: g3
    })), React.createElement("radialGradient", {
        id: "pG",
        cx: "50%",
        cy: "50%",
        r: "50%"
    }, React.createElement("stop", {
        offset: "0%",
        stopColor: g2,
        stopOpacity: ".55"
    }), React.createElement("stop", {
        offset: "100%",
        stopColor: g1,
        stopOpacity: "0"
    }))), React.createElement("path", {
        className: "a-draw",
        d: "M22 296V120A108 108 0 0 1 238 120V296Z",
        stroke: "url(#gL)",
        strokeWidth: ".9",
        fill: fl
    }), React.createElement("path", {
        className: "a-draw",
        d: "M26 292V120A104 104 0 0 1 234 120V292Z",
        stroke: "url(#gL)",
        strokeWidth: ".4",
        opacity: ".8"
    }), React.createElement("g", {
        className: "a-spin",
        style: {
            transformOrigin: "130px 118px"
        }
    }, React.createElement("circle", {
        cx: "130",
        cy: "118",
        r: "82",
        stroke: "url(#gL)",
        strokeWidth: ".75"
    }), React.createElement("circle", {
        cx: "130",
        cy: "118",
        r: "74",
        stroke: g1,
        strokeWidth: "1.8",
        strokeDasharray: ".8 3.2",
        opacity: ".6"
    }), React.createElement("circle", {
        cx: "130",
        cy: "118",
        r: "68",
        stroke: "url(#gL)",
        strokeWidth: ".4"
    }), Array.from({
        length: 36
    }).map(((_, i) => React.createElement("line", {
        key: i,
        x1: "130",
        y1: i % 3 === 0 ? 36 : 41,
        x2: "130",
        y2: "48",
        stroke: g2,
        strokeWidth: i % 3 === 0 ? ".6" : ".3",
        opacity: ".6",
        transform: `rotate(${i * 10} 130 118)`
    })))), React.createElement("g", {
        className: "a-rspin",
        style: {
            transformOrigin: "130px 118px"
        }
    }, [ 0, 22.5, 45, 67.5 ].map((d => React.createElement("polygon", {
        key: d,
        points: "130,64 141,107 184,118 141,129 130,172 119,129 76,118 119,107",
        stroke: "url(#gL)",
        strokeWidth: ".4",
        opacity: ".55",
        transform: `rotate(${d} 130 118)`
    })))), React.createElement("g", {
        className: "a-bloom",
        stroke: "url(#gL)"
    }, React.createElement("path", {
        d: "M130 78C115 94 115 112 130 124C145 112 145 94 130 78ZM130 124C112 114 98 100 106 86C118 90 126 104 130 124ZM130 124C148 114 162 100 154 86C142 90 134 104 130 124Z",
        fill: fl,
        strokeWidth: ".7"
    }), React.createElement("circle", {
        cx: "130",
        cy: "102",
        r: "1.8",
        fill: g2
    })), React.createElement("g", {
        className: "a-draw",
        stroke: "url(#gL)",
        strokeLinecap: "round",
        strokeLinejoin: "round"
    }, React.createElement("path", {
        d: "M96 192C104 212 156 212 164 192",
        strokeWidth: ".85",
        fill: fl
    }), React.createElement("path", {
        d: "M102 195C109 208 151 208 158 195",
        strokeWidth: ".35",
        opacity: ".65"
    }), React.createElement("ellipse", {
        cx: "130",
        cy: "192",
        rx: "34",
        ry: "4.5",
        fill: "url(#pG)",
        strokeWidth: ".45"
    }), React.createElement("polygon", {
        points: "130,207 135,214 130,221 125,214",
        fill: fl,
        strokeWidth: ".7"
    }), React.createElement("circle", {
        cx: "130",
        cy: "214",
        r: "1.5",
        fill: g2
    }), React.createElement("line", {
        x1: "130",
        y1: "221",
        x2: "130",
        y2: "278",
        strokeWidth: ".8"
    }), React.createElement("line", {
        x1: "127",
        y1: "225",
        x2: "127",
        y2: "274",
        strokeWidth: ".3",
        opacity: ".5"
    }), React.createElement("line", {
        x1: "133",
        y1: "225",
        x2: "133",
        y2: "274",
        strokeWidth: ".3",
        opacity: ".5"
    }), React.createElement("circle", {
        cx: "130",
        cy: "246",
        r: "16",
        strokeWidth: ".45",
        strokeDasharray: "1.5 2"
    }), React.createElement("polygon", {
        points: "130,228 134,242 148,246 134,250 130,264 126,250 112,246 126,242",
        fill: fl,
        strokeWidth: ".6"
    }), React.createElement("circle", {
        cx: "130",
        cy: "246",
        r: "2",
        fill: g2
    }), React.createElement("path", {
        d: "M130 264C108 264 84 250 74 228C88 230 104 240 112 246M130 264C152 264 176 250 186 228C172 230 156 240 148 246",
        fill: fl,
        strokeWidth: ".7"
    }), React.createElement("path", {
        d: "M130 250C110 246 92 232 86 212C98 218 110 230 118 240M130 250C150 246 168 232 174 212C162 218 150 230 142 240",
        fill: fl,
        strokeWidth: ".55"
    }), React.createElement("path", {
        d: "M96 278C110 268 150 268 164 278Z",
        fill: fl,
        strokeWidth: ".75"
    }), React.createElement("line", {
        x1: "76",
        y1: "282",
        x2: "184",
        y2: "282",
        strokeWidth: ".65"
    }), React.createElement("polygon", {
        points: "130,278 133,282 130,286 127,282",
        fill: g2
    })), React.createElement("line", {
        x1: "130",
        y1: "126",
        x2: "130",
        y2: "192",
        stroke: "url(#gL)",
        strokeWidth: ".25",
        strokeDasharray: "1 2.5",
        opacity: ".45"
    }), React.createElement("path", {
        className: "a-swell",
        d: "M127.5 124Q130 129.5 132.5 124Z",
        fill: "url(#dG)",
        stroke: g2,
        strokeWidth: ".35"
    }), React.createElement("g", {
        className: "a-sat"
    }, React.createElement("circle", {
        cx: "130",
        cy: "126",
        r: "1.1",
        fill: g2
    }), React.createElement("circle", {
        cx: "129.6",
        cy: "125.6",
        r: ".35",
        fill: "#FFF"
    })), React.createElement("g", {
        className: "a-drop"
    }, React.createElement("path", {
        d: "M130 121C130 121 124.8 129.2 124.8 133A5.2 5.2 0 1 0 135.2 133C135.2 129.2 130 121 130 121Z",
        fill: "url(#dG)",
        stroke: g2,
        strokeWidth: ".55"
    }), React.createElement("path", {
        d: "M128.2 126.5C126.6 129.2 126.3 132 127.2 134.5",
        stroke: "#FFF",
        strokeWidth: ".65",
        strokeLinecap: "round"
    }), React.createElement("circle", {
        cx: "131.8",
        cy: "135.2",
        r: ".65",
        fill: "#FFF"
    })), React.createElement("g", {
        className: "a-splash",
        stroke: g2,
        fill: g2
    }, React.createElement("circle", {
        cx: "130",
        cy: "188",
        r: "1.15"
    }), React.createElement("circle", {
        cx: "122",
        cy: "190",
        r: ".75"
    }), React.createElement("circle", {
        cx: "138",
        cy: "190",
        r: ".75"
    })), React.createElement("ellipse", {
        cx: "130",
        cy: "192",
        rx: "22",
        ry: "3.8",
        stroke: g2,
        strokeWidth: ".55",
        className: "a-rip1"
    }), React.createElement("ellipse", {
        cx: "130",
        cy: "192",
        rx: "15",
        ry: "2.6",
        stroke: g1,
        strokeWidth: ".4",
        className: "a-rip2"
    }), React.createElement("ellipse", {
        cx: "130",
        cy: "192",
        rx: "8",
        ry: "1.4",
        stroke: g2,
        strokeWidth: ".3",
        className: "a-rip3"
    }))), React.createElement("div", {
        className: "space-y-4 w-full text-center mt-2 px-2"
    }, React.createElement("p", {
        key: step,
        className: `text-[15px] tracking-[0.16em] a-fade ${lt ? "text-stone-800 font-medium" : "gold-txt"}`
    }, step === "prepare" && "\u9589\u4e0a\u96d9\u773c\uff0c\u51dd\u795e\u975c\u6c23...", step === "inhale" && "\u6df1\u5438\u4e00\u53e3\u6c23\uff0c\u611f\u53d7\u690d\u7269\u7cbe\u8403\u7de9\u7de9\u51dd\u805a...", step === "exhale" && "\u7de9\u7de9\u5410\u6c23\uff0c\u8b93\u9999\u6c23\u5728\u8166\u6d77\u4e2d\u6e05\u6f88\u7dbb\u653e..."), React.createElement("div", {
        className: `w-48 h-[1px] mx-auto rounded-full overflow-hidden ${lt ? "bg-amber-900/15" : "bg-amber-500/15"}`
    }, React.createElement("div", {
        className: `h-full a-prog ${lt ? "bg-amber-700" : "bg-amber-300"}`
    })), React.createElement("p", {
        className: `text-[9px] font-display tracking-[0.42em] uppercase ${lt ? "text-amber-900/50" : "text-amber-400/55"}`
    }, "Sacred Botanical Distillation")));
};

const Medallion = ({cat: cat, lt: lt}) => {
    const P = {
        citrus: {
            p: lt ? "#B45309" : "#FBBF24",
            s: lt ? "#D97706" : "#FEF08A",
            f: "rgba(251,191,36,.11)"
        },
        herb: {
            p: lt ? "#047857" : "#34D399",
            s: lt ? "#10B981" : "#A7F3D0",
            f: "rgba(16,185,129,.11)"
        },
        flower: {
            p: lt ? "#BE123C" : "#FB7185",
            s: lt ? "#F43F5E" : "#FECDD3",
            f: "rgba(244,63,94,.11)"
        },
        wood: {
            p: lt ? "#92400E" : "#F59E0B",
            s: lt ? "#B45309" : "#FDE68A",
            f: "rgba(217,119,6,.11)"
        }
    }[cat];
    return React.createElement("div", {
        className: "relative w-[220px] h-[220px] shrink-0 mx-auto my-1 flex items-center justify-center select-none"
    }, React.createElement("svg", {
        viewBox: "0 0 220 220",
        fill: "none",
        className: "w-full h-full overflow-visible"
    }, React.createElement("defs", null, React.createElement("linearGradient", {
        id: `g-${cat}`,
        x1: "0",
        y1: "0",
        x2: "1",
        y2: "1"
    }, React.createElement("stop", {
        offset: "0%",
        stopColor: P.s
    }), React.createElement("stop", {
        offset: "50%",
        stopColor: P.p
    }), React.createElement("stop", {
        offset: "100%",
        stopColor: P.s
    }))), React.createElement("g", {
        className: "a-spin",
        style: {
            transformOrigin: "110px 115px"
        }
    }, React.createElement("circle", {
        cx: "110",
        cy: "115",
        r: "84",
        stroke: `url(#g-${cat})`,
        strokeWidth: ".8"
    }), React.createElement("circle", {
        cx: "110",
        cy: "115",
        r: "76",
        stroke: P.p,
        strokeWidth: "2.2",
        strokeDasharray: "1 3.5",
        opacity: ".5"
    }), React.createElement("circle", {
        cx: "110",
        cy: "115",
        r: "70",
        stroke: `url(#g-${cat})`,
        strokeWidth: ".45"
    }), Array.from({
        length: 36
    }).map(((_, i) => React.createElement("line", {
        key: i,
        x1: "110",
        y1: i % 3 === 0 ? 31 : 35,
        x2: "110",
        y2: "42",
        stroke: P.p,
        strokeWidth: i % 3 === 0 ? ".6" : ".3",
        opacity: ".6",
        transform: `rotate(${i * 10} 110 115)`
    })))), React.createElement("g", {
        className: "a-rspin",
        style: {
            transformOrigin: "110px 115px"
        }
    }, React.createElement("circle", {
        cx: "110",
        cy: "115",
        r: "56",
        stroke: P.p,
        strokeWidth: ".4",
        opacity: ".5"
    }), React.createElement("polygon", {
        points: "110,54 123,97 166,115 123,133 110,176 97,133 54,115 97,97",
        stroke: P.p,
        strokeWidth: ".45",
        fill: P.f,
        opacity: ".5"
    }), React.createElement("polygon", {
        points: "110,54 123,97 166,115 123,133 110,176 97,133 54,115 97,97",
        stroke: P.p,
        strokeWidth: ".35",
        opacity: ".35",
        transform: "rotate(45 110 115)"
    })), React.createElement("g", {
        stroke: `url(#g-${cat})`,
        strokeLinecap: "round",
        strokeLinejoin: "round"
    }, cat === "citrus" && React.createElement(React.Fragment, null, React.createElement("path", {
        d: "M64 166C64 120 88 94 110 66C132 94 156 120 156 166",
        strokeWidth: ".85"
    }), React.createElement("line", {
        x1: "110",
        y1: "66",
        x2: "110",
        y2: "158",
        strokeWidth: ".65"
    }), React.createElement("circle", {
        cx: "110",
        cy: "122",
        r: "24",
        fill: P.f,
        strokeWidth: ".95"
    }), React.createElement("circle", {
        cx: "110",
        cy: "122",
        r: "18",
        strokeWidth: ".4",
        strokeDasharray: "1.5 1.5"
    }), [ 0, 45, 90, 135, 180, 225, 270, 315 ].map((d => React.createElement("path", {
        key: d,
        d: "M110 122L105 106Q110 103 115 106Z",
        strokeWidth: ".4",
        fill: P.f,
        transform: `rotate(${d} 110 122)`
    }))), React.createElement("path", {
        d: "M110 94C88 84 70 96 74 112C86 112 102 104 110 94ZM110 94C132 84 150 96 146 112C134 112 118 104 110 94Z",
        fill: P.f,
        strokeWidth: ".8"
    }), React.createElement("circle", {
        cx: "110",
        cy: "64",
        r: "2.5",
        fill: P.s
    })), cat === "herb" && React.createElement(React.Fragment, null, React.createElement("line", {
        x1: "110",
        y1: "174",
        x2: "110",
        y2: "50",
        strokeWidth: ".9"
    }), React.createElement("path", {
        d: "M110 146C84 142 64 124 70 106C86 112 104 128 110 146ZM110 146C136 142 156 124 150 106C134 112 116 128 110 146ZM110 118C86 110 72 90 80 74C94 82 106 100 110 118ZM110 118C134 110 148 90 140 74C126 82 114 100 110 118ZM110 90C94 82 88 66 96 56C104 64 108 76 110 90ZM110 90C126 82 132 66 124 56C116 64 112 76 110 90Z",
        fill: P.f,
        strokeWidth: ".8"
    }), React.createElement("path", {
        d: "M110 56Q116 42 110 32Q104 42 110 56Z",
        fill: P.f,
        strokeWidth: ".75"
    })), cat === "flower" && React.createElement(React.Fragment, null, React.createElement("path", {
        d: "M92 174C96 148 110 138 110 114M128 174C124 148 110 138 110 114",
        strokeWidth: ".85"
    }), React.createElement("path", {
        d: "M110 60C86 60 68 80 74 106C80 124 96 132 110 132C124 132 140 124 146 106C152 80 134 60 110 60Z",
        fill: P.f,
        strokeWidth: ".9"
    }), React.createElement("path", {
        d: "M110 70C92 74 82 94 90 112C96 122 110 126 110 126M110 70C128 74 138 94 130 112C124 122 110 126 110 126",
        strokeWidth: ".75"
    }), React.createElement("path", {
        d: "M90 88C100 78 120 78 130 88C124 106 96 106 90 88Z",
        fill: P.f,
        strokeWidth: ".7"
    }), React.createElement("circle", {
        cx: "110",
        cy: "94",
        r: "2.5",
        fill: P.s
    })), cat === "wood" && React.createElement(React.Fragment, null, React.createElement("path", {
        d: "M76 170C92 158 103 138 104 108C104 82 86 66 70 62M144 170C128 158 117 138 116 108C116 82 134 66 150 62",
        strokeWidth: ".9"
    }), React.createElement("line", {
        x1: "110",
        y1: "92",
        x2: "110",
        y2: "174",
        strokeWidth: ".65"
    }), React.createElement("polygon", {
        points: "110,44 123,68 110,92 97,68",
        fill: P.f,
        strokeWidth: ".9"
    }), React.createElement("polygon", {
        points: "110,50 118,68 110,86 102,68",
        strokeWidth: ".45"
    }), React.createElement("circle", {
        cx: "110",
        cy: "68",
        r: "1.8",
        fill: P.s
    }))), React.createElement("path", {
        className: "a-tw1",
        fill: P.s,
        d: "M72 44L73.2 48.2L77.5 49.5L73.2 50.8L72 55L70.8 50.8L66.5 49.5L70.8 48.2Z"
    }), React.createElement("path", {
        className: "a-tw2",
        fill: P.s,
        d: "M148 44L149.2 48.2L153.5 49.5L149.2 50.8L148 55L146.8 50.8L142.5 49.5L146.8 48.2Z"
    })));
};

const randomIndex = length => {
    const values = new Uint32Array(1);
    const limit = 0x100000000 - (0x100000000 % length);
    do { crypto.getRandomValues(values); } while (values[0] >= limit);
    return values[0] % length;
};

const FREE_DRAW_KEY = "waven_free_draw_days";
const FREE_DRAW_MONTHLY_LIMIT = 3;
const taipeiDate = new Intl.DateTimeFormat("sv-SE", {
    timeZone: "Asia/Taipei", year: "numeric", month: "2-digit", day: "2-digit"
});

function freeDrawQuota(now = new Date(), claim = false) {
    const today = taipeiDate.format(now);
    const month = today.slice(0, 7);
    try {
        const dates = JSON.parse(localStorage.getItem(FREE_DRAW_KEY) ?? "[]");
        const days = [...new Set(dates.filter(date => /^\d{4}-\d{2}-\d{2}$/.test(date) && date.startsWith(month)))];
        const usedToday = days.includes(today);
        const remaining = Math.max(0, FREE_DRAW_MONTHLY_LIMIT - days.length);
        if (claim && !usedToday && remaining > 0) {
            localStorage.setItem(FREE_DRAW_KEY, JSON.stringify([...days, today]));
            return { usedToday: true, remaining: remaining - 1, claimed: true };
        }
        return { usedToday, remaining };
    } catch {
        return { unavailable: true };
    }
}

function App() {
    const [cards, setCards] = useState([]), [cur, setCur] = useState(null), [draw, setDraw] = useState(false);
    const [step, setStep] = useState(""), [lt, setLt] = useState(false);
    const [hist, setHist] = useState([]), [openH, setOpenH] = useState(false), [cp, setCp] = useState(false);
    const [quota, setQuota] = useState(() => freeDrawQuota());
    const canDraw = !quota.unavailable && !quota.usedToday && quota.remaining > 0;
    const startingDraw = useRef(false);
    const tRef = useRef([]);
    const clr = () => {
        tRef.current.forEach(clearTimeout);
        tRef.current = [];
    };
    const init = () => {
        clr();
        const a = [ ..._PAYLOAD ];
        for (let i = a.length - 1; i > 0; i--) {
            const j = randomIndex(i + 1);
            [a[i], a[j]] = [ a[j], a[i] ];
        }
        setCards(a.slice(0, 3));
        setCur(null);
        setDraw(false);
        setStep("");
        setCp(false);
    };
    useEffect((() => {
        init();
        try {
            const s = localStorage.getItem("waven_h");
            if (s) {
                const records = JSON.parse(s);
                if (Array.isArray(records)) setHist(records.flatMap(record => {
                    const card = CARDS_BY_ID.get(record?.id);
                    return card ? [{ ...card, rid: record.rid, drawTime: record.drawTime }] : [];
                }));
            }
        } catch (e) {}
        const refreshQuota = () => setQuota(freeDrawQuota());
        const refreshTimer = setInterval(refreshQuota, 1000 * 60);
        window.addEventListener("storage", refreshQuota);
        window.addEventListener("focus", refreshQuota);
        return () => {
            clearInterval(refreshTimer);
            window.removeEventListener("storage", refreshQuota);
            window.removeEventListener("focus", refreshQuota);
            clr();
        };
    }), []);
    const pick = async i => {
        if (startingDraw.current || draw || !cards[i]) return;
        startingDraw.current = true;
        let result;
        try {
            const claim = () => freeDrawQuota(new Date(), true);
            result = navigator.locks ? await navigator.locks.request(FREE_DRAW_KEY, claim) : claim();
        } catch {
            result = { unavailable: true };
        } finally {
            startingDraw.current = false;
        }
        setQuota(result);
        if (!result.claimed) return;
        clr();
        setDraw(true);
        setCur(null);
        setCp(false);
        const sel = cards[i];
        setStep("prepare");
        tRef.current.push(setTimeout((() => setStep("inhale")), 1150), setTimeout((() => setStep("exhale")), 2350), setTimeout((() => {
            setCur(sel);
            setDraw(false);
            setStep("");
            const d = new Date, ts = `${d.getMonth() + 1}/${d.getDate()} ${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;
            setHist((p => {
                const u = [ {
                    ...sel,
                    drawTime: ts,
                    rid: Date.now()
                }, ...p ].slice(0, 15);
                try {
                    localStorage.setItem("waven_h", JSON.stringify(u));
                } catch (e) {}
                return u;
            }));
        }), 3600));
    };
    const copy = () => {
        if (!cur) return;
        const txt = [
            "【WAVEN 植物香氣指引】",
            cur.name + " (" + cur.enName + ")",
            "",
            cur.message,
            "",
            "給自己的提問",
            REFLECTION_QUESTIONS[cur.category],
            "",
            "—— Follow your inner light · WAVEN"
        ].join("\n");
        const ok = () => {
            setCp(true);
            tRef.current.push(setTimeout((() => setCp(false)), 2500));
        };
        if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(txt).then(ok); else {
            const ta = document.createElement("textarea");
            ta.value = txt;
            document.body.appendChild(ta);
            ta.select();
            document.execCommand("copy");
            document.body.removeChild(ta);
            ok();
        }
    };
    return React.createElement("div", {
        className: `min-h-[100dvh] font-serif flex flex-col items-center justify-between py-6 px-3.5 relative overflow-x-hidden transition-colors duration-1000 ${lt ? "bg-[#F3ECE0] text-stone-800" : "bg-[#070503] text-amber-50"}`
    }, React.createElement("div", {
        className: `fixed inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] opacity-95 pointer-events-none ${lt ? "from-[#FFFDF9] via-[#F3ECE0] to-[#E2D6C1]" : "from-[#22160a] via-[#090604] to-[#030201]"}`
    }), React.createElement("div", {
        className: "fixed inset-0 bg-noise opacity-5 pointer-events-none"
    }), React.createElement("div", {
        className: "w-full max-w-[420px] mx-auto flex flex-col flex-1 justify-between z-10"
    }, React.createElement("nav", {className: "mb-3", "aria-label": "\u9801\u9762\u5c0e\u89bd"}, React.createElement("a", {
        href: "./index.html",
        className: `inline-flex items-center min-h-[44px] px-4 py-2 rounded-full border text-sm tracking-widest ${lt ? "border-amber-800/30 text-stone-800 hover:bg-amber-50" : "border-amber-500/35 text-amber-200 hover:bg-amber-900/30"}`
    }, "\u2190 \u56de\u5230\u9996\u9801")), React.createElement("header", {
        className: "w-full flex justify-between items-center mb-6 shrink-0"
    }, React.createElement("button", {
        onClick: () => setLt(!lt),
        className: `px-3.5 py-2 rounded-full border flex items-center gap-1.5 text-xs tracking-widest ${lt ? "bg-[#FAF6EE]/90 border-amber-800/30 text-stone-700" : "bg-[#150f09]/90 border-amber-500/30 text-amber-200/85"}`
    }, React.createElement(Icon, {
        d: lt ? React.createElement("path", {
            d: "M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"
        }) : React.createElement(React.Fragment, null, React.createElement("circle", {
            cx: "12",
            cy: "12",
            r: "4"
        }), React.createElement("path", {
            d: "M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"
        })),
        c: "w-3.5 h-3.5"
    }), React.createElement("span", null, lt ? "\u5fae\u5149\u591c\u91d1" : "\u6668\u5149\u4e9e\u9ebb")), React.createElement("div", {
        className: "flex flex-col items-center"
    }, React.createElement("div", {
        className: `text-2xl font-display tracking-[0.28em] font-bold ${lt ? "text-stone-800" : "gold-txt"}`
    }, "WAVEN"), React.createElement("span", {
        className: `text-[9px] font-italicSerif italic tracking-[0.35em] ${lt ? "text-amber-900/60" : "text-amber-400/60"}`
    }, "Botanical Oracle")), React.createElement("button", {
        onClick: () => setOpenH(true),
        className: `px-3.5 py-2 rounded-full border flex items-center gap-1.5 text-xs tracking-widest relative ${lt ? "bg-[#FAF6EE]/90 border-amber-800/30 text-stone-700" : "bg-[#150f09]/90 border-amber-500/30 text-amber-200/85"}`
    }, React.createElement(Icon, {
        d: React.createElement(React.Fragment, null, React.createElement("path", {
            d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"
        }), React.createElement("path", {
            d: "M3 3v5h5M12 7v5l4 2"
        })),
        c: "w-3.5 h-3.5"
    }), React.createElement("span", null, "\u9999\u7c64\u7c3f"))), React.createElement("main", {
        className: "w-full flex-1 flex flex-col items-center justify-center my-auto"
    }, !cur && !draw && React.createElement("div", {
        className: "text-center space-y-6 a-fade w-full py-2"
    }, React.createElement("div", {
        className: "space-y-2"
    }, React.createElement("p", {
        className: `text-[10px] font-display tracking-[0.38em] uppercase ${lt ? "text-amber-800/70" : "text-amber-400/70"}`
    }, "Sacred Botanical Reading"), React.createElement("h1", {
        className: "text-2xl tracking-[0.2em] font-normal"
    }, "\u4eca\u65e5\u690d\u7269\u9999\u6c23\u6307\u5f15"), React.createElement(Divider, {
        c: `w-56 h-5 mx-auto ${lt ? "text-amber-800/55" : "text-amber-400/65"}`
    })), React.createElement("p", {
        className: "text-xs leading-relaxed opacity-80",
        role: "status"
    }, "每日免費 1 次，每月最多免費 3 次（台灣時間）",
    !quota.unavailable && React.createElement(React.Fragment, null, React.createElement("br"),
        "本月剩餘 ", quota.remaining, " 次免費抽牌")),
    !canDraw && React.createElement("div", {
        className: "rounded-2xl border border-amber-500/30 px-5 py-4 text-sm leading-loose"
    }, quota.unavailable ? "目前無法讀取或儲存抽牌額度，請確認瀏覽器允許此網站儲存資料。"
        : quota.remaining === 0 ? "本月免費額度已用完，下個月 1 日恢復免費抽牌。"
        : "今天的免費額度已用完，明天可再免費抽牌。"),
    canDraw && React.createElement("p", {
        className: `poetic text-[13.5px] ${lt ? "text-stone-600" : "text-amber-100/75"}`
    }, "\u8acb\u9589\u4e0a\u96d9\u773c\uff0c\u505a\u4e09\u6b21\u6df1\u9577\u800c\u7de9\u6162\u7684\u547c\u5438\n\u60f3\u50cf\u8d70\u9032\u7030\u6f2b\u82ac\u82b3\u7684\u82b1\u623f\uff0c\u6191\u76f4\u89ba\u8f15\u89f8\u4e00\u5f35\u756b\u724c"), canDraw && React.createElement("div", {
        className: "grid grid-cols-3 gap-3.5 pt-3 pb-4 px-1 w-full"
    }, [ "sun", "moon", "star" ].map(((t, i) => React.createElement("button", {
        key: t,
        onClick: () => pick(i),
        className: `group relative w-full aspect-[3/5] rounded-t-[2.4rem] rounded-b-xl border transition-all duration-700 flex items-center justify-center p-2 overflow-hidden ${i === 0 ? "-rotate-2 translate-y-1.5" : i === 2 ? "rotate-2 translate-y-1.5" : ""} hover:rotate-0 hover:-translate-y-2.5 ${lt ? "bg-gradient-to-b from-[#FFFDF9] via-[#F7EFE0] to-[#E8DAC2] border-amber-800/35 shadow-lg" : "bg-gradient-to-b from-[#1c1308] via-[#110b05] to-[#080503] border-amber-500/35 shadow-2xl"}`
    }, React.createElement("div", {
        className: "absolute inset-0 bg-noise opacity-15 pointer-events-none"
    }), React.createElement("div", {
        className: "absolute inset-0 sweep pointer-events-none"
    }), React.createElement(CardBack, {
        type: t,
        c: `w-full h-full transition-transform duration-700 group-hover:scale-105 ${lt ? "text-amber-800/80" : "text-amber-400/85"}`
    }))))), React.createElement("div", {
        className: "pt-4 border-t border-amber-500/15 w-full flex justify-center"
    }, React.createElement("a", {
        href: LINE_URL,
        target: "_blank",
        rel: "noopener noreferrer",
        className: `inline-flex items-center gap-2 py-1.5 px-4 text-xs tracking-[0.16em] ${lt ? "text-stone-600 hover:text-amber-900" : "text-amber-200/75 hover:text-amber-100"}`
    }, React.createElement(Icon, {
        d: React.createElement("path", {
            d: "M7.9 20A9 9 0 1 0 4 16.1L2 22Z"
        }),
        c: "w-3.5 h-3.5"
    }), React.createElement("span", null, "加入 WAVEN 官方 LINE")))), draw && React.createElement(Distiller, {
        step: step,
        lt: lt
    }), cur && React.createElement("div", {
        className: "w-full a-reveal space-y-5 pb-8 relative"
    }, React.createElement("p", {
        className: `text-xs italic tracking-[0.14em] flex items-center justify-center gap-1.5 ${lt ? "text-amber-900/80" : "text-amber-300/85"}`
    }, React.createElement("span", null, "\u2726 ", META[cur.category].h)), React.createElement("div", {
        className: `relative rounded-t-[3.5rem] rounded-b-3xl overflow-hidden border p-3 backdrop-blur-xl bg-gradient-to-b ${lt ? META[cur.category].lt : META[cur.category].dk}`
    }, React.createElement("div", {
        className: "absolute inset-0 bg-noise opacity-15 pointer-events-none"
    }), React.createElement("div", {
        className: `relative z-10 rounded-t-[2.8rem] rounded-b-2xl border px-4 py-6 ${lt ? "border-amber-800/30 bg-white/55" : "border-amber-400/30 bg-[#090603]/55"}`
    }, React.createElement(Corner, {
        c: `w-10 h-10 absolute top-3 left-3 ${lt ? "text-amber-800/60" : "text-amber-400/65"}`
    }), React.createElement(Corner, {
        c: `w-10 h-10 absolute top-3 right-3 rotate-90 ${lt ? "text-amber-800/60" : "text-amber-400/65"}`
    }), React.createElement(Corner, {
        c: `w-10 h-10 absolute bottom-3 left-3 -rotate-90 ${lt ? "text-amber-800/60" : "text-amber-400/65"}`
    }), React.createElement(Corner, {
        c: `w-10 h-10 absolute bottom-3 right-3 rotate-180 ${lt ? "text-amber-800/60" : "text-amber-400/65"}`
    }), React.createElement("div", {
        className: `text-center pb-5 border-b ${lt ? "border-amber-800/15" : "border-amber-500/15"}`
    }, React.createElement("span", {
        className: `text-[10px] font-display tracking-[0.22em] uppercase px-3.5 py-0.5 rounded-full border ${lt ? "bg-[#FAF3E3] border-amber-800/25 text-amber-950" : "bg-[#1a1208] border-amber-400/30 text-amber-200"}`
    }, "NO. ", String(cur.id).padStart(2, "0"), " \xb7 ", META[cur.category].t), React.createElement(Medallion, {
        cat: cur.category,
        lt: lt
    }), React.createElement("h2", {
        className: `text-3xl tracking-[0.2em] font-medium mt-1 ${lt ? "text-stone-800" : "gold-txt"}`
    }, cur.name), React.createElement("p", {
        className: `text-xs font-italicSerif italic tracking-[0.24em] mt-1 ${lt ? "text-stone-500" : "text-amber-200/75"}`
    }, cur.enName), React.createElement("p", {
        className: `text-[11px] mt-1.5 tracking-[0.12em] ${lt ? "text-amber-900/75" : "text-amber-400/75"}`
    }, "\u2726 ", META[cur.category].n, " \u2726")), React.createElement("div", {
        className: "py-6 space-y-6 text-center"
    }, React.createElement("div", {
        className: "space-y-3.5"
    }, React.createElement("div", {
        className: `text-xs tracking-[0.26em] ${lt ? "text-amber-900 font-medium" : "text-amber-300"}`
    }, "今日訊息"), React.createElement("p", {
        className: "poetic text-[14.5px]"
    }, cur.message)), React.createElement(Divider, {
        c: "w-56 h-5 mx-auto opacity-50"
    }), React.createElement("div", {
        className: "space-y-2"
    }, React.createElement("h3", {
        className: "text-xs tracking-widest opacity-80"
    }, "給自己的提問"), React.createElement("p", {
        className: "text-sm leading-relaxed"
    }, REFLECTION_QUESTIONS[cur.category]))), React.createElement("div", {
        className: `pt-4 border-t text-center text-[9px] font-display tracking-[0.38em] uppercase ${lt ? "border-amber-800/15 text-stone-400" : "border-amber-500/15 text-amber-500/40"}`
    }, "Waven Botanical Oracle"))), React.createElement("section", {
        className: "rounded-2xl border border-amber-500/30 p-5 space-y-3"
    }, React.createElement("h3", {
        className: "text-base tracking-wider"
    }, "這張牌的完整香氣指引"), React.createElement("p", {
        className: "text-sm leading-relaxed opacity-80"
    }, "完整版規劃收錄完整牌義、書寫提問與 3 分鐘香氣練習。"), React.createElement("a", {
        href: LINE_URL,
        target: "_blank",
        rel: "noopener noreferrer",
        className: "inline-flex items-center min-h-[44px] rounded-full border border-current px-4 text-xs tracking-wider"
    }, "加入官方 LINE，收到完整版開放通知")), React.createElement("div", {
        className: "grid grid-cols-2 gap-3 pt-1"
    }, React.createElement("button", {
        onClick: copy,
        className: `flex items-center justify-center gap-2 py-3 px-4 rounded-full border text-xs tracking-[0.15em] ${lt ? "bg-[#FAF6EE] border-amber-800/30 text-stone-800" : "bg-[#150f09] border-amber-500/35 text-amber-200"}`
    }, React.createElement("span", null, cp ? "\u5df2\u6536\u5165\u526a\u8cbc\u7c3f" : "\u73cd\u85cf\u4eca\u65e5\u9999\u7c64")), React.createElement("button", {
        onClick: init,
        className: `flex items-center justify-center gap-2 py-3 px-4 rounded-full border text-xs tracking-[0.15em] ${lt ? "bg-stone-800 border-stone-800 text-stone-50" : "bg-amber-900/30 border-amber-400/45 text-amber-100"}`
    }, React.createElement("span", null, "返回抽牌頁"))), React.createElement("a", {
        href: "./index.html",
        className: `flex items-center justify-center min-h-[44px] py-3 px-5 rounded-full border text-xs tracking-[0.15em] transition-colors ${lt ? "border-amber-800/30 text-stone-800 hover:bg-amber-50" : "border-amber-500/35 text-amber-200 hover:bg-amber-900/30"}`
    }, "\u2190 \u56de\u5230\u9996\u9801")))), openH && React.createElement("div", {
        className: "fixed inset-0 z-50 flex justify-end bg-black/65 backdrop-blur-sm a-fade"
    }, React.createElement("div", {
        className: `w-full max-w-[360px] h-full p-6 flex flex-col justify-between overflow-y-auto border-l ${lt ? "bg-[#FAF6EE] border-stone-300 text-stone-800" : "bg-[#0d0906] border-amber-500/25 text-amber-50"}`
    }, React.createElement("div", {
        className: "space-y-5"
    }, React.createElement("div", {
        className: "flex items-center justify-between pb-4 border-b border-amber-500/20"
    }, React.createElement("span", {
        className: "tracking-[0.2em] text-base"
    }, "\u500b\u4eba\u9999\u7c64\u7c3f"), React.createElement("button", {
        onClick: () => setOpenH(false),
        className: "p-1.5"
    }, React.createElement(Icon, {
        d: React.createElement("path", {
            d: "M18 6 6 18M6 6l12 12"
        })
    }))), hist.length === 0 ? React.createElement("p", {
        className: "text-center py-12 text-xs tracking-widest opacity-50"
    }, "\u5c1a\u7121\u62bd\u724c\u7d00\u9304") : React.createElement("div", {
        className: "space-y-3"
    }, hist.map((it => React.createElement("button", {
        key: it.rid,
        onClick: () => {
            setCur(it);
            setOpenH(false);
        },
        className: `w-full text-left p-4 rounded-xl border flex items-center justify-between ${lt ? "bg-white border-stone-200" : "bg-[#16100a] border-amber-500/20"}`
    }, React.createElement("div", {
        className: "pr-2 truncate"
    }, React.createElement("div", {
        className: "font-medium"
    }, it.name, " ", React.createElement("span", {
        className: "text-[10px] italic opacity-50"
    }, it.enName)), React.createElement("p", {
        className: "text-xs mt-1 truncate opacity-65"
    }, it.message)), React.createElement("span", {
        className: "text-[10px] font-mono opacity-45 shrink-0"
    }, it.drawTime)))))), hist.length > 0 && React.createElement("button", {
        onClick: () => {
            setHist([]);
            try {
                localStorage.removeItem("waven_h");
            } catch (e) {}
        },
        className: "mt-6 w-full py-2.5 text-xs tracking-widest border border-amber-500/20 rounded-lg opacity-60 hover:opacity-100"
    }, "\u6e05\u7a7a\u672c\u6a5f\u9999\u7c64\u7d00\u9304"))));
}

ReactDOM.createRoot(document.getElementById("root")).render(React.createElement(App, null));
