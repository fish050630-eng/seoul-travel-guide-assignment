// Bilingual travel data for recommended Seoul destinations
const placesData = [
  {
    id: "myeongdong",
    nameKo: "명동",
    nameZh: "明洞",
    station: "4호선 명동역·2호선 을지로입구역｜4号线 明洞站·2号线 乙支路入口站",
    vibe: "쇼핑·환전·길거리 음식｜购物·换钱·街头小吃",
    introKo:
      "서울을 대표하는 쇼핑·관광 중심지입니다. 화장품 매장, 백화점, 브랜드 숍이 모여 있고 중국어 안내와 환전소가 많아 서울에 막 도착한 유학생도 편리하게 둘러볼 수 있습니다.",
    introZh:
      "首尔最具代表性的购物与观光商圈。聚集了美妆店、百货商场和各类品牌门店，中文标识与换钱所十分充足，刚到首尔的留学生也能轻松逛街。",
    foods: [
      {
        ko: "명동교자 칼국수·만두 — 진한 고기 육수의 칼국수와 마늘 풍미가 살아 있는 김치가 대표 메뉴입니다.",
        zh: "明洞饺子刀削面·蒸饺 — 浓郁肉汤刀削面搭配蒜香十足的泡菜，是当地经典老店美味。"
      },
      {
        ko: "명동 길거리 간식(어묵·떡볶이·계란빵) — 저녁 시간 노점에서 부담 없는 가격으로 가볍게 즐기기 좋습니다.",
        zh: "明洞街头小吃（鱼饼·辣炒年糕·鸡蛋面包）— 傍晚在摊位上就能以实惠价格轻松品尝。"
      },
      {
        ko: "치킨·부대찌개 — 친구들과 여럿이 방문해 나눠 먹기 좋은 메뉴가 골목마다 다양합니다.",
        zh: "韩式炸鸡·部队锅 — 巷弄里选择丰富，非常适合和同学朋友结伴聚餐分食。"
      }
    ],
    tips: [
      {
        ko: "중국대사관 앞 골목 환전소들은 공항보다 환율이 유리한 편이니 소액 환전 시 비교해 보세요.",
        zh: "中国大使馆前巷弄里的换钱所汇率通常优于机场，兑换现金时可以多比较几家。"
      },
      {
        ko: "길거리 노점은 현금만 받는 곳이 많으므로 천 원~만 원권 현금을 조금 챙기는 것이 좋습니다.",
        zh: "街头小吃摊大多只收现金，建议随身准备一些 1,000 至 10,000 韩元面额的纸币。"
      },
      {
        ko: "주말 오후와 저녁에는 매우 붐비므로 여유롭게 쇼핑하려면 평일 낮 방문을 추천합니다.",
        zh: "周末下午至晚上人流密集，想更从容地购物建议选择工作日白天前往。"
      }
    ]
  },
  {
    id: "hongdae",
    nameKo: "홍대",
    nameZh: "弘大",
    station: "2호선·공항철도 홍대입구역｜2号线·机场快线 弘大入口站",
    vibe: "대학가·버스킹·개성 있는 카페｜大学街·街头表演·特色咖啡店",
    introKo:
      "홍익대학교 주변을 중심으로 형성된 젊은 문화의 중심지입니다. 개성 있는 편집숍, 소품가게, 라이브 공연과 거리 버스킹이 활발해 유학생들이 가장 자주 찾는 핫플레이스입니다.",
    introZh:
      "以弘益大学周边为核心形成的年轻潮流文化区。这里汇聚了个性买手店、文创杂货店与街头路演，是留学生平时最常光顾的热门去处之一。",
    foods: [
      {
        ko: "가성비 삼겹살·무한리필 고기집 — 대학가 특성상 학생 예산에 맞춘 푸짐한 식당이 많습니다.",
        zh: "高性价比烤五花肉·自助烤肉 — 依托大学商圈，有很多适合学生预算的实惠烤肉店。"
      },
      {
        ko: "연남동 파스타·브런치·카페 — 홍대입구역 3번 출구 쪽 경의선숲길에서 조용하고 예쁜 카페를 찾기 좋습니다.",
        zh: "延南洞意面·早午餐·咖啡店 — 从弘大入口站 3 号口前往京义线林荫道，有很多安静有格调的咖啡馆。"
      },
      {
        ko: "마라탕·치맥 골목 — 늦은 밤까지 영업하는 식당이 많아 수업 후 모임 장소로 좋습니다.",
        zh: "麻辣烫·炸鸡啤酒一条街 — 营业至深夜的餐厅众多，适合下课后和朋友小聚。"
      }
    ],
    tips: [
      {
        ko: "버스킹 공연은 주로 금~일요일 저녁 홍대 걷고싶은거리 주변에서 열립니다.",
        zh: "街头路演多在周五至周日傍晚于弘大步行街周边举行，氛围非常热闹。"
      },
      {
        ko: "인기 카페와 식당은 웨이팅이 잦으니 네이버 지도 예약이나 웨이팅 앱을 확인해 보세요.",
        zh: "热门咖啡店和餐厅经常需要排队，建议提前在 Naver Map 查看是否支持线上预约或取号。"
      },
      {
        ko: "공항철도가 바로 연결되어 있어 인천공항 이동 전후에 짐 보관함을 이용하기도 편리합니다.",
        zh: "弘大入口站直连机场快线，往返仁川机场前后寄放行李与换乘都非常方便。"
      }
    ]
  },
  {
    id: "gyeongbokgung",
    nameKo: "경복궁",
    nameZh: "景福宫",
    station: "3호선 경복궁역·5호선 광화문역｜3号线 景福宫站·5号线 光化门站",
    vibe: "조선 궁궐·전통 문화·한복 체험｜朝鲜王宫·传统文化·韩服体验",
    introKo:
      "조선 시대를 대표하는 정궁으로 웅장한 근정전과 고즈넉한 경회루가 인상적입니다. 도심 빌딩과 전통 궁궐이 어우러진 풍경을 감상하며 한국의 역사를 가까이에서 느낄 수 있습니다.",
    introZh:
      "朝鲜王朝最具代表性的正宫，气势恢宏的勤政殿与宁静典雅的庆会楼令人印象深刻。现代都市楼宇与古建筑相映成趣，可近距离感受韩国历史风貌。",
    foods: [
      {
        ko: "토속촌 삼계탕 — 경복궁역 인근에서 가장 유명한 보양식으로 인삼과 대추 향이 진합니다.",
        zh: "土俗村参鸡汤 — 景福宫站附近颇具名气的滋补名店，汤头带有浓郁的人参和红枣香气。"
      },
      {
        ko: "통인시장 기름떡볶이 — 엽전 도시락 체험으로도 유명한 인근 전통시장 먹거리입니다.",
        zh: "通仁市场油炒年糕 — 附近传统市场的代表小吃，还可体验用铜钱兑换盒饭的特色玩法。"
      },
      {
        ko: "서촌 한식·전통 찻집 — 서촌 골목을 따라 정갈한 백반과 전통차를 즐길 수 있습니다.",
        zh: "西村韩式简餐·传统茶室 — 沿西村小巷漫步，能找到精致的韩式定食与传统茶馆。"
      }
    ],
    tips: [
      {
        ko: "매주 화요일은 정기 휴궁일이므로 방문 전 운영 일정을 반드시 확인하세요.",
        zh: "每周二为固定闭馆日，出发前请务必确认开放时间，以免跑空。"
      },
      {
        ko: "한복을 착용하면 무료 입장이 가능하며, 수문장 교대식은 오전 10시와 오후 2시에 진행됩니다.",
        zh: "身穿韩服可免费入宫；守门将换岗仪式通常在上午 10:00 与下午 14:00 举行。"
      },
      {
        ko: "궁 내부가 넓고 흙길이 많으니 편한 운동화를 신는 것이 좋습니다.",
        zh: "宫殿园区较大且石板土路较多，建议穿舒适好走的运动鞋。"
      }
    ]
  },
  {
    id: "bukchon",
    nameKo: "북촌한옥마을",
    nameZh: "北村韩屋村",
    station: "3호선 안국역｜3号线 安国站",
    vibe: "전통 한옥·골목 산책·사진 명소｜传统韩屋·巷弄漫步·拍照圣地",
    introKo:
      "경복궁과 창덕궁 사이에 자리한 전통 한옥 주거지입니다. 구불구불한 언덕 골목을 따라 기와지붕과 서울 시내 전망이 어우러져 차분한 산책 코스로 사랑받습니다.",
    introZh:
      "坐落于景福宫与昌德宫之间的传统韩屋居住区。沿着起伏的石板巷弄漫步，传统瓦檐与首尔城市天际线交织，是适合放慢脚步的散步路线。",
    foods: [
      {
        ko: "안국역 일대 한옥 베이커리·카페 — 한옥을 개조한 공간에서 소금빵과 스페셜티 커피를 즐길 수 있습니다.",
        zh: "安国站一带韩屋烘焙坊·咖啡馆 — 可在由韩屋改造的空间里品尝盐面包与手冲咖啡。"
      },
      {
        ko: "삼청동 수제비·칼국수 — 북촌 산책 후 따뜻하고 담백한 국물 요리로 식사하기 좋습니다.",
        zh: "三清洞面片汤·刀削面 — 逛完北村后，非常适合来一碗热腾腾、清淡暖胃的面食。"
      },
      {
        ko: "인사동 전통 떡·유자차 — 인근 인사동까지 걸어가 전통 간식을 맛보는 코스도 인기입니다.",
        zh: "仁寺洞传统年糕·柚子茶 — 步行即可串联仁寺洞，顺道品尝各式韩国传统茶点。"
      }
    ],
    tips: [
      {
        ko: "실제 주민이 거주하는 생활 공간이므로 골목에서는 큰 소리로 떠들지 않도록 주의하세요.",
        zh: "这里是居民实际居住的生活区，在巷弄内参观时请务必保持安静、避免喧哗。"
      },
      {
        ko: "지정된 관람 허용 시간(보통 10:00~17:00)을 지키고, 사유지 출입이나 창문 촬영은 삼가세요.",
        zh: "请遵守官方建议的参观时段（通常为 10:00–17:00），切勿擅入私人住宅或对准窗户拍照。"
      },
      {
        ko: "안국역 2번 출구에서 시작해 북촌로11길 언덕을 오른 뒤 삼청동으로 내려오면 동선이 깔끔합니다.",
        zh: "推荐从安国站 2 号口出发，走北村路 11 街上坡拍照，再顺路下坡前往三清洞，路线最顺畅。"
      }
    ]
  },
  {
    id: "hangang",
    nameKo: "한강공원",
    nameZh: "汉江公园",
    station: "5호선 여의나루역·2호선 뚝섬역｜5号线 汝矣渡口站·2号线 纛岛站",
    vibe: "야경·피크닉·한강 라면｜江边夜景·野餐·汉江拉面",
    introKo:
      "서울을 가로지르는 한강을 따라 조성된 도심 속 휴식 공간입니다. 특히 여의도 한강공원과 반포 한강공원은 유학생들이 학기 중 스트레스를 풀며 피크닉과 야경을 즐기기에 최고입니다.",
    introZh:
      "沿横贯首尔的汉江而建的城市休闲公园。其中汝矣岛汉江公园和盘浦汉江公园尤其受欢迎，是留学生课余野餐、骑行和欣赏夜景的绝佳去处。",
    foods: [
      {
        ko: "한강 편의점 즉석 라면 — 강변 편의점에서 전용 조리기로 끓여 먹는 라면은 필수 체험입니다.",
        zh: "汉江便利店现煮拉面 — 在江边便利店用自助煮面机煮一碗热拉面，是来汉江必体验的特色美食。"
      },
      {
        ko: "치킨 배달(배달존) — 공원 내 지정 배달 픽업 구역에서 치킨과 음료를 주문해 돗자리에서 즐깁니다.",
        zh: "江边外卖炸鸡（外卖自取区）— 可在公园指定外卖取餐区点一份炸鸡和饮料，铺上野餐垫享用。"
      },
      {
        ko: "푸드트럭 타코야끼·음료 — 주말 저녁이나 야시장 시즌에는 다양한 간편 먹거리도 열립니다.",
        zh: "餐车章鱼小丸子·特调饮品 — 周末夜晚或市集季期间，还能买到各类现场制作的街头小食。"
      }
    ],
    tips: [
      {
        ko: "여의나루역 2번 출구 근처에서 돗자리와 담요를 대여할 수 있어 빈손으로 가도 피크닉이 가능합니다.",
        zh: "汝矣渡口站 2 号口附近提供野餐垫和毛毯租赁，即使空手前往也能轻松野餐。"
      },
      {
        ko: "해가 지면 강바람이 꽤 쌀쌀해지므로 봄·가을에도 얇은 겉옷을 꼭 챙기세요.",
        zh: "日落之后江风较凉，即使是春秋季也建议多带一件轻便外套。"
      },
      {
        ko: "반포 한강공원의 달빛무지개분수는 계절(주로 4~10월)에 따라 저녁 정시에 운영되니 시간을 확인하세요.",
        zh: "盘浦汉江公园的月光彩虹喷泉通常在 4–10 月傍晚整点开放，前往前可先确认当日喷泉时间。"
      }
    ]
  }
];

