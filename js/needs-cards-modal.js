/* js/needs-cards-modal.js
 * 75개 욕구카드 모달 (전체 및 카테고리 필터 + 뱃지 표시 + 클릭 시 상세 모달 & 무드미터 감정 연결 + 이해하기(U) 연동)
 */
(function () {
  const MODAL_ID = "needsCardsModal";
  const DETAIL_MODAL_ID = "needDetailModal";

  const NEED_CATEGORIES = [
    { key: "all", label: "전체" },
    { key: "pink", label: "관계·공감·안정" },
    { key: "blue", label: "신체·생존·회복" },
    { key: "purple", label: "신뢰·평화·예측" },
    { key: "peach", label: "성장·가치·충만" },
    { key: "mint", label: "자율·유능·명확" }
  ];

  const CATEGORY_MOOD_DEFAULTS = {
    pink: ["다정한", "감사하는", "소외된", "외로운", "서운한", "실망스러운"],
    blue: ["지친", "피곤한", "기진맥진한", "진이 빠진", "평온한", "여유로운"],
    purple: ["안전한", "불안한", "초조한", "차분한", "슬픈", "시무룩한"],
    peach: ["만족스러운", "자랑스러운", "동기 부여된", "좌절한", "낙담한", "충만한"],
    mint: ["집중하는", "편안한", "스트레스 받는", "긴장한", "신경이 날카로운", "안정적인"]
  };

  const CUSTOM_NEED_DETAILS = {
    "축하": {
      summary: "기쁜 일과 성취를 함께 나누고 반기는 욕구",
      detail: "나나 타인의 좋은 변화와 성취를 함께 기뻐하며 의미를 북돋우는 욕구입니다. 축하가 채워질 때 기쁨이 오래 남고 관계의 온기가 깊어집니다.",
      moods: ["흥겨운", "아주 신나는", "황홀한", "기쁜"]
    },
    "존재감": {
      summary: "스스로 살아 있고 의미 있는 자리로 느껴지는 욕구",
      detail: "억지로 애쓰지 않아도 나라는 존재가 그 자체로 가치 있고 자리에 서 있다는 감각입니다. 존재감이 살아나면 과도한 경쟁이나 과시 욕구가 줄어듭니다.",
      moods: ["안정적인", "자족하는", "소외된", "고독한"]
    },
    "평온함": {
      summary: "거센 파도 없이 고요하고 정돈된 마음의 욕구",
      detail: "내면의 갈등과 외부 소음이 가라앉아 숨을 고를 수 있는 상태에 대한 욕구입니다. 평온함은 생각을 정리하고 균형 잡힌 선택을 돕습니다.",
      moods: ["평온한", "차분한", "평화로운", "고요한"]
    },
    "진실": {
      summary: "왜곡이나 가식 없이 있는 그대로를 마주하려는 욕구",
      detail: "상황과 감정을 꾸미거나 숨기지 않고 사실과 진심에 닿고자 하는 욕구입니다. 진실이 지켜질 때 내면의 혼란과 불필요한 긴장이 줄어듭니다.",
      moods: ["안정적인", "생각에 잠긴", "마음이 불편한", "언짢은"]
    },
    "솔직함": {
      summary: "내 마음과 생각을 숨김없이 진정성 있게 전하는 욕구",
      detail: "가면을 쓰거나 눈치를 보느라 에너지를 소모하기보다 있는 그대로의 마음을 나누려는 욕구입니다. 솔직함은 신뢰를 쌓고 억울함을 줄입니다.",
      moods: ["속 편한", "편한", "마음이 불편한", "거슬리는"]
    },
    "도전": {
      summary: "새로운 과제에 부딪혀 한계를 넓혀 가려는 욕구",
      detail: "익숙한 안전지대를 넘어 의미 있는 목표에 힘을 써 보고자 하는 욕구입니다. 적절한 도전은 활력을 깨우지만 과부하가 되면 긴장이나 좌절로 바뀔 수 있습니다.",
      moods: ["동기 부여된", "영감을 받은", "긴장한", "좌절한"]
    },
    "배움": {
      summary: "새롭게 알고 이해하며 시야를 넓히려는 욕구",
      detail: "경험과 질문을 통해 몰랐던 원리나 관점을 발견하고자 하는 욕구입니다. 배움이 충족되면 호기심과 성장 감각이 살아납니다.",
      moods: ["집중하는", "영감을 받은", "낙관적인", "지루한"]
    },
    "성취": {
      summary: "목표를 세우고 실제로 이루어 내고자 하는 욕구",
      detail: "계획하고 애쓴 일이 결과로 이어지는 것을 경험하려는 욕구입니다. 성취가 막힐 때 좌절감이나 낙담이 올라오기 쉽습니다.",
      moods: ["자랑스러운", "만족스러운", "좌절한", "낙담한"]
    },
    "보람": {
      summary: "내 수고가 타인이나 일에 쓸모가 있었다고 느끼는 욕구",
      detail: "노력의 대가뿐 아니라 의미와 기여의 손맛을 느끼고 싶은 욕구입니다. 보람이 느껴지면 피로 속에서도 마음이 따뜻해집니다.",
      moods: ["충만한", "만족스러운", "감동적인", "의욕 없는"]
    },
    "기여": {
      summary: "내가 가진 힘으로 누군가나 공동체에 도움을 주려는 욕구",
      detail: "혼자만의 이익을 넘어 주변과 세상에 보탬이 되고 싶은 욕구입니다. 기여의 욕구는 소속감과 삶의 의미를 단단하게 만듭니다.",
      moods: ["다정한", "감사하는", "충만한", "소외된"]
    },
    "능력": {
      summary: "일을 해낼 수 있는 역량과 힘을 갖추고 발휘하려는 욕구",
      detail: "상황을 다루고 문제를 풀 수 있는 내적 자원을 확인하고 키우려는 욕구입니다. 역량이 발휘될 때 자신감과 안정감이 자랍니다.",
      moods: ["자신감", "집중하는", "기죽은", "좌절한"]
    },
    "꿈": {
      summary: "앞으로 바라는 모습과 미래의 방향을 그리는 욕구",
      detail: "현재의 고단함을 넘어 나아갈 희망과 비전을 품고자 하는 욕구입니다. 꿈이 선명할 때 기다림과 준비의 의미가 생깁니다.",
      moods: ["희망찬", "낙관적인", "영감을 받은", "가망 없는"]
    },
    "창조성": {
      summary: "새롭고 독창적인 아이디어나 형태를 만들어 내는 욕구",
      detail: "정해진 틀을 넘어 나만의 방식으로 표현하고 조합해 보고 싶은 욕구입니다. 창조성이 열릴 때 활력과 몰입이 함께 높아집니다.",
      moods: ["영감을 받은", "재미있는", "아주 신나는", "지루한"]
    },
    "자신감": {
      summary: "스스로를 믿고 해낼 수 있다고 여기는 욕구",
      detail: "과도한 자만이 아니라 내 판단과 노력을 신뢰하며 한 걸음 내딛고 싶은 욕구입니다. 자신감이 흔들릴 때 불안이나 위축이 나타납니다.",
      moods: ["의기양양한", "낙관적인", "불안한", "기죽은"]
    },
    "자부심": {
      summary: "내 가치와 걸어온 길에 대해 품위를 지키는 욕구",
      detail: "스스로 부끄럽지 않은 선택과 태도를 이어 가며 내면의 존엄을 지키고 싶은 욕구입니다. 자부심이 상처받으면 분노나 수치심이 생길 수 있습니다.",
      moods: ["자랑스러운", "안정적인", "격분한", "비참한"]
    },
    "공기": {
      summary: "숨을 깊이 쉬고 답답함 없이 숨통을 틔우는 욕구",
      detail: "물리적인 맑은 공기와 더불어 정서적으로도 숨이 막히지 않고 환기되는 공간을 원하는 욕구입니다. 답답할 때 호흡과 환기가 먼저 필요합니다.",
      moods: ["여유로운", "속 편한", "공황에 빠진", "스트레스 받는"]
    },
    "음식·주거": {
      summary: "먹고 머물며 몸을 지탱하는 기본 생활 기반의 욕구",
      detail: "영양 있는 식사와 안전하고 안락한 거처처럼 생존과 일상의 토대가 되는 욕구입니다. 기본 조건이 흔들리면 예민함과 불안이 커집니다.",
      moods: ["안락한", "편한", "불안한", "비참한"]
    },
    "건강": {
      summary: "몸과 마음이 탈 없이 온전하게 기능하기를 바라는 욕구",
      detail: "신체적 컨디션과 정서적 균형을 건강하게 유지하고 회복하려는 가장 기본적인 욕구입니다. 건강 신호가 떨어지면 피로와 염려가 앞섭니다.",
      moods: ["기운이 넘치는", "안정적인", "피곤한", "우려하는"]
    },
    "휴식": {
      summary: "긴장과 활동을 멈추고 에너지를 쉬게 하는 욕구",
      detail: "무언가를 생산하거나 해결하려는 압박에서 벗어나 온전히 쉬고 싶은 욕구입니다. 휴식이 부족하면 짜증과 소진으로 이어집니다.",
      moods: ["편안한", "여유로운", "지친", "기진맥진한"]
    },
    "잠": {
      summary: "깊고 충분한 수면으로 뇌와 몸을 회복하려는 욕구",
      detail: "하루 동안 쌓인 피로와 정서적 잔여물을 정리하며 숙면을 취하고자 하는 욕구입니다. 잠이 부족하면 부수적 기분 편향이 강해집니다.",
      moods: ["나른한", "편안한", "피곤한", "진이 빠진"]
    },
    "재미": {
      summary: "가볍고 유쾌하게 웃으며 즐기는 즐거움의 욕구",
      detail: "무겁고 의무적인 일상에서 벗어나 흥미롭고 기분 좋은 자극을 느끼고 싶은 욕구입니다. 재미는 굳은 마음을 부드럽게 풀어 줍니다.",
      moods: ["재미있는", "쾌활한", "흥겨운", "지루한"]
    },
    "놀이": {
      summary: "목적이나 성과 없이 자유롭게 몰입해 노는 욕구",
      detail: "결과를 따지지 않고 과정 자체를 즐기며 마음을 풀어 놓는 욕구입니다. 놀이는 어른에게도 정서적 유연성과 회복력을 줍니다.",
      moods: ["재미있는", "한가로운", "근심 걱정 없는", "의욕 없는"]
    },
    "운동": {
      summary: "몸을 움직여 정체된 에너지를 순환시키는 욕구",
      detail: "걷기·달리기·스트레칭 등으로 신체 활력을 깨우고 긴장을 해소하려는 욕구입니다. 몸을 움직이면 막힌 생각도 함께 풀립니다.",
      moods: ["활발한", "기운이 넘치는", "여유로운", "나른한"]
    },
    "편안함": {
      summary: "방어 없이 몸과 마음이 풀려 안심되는 욕구",
      detail: "경계심을 낮추고 지금 있는 자리에서 무리 없이 머물고 싶은 욕구입니다. 편안함은 관계와 환경이 안전할 때 깊어집니다.",
      moods: ["편안한", "속 편한", "태평한", "마음이 불편한"]
    },
    "회복": {
      summary: "소모된 체력과 감정의 상처를 다시 채우는 욕구",
      detail: "지치거나 흔들린 뒤 원래의 균형과 힘을 되찾고자 하는 욕구입니다. 회복의 시간을 허락해야 다음 걸음을 내딛을 수 있습니다.",
      moods: ["편안한", "차분한", "소모된", "진이 빠진"]
    },
    "예측가능성": {
      summary: "앞으로의 흐름과 기준을 미리 가늠할 수 있기를 바라는 욕구",
      detail: "갑작스러운 변수나 불확실성 속에서 일정·역할·규칙을 어느 정도 예측하고 싶은 욕구입니다. 예측가능성이 낮아지면 불안과 초조가 커집니다.",
      moods: ["안전한", "안정적인", "불안한", "초조한"]
    },
    "일관성": {
      summary: "말과 행동, 기준이 흔들리지 않고 이어지기를 바라는 욕구",
      detail: "상황이나 기분에 따라 기준이 수시로 바뀌지 않고 믿고 기댈 수 있는 일관성을 원하는 욕구입니다. 일관성이 무너지면 혼란과 실망이 생깁니다.",
      moods: ["안정적인", "안전한", "실망스러운", "마음이 불편한"]
    },
    "믿음": {
      summary: "상대나 삶의 흐름을 신뢰하며 의지할 수 있는 욕구",
      detail: "의심과 경계 대신 서로의 선의와 약속을 믿고 마음을 놓을 수 있기를 바라는 욕구입니다. 믿음이 깊어지면 관계의 긴장이 낮아집니다.",
      moods: ["안전한", "다정한", "의심·불안", "소외된"]
    },
    "여유": {
      summary: "시간과 마음의 공간에 쫓기지 않고 숨 쉴 틈을 갖는 욕구",
      detail: "빈틈없이 짜인 일정과 조급함에서 벗어나 한 걸음 물러나 바라볼 여유를 원하는 욕구입니다. 여유가 있어야 타인의 말도 잘 들립니다.",
      moods: ["여유로운", "한가로운", "평온한", "초조한"]
    },
    "조화": {
      summary: "서로 다른 요소와 사람이 어우러져 균형을 이루는 욕구",
      detail: "충돌이나 불협화음 대신 각자의 자리와 리듬이 자연스럽게 맞물리기를 바라는 욕구입니다. 조화는 관계와 일상의 안정감을 높입니다.",
      moods: ["평화로운", "안정적인", "거슬리는", "좌절한"]
    },
    "감사": {
      summary: "받은 은혜와 좋은 점을 알아차리고 고마워하는 욕구",
      detail: "결핍과 불만보다 이미 주어진 지지와 긍정적 순간을 발견하고 마음을 전하고 싶은 욕구입니다. 감사는 쾌적함과 연결감을 높입니다.",
      moods: ["감사하는", "축복받은", "감동적인", "냉담한"]
    },
    "평등": {
      summary: "누구도 부당하게 우위에 서거나 배제되지 않기를 바라는 욕구",
      detail: "역할이나 지위와 무관하게 기본적인 존엄과 기회에서 균형 있게 대우받고 싶은 욕구입니다. 불평등이 느껴지면 분노나 억울함이 올라옵니다.",
      moods: ["평온한", "안정적인", "화난", "비참한"]
    },
    "평화": {
      summary: "다툼과 긴장이 가라앉고 온화한 상태가 이어지기를 바라는 욕구",
      detail: "내면의 전쟁과 대인 갈등이 멈추고 고요한 평화가 자리 잡기를 원하는 욕구입니다. 평화는 깊은 안심과 수용을 가능하게 합니다.",
      moods: ["평화로운", "고요한", "안온한", "격분한"]
    },
    "안전": {
      summary: "신체적·정서적 위협 없이 보호받고 있다고 느끼는 욕구",
      detail: "공격이나 비난, 예측 불능의 위험에서 벗어나 안심할 수 있는 상태를 원하는 욕구입니다. 안전이 확보되어야 배움과 친밀감이 자랍니다.",
      moods: ["안전한", "안락한", "공황에 빠진", "겁먹은"]
    },
    "보호": {
      summary: "연약하거나 지친 부분을 안전하게 감싸 지키려는 욕구",
      detail: "스스로를 과도한 자극으로부터 보호하거나 소중한 대상을 지켜 주고 싶은 욕구입니다. 보호가 느껴질 때 긴장이 풀립니다.",
      moods: ["안전한", "안락한", "우려하는", "겁먹은"]
    },
    "희망": {
      summary: "어려운 상황 속에서도 더 나은 가능성을 기대하는 욕구",
      detail: "막막함 속에서도 길이 열릴 수 있다는 믿음과 기대를 붙잡고 싶은 욕구입니다. 희망이 꺼지면 절망감이나 무기력이 깊어집니다.",
      moods: ["희망찬", "낙관적인", "절망한", "가망 없는"]
    },
    "애도": {
      summary: "상실과 이별의 아픔을 충분히 슬퍼하며 떠나보내는 욕구",
      detail: "소중한 사람·관계·시기·기회의 상실을 억누르지 않고 애도하며 마음의 자리를 정리하려는 욕구입니다. 애도가 이루어져야 새로운 시작이 가능합니다.",
      moods: ["슬픈", "시무룩한", "고독한", "침울한"]
    },
    "슬퍼하기": {
      summary: "아프고 아쉬운 마음을 억누르지 않고 흘려보내는 욕구",
      detail: "슬픔을 약함이나 잘못으로 여기지 않고 그 감정이 머물며 풀리도록 허락하는 욕구입니다. 슬픔을 인정할 때 마음의 응어리가 옅어집니다.",
      moods: ["슬픈", "낙담한", "의기소침한", "우울한"]
    },
    "효율성": {
      summary: "불필요한 낭비를 줄이고 에너지를 알차게 쓰려는 욕구",
      detail: "시간과 수고를 핵심에 집중해 매끄럽고 간결하게 결과를 내고 싶은 욕구입니다. 비효율이 반복되면 답답함과 짜증이 쌓입니다.",
      moods: ["집중하는", "만족스러운", "좌절한", "짜증 나는"]
    },
    "효능감": {
      summary: "내 행동으로 상황을 바꿀 수 있다는 자기 효능의 욕구",
      detail: "수동적인 피해자에 머물지 않고 스스로 선택하고 움직여 변화를 만들어 낼 수 있다는 감각입니다. 효능감이 높아지면 무기력이 줄어듭니다.",
      moods: ["동기 부여된", "자랑스러운", "의욕 없는", "낙담한"]
    },
    "유능감": {
      summary: "맡은 일과 역할을 잘 수행해 내고 있다는 감각의 욕구",
      detail: "내 역량이 실제 과제에 잘 맞물려 돌아가고 있다고 느끼는 욕구입니다. 유능감이 채워지면 일과 삶의 만족도가 높아집니다.",
      moods: ["자랑스러운", "긍정적인", "기죽은", "실망스러운"]
    },
    "자유·자율성": {
      summary: "외부의 강요 대신 스스로 선택하고 결정하려는 욕구",
      detail: "내 가치와 판단에 따라 움직일 수 있는 자유와 자율성을 지키고 싶은 욕구입니다. 통제와 강압을 느낄 때 반발심이나 답답함이 커집니다.",
      moods: ["근심 걱정 없는", "여유로운", "좌절한", "안절부절못하는"]
    },
    "공정함": {
      summary: "기준과 결과가 편파적이지 않고 올바르기를 바라는 욕구",
      detail: "규칙과 평가가 모두에게 공평하게 적용되어 억울함이 없기를 원하는 욕구입니다. 불공정하다고 느껴질 때 분노와 허탈감이 생깁니다.",
      moods: ["안정적인", "평온한", "화난", "실망스러운"]
    },
    "명확함": {
      summary: "애매함과 혼란 없이 뜻과 기준이 선명하기를 바라는 욕구",
      detail: "기대하는 바와 역할, 방향이 분명하게 드러나 안개 걷히듯 정리되기를 원하는 욕구입니다. 모호함이 길어지면 초조와 피로가 쌓입니다.",
      moods: ["집중하는", "차분한", "마음이 불편한", "초조한"]
    },
    "선택": {
      summary: "스스로 대안을 고르고 결정권을 행사하려는 욕구",
      detail: "정해진 답을 떠안기보다 내 상황에 맞는 선택지를 고를 수 있기를 바라는 욕구입니다. 선택권이 있을 때 마음의 주도권이 살아납니다.",
      moods: ["여유로운", "긍정적인", "의욕 없는", "답답·좌절"]
    },
    "혼자만의 시간과 공간": {
      summary: "누구의 시선이나 요구 없이 고요히 머무는 욕구",
      detail: "관계와 자극에서 잠시 물러나 나만의 호흡과 사색의 시간을 확보하려는 욕구입니다. 이 공간이 채워져야 타인에게도 따뜻해집니다.",
      moods: ["고요한", "생각에 잠긴", "안락한", "지친"]
    },
    "자기표현": {
      summary: "내 생각·감정·개성을 밖으로 드러내고 알리는 욕구",
      detail: "내면의 이야기가 밖으로 흘러나와 형태를 갖추기를 바라는 욕구입니다. 자기표현이 막히면 답답함이나 위축감이 생길 수 있습니다.",
      moods: ["활발한", "쾌활한", "유쾌한", "언짢은"]
    },
    "자기주도": {
      summary: "타인의 지시를 기다리지 않고 스스로 이끌어 가려는 욕구",
      detail: "내 삶의 방향과 실행을 스스로 기획하고 추진하고자 하는 욕구입니다. 자기주도가 살아날 때 활력과 책임감이 함께 자랍니다.",
      moods: ["동기 부여된", "긍정적인", "집중하는", "무기력·지루"]
    },
    "책임감": {
      summary: "내 선택과 역할에 대해 성실하게 응답하려는 욕구",
      detail: "맡은 자리의 무게를 외면하지 않고 성숙하게 감당하고자 하는 욕구입니다. 책임감이 과도한 짐이 되지 않도록 균형을 살피는 것이 중요합니다.",
      moods: ["안정적인", "집중하는", "스트레스 받는", "무거운 피로"]
    },
    "정서적 안정": {
      summary: "감정의 롤러코스터 없이 마음이 흔들리지 않는 욕구",
      detail: "기복이 심하지 않고 속이 든든하게 가라앉아 있는 정서적 토대를 원하는 욕구입니다. 정서적 안정이 있을 때 일상 리듬이 유지됩니다.",
      moods: ["안정적인", "평온한", "차분한", "불안한"]
    },
    "우정": {
      summary: "격의 없이 마음을 터놓고 함께하는 친구 관계의 욕구",
      detail: "서로의 존재와 이야기를 편하게 나누며 오래 이어지는 우정을 원하는 욕구입니다. 우정은 삶의 고단함을 덜어 주는 든든한 연결입니다.",
      moods: ["다정한", "흥겨운", "유쾌한", "쓸쓸한"]
    },
    "공동체": {
      summary: "서로 연결되어 함께 살아가는 울타리 속에 속하려는 욕구",
      detail: "혼자가 아니라 뜻과 일상을 나누는 공동체의 일원으로 자리매김하고 싶은 욕구입니다. 공동체 감각은 외로움을 줄이고 연대감을 키웁니다.",
      moods: ["소속감·다정", "감사하는", "충만한", "소외된"]
    },
    "이해": {
      summary: "내 마음과 맥락이 왜곡 없이 제대로 전해지기를 바라는 욕구",
      detail: "단편적인 말투가 아니라 그 안에 담긴 의도와 사정을 헤아림 받고 싶은 욕구입니다. 이해받았다는 느낌은 방어심을 크게 낮춥니다.",
      moods: ["편안한", "속 편한", "서운·실망", "소외된"]
    },
    "존중": {
      summary: "한 사람으로서의 인격과 경계가 귀하게 대우받기를 바라는 욕구",
      detail: "무시하거나 함부로 다루지 않고 내 생각과 시간을 소중히 여겨 주기를 원하는 욕구입니다. 존중이 결여될 때 분노와 상처가 생깁니다.",
      moods: ["안정적인", "만족스러운", "화난", "격노한"]
    },
    "상호존중": {
      summary: "서로의 차이와 경계를 함께 존중하며 주고받는 욕구",
      detail: "한쪽만 참거나 일방적으로 요구하지 않고 서로를 대등하게 존중하는 관계를 원하는 욕구입니다. 상호존중은 건강한 신뢰의 바탕입니다.",
      moods: ["평화로운", "다정한", "거슬리는", "언짢은"]
    },
    "관심": {
      summary: "나와 내 이야기에 따뜻한 시선이 머물기를 바라는 욕구",
      detail: "무관심 속에 방치되지 않고 누군가 내 안부와 마음을 살며시 건네 주기를 원하는 욕구입니다. 적절한 관심은 살아 있음을 느끼게 합니다.",
      moods: ["기쁜", "감동적인", "쓸쓸한", "외로운"]
    },
    "소통": {
      summary: "막힘 없이 마음을 주고받으며 뜻이 통하기를 바라는 욕구",
      detail: "오해와 벽을 허물고 서로의 생각과 감정을 투명하게 나누고 싶은 욕구입니다. 소통이 열리면 갈등이 풀리고 관계가 살아납니다.",
      moods: ["유쾌한", "편안한", "좌절한", "답답·언짢"]
    },
    "신뢰": {
      summary: "서로 믿고 기댈 수 있는 단단한 믿음의 관계 욕구",
      detail: "배신이나 의심 없이 마음 놓고 기대어도 괜찮다는 확신을 원하는 욕구입니다. 신뢰는 시간이 쌓여 만들어지는 가장 귀한 자산입니다.",
      moods: ["안전한", "안정적인", "마음이 불편한", "실망스러운"]
    },
    "협력": {
      summary: "경쟁을 넘어 함께 힘을 모아 문제를 풀어 가려는 욕구",
      detail: "서로의 강점을 합쳐 더 좋은 결과를 함께 만들어 가고 싶은 욕구입니다. 협력은 부담을 나누고 성취의 기쁨을 크게 합니다.",
      moods: ["긍정적인", "활발한", "만족스러운", "좌절한"]
    },
    "연결·친밀함": {
      summary: "가까운 마음으로 깊게 이어지고 친밀해지려는 욕구",
      detail: "겉돌지 않고 진심과 온기를 나누며 마음의 거리를 좁히고 싶은 욕구입니다. 친밀함이 채워질 때 깊은 따뜻함과 안심이 생깁니다.",
      moods: ["다정한", "감동적인", "충만한", "외로운"]
    },
    "어울리기": {
      summary: "자연스럽게 섞여 함께 호흡하며 즐기려는 욕구",
      detail: "어색함이나 벽 없이 사람들과 어울리며 함께 시간을 보내고 싶은 욕구입니다. 어울림은 일상에 생기와 활력을 더해 줍니다.",
      moods: ["흥겨운", "재미있는", "쾌활한", "소외된"]
    },
    "인정": {
      summary: "내 노력과 존재, 감정이 있는 그대로 받아들여지기를 바라는 욕구",
      detail: "잘했든 못했든 내 수고와 마음을 알아주고 인정해 주기를 원하는 욕구입니다. 인정의 욕구가 채워지면 자존과 에너지가 회복됩니다.",
      moods: ["자랑스러운", "만족스러운", "기죽은", "시무룩한"]
    },
    "공감": {
      summary: "내 감정의 결을 함께 느끼고 알아차려 주기를 바라는 욕구",
      detail: "조언이나 해결책보다 먼저 “그랬구나, 힘들었겠다” 하고 마음을 함께 짚어 주기를 원하는 욕구입니다. 공감은 깊은 위로를 줍니다.",
      moods: ["감동적인", "다정한", "편안한", "고독한"]
    },
    "포용": {
      summary: "부족함과 다름까지 넓게 감싸 안으려는 욕구",
      detail: "완벽하지 않은 모습이나 차이를 배척하지 않고 품어 주고 품어지기를 바라는 욕구입니다. 포용은 관계의 여유와 깊이를 넓힙니다.",
      moods: ["다정한", "평화로운", "안온한", "소외된"]
    },
    "수용": {
      summary: "있는 현실과 감정을 밀어내지 않고 그대로 받아들이는 욕구",
      detail: "“이러면 안 되는데”라고 저항하기보다 지금의 사실과 감정을 있는 그대로 인정하고 받아들이려는 욕구입니다. 수용은 내면의 싸움을 멈춥니다.",
      moods: ["평온한", "차분한", "안정적인", "마음이 불편한"]
    },
    "위로": {
      summary: "상처받고 지친 마음에 따뜻한 다독임이 닿기를 바라는 욕구",
      detail: "아픈 마음을 혼자 감당하지 않고 다정한 말이나 존재로 쓰다듬어 주기를 원하는 욕구입니다. 위로는 다시 일어설 힘을 줍니다.",
      moods: ["감동적인", "편안한", "슬픈", "비참한"]
    },
    "마음알아주기": {
      summary: "겉으로 드러난 말 너머의 속마음까지 세심하게 짚어 주는 욕구",
      detail: "말을 다 하지 못해도 내 마음의 결을 알아차리고 헤아려 주기를 바라는 욕구입니다. 마음이 알아차려질 때 고립감이 사라집니다.",
      moods: ["감동적인", "다정한", "쓸쓸한", "외로운"]
    },
    "소속감": {
      summary: "어딘가에 속해 환영받고 함께 있다는 느낌의 욕구",
      detail: "내가 있어야 할 자리와 함께할 사람들이 있다는 감각입니다. 소속감이 약해지면 소외감이나 쓸쓸함이 쉽게 찾아옵니다.",
      moods: ["안전한", "다정한", "소외된", "쓸쓸한"]
    },
    "도움·지지": {
      summary: "어려울 때 기댈 수 있는 손길과 응원을 받는 욕구",
      detail: "혼자 다 짊어지지 않고 필요할 때 도움을 요청하고 지지를 받을 수 있기를 바라는 욕구입니다. 지지는 버티는 힘과 용기를 줍니다.",
      moods: ["안전한", "감사하는", "희망찬", "고독한"]
    },
    "나눔": {
      summary: "기쁨·정보·마음·자원을 기꺼이 나누고 함께 쓰는 욕구",
      detail: "혼자만 쌓아 두지 않고 주변과 나누며 함께 풍성해지기를 바라는 욕구입니다. 나눔은 관계의 순환을 살리고 마음을 따뜻하게 합니다.",
      moods: ["감사하는", "다정한", "충만한", "냉담한"]
    },
    "배려": {
      summary: "상대의 처지와 부담을 헤아려 세심하게 살피는 욕구",
      detail: "내 입맛만 앞세우지 않고 상대가 겪을 수고와 마음을 미리 고려하고 고려받기를 원하는 욕구입니다. 배려는 관계의 마찰을 줄입니다.",
      moods: ["다정한", "편안한", "언짢은", "거슬리는"]
    },
    "정서적 배려": {
      summary: "상대의 감정 상태와 예민함을 섬세하게 돌보는 욕구",
      detail: "말이나 행동이 상대의 감정에 미칠 여파를 세심하게 살피고 배려하는 욕구입니다. 정서적 배려가 있을 때 마음이 안전해집니다.",
      moods: ["다정한", "평화로운", "마음이 불편한", "서운·언짢"]
    },
    "보살핌": {
      summary: "세심한 손길로 돌보고 돌봄을 받는 따뜻한 욕구",
      detail: "식사·건강·일상 속 작은 부분까지 다정하게 돌보며 돌봄을 주고받는 욕구입니다. 보살핌은 지친 심신을 부드럽게 일으킵니다.",
      moods: ["안락한", "다정한", "편안한", "소모된"]
    },
    "사랑": {
      summary: "깊은 애정과 온기로 서로를 아끼고 연결되는 욕구",
      detail: "조건 없이 마음을 나누고 서로의 안녕을 진심으로 바라는 가장 깊은 관계적 욕구입니다. 사랑은 삶의 의미를 비추는 따뜻한 빛이 됩니다.",
      moods: ["더없이 행복한", "다정한", "충만한", "고독한"]
    },
    "안정감": {
      summary: "흔들리지 않고 든든하게 서 있을 수 있다는 마음의 욕구",
      detail: "내면과 관계, 일상의 기반이 단단해 쉽게 무너지지 않을 것이라는 느낌입니다. 안정감이 확보되면 여유와 창조성이 살아납니다.",
      moods: ["안정적인", "평온한", "안전한", "불안한"]
    }
  };

  let activeCategory = "all";
  let activeNeedItem = null;

  function escapeText(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function syncBodyLock() {
    if (typeof window.syncBodyModalLockState === "function") {
      window.syncBodyModalLockState();
    } else {
      const hasOpen = document.querySelector(".modal-backdrop.open") !== null;
      document.body.classList.toggle("modal-open", hasOpen);
    }
  }

  function getCategoryLabel(key) {
    const found = NEED_CATEGORIES.find((c) => c.key === key);
    return found ? found.label : "전체";
  }

  function findMoodEntryInMeter(emotionKo) {
    if (typeof window.MOOD_DATA === "undefined" || !Array.isArray(window.MOOD_DATA)) {
      return null;
    }
    const clean = String(emotionKo || "").trim();
    for (let r = 0; r < window.MOOD_DATA.length; r++) {
      for (let c = 0; c < window.MOOD_DATA[r].length; c++) {
        const cell = window.MOOD_DATA[r][c];
        if (cell && cell.ko === clean) {
          let bg = "#e2e8f0";
          let color = "#0f172a";
          if (typeof window.getCellStyle === "function") {
            const st = window.getCellStyle(r, c);
            bg = st.bg;
            color = st.color;
          }
          return { ko: cell.ko, en: cell.en, bg, color };
        }
      }
    }
    return null;
  }

  function buildNeedFullInfo(item) {
    const catLabel = getCategoryLabel(item.category);
    const custom = CUSTOM_NEED_DETAILS[item.label];

    const summary = (custom && custom.summary)
      ? custom.summary
      : `${catLabel} 영역에 속한 '${item.label}' 욕구입니다.`;

    const detail = (custom && custom.detail)
      ? custom.detail
      : `'${item.label}'은(는) ${catLabel} 맥락에서 내면의 균형과 만족을 이끄는 핵심 욕구입니다. 이 욕구가 충족되면 마음이 한결 가벼워지고, 채워지지 않을 때는 관련 감정이 신호로 올라옵니다.`;

    const candidateMoods = (custom && Array.isArray(custom.moods) && custom.moods.length > 0)
      ? custom.moods
      : (CATEGORY_MOOD_DEFAULTS[item.category] || ["평온한", "만족스러운", "불안한", "지친"]);

    const linkedMoods = [];
    const seen = new Set();
    candidateMoods.forEach((name) => {
      if (seen.has(name)) return;
      const found = findMoodEntryInMeter(name);
      if (found) {
        seen.add(name);
        linkedMoods.push(found);
      }
    });

    if (linkedMoods.length === 0 && typeof window.MOOD_DATA !== "undefined") {
      const fallback = findMoodEntryInMeter("평온한");
      if (fallback) linkedMoods.push(fallback);
    }

    return {
      label: item.label,
      category: item.category,
      catLabel,
      summary,
      detail,
      linkedMoods
    };
  }

  function applyNeedToUNote(needLabel) {
    const uInput = document.getElementById("uNote");
    if (uInput) {
      const currentParts = String(uInput.value || "")
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean);
      if (!currentParts.includes(needLabel)) {
        currentParts.push(needLabel);
      }
      uInput.value = currentParts.join(", ");
      if (typeof window.autoResizeField === "function") {
        window.autoResizeField(uInput);
      }
    }

    window.closeNeedDetailModal();
    window.closeNeedsCardsModal();
    if (typeof window.showToast === "function") {
      window.showToast(`욕구 '${needLabel}'를 이해하기에 추가했습니다.`);
    }
  }

  function buildNeedDetailModalDOM() {
    if (document.getElementById(DETAIL_MODAL_ID)) return;

    const backdrop = document.createElement("div");
    backdrop.className = "modal-backdrop";
    backdrop.id = DETAIL_MODAL_ID;
    backdrop.addEventListener("click", (e) => {
      if (e.target.id === DETAIL_MODAL_ID) {
        window.closeNeedDetailModal();
      }
    });

    backdrop.addEventListener("touchmove", (e) => {
      const body = e.target.closest(".modal-body");
      if (!body || body.scrollHeight <= body.clientHeight) {
        e.preventDefault();
      }
    }, { passive: false });

    backdrop.addEventListener("wheel", (e) => {
      if (!e.target.closest(".modal-body")) {
        e.preventDefault();
      }
    }, { passive: false });

    backdrop.innerHTML = `
      <div class="modal-dialog" role="dialog" aria-modal="true" aria-labelledby="needDetailTitle">
        <div class="modal-header">
          <div>
            <div class="modal-emotion-title" id="needDetailTitle">욕구 제목</div>
            <div class="modal-emotion-sub" id="needDetailSub">카테고리</div>
          </div>
          <button type="button" class="modal-close-btn" onclick="closeNeedDetailModal()" aria-label="닫기">✕</button>
        </div>
        <div class="modal-body">
          <div class="modal-block">
            <div class="modal-block-title">간략한 설명</div>
            <div class="modal-paragraph" id="needDetailSummary"></div>
          </div>
          <div class="modal-block">
            <div class="modal-block-title">상세설명</div>
            <div class="modal-paragraph" id="needDetailBody"></div>
          </div>
          <div class="modal-block">
            <div class="modal-block-title">무드미터 감정 연결점</div>
            <div class="need-mood-links" id="needDetailMoodLinks"></div>
          </div>
        </div>
        <div class="modal-footer">
          <button type="button" onclick="closeNeedDetailModal()">닫기</button>
          <button type="button" class="primary" id="needDetailApplyBtn">이해하기에 추가</button>
        </div>
      </div>
    `;

    document.body.appendChild(backdrop);

    const headerEl = backdrop.querySelector(".modal-header");
    const bodyEl = backdrop.querySelector(".modal-body");
    if (headerEl && bodyEl) {
      headerEl.addEventListener("click", (e) => {
        if (e.target.closest(".modal-close-btn")) return;
        bodyEl.scrollTo({ top: 0, behavior: "smooth" });
      });
    }

    const applyBtn = backdrop.querySelector("#needDetailApplyBtn");
    if (applyBtn) {
      applyBtn.addEventListener("click", () => {
        if (activeNeedItem) {
          applyNeedToUNote(activeNeedItem.label);
        }
      });
    }
  }

  window.openNeedDetailModal = function (item) {
    if (!item) return;
    buildNeedDetailModalDOM();
    activeNeedItem = item;
    const info = buildNeedFullInfo(item);

    const titleEl = document.getElementById("needDetailTitle");
    const subEl = document.getElementById("needDetailSub");
    const summaryEl = document.getElementById("needDetailSummary");
    const bodyEl = document.getElementById("needDetailBody");
    const linksEl = document.getElementById("needDetailMoodLinks");

    if (titleEl) titleEl.textContent = info.label;
    if (subEl) subEl.textContent = `욕구카드 · ${info.catLabel}`;
    if (summaryEl) summaryEl.textContent = info.summary;
    if (bodyEl) bodyEl.textContent = info.detail;

    if (linksEl) {
      linksEl.innerHTML = "";
      info.linkedMoods.forEach((m) => {
        const chip = document.createElement("span");
        chip.className = "need-mood-chip";
        chip.style.backgroundColor = m.bg;
        chip.style.color = m.color;
        chip.textContent = `${m.ko} (${m.en})`;
        linksEl.appendChild(chip);
      });
    }

    const modal = document.getElementById(DETAIL_MODAL_ID);
    if (modal) {
      modal.classList.add("open");
      const modalBody = modal.querySelector(".modal-body");
      if (modalBody) modalBody.scrollTop = 0;
    }
    syncBodyLock();
  };

  window.closeNeedDetailModal = function () {
    const modal = document.getElementById(DETAIL_MODAL_ID);
    if (modal) {
      modal.classList.remove("open");
    }
    activeNeedItem = null;
    syncBodyLock();
  };

  function renderNeedsModalContent() {
    const tabsEl = document.getElementById("needsFilterTabs");
    const gridEl = document.getElementById("needsBadgeGrid");
    const subEl = document.getElementById("needsCardsSub");
    if (!tabsEl || !gridEl) return;

    tabsEl.innerHTML = "";
    NEED_CATEGORIES.forEach((cat) => {
      const count = cat.key === "all"
        ? NEEDS_75_ITEMS.length
        : NEEDS_75_ITEMS.filter((item) => item.category === cat.key).length;

      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `needs-filter-tab${activeCategory === cat.key ? " active" : ""}`;
      btn.innerHTML = `<span>${escapeText(cat.label)}</span><span class="needs-filter-count">${count}</span>`;
      btn.onclick = () => {
        activeCategory = cat.key;
        renderNeedsModalContent();
      };
      tabsEl.appendChild(btn);
    });

    const filtered = activeCategory === "all"
      ? NEEDS_75_ITEMS
      : NEEDS_75_ITEMS.filter((item) => item.category === activeCategory);

    if (subEl) {
      subEl.textContent = `${getCategoryLabel(activeCategory)} · ${filtered.length}개 욕구 (누르면 상세 보기)`;
    }

    gridEl.innerHTML = "";
    filtered.forEach((item) => {
      const badge = document.createElement("button");
      badge.type = "button";
      badge.className = `need-card-badge need-cat-${item.category}`;
      badge.textContent = item.label;
      badge.title = `${item.label} (${getCategoryLabel(item.category)})`;
      badge.onclick = () => window.openNeedDetailModal(item);
      gridEl.appendChild(badge);
    });
  }

  function buildNeedsModalDOM() {
    if (document.getElementById(MODAL_ID)) return;

    const backdrop = document.createElement("div");
    backdrop.className = "modal-backdrop";
    backdrop.id = MODAL_ID;
    backdrop.addEventListener("click", (e) => {
      if (e.target.id === MODAL_ID) {
        window.closeNeedsCardsModal();
      }
    });

    backdrop.addEventListener("touchmove", (e) => {
      const body = e.target.closest(".modal-body");
      if (!body || body.scrollHeight <= body.clientHeight) {
        e.preventDefault();
      }
    }, { passive: false });

    backdrop.addEventListener("wheel", (e) => {
      if (!e.target.closest(".modal-body")) {
        e.preventDefault();
      }
    }, { passive: false });

    backdrop.innerHTML = `
      <div class="modal-dialog" role="dialog" aria-modal="true" aria-labelledby="needsCardsModalTitle">
        <div class="modal-header">
          <div>
            <div class="modal-emotion-title" id="needsCardsModalTitle">욕구카드 (75개)</div>
            <div class="modal-emotion-sub" id="needsCardsSub">전체 · 75개 욕구</div>
          </div>
          <button type="button" class="modal-close-btn" onclick="closeNeedsCardsModal()" aria-label="닫기">✕</button>
        </div>
        <div class="modal-body">
          <div class="modal-block">
            <div class="modal-block-title">카테고리 필터</div>
            <div class="needs-filter-bar" id="needsFilterTabs"></div>
          </div>
          <div class="modal-block">
            <div class="modal-block-title">욕구 뱃지 목록</div>
            <div class="needs-badge-grid" id="needsBadgeGrid"></div>
          </div>
        </div>
        <div class="modal-footer">
          <button type="button" class="primary" onclick="closeNeedsCardsModal()">닫기</button>
        </div>
      </div>
    `;

    document.body.appendChild(backdrop);

    const headerEl = backdrop.querySelector(".modal-header");
    const bodyEl = backdrop.querySelector(".modal-body");
    if (headerEl && bodyEl) {
      headerEl.addEventListener("click", (e) => {
        if (e.target.closest(".modal-close-btn")) return;
        bodyEl.scrollTo({ top: 0, behavior: "smooth" });
      });
    }
  }

  window.openNeedsCardsModal = function () {
    buildNeedsModalDOM();
    renderNeedsModalContent();
    const modal = document.getElementById(MODAL_ID);
    if (modal) {
      modal.classList.add("open");
      const body = modal.querySelector(".modal-body");
      if (body) body.scrollTop = 0;
    }
    syncBodyLock();
  };

  window.closeNeedsCardsModal = function () {
    const modal = document.getElementById(MODAL_ID);
    if (modal) {
      modal.classList.remove("open");
    }
    syncBodyLock();
  };

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      const detailModal = document.getElementById(DETAIL_MODAL_ID);
      if (detailModal && detailModal.classList.contains("open")) {
        window.closeNeedDetailModal();
        return;
      }
      const modal = document.getElementById(MODAL_ID);
      if (modal && modal.classList.contains("open")) {
        window.closeNeedsCardsModal();
      }
    }
  });
})();