const tabsContainer = document.getElementById("place-tabs");
const panelContainer = document.getElementById("place-panel");

let activePlaceId = placesData[0].id;

/**
 * Render the list of place selector tab buttons.
 */
function renderTabs() {
  tabsContainer.innerHTML = "";

  placesData.forEach((place, index) => {
    const button = document.createElement("button");
    const isSelected = place.id === activePlaceId;

    button.type = "button";
    button.className = "tab-button";
    button.id = `tab-${place.id}`;
    button.setAttribute("role", "tab");
    button.setAttribute("aria-selected", String(isSelected));
    button.setAttribute("aria-controls", "place-panel");
    button.setAttribute("tabindex", isSelected ? "0" : "-1");

    button.innerHTML = `
      <span class="tab-ko">${place.nameKo}</span>
      <span class="tab-zh">${place.nameZh}</span>
    `;

    button.addEventListener("click", () => {
      selectPlace(place.id);
    });

    // Support arrow key navigation across tabs
    button.addEventListener("keydown", (event) => {
      if (event.key === "ArrowRight" || event.key === "ArrowDown") {
        event.preventDefault();
        const nextIndex = (index + 1) % placesData.length;
        selectPlace(placesData[nextIndex].id, true);
      } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
        event.preventDefault();
        const prevIndex = (index - 1 + placesData.length) % placesData.length;
        selectPlace(placesData[prevIndex].id, true);
      }
    });

    tabsContainer.appendChild(button);
  });
}

/**
 * Render the active destination's introduction, recommended food, and tips.
 */
function renderPlacePanel(place) {
  const foodItemsHtml = place.foods
    .map(
      (item) => `
        <li>
          <p class="ko-text">${item.ko}</p>
          <p class="zh-text">${item.zh}</p>
        </li>
      `
    )
    .join("");

  const tipItemsHtml = place.tips
    .map(
      (tip) => `
        <li>
          <p class="ko-text">${tip.ko}</p>
          <p class="zh-text">${tip.zh}</p>
        </li>
      `
    )
    .join("");

  panelContainer.setAttribute("aria-labelledby", `tab-${place.id}`);
  panelContainer.innerHTML = `
    <div class="place-header">
      <div class="place-meta">
        <span class="meta-badge primary">${place.station}</span>
        <span class="meta-badge">${place.vibe}</span>
      </div>
      <h3 class="place-title">${place.nameKo}｜${place.nameZh}</h3>
    </div>

    <div class="place-sections">
      <div class="detail-box">
        <h4 class="detail-heading">소개｜景点介绍</h4>
        <div class="bilingual-block">
          <p class="ko-text">${place.introKo}</p>
          <p class="zh-text">${place.introZh}</p>
        </div>
      </div>

      <div class="detail-box">
        <h4 class="detail-heading">추천 음식｜推荐美食</h4>
        <ul class="bilingual-list">
          ${foodItemsHtml}
        </ul>
      </div>

      <div class="detail-box">
        <h4 class="detail-heading">여행 팁｜实用贴士</h4>
        <ul class="bilingual-list">
          ${tipItemsHtml}
        </ul>
      </div>
    </div>
  `;
}

/**
 * Switch the active place tab and update the detail panel.
 */
function selectPlace(placeId, shouldFocusTab = false) {
  const targetPlace = placesData.find((place) => place.id === placeId);
  if (!targetPlace || (activePlaceId === placeId && panelContainer.innerHTML !== "")) {
    return;
  }

  activePlaceId = placeId;
  renderTabs();
  renderPlacePanel(targetPlace);

  if (shouldFocusTab) {
    const activeTab = document.getElementById(`tab-${placeId}`);
    if (activeTab) {
      activeTab.focus();
    }
  }
}

// Initialize initial view on load
renderTabs();
renderPlacePanel(placesData[0]);
