const STORAGE_KEY = "ruler_mood_meter_mobile_v1";
const GLOSSARY_STORAGE_KEY = "ruler_book_glossary_v1";
const CUSTOM_CHIPS_KEY = "ruler_custom_chips_v1";
const REG_DESC_STORAGE_KEY = "ruler_reg_strategy_desc_v1";
const CELL_W = 88;
const CELL_H = 72;
const GAP = 6;
const VP_PAD = 8;

const NEEDS_CARD_DATA = [
  { name: "효율성", cat: "cat-auto", desc: "최소한의 자원과 에너지로 최대한의 결실을 얻고, 질서 있게 일을 처리하고 싶은 욕구", sat: ["홀가분하다", "만족하다"], unsat: ["답답하다", "피곤하다"], action: "우선순위를 정하고 불필요한 단계를 줄여보세요." },
  { name: "효능감", cat: "cat-auto", desc: "어떤 일을 성공적으로 수행할 수 있다는 자신의 능력에 대한 믿음과 확신을 얻고 싶은 마음", sat: ["자신 있다", "활기차다", "든든하다"], unsat: ["막막하다", "회의적이다", "무력하다"], action: "아주 작은 목표를 설정하고 그것을 완수하는 경험을 반복해보세요." },
  { name: "유능감", cat: "cat-auto", desc: "자신의 능력을 신뢰하고, 주어진 과제를 성공적으로 수행할 수 있다는 믿음과 성취감", sat: ["성취감을 느끼다", "자랑스럽다", "자신감이 생긴다"], unsat: ["무력감을 느끼다", "자신을 의심하다", "위축되다"], action: "작은 성공을 경험할 수 있는 목표를 세우고, 이를 달성한 뒤 스스로를 칭찬해주세요." },
  { name: "자유•자율성", cat: "cat-auto", desc: "외부의 압박 없이 자신의 가치와 신념에 따라 스스로 선택하고 행동하고 싶은 마음", sat: ["행복하다", "만족하다"], unsat: ["답답하다", "억울하다"], action: "나만의 시간을 확보하세요." },
  { name: "공정함", cat: "cat-auto", desc: "노력한 만큼 정당한 대우를 받고, 치우침 없이 평등하게 다루어지길 바라는 욕구", sat: ["홀가분하다", "신뢰감을 느끼다"], unsat: ["억울하다", "분개하다"], action: "개인의 편견을 내려놓고 정해진 기준과 원칙에 따라 투명하게 대처해보세요." },
  { name: "명확함", cat: "cat-auto", desc: "상황이나 정보, 상대의 의도를 왜곡 없이 투명하고 확실하게 알고 싶은 욕구", sat: ["홀가분하다", "편안하다"], unsat: ["혼란스럽다", "답답하다"], action: "모호한 짐작을 내려놓고, 구체적인 사실을 확인하거나 상대에게 명확한 질문을 건네보세요." },
  { name: "선택", cat: "cat-auto", desc: "타인에게 휘둘리지 않고 나의 의지로 삶의 방향을 정하고 결정하고 싶은 마음", sat: ["자랑스럽다", "기쁘다"], unsat: ["답답하다", "억울하다"], action: "사소한 결정부터 직관에 따라 결정해 보세요." },
  { name: "혼자만의 시간과 공간", cat: "cat-auto", desc: "타인의 시선에서 벗어나 온전히 나 자신과 마주하며 에너지를 채우고 싶은 욕구", sat: ["편안하다", "만족하다"], unsat: ["답답하다", "불편하다"], action: "조용한 공간에서 1시간 동안 집중해 보세요." },
  { name: "자기표현", cat: "cat-auto", desc: "나만의 고유한 생각, 감정, 개성을 외부로 솔직하게 드러내고 싶은 욕구", sat: ["기쁘다", "자랑스럽다"], unsat: ["답답하다", "부끄럽다"], action: "독창적인 생각을 기록해 보세요." },
  { name: "자기주도", cat: "cat-auto", desc: "내 삶의 주인되어 행동과 선택의 과정을 스스로 이끌어가고 싶은 욕구", sat: ["자유롭다", "당당하다", "활기차다"], unsat: ["무력하다", "답답하다", "억울하다"], action: "오늘 내가 스스로 선택할 수 있는 작은 일 하나를 정해보세요." },
  { name: "책임감", cat: "cat-auto", desc: "주어진 역할이나 행동의 결과에 대해 주체적으로 책임을 지고 완수하려는 의지", sat: ["뿌듯하다", "신뢰받다", "든든하다"], unsat: ["불안하다", "버겁다", "회피하고싶다"], action: "오늘 완수해야 할 작은 과제 하나를 정하고, 끝까지 마무리해보세요." },
  { name: "우정", cat: "cat-conn", desc: "서로 아끼고 신뢰를 나누며 깊은 정서적 유대감을 쌓고 싶은 바람", sat: ["사랑스럽다", "든든하다"], unsat: ["서운하다", "외롭다"], action: "친구에게 안부를 물어보세요." },
  { name: "공동체", cat: "cat-conn", desc: "집단에 속해 서로 돕고 기여하며 연결되어 있음을 느끼고 싶은 욕구", sat: ["뿌듯하다", "든든하다"], unsat: ["소외되다", "불안하다"], action: "이웃에게 가벼운 인사를 건네보세요." },
  { name: "이해", cat: "cat-conn", desc: "나의 진심과 마음이 왜곡 없이 상대에게 정확히 전달되고 수용되기를 바라는 마음", sat: ["감동하다", "편안하다"], unsat: ["서운하다", "답답하다"], action: "소통의 오해를 확인해 보세요." },
  { name: "존중", cat: "cat-conn", desc: "하나의 독립된 인격체로서 가치를 인정받고 소중히 다뤄지길 바라는 마음", sat: ["뿌듯하다", "든든하다"], unsat: ["억울하다", "속상하다"], action: "받고 싶은 대우를 요청하세요." },
  { name: "상호존중", cat: "cat-conn", desc: "서로의 다름을 인정하고, 품격 있는 태도로 존재와 가치를 소중히 여기는 마음", sat: ["존중받다", "든든하다", "편안하다"], unsat: ["무시당하다", "불쾌하다", "비참하다"], action: "상대방의 말을 끝까지 듣고 비판 없이 수용하는 연습을 해보세요." },
  { name: "관심", cat: "cat-conn", desc: "타인에게 소중한 존재로 여겨지고 내 존재가 긍정적으로 인식되기를 바라는 마음", sat: ["반갑다", "행복하다"], unsat: ["서운하다", "외롭다"], action: "나에 대해 질문해달라고 요청하세요." },
  { name: "소통", cat: "cat-conn", desc: "서로의 생각과 느낌을 투명하게 주고받으며 깊은 연결을 맺고 싶은 욕구", sat: ["반갑다", "재미있다"], unsat: ["답답하다", "어색하다"], action: "끝까지 듣고 요약해 보세요." },
  { name: "신뢰", cat: "cat-conn", desc: "서로를 의심 없이 믿고 의지할 수 있는 단단한 관계를 맺고 싶은 바람", sat: ["든든하다", "편안하다"], unsat: ["불안하다", "걱정하다"], action: "작은 도움을 요청해 보세요." },
  { name: "협력", cat: "cat-conn", desc: "공통의 목표를 이루기 위해 서로 힘을 합치고 시너지를 내고 싶은 바람", sat: ["든든하다", "뿌듯하다"], unsat: ["답답하다", "귀찮다"], action: "상대에게 도움을 요청하세요." },
  { name: "연결•친밀함", cat: "cat-conn", desc: "정서적으로 가까워져 깊은 유대감과 따뜻함을 나누고 싶은 욕구", sat: ["사랑스럽다", "설레다"], unsat: ["외롭다", "서운하다"], action: "눈을 맞추며 대화해 보세요." },
  { name: "어울리기", cat: "cat-conn", desc: "타인과 즐겁게 섞여 사회적인 에너지를 가볍고 유쾌하게 나누고 싶은 바람", sat: ["신나다", "재미있다"], unsat: ["어색하다", "외롭다"], action: "가벼운 티타임에 참석하세요." },
  { name: "인정", cat: "cat-conn", desc: "자신의 노력과 능력, 존재 가치를 타인으로부터 긍정적으로 평가받고 존중받고 싶은 욕구", sat: ["뿌듯하다", "자랑스럽다"], unsat: ["억울하다", "무기력하다"], action: "결과뿐만 아니라 노력한 과정에 대해 구체적으로 칭찬해주세요." },
  { name: "공감", cat: "cat-conn", desc: "상대의 마음과 감정을 깊이 이해하고 내 것처럼 함께 느끼고 싶은 욕구", sat: ["감동하다", "따뜻하다"], unsat: ["외롭다", "서운하다"], action: "공감의 한마디를 건네보세요." },
  { name: "포용", cat: "cat-conn", desc: "나의 부족함, 실수, 다름까지도 조건 없이 있는 그대로 받아들여지길 바라는 욕구", sat: ["안심되다", "든든하다"], unsat: ["위축되다", "소외감을 느끼다"], action: "상대의 판단이나 평가 없이 있는 그대로 수용하는 태도를 보여주세요." },
  { name: "수용", cat: "cat-conn", desc: "나의 생각과 현재 모습이 왜곡이나 저항 없이 있는 그대로 인정받기를 바라는 욕구", sat: ["자유롭다", "편안하다"], unsat: ["답답하다", "거부당하다"], action: "상대의 이야기를 바꾸려 하거나 조언하려 하지 말고, '그랬구나' 하며 있는 그대로 비춰주세요." },
  { name: "위로", cat: "cat-conn", desc: "슬픔이나 아픔으로 지친 마음을 타인이 알아주고 따뜻하게 다독여주길 바라는 욕구", sat: ["위안이 되다", "평온하다"], unsat: ["속상하다", "막막하다"], action: "상대의 힘든 마음을 묵묵히 들어주며 따뜻한 온기나 가벼운 지지를 나눠보세요." },
  { name: "마음알아주기", cat: "cat-conn", desc: "평가나 판단 없이 내 감정과 진심을 있는 그대로 알아봐 주길 바라는 욕구", sat: ["감동하다", "든든하다"], unsat: ["억울하다", "서럽다"], action: "감정의 이름을 불러주세요." },
  { name: "소속감", cat: "cat-conn", desc: "특정 집단의 일원으로서 거부당하지 않고 안정을 느끼고 싶은 마음", sat: ["든든하다", "편안하다"], unsat: ["외롭다", "불안하다"], action: "작은 역할을 자원해 보세요." },
  { name: "도움•지지", cat: "cat-conn", desc: "어렵고 힘든 순간에 기댈 수 있는 든든한 조력과 격려를 받고 싶은 마음", sat: ["든든하다", "감사하다"], unsat: ["막막하다", "서럽다"], action: "명확히 도움을 요청하세요." },
  { name: "나눔", cat: "cat-conn", desc: "내가 가진 물질적, 정서적 가치를 대가 없이 전달하며 기쁨을 얻고 싶은 마음", sat: ["행복하다", "뿌듯하다"], unsat: ["속상하다", "허탈하다"], action: "깜짝 선물을 해보세요." },
  { name: "배려", cat: "cat-conn", desc: "타인의 상황과 형편을 세심하게 살피고 마음을 쓰고 싶은 따뜻한 성품", sat: ["뿌듯하다", "따뜻하다"], unsat: ["속상하다", "서운하다"], action: "주변 필요를 살펴보세요." },
  { name: "정서적 배려", cat: "cat-conn", desc: "자신과 타인의 감정 상태를 세심하게 살피며 안전하게 연결되고 싶은 마음", sat: ["따뜻하다", "연결되다", "안심하다"], unsat: ["서운하다", "외롭다", "단절되다"], action: "상대방의 감정 단어에 귀를 기울이고 공감의 한마디를 건네보세요." },
  { name: "보살핌", cat: "cat-conn", desc: "소중한 대상을 따뜻하게 돌보거나, 누군가로부터 돌봄을 받고 싶은 본능적 마음", sat: ["사랑스럽다", "든든하다"], unsat: ["외롭다", "불안하다"], action: "나 자신을 돌보세요." },
  { name: "사랑", cat: "cat-conn", desc: "존재 자체를 아끼고 소중히 여기며 조건 없이 베풀고 받고 싶은 강력한 에너지", sat: ["사랑스럽다", "행복하다"], unsat: ["슬프다", "서럽다"], action: "사랑해라고 전하세요." },
  { name: "안정감", cat: "cat-conn", desc: "예측 가능한 환경과 신뢰 속에서 심리적으로 흔들림 없이 평온함을 유지하고 싶은 욕구", sat: ["편안하다", "차분하다"], unsat: ["불안하다", "초조하다"], action: "일관된 태도와 행동으로 예측 가능한 환경을 제공하고 신뢰를 쌓아주세요." },
  { name: "정서적 안정", cat: "cat-conn", desc: "감정의 기복을 너그럽게 이해받고, 자신의 내면이 존중받으며 심리적인 평화를 누리고 싶은 욕구", sat: ["평온하다", "안온하다"], unsat: ["불안정하다", "예민해지다"], action: "감정의 변화를 있는 그대로 경청하며, 따뜻한 위로와 지지를 보내주세요." },
  { name: "공기", cat: "cat-well", desc: "맑고 깨끗한 숨을 통해 몸을 정화하고 생명을 유지하는 필수적인 에너지", sat: ["편안하다", "만족하다"], unsat: ["답답하다", "괴롭다"], action: "심호흡을 하세요." },
  { name: "음식•주거", cat: "cat-well", desc: "안정적인 삶의 기반을 다지고 신체 에너지를 얻고 싶은 생존의 욕구", sat: ["든든하다", "편안하다"], unsat: ["불안하다", "걱정하다"], action: "건강한 한 끼를 드세요." },
  { name: "건강", cat: "cat-well", desc: "몸과 마음이 질병 없이 활기차고 정상적으로 기능하기를 바라는 상태", sat: ["행복하다", "만족하다"], unsat: ["우울하다", "걱정하다"], action: "물 한 잔을 마셔보세요." },
  { name: "휴식", cat: "cat-well", desc: "지친 몸과 마음의 긴장을 풀고 에너지를 재충전하고 싶은 욕구", sat: ["편안하다", "만족하다"], unsat: ["피곤하다", "짜증나다"], action: "10분간 멈춰보세요." },
  { name: "잠", cat: "cat-well", desc: "하루 동안 소모된 육체적, 정신적 피로를 완전히 회복시키는 필수 조건", sat: ["편안하다", "만족하다"], unsat: ["피곤하다", "예민하다"], action: "스마트폰을 멈추세요." },
  { name: "재미", cat: "cat-well", desc: "단조로운 일상에서 벗어나 신선하고 유쾌한 자극을 즐기고 싶은 욕구", sat: ["신나다", "재미있다"], unsat: ["지루하다", "답답하다"], action: "취미 활동을 하세요." },
  { name: "놀이", cat: "cat-well", desc: "어떠한 목적이나 부담 없이, 순수한 즐거움 자체를 느끼는 모든 활동", sat: ["신나다", "재미있다"], unsat: ["지루하다", "답답하다"], action: "가볍게 낙서하거나 스케치해 보세요." },
  { name: "운동", cat: "cat-well", desc: "몸을 역동적으로 움직여 체력을 기르고 활발한 에너지를 발산하고 싶은 욕구", sat: ["신나다", "만족하다"], unsat: ["피곤하다", "무기력하다"], action: "15분간 산책하세요." },
  { name: "편안함", cat: "cat-well", desc: "아무런 불안이나 불편함 없이 몸과 마음이 이완되어 안정을 찾은 상태", sat: ["편안하다", "만족하다"], unsat: ["불안하다", "불편하다"], action: "편한 옷을 입으세요." },
  { name: "회복", cat: "cat-well", desc: "소모되거나 손상된 에너지를 원래의 건강한 균형 상태로 되돌리고 싶은 욕구", sat: ["뿌듯하다", "편안하다"], unsat: ["무기력하다", "괴롭다"], action: "자연 속으로 나가보세요." },
  { name: "예측가능성", cat: "cat-peace", desc: "앞으로 일어날 상황을 미리 파악하여 심리적 안정을 얻고 싶은 욕구", sat: ["편안하다", "든든하다"], unsat: ["불안하다", "당황하다"], action: "루틴을 만드세요." },
  { name: "일관성", cat: "cat-peace", desc: "언행의 앞뒤가 맞고 변함이 없어 굳건한 신뢰를 유지하고 싶은 바람", sat: ["든든하다", "편안하다"], unsat: ["당황하다", "혼란스럽다"], action: "작은 약속부터 지키세요." },
  { name: "믿음", cat: "cat-peace", desc: "내면의 흔들림을 잡아주는 단단한 가치관이나 신념을 지키고 싶은 마음", sat: ["든든하다", "평온하다"], unsat: ["불안하다", "막막하다"], action: "힘이 되는 문구를 읽으세요." },
  { name: "여유", cat: "cat-peace", desc: "조급함 없이 현재의 순간을 온전히 음미할 수 있는 마음의 공간", sat: ["행복하다", "만족하다"], unsat: ["초조하다", "긴장하다"], action: "일정 사이에 여백을 두세요." },
  { name: "조화", cat: "cat-peace", desc: "주변 환경이나 타인과 갈등 없이 균형을 이루고 싶은 평화로운 상태", sat: ["평온하다", "만족하다"], unsat: ["불편하다", "어색하다"], action: "제3의 길을 질문하세요." },
  { name: "감사", cat: "cat-peace", desc: "삶에서 주어진 소중함과 고마움을 깊이 느끼고 표현하고 싶은 욕구", sat: ["행복하다", "따뜻하다"], unsat: ["속상하다", "허탈하다"], action: "3가지를 기록하세요." },
  { name: "평등", cat: "cat-peace", desc: "차별 없이 누구에게나 균등한 기회와 정당한 대우가 주어지길 바라는 마음", sat: ["편안하다", "만족하다"], unsat: ["분하다", "억울하다"], action: "의견을 정중히 밝히세요." },
  { name: "평화", cat: "cat-peace", desc: "분쟁이나 소음 없이 외부와 내면이 고요하고 조화로운 상태", sat: ["편안하다", "행복하다"], unsat: ["불안하다", "짜증나다"], action: "명상을 해보세요." },
  { name: "안전", cat: "cat-peace", desc: "위험이나 위협으로부터 신체적, 정신적으로 보호받고 싶은 원초적 욕구", sat: ["편안하다", "든든하다"], unsat: ["두렵다", "무섭다"], action: "안전한 사람을 떠올리세요." },
  { name: "보호", cat: "cat-peace", desc: "소중한 가치, 사람, 환경을 외부의 위험으로부터 안전하게 지키고 싶은 마음", sat: ["든든하다", "뿌듯하다"], unsat: ["걱정하다", "무섭다"], action: "식물을 돌보세요." },
  { name: "희망", cat: "cat-peace", desc: "지금보다 더 나은 내일이 올 것이라는 긍정적이고 밝은 믿음", sat: ["기대하다", "설레다"], unsat: ["좌절하다", "우울하다"], action: "작은 변화에 집중하세요." },
  { name: "애도", cat: "cat-peace", desc: "소중한 존재의 상실을 충분히 슬퍼하고 마음을 건강하게 정리하는 과정", sat: ["평온하다", "안도하다"], unsat: ["서럽다", "슬프다"], action: "편지를 써보세요." },
  { name: "슬퍼하기", cat: "cat-peace", desc: "내면의 아픔을 억누르지 않고 눈물 등으로 정화하고 싶은 솔직한 욕구", sat: ["후련하다", "편안하다"], unsat: ["괴롭다", "우울하다"], action: "마음을 충분히 흘려보내 보세요." },
  { name: "진실", cat: "cat-meaning", desc: "거짓 없이 사물의 본질이나 실제 사실을 있는 그대로 마주하고 싶은 욕구", sat: ["편안하다", "당당하다"], unsat: ["혼란스럽다", "억울하다"], action: "사실을 털어놓으세요." },
  { name: "솔직함", cat: "cat-meaning", desc: "꾸밈이나 숨김없이 자신의 내면을 용기 있게 드러내고 싶은 마음", sat: ["자랑스럽다", "편안하다"], unsat: ["부끄럽다", "불편하다"], action: "마음을 표현하세요." },
  { name: "도전", cat: "cat-meaning", desc: "현실에 안주하지 않고 새로운 성취를 위해 위험을 감수하고 싶은 열정", sat: ["신나다", "기대하다"], unsat: ["두렵다", "막막하다"], action: "첫 단계를 실행하세요." },
  { name: "배움", cat: "cat-meaning", desc: "새로운 지식이나 깨달음을 얻어 지적으로 성장하고 싶은 깊은 욕구", sat: ["재미있다", "기대하다"], unsat: ["지루하다", "답답하다"], action: "새로 알게 된 것을 기록하세요." },
  { name: "성취", cat: "cat-meaning", desc: "목표한 바를 끝까지 해내어 스스로 결과물을 만들어내고 싶은 마음", sat: ["뿌듯하다", "자랑스럽다"], unsat: ["좌절하다", "실망하다"], action: "체크 표시를 하세요." },
  { name: "보람", cat: "cat-meaning", desc: "내가 한 행동이 가치 있고 의미 있는 일이었음을 확인하고 싶은 마음", sat: ["뿌듯하다", "만족하다"], unsat: ["허탈하다", "무력하다"], action: "긍정적 영향들을 떠올리세요." },
  { name: "기여", cat: "cat-meaning", desc: "내 능력이나 행동을 통해 사회나 타인에게 긍정적인 영향을 주고 싶은 바람", sat: ["뿌듯하다", "자랑스럽다"], unsat: ["허탈하다", "속상하다"], action: "작은 도움을 실천해 보세요." },
  { name: "능력", cat: "cat-meaning", desc: "어떤 일을 탁월하게 해낼 수 있는 기술과 역량을 탄탄히 갖추고 싶은 욕구", sat: ["자랑스럽다", "든든하다"], unsat: ["위축되다", "부끄럽다"], action: "타인을 도와주세요." },
  { name: "꿈", cat: "cat-meaning", desc: "자신이 바라는 이상적인 가치나 미래의 목표를 실현하고 싶은 간절한 열망", sat: ["기대하다", "설레다"], unsat: ["막막하다", "좌절하다"], action: "계획을 세우세요." },
  { name: "창조성", cat: "cat-meaning", desc: "틀에 박힌 것에서 벗어나 새로운 생각이나 결과물을 만들어내고 싶은 욕구", sat: ["신나다", "설레다"], unsat: ["지루하다", "답답하다"], action: "일상에 변화 시도하세요." },
  { name: "자신감", cat: "cat-meaning", desc: "자신의 능력을 신뢰하며 어떤 일에도 당당하게 마주하고 싶은 내면의 에너지", sat: ["자랑스럽다", "신나다"], unsat: ["위축되다", "초조하다"], action: "기억 3가지를 되새기세요." },
  { name: "자부심", cat: "cat-meaning", desc: "자신의 성취와 존재 가치에 대해 스스로 당당하고 명예롭게 여기고 싶은 마음", sat: ["당당하다", "자랑스럽다", "충만하다"], unsat: ["초라하다", "부끄럽다", "위축되다"], action: "오늘 내가 해낸 작은 성과나 나의 긍정적인 면을 세 가지만 기록해보세요." },
  { name: "축하", cat: "cat-meaning", desc: "이뤄낸 결실이나 기쁜 순간을 기리며 기쁨을 널리 나누고 싶은 마음", sat: ["기쁘다", "감동하다"], unsat: ["서운하다", "속상하다"], action: "작은 보상을 선물하세요." },
  { name: "존재감", cat: "cat-meaning", desc: "어디서나 소외되지 않고 가치 있고 의미 있는 존재로 뚜렷하게 인식되고 싶은 마음", sat: ["자랑스럽다", "뿌듯하다"], unsat: ["위축되다", "허탈하다"], action: "당당히 드러내세요." },
  { name: "평온함", cat: "cat-meaning", desc: "마음의 동요나 불안 없이 고요하고 안녕한 상태를 지속하고 싶은 욕구", sat: ["평화롭다", "안온하다"], unsat: ["불안하다", "초조하다"], action: "숨을 깊게 고르며 이 순간을 음미하세요." }
];

const NEEDS_CATEGORY_EMOJIS = {
  auto: "🦋",
  conn: "🤝",
  well: "🍎",
  peace: "🌿",
  meaning: "💎"
};

const NEEDS_CATEGORY_LABELS = {
  all: "전체 (75)",
  conn: "연결·관계",
  auto: "자율·주도",
  peace: "평화·안전",
  meaning: "의미·성장",
  well: "신체·활력"
};

let activeNeedsCategoryFilter = "all";
let inspectedNeedItem = null;

const MONTH_SHORT = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const CAL_MINI_SVG = `<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>`;
const BOOK_MINI_SVG = `<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path></svg>`;
const EDIT_ICON_SVG = `<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path></svg>`;
const TRASH_ICON_SVG = `<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>`;

const DEFAULT_GLOSSARY = typeof DEFAULT_BOOK_GLOSSARY !== "undefined" ? DEFAULT_BOOK_GLOSSARY : [];
const DEFAULT_REG_STRATEGY_DESCRIPTIONS = typeof REG_STRATEGY_DESCRIPTIONS !== "undefined" ? REG_STRATEGY_DESCRIPTIONS : {};
const SPECIFIC_EMOTION_DATA = typeof EMOTION_SPECIFIC_PROFILES !== "undefined" ? EMOTION_SPECIFIC_PROFILES : {};
const SPECIFIC_STEP_EXAMPLES = typeof RULER_STEP_EMOTION_EXAMPLES !== "undefined" ? RULER_STEP_EMOTION_EXAMPLES : {};
const QUADRANT_BASE_TEMPLATES = typeof QUADRANT_TEMPLATES !== "undefined" ? QUADRANT_TEMPLATES : {
  red: { label: "빨강 영역", groupTitle: "높은 활력·낮은 쾌적함", meaningSuffix: "긴장과 각성이 함께 올라온 상태로,", cognitiveBase: "주의가 위협 단서에 쏠리기 쉬우며,", tipBase: "한 호흡 고르고 사실과 해석을 나누어 보세요.", quote: "감정은 행동으로 이끄는 신호입니다.", cite: "《감정의 발견》", bodyDefault: ["심장 박동 빨라짐", "근육 긴장", "얕은 호흡", "미간 찌푸림"], regDefault: ["메타 모멘트 잠깐 멈춤", "길게 내쉬는 호흡", "사실과 추측 분리하기", "안전한 경계 표현"] },
  yellow: { label: "노랑 영역", groupTitle: "높은 활력·높은 쾌적함", meaningSuffix: "활력과 유쾌함이 함께 높아진 상태로,", cognitiveBase: "기대와 추진력이 커지는 대신 과속하기 쉬우며,", tipBase: "좋은 에너지를 음미하면서도 페이스를 살펴보세요.", quote: "긍정적 정서는 시야와 연결을 넓혀 줍니다.", cite: "《감정의 발견》", bodyDefault: ["활력 상승", "가벼운 미소", "빠른 걸음·말투", "개방적 자세"], regDefault: ["핵심 우선순위 정리", "과속·무리 점검", "감사·성취 기록", "긍정적 연결 나누기"] },
  blue: { label: "파랑 영역", groupTitle: "낮은 활력·낮은 쾌적함", meaningSuffix: "에너지와 쾌적함이 함께 가라앉은 상태로,", cognitiveBase: "무기력이나 위축·자기 비판이 올라오기 쉬우며,", tipBase: "스스로를 몰아붙이기보다 회복과 돌봄을 먼저 살펴보세요.", quote: "가라앉은 감정도 소중한 신호와 욕구를 담고 있습니다.", cite: "《감정의 발견》", bodyDefault: ["어깨 처짐", "기운 빠짐", "한숨·무거움", "말수 감소"], regDefault: ["물 마시기·가벼운 호흡", "핵심 정서적 욕구 확인", "작은 1단계 행동", "신뢰하는 사람에게 연결"] },
  green: { label: "초록 영역", groupTitle: "낮은 활력·높은 쾌적함", meaningSuffix: "차분한 활력과 편안함이 균형을 이룬 상태로,", cognitiveBase: "사고가 명료하고 안정적이지만 중요한 과제를 미룰 수도 있으며,", tipBase: "차분한 균형을 바탕으로 의미 있는 연결과 정리를 이어가 보세요.", quote: "평온한 상태는 깊은 이해와 조율의 좋은 토대가 됩니다.", cite: "《감정의 발견》", bodyDefault: ["호흡이 고르고 편안함", "근육 긴장 완만해짐", "마음이 고요하고 안정됨", "표정·태도가 부드러움"], regDefault: ["현재의 차분한 균형 유지", "감사·안정 기준점 1줄 기록", "중요 대화·정리 과제 진행", "과도한 자극 피하기"] }
};
const RULER_STEP_DETAILS = typeof RULER_STEP_GUIDE_DATA !== "undefined" ? RULER_STEP_GUIDE_DATA : {
  R1: { title: "R · 인식하기 (Recognizing)", sub: "몸과 마음의 신호 알아차리기", desc: "감정이 올라올 때 신체 감각, 표정, 에너지 변화, 생각의 결을 먼저 알아차리는 단계입니다.", quote: "“감정을 알아차리는 것이 변화의 출발점입니다.”", points: ["호흡, 근육 긴장, 심장 박동, 피로도 같은 몸의 신호를 살핍니다.", "지금 내 에너지가 높고 낮은지, 쾌적한지 불편한지 구분합니다."] },
  U: { title: "U · 이해하기 (Understanding)", sub: "원인과 맥락, 결과 살펴보기", desc: "감정을 촉발한 상황과 맥락 단서, 그로 인해 떠오르는 생각과 행동 결과를 차분히 이해하는 단계입니다.", quote: "“모든 감정에는 원인과 맥락이 있습니다.”", points: ["확인된 사실과 머릿속 추측·편향을 나누어 적습니다.", "이 생각과 행동이 나나 관계에 어떤 결과를 낳을지 점검합니다."] },
  L: { title: "L · 이름 붙이기 (Labeling)", sub: "정확한 감정 단어로 명명하기", desc: "막연한 기분을 세밀한 감정 단어로 정확히 이름 붙여 감정 입자성을 높이는 단계입니다.", quote: "“감정에 정확한 이름을 붙이면 감정의 파도가 한결 다스려집니다.”", points: ["단순히 '좋다/나쁘다'를 넘어 지금의 결에 맞는 단어를 고릅니다.", "활력과 쾌적함 좌표와 함께 감정의 강도를 확인합니다."] },
  E: { title: "E · 표현하기 (Expressing)", sub: "상황과 관계에 맞게 전달하기", desc: "감정과 욕구를 비난이나 억압 대신 안전하고 명확한 방식으로 표현하는 단계입니다.", quote: "“진정성 있는 표현은 연결과 이해의 다리가 됩니다.”", points: ["'나(I)' 중심 언어로 내 상태와 바람을 전합니다.", "상대와의 관계, 상황, 정서적 욕구 카드를 함께 고려합니다."] },
  R2: { title: "R · 조절하기 (Regulating)", sub: "목표에 맞게 정서와 행동 조율하기", desc: "지금 상황에 맞는 전략을 선택해 감정의 강도나 방향을 건강하게 조율하는 단계입니다.", quote: "“감정 조절은 감정을 없애는 것이 아니라 현명하게 다루는 것입니다.”", points: ["호흡·멈춤·관점 전환·도움 요청 등 지금 가능한 조절 행동을 고릅니다.", "억누르기보다 상황에 맞는 적응적 조율을 이어갑니다."] }
};

let currentRow = null;
let currentCol = null;
let selectedCell = null;
let lastModalData = null;
let lastActiveEmotionCoords = { r: 6, c: 5 };
let expandedGlossaryIds = new Set();
let editingRecordId = null;
let activeChipCategory = "body";
let inspectedRegStrategyIndex = -1;
let returnModalIdOnTermClose = null;
let guideRawTemplates = null;
let glossaryExtraFieldsVisible = false;

let activePickerTargetId = null;
let pickerViewYear = 2026;
let pickerViewMonth = 11;

function ensureNeedsCardModalExists() {
  let modal = document.getElementById("needsCardModal");
  if (modal) return modal;

  modal = document.createElement("div");
  modal.className = "modal-backdrop";
  modal.id = "needsCardModal";
  modal.onclick = handleModalBackdropClick;
  modal.innerHTML = `
    <div class="modal-dialog needs-modal-dialog" role="dialog" aria-modal="true" aria-labelledby="needsModalTitle" onclick="event.stopPropagation()">
      <div class="modal-header" style="background:#003366; color:#ffffff;">
        <div>
          <div class="modal-emotion-title" id="needsModalTitle">욕구 카드</div>
          <div class="modal-emotion-sub" id="needsModalSub">이해하기·표현하기에 연결할 핵심 욕구를 선택해 보세요</div>
        </div>
        <button type="button" class="modal-close-btn" onclick="closeNeedsCardModal()" aria-label="닫기">✕</button>
      </div>
      <div class="modal-body" id="needsModalBody"></div>
      <div class="modal-footer">
        <button type="button" class="primary" onclick="closeNeedsCardModal()">닫기</button>
      </div>
    </div>
  `;
  document.body.appendChild(modal);
  if (typeof syncBodyModalLockState === "function") {
    syncBodyModalLockState();
  }
  return modal;
}

function openNeedsCardModal(categoryFilter = "all") {
  activeNeedsCategoryFilter = categoryFilter || "all";
  inspectedNeedItem = null;

  const modal = ensureNeedsCardModalExists();
  const titleEl = document.getElementById("needsModalTitle");
  const subEl = document.getElementById("needsModalSub");
  if (titleEl) titleEl.textContent = "욕구 카드";
  if (subEl) subEl.textContent = "이해하기·표현하기에 연결할 핵심 욕구를 선택해 보세요";

  renderNeedsCardModalContent();

  modal.classList.add("open");
  modal.style.display = "flex";
  if (typeof syncBodyModalLockState === "function") {
    syncBodyModalLockState();
  }

  const bodyEl = document.getElementById("needsModalBody");
  if (bodyEl) bodyEl.scrollTop = 0;
}

function closeNeedsCardModal() {
  inspectedNeedItem = null;
  const modal = document.getElementById("needsCardModal");
  if (modal) {
    modal.classList.remove("open");
    modal.style.display = "";
  }
  if (typeof syncBodyModalLockState === "function") {
    syncBodyModalLockState();
  }
}

function selectNeedsCategoryFilter(catKey) {
  activeNeedsCategoryFilter = catKey || "all";
  inspectedNeedItem = null;
  renderNeedsCardModalContent();
}

function openNeedDetailInModal(needItem) {
  inspectedNeedItem = needItem;
  document.getElementById("needsModalTitle").textContent = `욕구 카드 · ${needItem.name}`;
  document.getElementById("needsModalSub").textContent = "충족·미충족 신호와 실천 팁을 확인하세요";
  renderNeedsCardModalContent();
  const bodyEl = document.getElementById("needsModalBody");
  if (bodyEl) bodyEl.scrollTop = 0;
}

function backToNeedsGridInModal() {
  inspectedNeedItem = null;
  document.getElementById("needsModalTitle").textContent = "욕구 카드";
  document.getElementById("needsModalSub").textContent = "이해하기·표현하기에 연결할 핵심 욕구를 선택해 보세요";
  renderNeedsCardModalContent();
}

function applyNeedToExpressingNote(needName) {
  const eInput = document.getElementById("eNote");
  const uInput = document.getElementById("uNote");
  const cleanName = String(needName || "").trim();
  if (!cleanName) return;

  const needTag = `[욕구: ${cleanName}]`;
  if (eInput) {
    const currentVal = String(eInput.value || "").trim();
    if (!currentVal) {
      eInput.value = needTag;
    } else if (!currentVal.includes(needTag)) {
      eInput.value = `${currentVal} ${needTag}`;
    }
    autoResizeField(eInput);
  }
  if (uInput) {
    autoResizeField(uInput);
  }

  closeNeedsCardModal();
  if (eInput) {
    eInput.scrollIntoView({ behavior: "smooth", block: "center" });
    eInput.focus();
  }
  showToast(`'${cleanName}' 욕구를 표현하기에 반영했습니다.`);
}

function renderNeedsCardModalContent() {
  const bodyEl = document.getElementById("needsModalBody");
  if (!bodyEl) return;

  const list = Array.isArray(NEEDS_CARD_DATA) ? NEEDS_CARD_DATA : [];
  const emojiMap = NEEDS_CATEGORY_EMOJIS || {};

  if (inspectedNeedItem) {
    const item = inspectedNeedItem;
    const catKey = String(item.cat || "").replace(/^cat-/, "");
    const satHtml = (item.sat || []).map(s => `<span class="need-tag need-tag-sat">${escapeHTML(s)}</span>`).join("");
    const unsatHtml = (item.unsat || []).map(u => `<span class="need-tag need-tag-unsat">${escapeHTML(u)}</span>`).join("");

    bodyEl.innerHTML = `
      <div class="need-detail-card">
        <div class="need-detail-emoji">${emojiMap[catKey] || "💎"}</div>
        <div class="need-detail-title">${escapeHTML(item.name)}</div>
        <div class="need-detail-desc">${escapeHTML(item.desc)}</div>
        <div>
          <span class="need-state-label">충족 시</span>
          <div>${satHtml}</div>
        </div>
        <div>
          <span class="need-state-label">미충족 시</span>
          <div>${unsatHtml}</div>
        </div>
        <div class="need-action-box">${escapeHTML(item.action)}</div>
        <div class="need-detail-actions">
          <button type="button" onclick="backToNeedsGridInModal()">← 목록으로</button>
          <button type="button" class="primary" onclick="applyNeedToExpressingNote('${escapeHTML(item.name).replace(/'/g, "\\'")}')">표현하기에 반영</button>
        </div>
      </div>
    `;
    return;
  }

  const filterButtonsHtml = Object.entries(NEEDS_CATEGORY_LABELS).map(([key, label]) => {
    const activeClass = activeNeedsCategoryFilter === key ? " active" : "";
    return `<button type="button" class="needs-filter-btn${activeClass}" onclick="selectNeedsCategoryFilter('${key}')">${label}</button>`;
  }).join("");

  const filtered = activeNeedsCategoryFilter === "all"
    ? list
    : list.filter(item => String(item.cat || "").replace(/^cat-/, "") === activeNeedsCategoryFilter);

  const cardsHtml = filtered.map((item, idx) => {
    const catKey = String(item.cat || "").replace(/^cat-/, "");
    return `<button type="button" class="need-card-item need-link-${catKey}" data-need-idx="${idx}">${escapeHTML(item.name)}</button>`;
  }).join("");

  bodyEl.innerHTML = `
    <div class="needs-filter-bar">${filterButtonsHtml}</div>
    <div class="needs-grid" id="needsModalGrid">${cardsHtml}</div>
  `;

  const gridEl = document.getElementById("needsModalGrid");
  if (gridEl) {
    gridEl.querySelectorAll(".need-card-item").forEach(btn => {
      const idx = Number(btn.dataset.needIdx);
      const targetItem = filtered[idx];
      if (targetItem) {
        btn.onclick = () => openNeedDetailInModal(targetItem);
      }
    });
  }
}

function captureGuideTemplatesOnce() {
  if (guideRawTemplates) return;
  const quoteEl = document.getElementById("guideBookQuoteText");
  const bookListEl = document.getElementById("guideBookList");
  const meterListEl = document.getElementById("guideMeterList");
  const rulerListEl = document.getElementById("guideRulerList");

  guideRawTemplates = {
    quoteText: quoteEl ? quoteEl.textContent : "",
    bookItems: bookListEl ? Array.from(bookListEl.children).map(li => li.innerHTML) : [],
    meterItems: meterListEl ? Array.from(meterListEl.children).map(li => li.innerHTML) : [],
    rulerItems: rulerListEl ? Array.from(rulerListEl.children).map(li => li.innerHTML) : []
  };
}

function applyGlossaryBadgesToGuideModal() {
  captureGuideTemplatesOnce();
  if (!guideRawTemplates) return;

  const quoteEl = document.getElementById("guideBookQuoteText");
  if (quoteEl) {
    quoteEl.innerHTML = linkGlossaryTermsInHTML(guideRawTemplates.quoteText, "guideModal");
  }

  const renderList = (listId, rawItems) => {
    const el = document.getElementById(listId);
    if (!el) return;
    el.innerHTML = "";
    rawItems.forEach(rawHtml => {
      const li = document.createElement("li");
      li.innerHTML = linkGlossaryTermsInMarkup(rawHtml, "guideModal");
      el.appendChild(li);
    });
  };

  renderList("guideBookList", guideRawTemplates.bookItems);
  renderList("guideMeterList", guideRawTemplates.meterItems);
  renderList("guideRulerList", guideRawTemplates.rulerItems);
}

function buildEmotionProfile(r, c) {
  const item = MOOD_DATA[r][c];
  const style = getCellStyle(r, c);
  const eTxt = style.energyScore > 0 ? `+${style.energyScore}` : `${style.energyScore}`;
  const pTxt = style.pleasantScore > 0 ? `+${style.pleasantScore}` : `${style.pleasantScore}`;

  const quadKey = (r < 5 && c < 5) ? "red"
    : (r < 5 && c >= 5) ? "yellow"
    : (r >= 5 && c < 5) ? "blue"
    : "green";
  const qBase = QUADRANT_BASE_TEMPLATES[quadKey];

  const specific = SPECIFIC_EMOTION_DATA[item.ko];
  const axisDetail = `좌표 (${eTxt}, ${pTxt}) · ${style.quadShort} · ${style.intensityLevel}`;

  if (specific) {
    return {
      ko: item.ko,
      en: item.en,
      eTxt,
      pTxt,
      bg: style.bg,
      color: style.color,
      quadKey,
      quadShort: style.quadShort,
      intensityLevel: style.intensityLevel,
      categoryType: specific.type,
      categoryDesc: `${axisDetail}\n${qBase.groupTitle}에 속하며, 활력(${style.energyScore})과 쾌적함(${style.pleasantScore})의 조합이 ‘${item.ko}’만의 고유한 정서 결을 만듭니다.`,
      quoteText: specific.quote,
      quoteCite: specific.cite,
      meaning: `‘${item.ko}(${item.en})’은(는) ${specific.meaning}`,
      cognitive: `인지·행동 결과: ${specific.cognitive}`,
      trapAndTip: `유의점 & 팁: ${specific.trapAndTip}`,
      body5: specific.body5,
      reg5: specific.reg5
    };
  }

  const energyWord = style.energyScore >= 3 ? "높은 각성 에너지"
    : style.energyScore >= 1 ? "살아 있는 에너지"
    : style.energyScore <= -3 ? "낮아진 각성 에너지"
    : "차분한 에너지";

  const pleasantWord = style.pleasantScore >= 3 ? "뚜렷한 유쾌함·편안함"
    : style.pleasantScore >= 1 ? "긍정적·안정적 톤"
    : style.pleasantScore <= -3 ? "짙은 불쾌감·무거움"
    : "불편함·긴장 톤";

  const meaning = `‘${item.ko}(${item.en})’은(는) ${energyWord}와 ${pleasantWord}가 맞물린 상태로, ${qBase.meaningSuffix} ‘${item.ko}’ 특유의 맥락과 강도를 지닌 세밀한 정서입니다.`;
  const cognitive = `인지·행동 결과: ${qBase.cognitiveBase} ‘${item.ko}’ 상태에서는 이러한 인지적 기울기가 실제 말투·속도·선택에 반영되기 쉬우므로 한 번 더 점검하는 것이 좋습니다.`;
  const trapAndTip = `유의점 & 팁: ${qBase.tipBase} ‘${item.ko}’라는 이름을 붙인 것만으로도 감정의 윤곽이 또렷해지니, 지금 상황에 맞는 조절 행동을 차분히 이어가 보세요.`;

  const body5 = [
    `${item.ko} 감정에 따른 신체 신호 1`,
    qBase.bodyDefault[0],
    qBase.bodyDefault[1],
    qBase.bodyDefault[2],
    qBase.bodyDefault[3]
  ];

  const reg5 = [
    `${item.ko} 상태 맞춤 조절 1`,
    qBase.regDefault[0],
    qBase.regDefault[1],
    qBase.regDefault[2],
    qBase.regDefault[3]
  ];

  return {
    ko: item.ko,
    en: item.en,
    eTxt,
    pTxt,
    bg: style.bg,
    color: style.color,
    quadKey,
    quadShort: style.quadShort,
    intensityLevel: style.intensityLevel,
    categoryType: `${qBase.groupTitle} · ${style.intensityLevel}`,
    categoryDesc: `${axisDetail}\n${qBase.label} 안에서 ${energyWord}와 ${pleasantWord}가 교차하는 지점입니다.`,
    quoteText: qBase.quote,
    quoteCite: qBase.cite,
    meaning,
    cognitive,
    trapAndTip,
    body5,
    reg5
  };
}

function buildEmotionStepExample(stepKey, profile) {
  const ko = profile.ko;
  const en = profile.en;

  if (SPECIFIC_STEP_EXAMPLES[ko] && SPECIFIC_STEP_EXAMPLES[ko][stepKey]) {
    return SPECIFIC_STEP_EXAMPLES[ko][stepKey];
  }

  const bodySignal = (profile.body5[1] || profile.body5[0] || "호흡과 근육 긴장 변화").replace(/\.$/, "");
  const regAction = (profile.reg5[1] || profile.reg5[0] || "잠시 호흡을 고르며 한 박자 멈추기").replace(/\.$/, "");

  if (stepKey === "R1") {
    if (profile.quadKey === "red") {
      return {
        example: `“대화 도중 갑자기 ${bodySignal} 느낌이 올라온 걸 알아차렸다. 지금 내 몸이 ‘${ko}(${en})’ 상태의 긴장 경보를 보내고 있구나.”`,
        caution: `‘${ko}’ 감정이 올라올 때 몸의 긴장 신호를 무시한 채 곧바로 말로 맞받아치면 후회할 반응이 나오기 쉬우니 신체 감각부터 먼저 살피세요.`
      };
    }
    if (profile.quadKey === "yellow") {
      return {
        example: `“새로운 제안을 듣는 순간 ${bodySignal} 반응이 나타나며 활력이 확 올라왔다. 지금 내 몸이 ‘${ko}(${en})’ 에너지로 움직이고 있구나.”`,
        caution: `‘${ko}’의 높은 에너지가 들뜸이나 과속으로 번져 호흡이 가빠지거나 무리한 일정을 잡게 되지 않도록 페이스를 함께 살피세요.`
      };
    }
    if (profile.quadKey === "blue") {
      return {
        example: `“메시지를 확인한 뒤 ${bodySignal} 느낌이 들면서 기운이 훅 가라앉았다. 지금 내 몸이 ‘${ko}(${en})’ 신호로 쉼과 돌봄을 요청하고 있구나.”`,
        caution: `‘${ko}’ 상태에서 무거워진 몸의 감각을 ‘내가 의지가 약해서’라고 비난하지 말고, 수면 부족이나 누적 피로가 겹쳤는지 먼저 확인하세요.`
      };
    }
    return {
      example: `“잠시 일손을 멈추고 숨을 내쉬자 ${bodySignal} 느낌이 또렷해졌다. 지금 내 몸과 마음이 ‘${ko}(${en})’ 균형에 머물러 있구나.”`,
      caution: `‘${ko}’의 편안한 상태에 머물 때도 작은 피로나 미뤄 둔 우선순위가 있는지 몸과 마음의 신호를 가볍게 점검해 보세요.`
    };
  }

  if (stepKey === "U") {
    if (profile.quadKey === "red") {
      return {
        example: `“예고 없는 일정 변경 통보에 마음이 급격히 ‘${ko}(${en})’ 상태로 치달았지만, 상대가 나를 배려하지 않으려 했다는 생각은 아직 확인되지 않은 추측일 수 있다.”`,
        caution: `‘${ko}’ 감정이 강할 때는 귀인편향으로 상대의 의도를 적대적으로 단정하기 쉬우니, 내가 본 사실과 머릿속 해석을 반드시 나누어 적으세요.`
      };
    }
    if (profile.quadKey === "yellow") {
      return {
        example: `“준비해 온 기획이 좋은 반응을 얻어 ‘${ko}(${en})’ 감정이 커졌지만, 순조로운 분위기 때문에 일정 리스크나 세부 조건을 놓치고 있지는 않은지 점검해 보자.”`,
        caution: `‘${ko}’ 상태의 낙관과 기대감에 휩쓸려 상대의 부담이나 현실적인 제약을 과소평가하지 않도록 맥락을 한 번 더 확인하세요.`
      };
    }
    if (profile.quadKey === "blue") {
      return {
        example: `“기대했던 결과와 달라 마음이 ‘${ko}(${en})’ 쪽으로 가라앉았지만, 오늘의 피로감이 겹쳐 상황 전체를 실제보다 더 어둡게 해석하고 있는 건 아닌지 돌아보자.”`,
        caution: `‘${ko}’ 상태에서는 부수적 기분이 자기 비난이나 체념으로 번지기 쉬우니, 지금 사건의 사실 범위와 내면의 욕구를 차분히 구분하세요.`
      };
    }
    return {
      example: `“업무 마무리를 제시간에 끝내고 여유를 확보한 덕분에 ‘${ko}(${en})’ 마음이 유지되고 있으며, 이 안정감이 주변 대화를 부드럽게 이끌고 있다.”`,
      caution: `‘${ko}’ 상태일 때도 ‘아무 문제 없다’며 중요한 갈등이나 미해결 과제를 덮어 두기만 하지는 않았는지 균형 있게 살피세요.`
    };
  }

  if (stepKey === "L") {
    return {
      example: `“그냥 ‘기분이 묘하다’고 뭉뚱그리지 않고, 활력 ${profile.eTxt}·쾌적함 ${profile.pTxt} 자리의 ‘${ko}(${en})’라고 정확히 이름 붙여 보니 마음의 윤곽이 선명해졌다.”`,
      caution: `‘${ko}’와 비슷한 인접 감정들과 비교해 보며, 지금 내가 겪는 미묘한 결 차이를 가장 잘 담아내는 단어를 선택하세요.`
    };
  }

  if (stepKey === "E") {
    return {
      example: `“지금 내가 조금 ‘${ko}(${en})’ 상태라 생각을 정리할 시간이 잠깐 필요해. 10분 뒤에 핵심부터 차분히 이야기해 보자.”`,
      caution: `‘${ko}’ 감정을 표현할 때 ‘너 때문이야’라는 비난이나 갑작스러운 침묵으로 흐르지 않도록, 내 상태와 바람을 ‘나(I)’ 중심 언어로 전하세요.`
    };
  }

  return {
    example: `“‘${ko}(${en})’ 상태가 길어지지 않도록 자리에서 잠시 숨을 고르며 ‘${regAction}’을(를) 실행하고, 오늘 내가 선택할 다음 행동 한 가지를 정했다.”`,
    caution: `‘${ko}’ 감정을 억지로 누르거나 외면하기만 하지 말고, 지금의 활력과 쾌적함 수준에 맞는 작고 구체적인 조절 행동 하나를 바로 실천해 보세요.`
  };
}

function getGlossaryMatchCandidates(excludeItemId = null) {
  const items = loadGlossary();
  const candidates = [];

  items.forEach(item => {
    if (excludeItemId !== null && String(item.id) === String(excludeItemId)) return;

    const rawTerm = String(item.term || "").trim();
    if (!rawTerm) return;

    candidates.push({ item, matchText: rawTerm });

    const parenMatch = rawTerm.match(/^([^(]+)\s*\(/);
    if (parenMatch && parenMatch[1] && parenMatch[1].trim().length >= 2) {
      candidates.push({ item, matchText: parenMatch[1].trim() });
    }
  });

  return candidates.sort((a, b) => b.matchText.length - a.matchText.length);
}

function linkGlossaryTermsInHTML(plainText, returnModalId = "emotionModal", excludeItemId = null) {
  const raw = String(plainText || "");
  if (!raw) return "";

  const candidates = getGlossaryMatchCandidates(excludeItemId);
  if (candidates.length === 0) {
    return escapeHTML(raw).replace(/\n/g, "<br>");
  }

  const tokens = [];
  let cursor = 0;

  while (cursor < raw.length) {
    let matchedCandidate = null;
    for (let i = 0; i < candidates.length; i++) {
      const cand = candidates[i];
      if (raw.startsWith(cand.matchText, cursor)) {
        matchedCandidate = cand;
        break;
      }
    }

    if (matchedCandidate) {
      const tokenId = `@@GLOSSARY_BADGE_${tokens.length}@@`;
      tokens.push({ tokenId, item: matchedCandidate.item, label: matchedCandidate.matchText });
      cursor += matchedCandidate.matchText.length;
    } else {
      tokens.push({ tokenId: null, ch: raw[cursor] });
      cursor += 1;
    }
  }

  let html = "";
  let textBuffer = "";

  const flushBuffer = () => {
    if (textBuffer) {
      html += escapeHTML(textBuffer).replace(/\n/g, "<br>");
      textBuffer = "";
    }
  };

  tokens.forEach(tok => {
    if (!tok.tokenId) {
      textBuffer += tok.ch;
    } else {
      flushBuffer();
      html += `<button type="button" class="glossary-inline-badge" onclick="event.stopPropagation(); openGlossaryTermDetailModal('${tok.item.id}', '${returnModalId}')">${escapeHTML(tok.label)}</button>`;
    }
  });

  flushBuffer();
  return html;
}

function linkGlossaryTermsInMarkup(markupText, returnModalId = "rulerStepModal", excludeItemId = null) {
  const raw = String(markupText || "");
  if (!raw) return "";

  const parts = raw.split(/(<[^>]+>)/g);
  return parts.map(part => {
    if (!part) return "";
    if (part.startsWith("<") && part.endsWith(">")) {
      return part;
    }
    return linkGlossaryTermsInHTML(part, returnModalId, excludeItemId);
  }).join("");
}

function openGlossaryTermDetailModal(termId, returnModalId = null) {
  const items = loadGlossary();
  const item = items.find(x => String(x.id) === String(termId));
  if (!item) {
    showToast("등록된 용어 정보를 찾을 수 없습니다.");
    return;
  }

  returnModalIdOnTermClose = returnModalId || null;

  document.getElementById("glossaryTermModalTitle").textContent = item.term;
  document.getElementById("glossaryTermModalSub").textContent = item.sub || "《감정의 발견》 용어 노트";
  document.getElementById("glossaryTermSummaryText").innerHTML = escapeHTML(item.desc || "").replace(/\n/g, "<br>");

  const detailStr = (item.detail && item.detail.trim())
    ? item.detail.trim()
    : "등록된 상세 설명이 없습니다.";
  document.getElementById("glossaryTermDetailText").innerHTML = escapeHTML(detailStr).replace(/\n/g, "<br>");

  document.getElementById("glossaryTermModal").classList.add("open");
}

function closeGlossaryTermDetailModal() {
  const termModal = document.getElementById("glossaryTermModal");
  if (!termModal) return;
  termModal.classList.remove("open");

  const targetModalId = returnModalIdOnTermClose;
  returnModalIdOnTermClose = null;

  if (targetModalId) {
    const prevModal = document.getElementById(targetModalId);
    if (prevModal && !prevModal.classList.contains("open")) {
      prevModal.classList.add("open");
    }
  }
}

function loadRegStrategyDescMap() {
  try {
    return JSON.parse(localStorage.getItem(REG_DESC_STORAGE_KEY)) || {};
  } catch {
    return {};
  }
}

function saveRegStrategyDescMap(map) {
  localStorage.setItem(REG_DESC_STORAGE_KEY, JSON.stringify(map));
}

function getRegStrategyDescription(label, emotionKo = "") {
  const map = loadRegStrategyDescMap();
  const scopedKey = `${emotionKo || "기본"}::${label}`;
  if (map[scopedKey] && String(map[scopedKey]).trim()) {
    return String(map[scopedKey]).trim();
  }
  if (map[label] && String(map[label]).trim()) {
    return String(map[label]).trim();
  }
  if (DEFAULT_REG_STRATEGY_DESCRIPTIONS[label]) {
    return DEFAULT_REG_STRATEGY_DESCRIPTIONS[label];
  }
  const emPrefix = emotionKo ? `‘${emotionKo}’ 상태에서 ` : "";
  return `${emPrefix}‘${label}’ 행동을 선택해 지금 내 몸과 마음의 활력·쾌적함 균형을 조율하는 조절 전략입니다.`;
}

function setRegStrategyDescription(label, descText, emotionKo = "") {
  const cleanLabel = String(label || "").trim();
  const cleanDesc = String(descText || "").trim();
  if (!cleanLabel) return;
  const map = loadRegStrategyDescMap();
  if (emotionKo) {
    const scopedKey = `${emotionKo}::${cleanLabel}`;
    if (cleanDesc) map[scopedKey] = cleanDesc;
    else delete map[scopedKey];
  }
  if (cleanDesc) map[cleanLabel] = cleanDesc;
  else delete map[cleanLabel];
  saveRegStrategyDescMap(map);
}

function loadCustomChipsMap() {
  try {
    return JSON.parse(localStorage.getItem(CUSTOM_CHIPS_KEY)) || {};
  } catch {
    return {};
  }
}

function saveCustomChipsMap(map) {
  localStorage.setItem(CUSTOM_CHIPS_KEY, JSON.stringify(map));
}

function getEmotionChips(emotionKo, category, fallbackList = []) {
  const map = loadCustomChipsMap();
  const key = `${emotionKo || "기본"}::${category}`;
  if (Array.isArray(map[key])) {
    return Array.from(new Set(map[key].map(s => String(s).trim()).filter(Boolean)));
  }
  return Array.from(new Set(fallbackList.map(s => String(s).trim()).filter(Boolean)));
}

function setEmotionChips(emotionKo, category, list) {
  const map = loadCustomChipsMap();
  const key = `${emotionKo || "기본"}::${category}`;
  map[key] = Array.from(new Set(list.map(s => String(s).trim()).filter(Boolean)));
  saveCustomChipsMap(map);
}

function clearEmotionChipsOverride(emotionKo, category) {
  const map = loadCustomChipsMap();
  const key = `${emotionKo || "기본"}::${category}`;
  delete map[key];
  saveCustomChipsMap(map);
}

function refreshChipsForProfile(profile) {
  if (!profile) return;
  const prevBody = getActiveChips("bodySignals");
  const prevReg = getActiveChips("regStrategies");
  renderDynamicRulerChips(profile);
  setActiveChips("bodySignals", prevBody);
  setActiveChips("regStrategies", prevReg);
  syncSelectedChipsToNote("bodySignals", "rNote");
  syncSelectedChipsToNote("regStrategies", "regNote");
}

function openChipManagerModal(category) {
  activeChipCategory = category === "reg" ? "reg" : "body";
  const isReg = activeChipCategory === "reg";
  const profile = getActiveEmotionProfile();

  document.getElementById("chipManagerModalTitle").textContent = isReg
    ? "조절하기 버튼 관리"
    : "몸의 상태 버튼 관리";
  document.getElementById("chipManagerModalSub").textContent = isReg
    ? `‘${profile.ko}’ 감정의 조절 버튼과 간략한 설명을 추가 · 수정 · 삭제합니다`
    : `‘${profile.ko}’ 감정의 버튼을 추가 · 수정 · 삭제합니다`;

  document.getElementById("chipImportActions").style.display = isReg ? "flex" : "none";
  const descInput = document.getElementById("chipDescInput");
  descInput.style.display = isReg ? "block" : "none";
  document.getElementById("chipLabelInput").placeholder = isReg
    ? "버튼 문구 또는 JSON 붙여넣기 (예: 호흡을 깊게 쉰다)"
    : "버튼 문구 입력 (예: 호흡을 깊게 쉰다)";

  resetChipForm();
  renderChipManageList();
  document.getElementById("chipManagerModal").classList.add("open");
  requestAnimationFrame(() => {
    autoResizeField(document.getElementById("chipLabelInput"));
    if (isReg) autoResizeField(descInput);
    document.getElementById("chipLabelInput").focus();
  });
}

function closeChipManagerModal() {
  document.getElementById("chipManagerModal").classList.remove("open");
}

function resetChipForm() {
  document.getElementById("chipEditIndex").value = "-1";
  document.getElementById("chipFormHeading").textContent = "새 버튼 추가";
  document.getElementById("chipCancelEditBtn").style.display = "none";
  const inp = document.getElementById("chipLabelInput");
  const descInp = document.getElementById("chipDescInput");
  inp.value = "";
  descInp.value = "";
  autoResizeField(inp);
  autoResizeField(descInp);
}

function getActiveEmotionProfile() {
  if (currentRow !== null && currentCol !== null) {
    return buildEmotionProfile(currentRow, currentCol);
  }
  const fallbackR = lastActiveEmotionCoords ? lastActiveEmotionCoords.r : 6;
  const fallbackC = lastActiveEmotionCoords ? lastActiveEmotionCoords.c : 5;
  return buildEmotionProfile(fallbackR, fallbackC);
}

function getCurrentChipItems() {
  const profile = getActiveEmotionProfile();
  const defaults = activeChipCategory === "reg" ? profile.reg5 : profile.body5;
  return getEmotionChips(profile.ko, activeChipCategory, defaults);
}

function saveChipItem() {
  const inp = document.getElementById("chipLabelInput");
  const descInp = document.getElementById("chipDescInput");
  const rawVal = String(inp.value || "").trim();
  const descVal = String(descInp.value || "").trim();

  if (activeChipCategory === "reg" && (rawVal.startsWith("[") || rawVal.startsWith("{"))) {
    if (fillRegStrategyInputsFromText(rawVal, true)) return;
  }

  if (!rawVal) {
    showToast("버튼 문구를 입력해 주세요.");
    return;
  }

  const profile = getActiveEmotionProfile();
  const items = getCurrentChipItems();
  const editIdx = Number(document.getElementById("chipEditIndex").value);

  if (editIdx >= 0 && editIdx < items.length) {
    const prevLabel = items[editIdx];
    items[editIdx] = rawVal;
    setEmotionChips(profile.ko, activeChipCategory, items);
    if (activeChipCategory === "reg") {
      const finalDesc = descVal || getRegStrategyDescription(prevLabel, profile.ko);
      setRegStrategyDescription(rawVal, finalDesc, profile.ko);
    }
    showToast("버튼 문구와 설명을 수정했습니다.");
  } else {
    if (!items.includes(rawVal)) items.push(rawVal);
    setEmotionChips(profile.ko, activeChipCategory, items);
    if (activeChipCategory === "reg" && descVal) {
      setRegStrategyDescription(rawVal, descVal, profile.ko);
    }
    showToast("새 버튼을 추가했습니다.");
  }

  resetChipForm();
  renderChipManageList();
  refreshChipsForProfile(profile);
}

function editChipItem(idx, e) {
  if (e) e.stopPropagation();
  const items = getCurrentChipItems();
  if (idx < 0 || idx >= items.length) return;
  const profile = getActiveEmotionProfile();

  document.getElementById("chipEditIndex").value = String(idx);
  document.getElementById("chipFormHeading").textContent = "버튼 수정";
  document.getElementById("chipCancelEditBtn").style.display = "inline-block";

  const inp = document.getElementById("chipLabelInput");
  const descInp = document.getElementById("chipDescInput");
  inp.value = items[idx];

  if (activeChipCategory === "reg") {
    descInp.value = getRegStrategyDescription(items[idx], profile.ko);
  } else {
    descInp.value = "";
  }

  autoResizeField(inp);
  autoResizeField(descInp);
  inp.focus();
}

function deleteChipItem(idx, e) {
  if (e) e.stopPropagation();
  const profile = getActiveEmotionProfile();
  const items = getCurrentChipItems();
  if (idx < 0 || idx >= items.length) return;
  items.splice(idx, 1);
  setEmotionChips(profile.ko, activeChipCategory, items);
  if (Number(document.getElementById("chipEditIndex").value) === idx) {
    resetChipForm();
  }
  renderChipManageList();
  refreshChipsForProfile(profile);
  showToast("버튼을 삭제했습니다.");
}

function resetCurrentEmotionChipsToDefault() {
  const profile = getActiveEmotionProfile();
  clearEmotionChipsOverride(profile.ko, activeChipCategory);
  resetChipForm();
  renderChipManageList();
  refreshChipsForProfile(profile);
  showToast("기본 버튼 목록으로 복원했습니다.");
}

function openRegStrategyDescByLabel(label, e) {
  if (e) e.stopPropagation();
  const profile = getActiveEmotionProfile();
  const cleanLabel = String(label || "").trim();
  if (!cleanLabel) return;

  const items = getCurrentChipItems();
  inspectedRegStrategyIndex = items.findIndex(item => item === cleanLabel);

  const desc = getRegStrategyDescription(cleanLabel, profile.ko);
  document.getElementById("regStrategyDescTitle").textContent = "조절하기 전략 설명";
  document.getElementById("regStrategyDescSub").textContent = `‘${profile.ko}’ 감정 · 조절하기`;
  document.getElementById("regStrategyDescLabel").innerHTML = linkGlossaryTermsInHTML(cleanLabel, "regStrategyDescModal");
  document.getElementById("regStrategyDescBody").innerHTML = linkGlossaryTermsInHTML(desc, "regStrategyDescModal");
  document.getElementById("regStrategyEditFromDescBtn").style.display = inspectedRegStrategyIndex >= 0 ? "inline-block" : "none";
  document.getElementById("regStrategyDescModal").classList.add("open");
}

function openRegStrategyDescModal(idx, e) {
  if (e) e.stopPropagation();
  const items = getCurrentChipItems();
  if (idx < 0 || idx >= items.length) return;
  openRegStrategyDescByLabel(items[idx], e);
}

function closeRegStrategyDescModal() {
  if (returnModalIdOnTermClose === "regStrategyDescModal") {
    returnModalIdOnTermClose = null;
  }
  document.getElementById("regStrategyDescModal").classList.remove("open");
  inspectedRegStrategyIndex = -1;
}

function editRegStrategyFromDescModal() {
  const idx = inspectedRegStrategyIndex;
  closeRegStrategyDescModal();
  if (idx >= 0) {
    editChipItem(idx);
  }
}

function renderChipManageList() {
  const listEl = document.getElementById("chipManageList");
  const items = getCurrentChipItems();
  const profile = getActiveEmotionProfile();
  const isReg = activeChipCategory === "reg";
  document.getElementById("chipManageCount").textContent = items.length;

  if (items.length === 0) {
    listEl.innerHTML = `<p style="font-size:0.76rem; color:var(--muted); padding:4px 0;">등록된 버튼이 없습니다. 위 입력창에서 추가해 보세요.</p>`;
    return;
  }

  listEl.innerHTML = "";
  items.forEach((label, idx) => {
    const row = document.createElement("div");
    row.className = "chip-manage-row";

    if (isReg) {
      const shortDesc = getRegStrategyDescription(label, profile.ko);
      row.onclick = () => openRegStrategyDescModal(idx);
      row.innerHTML =
        `<div class="chip-manage-main">` +
          `<span>${escapeHTML(label)}</span>` +
          `<span class="chip-manage-sub">${escapeHTML(shortDesc)}</span>` +
        `</div>` +
        `<div class="chip-manage-actions">` +
          `<button type="button" class="mini-icon-btn" title="간략한 설명 보기" aria-label="간략한 설명 보기" onclick="openRegStrategyDescModal(${idx}, event)">${BOOK_MINI_SVG}</button>` +
          `<button type="button" class="mini-icon-btn" title="수정" aria-label="수정" onclick="editChipItem(${idx}, event)">${EDIT_ICON_SVG}</button>` +
          `<button type="button" class="mini-icon-btn danger" title="삭제" aria-label="삭제" onclick="deleteChipItem(${idx}, event)">${TRASH_ICON_SVG}</button>` +
        `</div>`;
    } else {
      row.innerHTML =
        `<span>${escapeHTML(label)}</span>` +
        `<div class="chip-manage-actions">` +
          `<button type="button" class="mini-icon-btn" title="수정" aria-label="수정" onclick="editChipItem(${idx}, event)">${EDIT_ICON_SVG}</button>` +
          `<button type="button" class="mini-icon-btn danger" title="삭제" aria-label="삭제" onclick="deleteChipItem(${idx}, event)">${TRASH_ICON_SVG}</button>` +
        `</div>`;
    }
    listEl.appendChild(row);
  });
}

function extractRegEntriesFromText(rawText) {
  const cleaned = String(rawText || "")
    .replace(/^```(?:json)?\s*/i, "")
    .replace(/\s*```$/i, "")
    .trim();

  if (!cleaned) return [];

  try {
    const parsed = JSON.parse(cleaned);
    const arr = Array.isArray(parsed)
      ? parsed
      : (parsed && typeof parsed === "object" && (Array.isArray(parsed.strategies) || Array.isArray(parsed.regStrategies))
        ? (parsed.strategies || parsed.regStrategies)
        : (parsed && typeof parsed === "object" ? [parsed] : []));

    const extracted = arr
      .map(entry => {
        if (typeof entry === "string") {
          return { label: entry.trim(), desc: "" };
        }
        if (entry && typeof entry === "object") {
          const label = String(entry.label || entry.title || entry.strategy || entry.text || entry.name || "").trim();
          const desc = String(entry.desc || entry.description || entry.summary || entry.detail || "").trim();
          return { label, desc };
        }
        return null;
      })
      .filter(x => x && x.label);

    if (extracted.length > 0) return extracted;
  } catch {
  }

  const labelMatch = cleaned.match(/"(?:label|title|strategy|text|name)"\s*:\s*"([^"]+)"/i);
  const descMatch = cleaned.match(/"(?:desc|description|summary|detail)"\s*:\s*"([\s\S]*?)"\s*(?:,|})/i);
  if (labelMatch) {
    return [{
      label: labelMatch[1].trim(),
      desc: descMatch ? descMatch[1].trim() : ""
    }];
  }

  return [];
}

function fillRegStrategyInputsFromText(rawText, autoSaveIfSingle = false) {
  const entries = extractRegEntriesFromText(rawText);
  if (entries.length === 0) return false;

  const inp = document.getElementById("chipLabelInput");
  const descInp = document.getElementById("chipDescInput");
  const first = entries[0];

  inp.value = first.label;
  if (first.desc) {
    descInp.value = first.desc;
  }
  autoResizeField(inp);
  autoResizeField(descInp);

  if (entries.length > 1) {
    const profile = getActiveEmotionProfile();
    const currentItems = getCurrentChipItems();
    const nextLabels = [...currentItems];
    entries.forEach(item => {
      if (!nextLabels.includes(item.label)) nextLabels.push(item.label);
      if (item.desc) setRegStrategyDescription(item.label, item.desc, profile.ko);
    });
    setEmotionChips(profile.ko, "reg", nextLabels);
    resetChipForm();
    renderChipManageList();
    refreshChipsForProfile(profile);
    showToast(`조절 버튼 ${entries.length}개를 추가했습니다.`);
    return true;
  }

  if (autoSaveIfSingle) {
    saveChipItem();
    return true;
  }

  showToast("label과 desc를 각각의 입력창에 채웠습니다.");
  return true;
}

function handleRegInputPaste(e) {
  if (activeChipCategory !== "reg") return;
  const clipboardData = e.clipboardData || window.clipboardData;
  const pasted = clipboardData ? clipboardData.getData("text") : "";
  if (!pasted) return;

  const entries = extractRegEntriesFromText(pasted);
  if (entries.length > 0) {
    e.preventDefault();
    fillRegStrategyInputsFromText(pasted, false);
  }
}

function handleRegInputChange() {
  if (activeChipCategory !== "reg") return;
  const inp = document.getElementById("chipLabelInput");
  const descInp = document.getElementById("chipDescInput");
  const candidate = (inp.value || "").trim() || (descInp.value || "").trim();
  if (candidate.startsWith("[") || candidate.startsWith("{") || /"label"\s*:/.test(candidate)) {
    fillRegStrategyInputsFromText(candidate, false);
  }
}

async function pasteRegStrategyFromClipboard() {
  const inp = document.getElementById("chipLabelInput");
  if (navigator.clipboard && navigator.clipboard.readText) {
    try {
      const text = await navigator.clipboard.readText();
      if (text && text.trim()) {
        if (!fillRegStrategyInputsFromText(text, false)) {
          inp.value = text.trim();
          autoResizeField(inp);
          showToast("붙여넣은 내용을 입력창에 채웠습니다.");
        }
        return;
      }
    } catch {
    }
  }
  inp.focus();
  showToast("입력창을 길게 눌러 붙여넣기 하면 label과 desc가 자동으로 나뉩니다.");
}

function importRegStrategyJSON(event) {
  const file = event.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (e) => {
    const text = String(e.target.result || "");
    if (!fillRegStrategyInputsFromText(text, false)) {
      showToast("올바른 조절하기 JSON 형식이 아닙니다.");
    }
  };
  reader.readAsText(file);
  event.target.value = "";
}

function getTodayString() {
  const d = new Date();
  return new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().split("T")[0];
}

function shiftDateString(dateStr, deltaDays) {
  const base = dateStr || getTodayString();
  const [y, m, d] = base.split("-").map(Number);
  const dt = new Date(Date.UTC(y, (m || 1) - 1, (d || 1) + deltaDays));
  return dt.toISOString().split("T")[0];
}

function formatShortPickerDate(dateStr) {
  const [y, m, d] = (dateStr || getTodayString()).split("-").map(Number);
  const monName = MONTH_SHORT[(m || 1) - 1] || "Jan";
  return `${monName} ${d || 1}, ${y || 2026}`;
}

function formatFixedTodayBadgeText(dateStr) {
  return formatShortPickerDate(dateStr);
}

function syncFixedTodayBadge() {
  const todayVal = getTodayString();
  const entryInp = document.getElementById("entryDate");
  if (entryInp) entryInp.value = todayVal;
  const badge = document.getElementById("entryDateFixedBadge");
  if (badge) {
    badge.innerHTML = `${CAL_MINI_SVG}<span>${formatFixedTodayBadgeText(todayVal)}</span>`;
  }
}

function syncDateButtonsDisplay() {
  syncFixedTodayBadge();
  const pairs = [
    ["filterDate", "filterDateBtn"],
    ["modalFilterDate", "modalFilterDateBtn"]
  ];
  pairs.forEach(([inputId, btnId]) => {
    const inp = document.getElementById(inputId);
    const btn = document.getElementById(btnId);
    if (inp && btn) {
      const val = inp.value || getTodayString();
      btn.innerHTML = `${CAL_MINI_SVG}<span>${formatShortPickerDate(val)}</span>`;
    }
  });
}

function stepDate(inputId, deltaDays) {
  const el = document.getElementById(inputId);
  if (!el) return;
  el.value = shiftDateString(el.value, deltaDays);
  syncDateButtonsDisplay();
  handleDateInputChanged(inputId);
}

function setTodayDate(inputId) {
  const el = document.getElementById(inputId);
  if (!el) return;
  el.value = getTodayString();
  syncDateButtonsDisplay();
  handleDateInputChanged(inputId);
}

function handleDateInputChanged(inputId) {
  if (inputId === "filterDate") {
    const modalDate = document.getElementById("modalFilterDate");
    if (modalDate) modalDate.value = document.getElementById("filterDate").value;
    syncDateButtonsDisplay();
    renderHistory();
  } else if (inputId === "modalFilterDate") {
    const filterDate = document.getElementById("filterDate");
    if (filterDate) filterDate.value = document.getElementById("modalFilterDate").value;
    syncDateButtonsDisplay();
    renderHistory();
  }
}

function initPickerYearMonthOptions() {
  const yearSel = document.getElementById("pickerYearSelect");
  const monthSel = document.getElementById("pickerMonthSelect");
  if (!yearSel || !monthSel) return;

  yearSel.innerHTML = "";
  for (let y = 2020; y <= 2035; y++) {
    const opt = document.createElement("option");
    opt.value = y;
    opt.textContent = `${y}년`;
    yearSel.appendChild(opt);
  }

  monthSel.innerHTML = "";
  for (let m = 0; m < 12; m++) {
    const opt = document.createElement("option");
    opt.value = m;
    opt.textContent = `${MONTH_SHORT[m]} (${m + 1}월)`;
    monthSel.appendChild(opt);
  }
}

function openCalendarPicker(targetInputId) {
  if (targetInputId === "entryDate") return;
  activePickerTargetId = targetInputId;
  const el = document.getElementById(targetInputId);
  const val = (el && el.value) ? el.value : getTodayString();
  const [y, m] = val.split("-").map(Number);
  pickerViewYear = y || 2026;
  pickerViewMonth = ((m || 1) - 1);
  renderCalendarPicker();
  const pickerEl = document.getElementById("calendarPickerModal");
  if (pickerEl) pickerEl.classList.add("open");
}

function closeCalendarPicker() {
  const pickerEl = document.getElementById("calendarPickerModal");
  if (pickerEl) pickerEl.classList.remove("open");
  activePickerTargetId = null;
}

function shiftPickerMonth(deltaMonths) {
  const dt = new Date(Date.UTC(pickerViewYear, pickerViewMonth + deltaMonths, 1));
  pickerViewYear = dt.getUTCFullYear();
  pickerViewMonth = dt.getUTCMonth();
  renderCalendarPicker();
}

function onPickerYearMonthChange() {
  const yearSel = document.getElementById("pickerYearSelect");
  const monthSel = document.getElementById("pickerMonthSelect");
  pickerViewYear = Number(yearSel.value);
  pickerViewMonth = Number(monthSel.value);
  renderCalendarPicker();
}

function jumpPickerToToday() {
  const today = getTodayString();
  const [y, m] = today.split("-").map(Number);
  pickerViewYear = y;
  pickerViewMonth = m - 1;
  selectDateFromPicker(today, false);
}

function resetPickerToToday() {
  jumpPickerToToday();
}

function selectDateFromPicker(dateStr, shouldClose = true) {
  if (activePickerTargetId) {
    const targetEl = document.getElementById(activePickerTargetId);
    if (targetEl) {
      targetEl.value = dateStr;
      syncDateButtonsDisplay();
      handleDateInputChanged(activePickerTargetId);
    }
  }
  renderCalendarPicker();
  if (shouldClose) {
    closeCalendarPicker();
  }
}

function renderCalendarPicker() {
  const targetEl = activePickerTargetId ? document.getElementById(activePickerTargetId) : null;
  const selectedVal = (targetEl && targetEl.value) ? targetEl.value : getTodayString();
  const todayVal = getTodayString();

  const titleEl = document.getElementById("pickerHeaderTitle");
  if (titleEl) {
    titleEl.textContent = formatShortPickerDate(selectedVal);
  }

  const yearSel = document.getElementById("pickerYearSelect");
  const monthSel = document.getElementById("pickerMonthSelect");
  if (yearSel) yearSel.value = String(pickerViewYear);
  if (monthSel) monthSel.value = String(pickerViewMonth);

  const gridEl = document.getElementById("pickerDaysGrid");
  if (!gridEl) return;
  gridEl.innerHTML = "";

  const firstDayOfMonth = new Date(Date.UTC(pickerViewYear, pickerViewMonth, 1));
  const startWeekday = firstDayOfMonth.getUTCDay();
  const daysInMonth = new Date(Date.UTC(pickerViewYear, pickerViewMonth + 1, 0)).getUTCDate();
  const daysInPrevMonth = new Date(Date.UTC(pickerViewYear, pickerViewMonth, 0)).getUTCDate();

  for (let i = startWeekday - 1; i >= 0; i--) {
    const dayNum = daysInPrevMonth - i;
    const prevDate = new Date(Date.UTC(pickerViewYear, pickerViewMonth - 1, dayNum));
    const iso = prevDate.toISOString().split("T")[0];
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "picker-day-btn muted";
    btn.textContent = String(dayNum);
    btn.onclick = () => {
      pickerViewYear = prevDate.getUTCFullYear();
      pickerViewMonth = prevDate.getUTCMonth();
      selectDateFromPicker(iso, true);
    };
    gridEl.appendChild(btn);
  }

  for (let d = 1; d <= daysInMonth; d++) {
    const iso = `${pickerViewYear}-${String(pickerViewMonth + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
    const btn = document.createElement("button");
    btn.type = "button";
    let cls = "picker-day-btn";
    if (iso === todayVal) cls += " today";
    if (iso === selectedVal) cls += " selected";
    btn.className = cls;
    btn.textContent = String(d);
    btn.onclick = () => selectDateFromPicker(iso, true);
    gridEl.appendChild(btn);
  }

  const totalCells = gridEl.children.length;
  const targetCells = totalCells <= 35 ? 35 : 42;
  for (let nextD = 1; gridEl.children.length < targetCells; nextD++) {
    const nextDate = new Date(Date.UTC(pickerViewYear, pickerViewMonth + 1, nextD));
    const iso = nextDate.toISOString().split("T")[0];
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "picker-day-btn muted";
    btn.textContent = String(nextD);
    btn.onclick = () => {
      pickerViewYear = nextDate.getUTCFullYear();
      pickerViewMonth = nextDate.getUTCMonth();
      selectDateFromPicker(iso, true);
    };
    gridEl.appendChild(btn);
  }
}

function openRecordListModal() {
  const filterVal = document.getElementById("filterDate").value || getTodayString();
  document.getElementById("modalFilterDate").value = filterVal;
  syncDateButtonsDisplay();
  renderHistory();
  document.getElementById("recordListModal").classList.add("open");
}

function closeRecordListModal() {
  document.getElementById("recordListModal").classList.remove("open");
}

function updateLabelingBadge(text, bg, color) {
  const badge = document.getElementById("lEmotionBadge");
  if (!badge) return;
  badge.textContent = text || "감정을 선택하세요";
  badge.style.backgroundColor = bg || "#e2e8f0";
  badge.style.color = color || "#0f172a";
}

function getCellStyle(r, c) {
  const distR = r < 5 ? (4 - r) : (r - 5);
  const distC = c < 5 ? (4 - c) : (c - 5);
  const intensity = (distR + distC) / 8;

  let bg, color, quadName, quadShort, isDarkBg;
  if (r < 5 && c < 5) {
    quadShort = "빨강 영역 (높은 활력 · 낮은 쾌적함)";
    quadName = "빨강(높은 활력·낮은 쾌적함)";
    const l = Math.round(74 - intensity * 36);
    bg = `hsl(2, 78%, ${l}%)`;
    isDarkBg = l < 56;
    color = isDarkBg ? "#ffffff" : "#450a0a";
  } else if (r < 5 && c >= 5) {
    quadShort = "노랑 영역 (높은 활력 · 높은 쾌적함)";
    quadName = "노랑(높은 활력·높은 쾌적함)";
    const l = Math.round(80 - intensity * 30);
    bg = `hsl(44, 94%, ${l}%)`;
    isDarkBg = false;
    color = "#422006";
  } else if (r >= 5 && c < 5) {
    quadShort = "파랑 영역 (낮은 활력 · 낮은 쾌적함)";
    quadName = "파랑(낮은 활력·낮은 쾌적함)";
    const l = Math.round(74 - intensity * 36);
    bg = `hsl(214, 72%, ${l}%)`;
    isDarkBg = l < 56;
    color = isDarkBg ? "#ffffff" : "#172554";
  } else {
    quadShort = "초록 영역 (낮은 활력 · 높은 쾌적함)";
    quadName = "초록(낮은 활력·높은 쾌적함)";
    const l = Math.round(74 - intensity * 38);
    bg = `hsl(138, 56%, ${l}%)`;
    isDarkBg = l < 54;
    color = isDarkBg ? "#ffffff" : "#052e16";
  }

  const selBorder = isDarkBg ? "#ffffff" : "#0f172a";
  const selRing = isDarkBg ? "rgba(15, 23, 42, 0.75)" : "#ffffff";

  const maxDist = Math.max(distR, distC);
  const intensityLevel = maxDist >= 4 ? "매우 강한 강도 (외곽)"
    : maxDist >= 2 ? "중간 강도"
    : "잔잔한 강도 (중앙 인접)";

  return {
    bg,
    color,
    quadName,
    quadShort,
    intensityLevel,
    selBorder,
    selRing,
    energyScore: Y_SCORES[r],
    pleasantScore: X_SCORES[c]
  };
}

function getChipLabelText(chipEl) {
  const labelSpan = chipEl.querySelector(".chip-label-text");
  if (labelSpan) return labelSpan.textContent.trim();
  return String(chipEl.textContent || "").replace(/\?$/, "").trim();
}

function stripParensLabel(text) {
  return String(text || "").replace(/\s*\([^()]*\)\s*$/, "").trim();
}

function splitNoteEntries(noteText) {
  const raw = String(noteText || "").trim();
  if (!raw) return [];

  const entries = [];
  let current = "";
  let parenDepth = 0;

  for (let i = 0; i < raw.length; i++) {
    const ch = raw[i];
    if (ch === "(") {
      parenDepth += 1;
      current += ch;
    } else if (ch === ")") {
      parenDepth = Math.max(0, parenDepth - 1);
      current += ch;
    } else if (ch === "," && parenDepth === 0) {
      const trimmed = current.trim();
      if (trimmed) entries.push(trimmed);
      current = "";
    } else {
      current += ch;
    }
  }

  const tail = current.trim();
  if (tail) entries.push(tail);
  return entries;
}

function renderDynamicRulerChips(profile) {
  const bodyGroup = document.getElementById("bodySignals");
  const regGroup = document.getElementById("regStrategies");
  const rGuide = document.getElementById("rGuideText");
  const regGuide = document.getElementById("regGuideText");

  const bodyList = getEmotionChips(profile.ko, "body", profile.body5);
  const regList = getEmotionChips(profile.ko, "reg", profile.reg5);

  const badgeHtml = `<span class="inline-emotion-badge" style="background:${profile.bg}; color:${profile.color};">${escapeHTML(profile.ko)}</span>`;

  if (rGuide) {
    rGuide.innerHTML = `${badgeHtml}<span>상태에 맞춘 몸·에너지 신호 버튼 ${bodyList.length}개입니다.</span>`;
  }
  if (regGuide) {
    regGuide.innerHTML = `${badgeHtml}<span>상태에 맞춘 조절하기 버튼 ${regList.length}개입니다.</span>`;
  }

  bodyGroup.innerHTML = "";
  bodyList.forEach(label => {
    const span = document.createElement("span");
    span.className = "chip";
    span.textContent = label;
    span.onclick = () => {
      toggleChip(span);
      syncSelectedChipsToNote("bodySignals", "rNote");
    };
    bodyGroup.appendChild(span);
  });

  regGroup.innerHTML = "";
  regList.forEach(label => {
    const span = document.createElement("span");
    span.className = "chip";
    span.title = getRegStrategyDescription(label, profile.ko);

    const textSpan = document.createElement("span");
    textSpan.className = "chip-label-text";
    textSpan.textContent = label;

    const qBtn = document.createElement("button");
    qBtn.type = "button";
    qBtn.className = "chip-q-btn";
    qBtn.textContent = "?";
    qBtn.title = `${label} 설명 보기`;
    qBtn.setAttribute("aria-label", `${label} 설명 보기`);
    qBtn.onclick = (e) => openRegStrategyDescByLabel(label, e);

    span.appendChild(textSpan);
    span.appendChild(qBtn);

    span.onclick = () => {
      toggleChip(span);
      syncSelectedChipsToNote("regStrategies", "regNote");
    };
    regGroup.appendChild(span);
  });
}

function syncSelectedChipsToNote(chipContainerId, inputId) {
  const activeList = getActiveChips(chipContainerId);
  const inputEl = document.getElementById(inputId);
  if (!inputEl) return;

  const allChipTexts = Array.from(document.querySelectorAll(`#${chipContainerId} .chip`)).map(c => getChipLabelText(c));
  const allChipBases = new Set(allChipTexts.map(stripParensLabel));
  const activeSet = new Set(activeList);
  const activeBases = new Set(activeList.map(stripParensLabel));

  const existingParts = splitNoteEntries(inputEl.value);
  const customParts = existingParts.filter(part => {
    const base = stripParensLabel(part);
    if (activeSet.has(part)) return false;
    if (allChipTexts.includes(part)) return false;
    if (activeBases.has(base) && part.includes("(")) return false;
    if (allChipBases.has(base) && !activeBases.has(base)) return false;
    return true;
  });

  const merged = Array.from(new Set([...activeList, ...customParts]));
  inputEl.value = merged.join(", ");
  autoResizeField(inputEl);
}

function autoResizeField(el) {
  if (!el) return;
  if (el.tagName === "TEXTAREA") {
    const minH = el.id === "rNote" ? 40 : 50;
    el.style.height = "auto";
    el.style.height = `${Math.max(minH, el.scrollHeight)}px`;
  } else if (el.tagName === "INPUT" && el.type === "text") {
    const computed = getComputedStyle(el);
    const padX = (parseFloat(computed.paddingLeft) || 0) + (parseFloat(computed.paddingRight) || 0);
    const fontSize = parseFloat(computed.fontSize) || 13;
    const lineHeight = parseFloat(computed.lineHeight) || Math.round(fontSize * 1.45);
    const padY = (parseFloat(computed.paddingTop) || 0) + (parseFloat(computed.paddingBottom) || 0) + 4;
    const usableWidth = Math.max(40, el.clientWidth - padX);
    const avgCharW = fontSize * 0.62;
    const charsPerLine = Math.max(8, Math.floor(usableWidth / avgCharW));

    const rawLines = String(el.value || "").split("\n");
    let totalLines = 0;
    rawLines.forEach(line => {
      totalLines += Math.max(1, Math.ceil(line.length / charsPerLine));
    });

    el.style.height = `${Math.max(36, totalLines * lineHeight + padY)}px`;
  }
}

function initAutoExpandFields() {
  const fields = document.querySelectorAll("textarea.auto-expand, input[type='text'].auto-expand");
  fields.forEach(field => {
    field.addEventListener("paste", (e) => {
      if (field.id === "chipLabelInput" || field.id === "chipDescInput") {
        handleRegInputPaste(e);
      }
      requestAnimationFrame(() => autoResizeField(field));
    });
    field.addEventListener("input", () => {
      autoResizeField(field);
      if (field.id === "chipLabelInput" || field.id === "chipDescInput") {
        handleRegInputChange();
      }
    });
    field.addEventListener("change", () => autoResizeField(field));
    autoResizeField(field);
  });
  window.addEventListener("resize", () => {
    fields.forEach(field => autoResizeField(field));
  });
}

function loadGlossary() {
  try {
    const raw = localStorage.getItem(GLOSSARY_STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(GLOSSARY_STORAGE_KEY, JSON.stringify(DEFAULT_GLOSSARY));
      return [...DEFAULT_GLOSSARY];
    }
    const parsed = JSON.parse(raw) || [];
    let updated = false;
    const merged = parsed.map(item => {
      if (!item.detail) {
        const def = DEFAULT_GLOSSARY.find(d => d.term === item.term || String(d.id) === String(item.id));
        if (def && def.detail) {
          updated = true;
          return { ...item, detail: def.detail };
        }
      }
      return item;
    });
    if (updated) {
      localStorage.setItem(GLOSSARY_STORAGE_KEY, JSON.stringify(merged));
    }
    return merged;
  } catch {
    return [...DEFAULT_GLOSSARY];
  }
}

function saveGlossary(items) {
  localStorage.setItem(GLOSSARY_STORAGE_KEY, JSON.stringify(items));
  applyGlossaryBadgesToGuideModal();
}

function syncGlossaryExtraFieldsUI() {
  const extraEl = document.getElementById("glossaryExtraFields");
  const titleBtn = document.getElementById("glossaryFormTitle");
  const cancelBtn = document.getElementById("glossaryCancelEditBtn");
  const footerActions = document.getElementById("glossaryFormFooterActions");

  if (extraEl) {
    extraEl.classList.toggle("open", glossaryExtraFieldsVisible);
  }
  if (titleBtn) {
    titleBtn.classList.toggle("is-expanded", glossaryExtraFieldsVisible);
    titleBtn.classList.toggle("is-collapsed", !glossaryExtraFieldsVisible);
  }
  if (footerActions) {
    const hasCancel = cancelBtn && cancelBtn.style.display !== "none";
    footerActions.style.display = hasCancel ? "flex" : "none";
  }
  if (glossaryExtraFieldsVisible) {
    requestAnimationFrame(() => {
      autoResizeField(document.getElementById("glossaryDescInput"));
      autoResizeField(document.getElementById("glossaryDetailInput"));
    });
  }
}

function setGlossaryExtraFieldsVisible(visible) {
  glossaryExtraFieldsVisible = Boolean(visible);
  syncGlossaryExtraFieldsUI();
}

function toggleGlossaryExtraFields() {
  setGlossaryExtraFieldsVisible(!glossaryExtraFieldsVisible);
}

function fillGlossaryFormFields({ term = "", sub = "", desc = "", detail = "" }) {
  const termEl = document.getElementById("glossaryTermInput");
  const tagEl = document.getElementById("glossaryTagInput");
  const descEl = document.getElementById("glossaryDescInput");
  const detailEl = document.getElementById("glossaryDetailInput");

  termEl.value = term;
  tagEl.value = sub;
  descEl.value = desc;
  detailEl.value = detail;

  [termEl, tagEl, descEl, detailEl].forEach(autoResizeField);
}

function parseAndPopulateGlossaryText(rawText) {
  const cleaned = String(rawText || "")
    .replace(/^```(?:json)?\s*/i, "")
    .replace(/\s*```$/i, "")
    .trim();

  if (!cleaned) {
    showToast("붙여넣을 내용이 비어 있습니다.");
    return false;
  }

  try {
    const parsed = JSON.parse(cleaned);
    const target = Array.isArray(parsed)
      ? parsed[0]
      : (parsed && Array.isArray(parsed.glossary) ? parsed.glossary[0] : parsed);

    if (target && typeof target === "object") {
      fillGlossaryFormFields({
        term: String(target.term || target.word || target.title || "").trim(),
        sub: String(target.sub || target.keyword || target.category || "").trim(),
        desc: String(target.desc || target.summary || "").trim(),
        detail: String(target.detail || target.description || "").trim()
      });
      setGlossaryExtraFieldsVisible(true);
      showToast("용어·키워드·요약·상세설명을 자동으로 채웠습니다.");
      return true;
    }
  } catch {
  }

  const lines = cleaned.split(/\r?\n/).map(l => l.trim()).filter(Boolean);
  let term = "";
  let sub = "";
  let desc = "";
  let detailLines = [];

  const labelMap = {
    term: /^(?:용어|단어|term)\s*[:：-]\s*(.+)$/i,
    sub: /^(?:키워드|페이지|분류|keyword|sub)\s*[:：-]\s*(.+)$/i,
    desc: /^(?:핵심\s*요약|요약|간략한\s*설명|desc|summary)\s*[:：-]\s*(.+)$/i,
    detail: /^(?:상세\s*설명|상세한\s*설명|detail|description)\s*[:：-]\s*(.*)$/i
  };

  let hasExplicitLabels = false;
  let currentSection = null;

  lines.forEach(line => {
    let matched = false;
    for (const [key, regex] of Object.entries(labelMap)) {
      const m = line.match(regex);
      if (m) {
        hasExplicitLabels = true;
        currentSection = key;
        const val = (m[1] || "").trim();
        if (key === "term") term = val;
        else if (key === "sub") sub = val;
        else if (key === "desc") desc = val;
        else if (key === "detail" && val) detailLines.push(val);
        matched = true;
        break;
      }
    }
    if (!matched && hasExplicitLabels) {
      if (currentSection === "desc" && !desc) desc = line;
      else detailLines.push(line);
    }
  });

  if (!hasExplicitLabels) {
    if (lines.length === 1) {
      const colonIdx = lines[0].indexOf(":");
      if (colonIdx > 0 && colonIdx < 30) {
        term = lines[0].slice(0, colonIdx).trim();
        desc = lines[0].slice(colonIdx + 1).trim();
      } else {
        term = lines[0];
      }
    } else if (lines.length === 2) {
      term = lines[0];
      desc = lines[1];
    } else if (lines.length === 3) {
      term = lines[0];
      desc = lines[1];
      detailLines = [lines[2]];
    } else {
      term = lines[0];
      sub = lines[1];
      desc = lines[2];
      detailLines = lines.slice(3);
    }
  }

  fillGlossaryFormFields({
    term,
    sub,
    desc,
    detail: detailLines.join("\n")
  });
  setGlossaryExtraFieldsVisible(true);
  showToast("붙여넣은 내용을 입력창에 자동으로 채웠습니다.");
  return true;
}

async function pasteGlossaryFromClipboard() {
  if (navigator.clipboard && navigator.clipboard.readText) {
    try {
      const text = await navigator.clipboard.readText();
      if (text && text.trim()) {
        parseAndPopulateGlossaryText(text);
        return;
      }
    } catch {
    }
  }
  openPasteFallbackModal();
}

function openPasteFallbackModal() {
  document.getElementById("pasteFallbackTitle").textContent = "용어 내용 붙여넣기";
  document.getElementById("pasteFallbackSub").textContent = "복사한 JSON 또는 용어 설명을 아래에 붙여넣으세요";
  const ta = document.getElementById("pasteFallbackTextarea");
  ta.value = "";
  document.getElementById("pasteFallbackModal").classList.add("open");
  requestAnimationFrame(() => {
    autoResizeField(ta);
    ta.focus();
  });
}

function closePasteFallbackModal() {
  document.getElementById("pasteFallbackModal").classList.remove("open");
}

function applyPasteFallbackText() {
  const ta = document.getElementById("pasteFallbackTextarea");
  if (parseAndPopulateGlossaryText(ta.value)) {
    closePasteFallbackModal();
  }
}

function importGlossaryJSON(event) {
  const file = event.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (e) => {
    try {
      const parsed = JSON.parse(e.target.result);
      const incoming = Array.isArray(parsed)
        ? parsed
        : (parsed && Array.isArray(parsed.glossary) ? parsed.glossary : null);

      if (!incoming || incoming.length === 0) {
        throw new Error("empty");
      }

      const current = loadGlossary();
      let addedCount = 0;
      let updatedCount = 0;

      incoming.forEach((rawItem, idx) => {
        if (!rawItem || !rawItem.term) return;
        const term = String(rawItem.term).trim();
        const sub = rawItem.sub ? String(rawItem.sub).trim() : "《감정의 발견》 노트";
        const desc = rawItem.desc ? String(rawItem.desc).trim() : (rawItem.detail ? String(rawItem.detail).trim() : "");
        const detail = rawItem.detail ? String(rawItem.detail).trim() : "";

        if (!term || (!desc && !detail)) return;

        const existIdx = current.findIndex(x => x.term.trim() === term);
        if (existIdx !== -1) {
          current[existIdx] = {
            ...current[existIdx],
            sub: sub || current[existIdx].sub,
            desc: desc || current[existIdx].desc,
            detail: detail || current[existIdx].detail
          };
          updatedCount++;
        } else {
          const newId = Date.now() + idx;
          current.unshift({
            id: newId,
            term,
            sub,
            desc: desc || detail,
            detail
          });
          addedCount++;
        }
      });

      expandedGlossaryIds.clear();
      saveGlossary(current);
      renderGlossaryList();
      showToast(`용어 불러오기 완료 (추가 ${addedCount}개 · 갱신 ${updatedCount}개)`);
    } catch {
      showToast("올바른 용어 JSON 형식이 아닙니다.");
    }
  };
  reader.readAsText(file);
  event.target.value = "";
}

function openGlossaryModal() {
  expandedGlossaryIds.clear();
  resetGlossaryForm();
  renderGlossaryList();
  document.getElementById("glossaryModal").classList.add("open");
  const glossaryBody = document.querySelector("#glossaryModal .modal-body");
  if (glossaryBody) glossaryBody.scrollTop = 0;
  requestAnimationFrame(() => {
    autoResizeField(document.getElementById("glossaryTermInput"));
    autoResizeField(document.getElementById("glossaryTagInput"));
    autoResizeField(document.getElementById("glossaryDescInput"));
    autoResizeField(document.getElementById("glossaryDetailInput"));
  });
}

function closeGlossaryModal() {
  if (returnModalIdOnTermClose === "glossaryModal") {
    returnModalIdOnTermClose = null;
  }
  document.getElementById("glossaryModal").classList.remove("open");
}

function resetGlossaryForm() {
  document.getElementById("glossaryEditId").value = "";
  const titleBtn = document.getElementById("glossaryFormTitle");
  if (titleBtn) titleBtn.textContent = "새 용어 추가";
  const cancelBtn = document.getElementById("glossaryCancelEditBtn");
  if (cancelBtn) cancelBtn.style.display = "none";
  fillGlossaryFormFields({ term: "", sub: "", desc: "", detail: "" });
  setGlossaryExtraFieldsVisible(false);
}

function saveGlossaryItem() {
  const termEl = document.getElementById("glossaryTermInput");
  const tagEl = document.getElementById("glossaryTagInput");
  const descEl = document.getElementById("glossaryDescInput");
  const detailEl = document.getElementById("glossaryDetailInput");
  const editId = document.getElementById("glossaryEditId").value;

  const term = termEl.value.trim();
  const sub = tagEl.value.trim();
  const desc = descEl.value.trim();
  const detail = detailEl.value.trim();

  if (!term) {
    showToast("용어를 입력해 주세요.");
    termEl.focus();
    return;
  }

  if (!desc && !detail) {
    setGlossaryExtraFieldsVisible(true);
    showToast("핵심 요약 또는 상세 설명을 입력해 주세요.");
    descEl.focus();
    return;
  }

  const finalDesc = desc || detail;
  const items = loadGlossary();
  if (editId) {
    const idx = items.findIndex(x => String(x.id) === String(editId));
    if (idx !== -1) {
      items[idx] = { ...items[idx], term, sub, desc: finalDesc, detail };
      expandedGlossaryIds.add(String(items[idx].id));
    }
    showToast("용어 설명을 수정했습니다.");
  } else {
    const newId = Date.now();
    items.unshift({
      id: newId,
      term,
      sub: sub || "《감정의 발견》 노트",
      desc: finalDesc,
      detail
    });
    if (detail) {
      expandedGlossaryIds.add(String(newId));
    }
    showToast("새 용어를 저장했습니다.");
  }

  saveGlossary(items);
  resetGlossaryForm();
  renderGlossaryList();
}

function toggleGlossaryDetail(id) {
  const key = String(id);
  if (expandedGlossaryIds.has(key)) {
    expandedGlossaryIds.delete(key);
  } else {
    expandedGlossaryIds.add(key);
  }
  renderGlossaryList();
}

function editGlossaryItem(id, e) {
  if (e) e.stopPropagation();
  const item = loadGlossary().find(x => String(x.id) === String(id));
  if (!item) return;

  document.getElementById("glossaryEditId").value = item.id;
  const titleBtn = document.getElementById("glossaryFormTitle");
  if (titleBtn) titleBtn.textContent = "용어 수정";
  const cancelBtn = document.getElementById("glossaryCancelEditBtn");
  if (cancelBtn) cancelBtn.style.display = "inline-block";

  fillGlossaryFormFields({
    term: item.term,
    sub: item.sub || "",
    desc: item.desc || "",
    detail: item.detail || ""
  });
  setGlossaryExtraFieldsVisible(true);
  document.getElementById("glossaryTermInput").focus();
}

function deleteGlossaryItem(id, e) {
  if (e) e.stopPropagation();
  if (!confirm("이 용어를 삭제할까요?")) return;
  expandedGlossaryIds.delete(String(id));
  saveGlossary(loadGlossary().filter(x => String(x.id) !== String(id)));
  renderGlossaryList();
  showToast("용어를 삭제했습니다.");
}

function renderGlossaryList() {
  const listEl = document.getElementById("glossaryList");
  const keyword = (document.getElementById("glossarySearchInput").value || "").trim().toLowerCase();
  let items = loadGlossary();

  if (keyword) {
    items = items.filter(it =>
      it.term.toLowerCase().includes(keyword) ||
      (it.sub && it.sub.toLowerCase().includes(keyword)) ||
      (it.desc && it.desc.toLowerCase().includes(keyword)) ||
      (it.detail && it.detail.toLowerCase().includes(keyword))
    );
  }

  document.getElementById("glossaryCount").textContent = items.length;
  if (items.length === 0) {
    listEl.innerHTML = `<p style="font-size:0.76rem; color:var(--muted); padding:4px 0;">등록된 용어가 없습니다.</p>`;
    return;
  }

  listEl.innerHTML = "";
  items.forEach(item => {
    const isExpanded = expandedGlossaryIds.has(String(item.id));
    const detailText = (item.detail && item.detail.trim())
      ? item.detail.trim()
      : "등록된 상세 설명이 없습니다. 우측 수정 아이콘을 눌러 상세 설명을 추가해 보세요.";

    const div = document.createElement("div");
    div.className = `glossary-item${isExpanded ? " expanded" : ""}`;
    div.onclick = () => toggleGlossaryDetail(item.id);

    const detailHtml = isExpanded
      ? `<div class="glossary-detail-box"><span class="glossary-detail-label">상세 설명</span><div class="glossary-detail-text">${linkGlossaryTermsInHTML(detailText, "glossaryModal", item.id)}</div></div>`
      : "";

    div.innerHTML =
      `<div class="glossary-item-top">` +
        `<div>` +
          `<span class="glossary-term">${escapeHTML(item.term)}</span>` +
          `${item.sub ? `<span class="glossary-sub"> · ${escapeHTML(item.sub)}</span>` : ""}` +
        `</div>` +
        `<div class="glossary-actions">` +
          `<button type="button" class="mini-icon-btn" title="수정" aria-label="수정" onclick="editGlossaryItem(${item.id}, event)">${EDIT_ICON_SVG}</button>` +
          `<button type="button" class="mini-icon-btn danger" title="삭제" aria-label="삭제" onclick="deleteGlossaryItem(${item.id}, event)">${TRASH_ICON_SVG}</button>` +
        `</div>` +
      `</div>` +
      `<div class="glossary-desc">${linkGlossaryTermsInHTML(item.desc, "glossaryModal", item.id)}</div>` +
      detailHtml;
    listEl.appendChild(div);
  });
}

function openRulerStepModal(stepKey) {
  const detail = RULER_STEP_DETAILS[stepKey];
  if (!detail) return;

  const profile = getActiveEmotionProfile();
  const customPair = buildEmotionStepExample(stepKey, profile);

  document.getElementById("rulerStepModalTitle").textContent = detail.title;
  document.getElementById("rulerStepModalSub").textContent = detail.sub;
  document.getElementById("rulerStepModalDesc").innerHTML = `<p class="modal-paragraph">${linkGlossaryTermsInHTML(detail.desc, "rulerStepModal")}</p>`;
  document.getElementById("rulerStepModalQuote").innerHTML = linkGlossaryTermsInHTML(detail.quote, "rulerStepModal");

  const bannerEl = document.getElementById("rulerStepEmotionBanner");
  if (bannerEl) {
    bannerEl.innerHTML =
      `<span class="inline-emotion-badge" style="background:${profile.bg}; color:${profile.color};">${escapeHTML(profile.ko)} (${escapeHTML(profile.en)})</span>` +
      `<span class="meta-tag">활력 ${profile.eTxt} · 쾌적함 ${profile.pTxt}</span>`;
  }

  document.getElementById("rulerStepModalExample").innerHTML =
    `<p class="modal-paragraph"><strong>적용 예시:</strong> ${linkGlossaryTermsInHTML(customPair.example, "rulerStepModal")}</p>` +
    `<p class="modal-paragraph"><strong>주의할 점:</strong> ${linkGlossaryTermsInHTML(customPair.caution, "rulerStepModal")}</p>`;

  const pointsEl = document.getElementById("rulerStepModalPoints");
  pointsEl.innerHTML = "";
  detail.points.forEach(pt => {
    const li = document.createElement("li");
    li.innerHTML = linkGlossaryTermsInMarkup(pt, "rulerStepModal");
    pointsEl.appendChild(li);
  });

  document.getElementById("rulerStepModal").classList.add("open");
}

function closeRulerStepModal() {
  if (returnModalIdOnTermClose === "rulerStepModal") {
    returnModalIdOnTermClose = null;
  }
  document.getElementById("rulerStepModal").classList.remove("open");
}

function openGuideModal(tab = "book") {
  applyGlossaryBadgesToGuideModal();
  switchGuideTab(tab);
  document.getElementById("guideModal").classList.add("open");
}

function closeGuideModal() {
  if (returnModalIdOnTermClose === "guideModal") {
    returnModalIdOnTermClose = null;
  }
  document.getElementById("guideModal").classList.remove("open");
}

function switchGuideTab(tab) {
  const map = {
    book: { btn: "tabBtnBook", pane: "guidePaneBook" },
    meter: { btn: "tabBtnMeter", pane: "guidePaneMeter" },
    ruler: { btn: "tabBtnRuler", pane: "guidePaneRuler" }
  };
  Object.entries(map).forEach(([key, item]) => {
    document.getElementById(item.btn).classList.toggle("active", key === tab);
    document.getElementById(item.pane).style.display = key === tab ? "block" : "none";
  });
}

function openSettingsModal() {
  document.getElementById("settingsModal").classList.add("open");
}

function closeSettingsModal() {
  document.getElementById("settingsModal").classList.remove("open");
}

function clearAllRecords() {
  if (!confirm("저장된 모든 RULER 기록을 삭제할까요?")) return;
  saveRecords([]);
  editingRecordId = null;
  updateRecordEditUI();
  renderHistory();
  closeSettingsModal();
  showToast("모든 기록을 삭제했습니다.");
}

function findCoordsByEmotionText(text) {
  const cleaned = String(text || "").trim();
  if (!cleaned) return null;
  const koOnly = cleaned.split("(")[0].trim();

  for (let r = 0; r < MOOD_DATA.length; r++) {
    for (let c = 0; c < MOOD_DATA[r].length; c++) {
      const item = MOOD_DATA[r][c];
      if (
        item.ko === cleaned ||
        item.ko === koOnly ||
        item.en.toLowerCase() === cleaned.toLowerCase() ||
        `${item.ko} (${item.en})`.toLowerCase() === cleaned.toLowerCase()
      ) {
        return { r, c };
      }
    }
  }
  return null;
}

function openLabeledEmotionModal() {
  const badgeEl = document.getElementById("lEmotionBadge");
  const matched = findCoordsByEmotionText(badgeEl ? badgeEl.textContent : "");
  if (matched) {
    applyCoordinates(matched.r, matched.c, { alignY: true, alignX: true });
    openEmotionModal(matched.r, matched.c);
    return;
  }
  if (currentRow !== null && currentCol !== null) {
    openEmotionModal(currentRow, currentCol);
    return;
  }
  showToast("이름 붙이기에서 무드 미터 감정을 선택해 주세요.");
}

function selectQuickRegulation(emotionKo, strategyText) {
  const regInput = document.getElementById("regNote");
  regInput.value = strategyText;
  autoResizeField(regInput);
  closeEmotionModal();
  regInput.scrollIntoView({ behavior: "smooth", block: "center" });
  showToast(`'${strategyText}'를 조절하기에 입력했습니다.`);
}

function openEmotionModal(r, c) {
  const info = buildEmotionProfile(r, c);
  lastModalData = info;

  const header = document.getElementById("modalHeader");
  header.style.backgroundColor = info.bg;
  header.style.color = info.color;

  document.getElementById("modalEmotionTitle").textContent = `${info.ko} (${info.en})`;
  document.getElementById("modalEmotionCoord").textContent = `활력 ${info.eTxt} · 쾌적함 ${info.pTxt} · ${info.intensityLevel}`;

  const tagsEl = document.getElementById("modalCategoryTags");
  tagsEl.innerHTML = `
    <span class="meta-tag">${info.quadShort}</span>
    <span class="meta-tag">${info.categoryType}</span>
  `;
  document.getElementById("modalCategoryDesc").innerHTML = `<p class="modal-paragraph">${linkGlossaryTermsInHTML(info.categoryDesc, "emotionModal")}</p>`;

  document.getElementById("modalBookQuoteText").innerHTML = linkGlossaryTermsInHTML(info.quoteText, "emotionModal");
  document.getElementById("modalBookQuoteCite").textContent = info.quoteCite;
  document.getElementById("modalEmotionMeaning").innerHTML = `<p class="modal-paragraph">${linkGlossaryTermsInHTML(info.meaning, "emotionModal")}</p>`;
  document.getElementById("modalCognitiveEffect").innerHTML = `<p class="modal-paragraph">${linkGlossaryTermsInHTML(info.cognitive, "emotionModal")}</p>`;
  document.getElementById("modalTrapAndTip").innerHTML = `<p class="modal-paragraph">${linkGlossaryTermsInHTML(info.trapAndTip, "emotionModal")}</p>`;

  const regList = getEmotionChips(info.ko, "reg", info.reg5);
  const chipsEl = document.getElementById("modalStrategyChips");
  chipsEl.innerHTML = "";
  regList.forEach(st => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "quick-reg-btn";
    btn.textContent = `+ ${st}`;
    btn.onclick = () => selectQuickRegulation(info.ko, st);
    chipsEl.appendChild(btn);
  });

  document.getElementById("emotionModal").classList.add("open");
}

function openCurrentEmotionModal() {
  if (currentRow === null || currentCol === null) {
    showToast("먼저 감정을 선택해 주세요.");
    return;
  }
  openEmotionModal(currentRow, currentCol);
}

function closeEmotionModal() {
  if (returnModalIdOnTermClose === "emotionModal") {
    returnModalIdOnTermClose = null;
  }
  document.getElementById("emotionModal").classList.remove("open");
}

function handleModalBackdropClick(e) {
  if (e.target.id === "glossaryTermModal") {
    closeGlossaryTermDetailModal();
    return;
  }
  if (e.target.id === "regStrategyDescModal") {
    closeRegStrategyDescModal();
    return;
  }
  if (e.target.id === "chipManagerModal") {
    closeChipManagerModal();
    return;
  }
  if (e.target.id === "needsCardModal") {
    closeNeedsCardModal();
    return;
  }
  if (e.target.id === "calendarPickerModal") {
    closeCalendarPicker();
    return;
  }
  if (e.target.id === "emotionModal") closeEmotionModal();
  if (e.target.id === "guideModal") closeGuideModal();
  if (e.target.id === "settingsModal") closeSettingsModal();
  if (e.target.id === "rulerStepModal") closeRulerStepModal();
  if (e.target.id === "glossaryModal") closeGlossaryModal();
  if (e.target.id === "pasteFallbackModal") closePasteFallbackModal();
  if (e.target.id === "recordListModal") closeRecordListModal();
}

function applyModalStrategyToWorkbook() {
  if (!lastModalData) return;
  const regList = getEmotionChips(lastModalData.ko, "reg", lastModalData.reg5);
  const firstStrategy = regList[0] || "";
  selectQuickRegulation(lastModalData.ko, firstStrategy);
}

function renderAxisSelectors() {
  const xBar = document.getElementById("xScoreBar");
  const yCol = document.getElementById("yScoreCol");
  xBar.innerHTML = "";
  yCol.innerHTML = "";

  X_SCORES.forEach((score, c) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "score-btn";
    btn.dataset.col = c;
    btn.textContent = score > 0 ? `+${score}` : `${score}`;
    btn.onclick = () => onSelectX(c);
    xBar.appendChild(btn);
  });

  Y_SCORES.forEach((score, r) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "score-btn";
    btn.dataset.row = r;
    btn.textContent = score > 0 ? `+${score}` : `${score}`;
    btn.onclick = () => onSelectY(r);
    yCol.appendChild(btn);
  });
}

function renderGrid() {
  const grid = document.getElementById("moodGrid");
  grid.innerHTML = "";

  let lastTapKey = "";
  let lastTapTime = 0;

  MOOD_DATA.forEach((row, r) => {
    row.forEach((item, c) => {
      const style = getCellStyle(r, c);
      const div = document.createElement("div");
      div.className = "cell";
      div.dataset.row = r;
      div.dataset.col = c;
      div.style.backgroundColor = style.bg;
      div.style.color = style.color;
      div.style.setProperty("--sel-border", style.selBorder);
      div.style.setProperty("--sel-ring", style.selRing);
      const displayKo = (r === 9 && c === 3 && item.ko === "초조한") ? "긴장한" : item.ko;
      div.innerHTML = `<span class="ko">${displayKo}</span><span class="en">${item.en}</span>`;

      div.addEventListener("click", () => {
        const now = Date.now();
        const key = `${r}-${c}`;
        applyCoordinates(r, c, { alignY: true, alignX: true });

        if (lastTapKey === key && (now - lastTapTime) < 360) {
          lastTapKey = "";
          lastTapTime = 0;
          openEmotionModal(r, c);
        } else {
          lastTapKey = key;
          lastTapTime = now;
        }
      });

      div.addEventListener("dblclick", (e) => {
        e.preventDefault();
        openEmotionModal(r, c);
      });

      grid.appendChild(div);
    });
  });
}

function centerRowLine(r) {
  const vp = document.getElementById("moodViewport");
  if (!vp || r === null || r === undefined) return;

  const rowStep = CELL_H + GAP;
  const rowCenterInContent = VP_PAD + r * rowStep + CELL_H / 2;
  const targetTop = Math.round(rowCenterInContent - vp.clientHeight / 2);
  const maxTop = Math.max(0, vp.scrollHeight - vp.clientHeight);

  vp.scrollTo({
    top: Math.max(0, Math.min(maxTop, targetTop)),
    left: vp.scrollLeft,
    behavior: "smooth"
  });
}

function centerColLine(c) {
  const vp = document.getElementById("moodViewport");
  if (!vp || c === null || c === undefined) return;

  const colStep = CELL_W + GAP;
  const colCenterInContent = VP_PAD + c * colStep + CELL_W / 2;
  const targetLeft = Math.round(colCenterInContent - vp.clientWidth / 2);
  const maxLeft = Math.max(0, vp.scrollWidth - vp.clientWidth);

  vp.scrollTo({
    top: vp.scrollTop,
    left: Math.max(0, Math.min(maxLeft, targetLeft)),
    behavior: "smooth"
  });
}

function onSelectY(r) {
  const nextCol = currentCol !== null ? currentCol : 5;
  applyCoordinates(r, nextCol, { alignY: true, alignX: false });
}

function onSelectX(c) {
  const nextRow = currentRow !== null ? currentRow : 6;
  applyCoordinates(nextRow, c, { alignY: false, alignX: true });
}

function applyCoordinates(r, c, alignOpts = { alignY: false, alignX: false }) {
  currentRow = r;
  currentCol = c;
  lastActiveEmotionCoords = { r, c };

  document.querySelectorAll("#yScoreCol .score-btn").forEach(btn => {
    btn.classList.toggle("active", Number(btn.dataset.row) === r);
  });
  document.querySelectorAll("#xScoreBar .score-btn").forEach(btn => {
    btn.classList.toggle("active", Number(btn.dataset.col) === c);
  });

  document.querySelectorAll(".cell").forEach(el => {
    const er = Number(el.dataset.row);
    const ec = Number(el.dataset.col);
    el.classList.toggle("selected", er === r && ec === c);
  });

  if (alignOpts.alignY) {
    centerRowLine(r);
  }
  if (alignOpts.alignX) {
    centerColLine(c);
  }

  const profile = buildEmotionProfile(r, c);

  selectedCell = {
    r, c,
    ko: profile.ko,
    en: profile.en,
    bg: profile.bg,
    color: profile.color,
    quadName: profile.quadShort,
    energy: Y_SCORES[r],
    pleasant: X_SCORES[c]
  };

  const badge = document.getElementById("selectedBadge");
  badge.textContent = `${profile.ko} (${profile.eTxt}, ${profile.pTxt})`;
  badge.style.backgroundColor = profile.bg;
  badge.style.color = profile.color;

  const labelStr = `${profile.ko} (${profile.en})`;
  updateLabelingBadge(labelStr, profile.bg, profile.color);

  renderDynamicRulerChips(profile);
}

function resetFormAfterSave() {
  const prevCoords = (currentRow !== null && currentCol !== null)
    ? { r: currentRow, c: currentCol }
    : (lastActiveEmotionCoords || { r: 6, c: 5 });

  currentRow = null;
  currentCol = null;
  selectedCell = null;
  lastModalData = null;
  lastActiveEmotionCoords = prevCoords;

  document.querySelectorAll("#yScoreCol .score-btn").forEach(btn => btn.classList.remove("active"));
  document.querySelectorAll("#xScoreBar .score-btn").forEach(btn => btn.classList.remove("active"));
  document.querySelectorAll(".cell").forEach(el => el.classList.remove("selected"));

  const selBadge = document.getElementById("selectedBadge");
  if (selBadge) {
    selBadge.textContent = "점수 또는 칸을 선택하세요";
    selBadge.style.backgroundColor = "#e2e8f0";
    selBadge.style.color = "#0f172a";
  }

  updateLabelingBadge("감정을 선택하세요", "#e2e8f0", "#0f172a");

  const targetProfile = buildEmotionProfile(prevCoords.r, prevCoords.c);
  renderDynamicRulerChips(targetProfile);

  document.querySelectorAll("#bodySignals .chip").forEach(c => c.classList.remove("active"));
  document.querySelectorAll("#regStrategies .chip").forEach(c => c.classList.remove("active"));

  const rEl = document.getElementById("rNote");
  const uEl = document.getElementById("uNote");
  const eEl = document.getElementById("eNote");
  const regEl = document.getElementById("regNote");

  [rEl, uEl, eEl, regEl].forEach(el => {
    if (el) {
      el.value = "";
      autoResizeField(el);
    }
  });
}

function toggleChip(chip) {
  chip.classList.toggle("active");
}

function getActiveChips(id) {
  return Array.from(new Set(
    Array.from(document.querySelectorAll(`#${id} .chip.active`)).map(el => getChipLabelText(el)).filter(Boolean)
  ));
}

function setActiveChips(id, vals = []) {
  const cleanVals = new Set((vals || []).map(v => String(v).trim()));
  document.querySelectorAll(`#${id} .chip`).forEach(el => {
    el.classList.toggle("active", cleanVals.has(getChipLabelText(el)));
  });
}

function loadRecords() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  } catch {
    return [];
  }
}

function saveRecords(records) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(records));
}

function updateRecordEditUI() {
  const isEditing = editingRecordId !== null;
  document.getElementById("cancelEditRecordBtn").style.display = isEditing ? "inline-flex" : "none";
  document.getElementById("recordEditNotice").style.display = isEditing ? "inline-flex" : "none";
}

function cancelEditRecord() {
  editingRecordId = null;
  updateRecordEditUI();
  showToast("기록 수정을 취소했습니다.");
}

function normalizeUniqueParts(chips = [], noteText = "") {
  const chipList = Array.from(new Set((chips || []).map(s => String(s).trim()).filter(Boolean)));
  const chipSet = new Set(chipList);
  const chipBases = new Set(chipList.map(stripParensLabel));

  const noteParts = splitNoteEntries(noteText);
  const extraNoteParts = noteParts.filter(part => {
    if (chipSet.has(part)) return false;
    const base = stripParensLabel(part);
    if (chipBases.has(base) && !part.includes("(")) return false;
    return true;
  });

  const extraBases = new Set(extraNoteParts.map(stripParensLabel));
  const filteredChips = chipList.filter(chip => {
    const base = stripParensLabel(chip);
    const hasAnnotatedNote = extraNoteParts.some(p => stripParensLabel(p) === base && p.includes("("));
    return (!hasAnnotatedNote && !extraBases.has(base)) || (chipSet.has(chip) && !hasAnnotatedNote);
  });

  return {
    uniqueChips: filteredChips,
    cleanNote: Array.from(new Set(extraNoteParts)).join(", ")
  };
}

function saveEntry() {
  if (!selectedCell) {
    showToast("활력·쾌적함 점수 또는 감정 칸을 먼저 선택하세요.");
    return;
  }

  const fixedToday = getTodayString();
  document.getElementById("entryDate").value = fixedToday;
  syncFixedTodayBadge();

  const lVal = `${selectedCell.ko} (${selectedCell.en})`;
  const records = loadRecords();

  const bodyNorm = normalizeUniqueParts(getActiveChips("bodySignals"), document.getElementById("rNote").value);
  const regNorm = normalizeUniqueParts(getActiveChips("regStrategies"), document.getElementById("regNote").value);

  if (editingRecordId !== null) {
    const idx = records.findIndex(item => item.id === editingRecordId);
    if (idx !== -1) {
      records[idx] = {
        ...records[idx],
        date: fixedToday,
        timeSlot: document.getElementById("entryTimeSlot").value,
        emotion: selectedCell,
        bodySignals: bodyNorm.uniqueChips,
        rNote: bodyNorm.cleanNote,
        uNote: document.getElementById("uNote").value.trim(),
        lNote: lVal,
        eNote: document.getElementById("eNote").value.trim(),
        regStrategies: regNorm.uniqueChips,
        regNote: regNorm.cleanNote
      };
      saveRecords(records);
      editingRecordId = null;
      updateRecordEditUI();
      renderHistory();
      resetFormAfterSave();
      showToast("RULER 기록을 수정하고 입력창을 초기화했습니다.");
      return;
    }
    editingRecordId = null;
    updateRecordEditUI();
  }

  const record = {
    id: Date.now(),
    date: fixedToday,
    timeSlot: document.getElementById("entryTimeSlot").value,
    emotion: selectedCell,
    bodySignals: bodyNorm.uniqueChips,
    rNote: bodyNorm.cleanNote,
    uNote: document.getElementById("uNote").value.trim(),
    lNote: lVal,
    eNote: document.getElementById("eNote").value.trim(),
    regStrategies: regNorm.uniqueChips,
    regNote: regNorm.cleanNote
  };

  records.unshift(record);
  saveRecords(records);
  renderHistory();
  resetFormAfterSave();
  showToast("RULER 기록이 저장되고 초기화되었습니다.");
}

function deleteEntry(id, e) {
  if (e) e.stopPropagation();
  if (!confirm("이 기록을 삭제할까요?")) return;
  if (editingRecordId === id) {
    editingRecordId = null;
    updateRecordEditUI();
  }
  saveRecords(loadRecords().filter(item => item.id !== id));
  renderHistory();
  showToast("기록을 삭제했습니다.");
}

function editEntry(id, e) {
  if (e) e.stopPropagation();
  const rec = loadRecords().find(item => item.id === id);
  if (!rec) return;

  closeRecordListModal();
  editingRecordId = rec.id;
  updateRecordEditUI();

  syncFixedTodayBadge();
  document.getElementById("entryTimeSlot").value = rec.timeSlot;
  applyCoordinates(rec.emotion.r, rec.emotion.c, { alignY: true, alignX: true });
  setActiveChips("bodySignals", rec.bodySignals || []);

  const rEl = document.getElementById("rNote");
  const uEl = document.getElementById("uNote");
  const eEl = document.getElementById("eNote");
  const regEl = document.getElementById("regNote");

  const bodyNorm = normalizeUniqueParts(rec.bodySignals || [], rec.rNote || "");
  const regNorm = normalizeUniqueParts(rec.regStrategies || [], rec.regNote || "");

  const finalLabel = rec.lNote || `${rec.emotion.ko} (${rec.emotion.en})`;
  rEl.value = bodyNorm.cleanNote;
  uEl.value = rec.uNote || "";
  eEl.value = rec.eNote || "";
  setActiveChips("regStrategies", rec.regStrategies || []);
  regEl.value = regNorm.cleanNote;

  updateLabelingBadge(finalLabel, rec.emotion.bg, rec.emotion.color);
  [rEl, uEl, eEl, regEl].forEach(autoResizeField);

  const rightPane = document.getElementById("rightScrollPane");
  if (rightPane && window.innerWidth >= 768) {
    rightPane.scrollTo({ top: 0, behavior: "smooth" });
  } else {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
  showToast("수정할 기록을 불러왔습니다.");
}

function formatDedupedLine(chips = [], noteText = "") {
  const chipList = (chips || []).map(s => String(s).trim()).filter(Boolean);
  const noteList = splitNoteEntries(noteText);
  const annotatedBases = new Set(
    noteList.filter(p => p.includes("(")).map(stripParensLabel)
  );

  const merged = [...noteList];
  chipList.forEach(chip => {
    const base = stripParensLabel(chip);
    if (!annotatedBases.has(base) && !merged.includes(chip)) {
      merged.push(chip);
    }
  });

  const unique = Array.from(new Set(merged));
  return unique.length > 0 ? unique.join(", ") : "-";
}

function buildRecordItemElement(rec) {
  const div = document.createElement("div");
  div.className = "history-item";
  div.onclick = (e) => editEntry(rec.id, e);

  const bodyTxt = formatDedupedLine(rec.bodySignals || [], rec.rNote || "");
  const labelTxt = rec.lNote || `${rec.emotion.ko} (${rec.emotion.en})`;
  const regTxt = formatDedupedLine(rec.regStrategies || [], rec.regNote || "");
  const eTxt = rec.emotion.energy > 0 ? `+${rec.emotion.energy}` : `${rec.emotion.energy}`;
  const pTxt = rec.emotion.pleasant > 0 ? `+${rec.emotion.pleasant}` : `${rec.emotion.pleasant}`;

  div.innerHTML = `
    <div class="history-top">
      <div class="history-date-row">
        <span class="history-meta">${rec.date} · ${rec.timeSlot}</span>
        <div class="history-actions-row">
          <button type="button" class="history-icon-btn" title="수정" aria-label="수정" onclick="editEntry(${rec.id}, event)">${EDIT_ICON_SVG}</button>
          <button type="button" class="history-icon-btn danger" title="삭제" aria-label="삭제" onclick="deleteEntry(${rec.id}, event)">${TRASH_ICON_SVG}</button>
        </div>
      </div>
      <span class="history-emotion-badge" style="background:${rec.emotion.bg}; color:${rec.emotion.color};">
        ${rec.emotion.ko} (${eTxt}, ${pTxt})
      </span>
    </div>
    <div class="history-body">
      <div><strong>[R]</strong> ${escapeHTML(bodyTxt)}</div>
      <div><strong>[U]</strong> ${escapeHTML(rec.uNote || "-")}</div>
      <div><strong>[L]</strong> ${escapeHTML(labelTxt)}</div>
      <div><strong>[E]</strong> ${escapeHTML(rec.eNote || "-")}</div>
      <div><strong>[R]</strong> ${escapeHTML(regTxt)}</div>
    </div>
  `;
  return div;
}

function renderHistory() {
  const list = document.getElementById("historyList");
  const modalList = document.getElementById("modalHistoryList");
  const filterDateEl = document.getElementById("filterDate");
  const filterDate = filterDateEl ? filterDateEl.value : "";
  let records = loadRecords();
  if (filterDate) records = records.filter(r => r.date === filterDate);

  const countEl = document.getElementById("recordCount");
  if (countEl) countEl.textContent = records.length;
  const modalCountEl = document.getElementById("modalRecordCount");
  if (modalCountEl) modalCountEl.textContent = records.length;

  const emptyHtml = `<p style="font-size:0.78rem; color:var(--muted); padding:6px 0;">해당 날짜에 저장된 기록이 없습니다.</p>`;
  if (records.length === 0) {
    if (list) list.innerHTML = emptyHtml;
    if (modalList) modalList.innerHTML = emptyHtml;
    return;
  }

  if (list) list.innerHTML = "";
  if (modalList) modalList.innerHTML = "";

  records.forEach(rec => {
    if (list) list.appendChild(buildRecordItemElement(rec));
    if (modalList) modalList.appendChild(buildRecordItemElement(rec));
  });
}

function exportJSON(mode = "full") {
  const excludeRecords = mode === "withoutRecords";
  const payload = excludeRecords
    ? {
        backupType: "without-records",
        glossary: loadGlossary(),
        customChips: loadCustomChipsMap(),
        regStrategyDescriptions: loadRegStrategyDescMap()
      }
    : {
        backupType: "full",
        records: loadRecords(),
        glossary: loadGlossary(),
        customChips: loadCustomChipsMap(),
        regStrategyDescriptions: loadRegStrategyDescMap()
      };

  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = excludeRecords
    ? `ruler-config-glossary-backup-${getTodayString()}.json`
    : `ruler-full-backup-${getTodayString()}.json`;
  a.click();
  URL.revokeObjectURL(url);
  showToast(excludeRecords ? "감정 기록을 제외한 JSON 백업을 다운로드했습니다." : "전체 JSON 백업을 다운로드했습니다.");
}

function importJSON(event) {
  const file = event.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (e) => {
    try {
      const data = JSON.parse(e.target.result);
      if (Array.isArray(data)) {
        saveRecords(data);
        renderHistory();
        closeSettingsModal();
        showToast(`${data.length}건 기록 복원 완료`);
      } else if (data && typeof data === "object") {
        const hasRecordsArray = Array.isArray(data.records);
        if (hasRecordsArray) {
          saveRecords(data.records);
        }
        if (Array.isArray(data.glossary)) {
          expandedGlossaryIds.clear();
          saveGlossary(data.glossary);
        }
        if (data.customChips && typeof data.customChips === "object") saveCustomChipsMap(data.customChips);
        if (data.regStrategyDescriptions && typeof data.regStrategyDescriptions === "object") {
          saveRegStrategyDescMap(data.regStrategyDescriptions);
        }
        renderHistory();
        renderGlossaryList();
        applyGlossaryBadgesToGuideModal();
        if (currentRow !== null && currentCol !== null) {
          refreshChipsForProfile(buildEmotionProfile(currentRow, currentCol));
        }
        closeSettingsModal();
        showToast(hasRecordsArray ? "전체 데이터 복원 완료" : "기존 기록을 유지하며 설정·용어 복원 완료");
      } else {
        throw new Error();
      }
    } catch {
      showToast("올바른 JSON 파일이 아닙니다.");
    }
  };
  reader.readAsText(file);
  event.target.value = "";
}

function escapeHTML(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

function showToast(msg) {
  const t = document.getElementById("toast");
  if (!t) return;
  t.textContent = msg;
  t.classList.add("show");
  setTimeout(() => t.classList.remove("show"), 2200);
}

function initModalHeaderScrollToTop() {
  document.querySelectorAll(".modal-dialog .modal-header").forEach(headerEl => {
    if (headerEl.dataset.scrollTopBound === "true") return;
    headerEl.dataset.scrollTopBound = "true";

    headerEl.addEventListener("click", (e) => {
      if (e.target.closest("button, .modal-close-btn")) return;
      const dialogEl = headerEl.closest(".modal-dialog");
      const bodyEl = dialogEl ? dialogEl.querySelector(".modal-body") : null;
      if (bodyEl) {
        bodyEl.scrollTo({ top: 0, behavior: "smooth" });
      }
    });
  });
}

function syncBodyModalLockState() {
  const hasOpenModal = Array.from(document.querySelectorAll(".modal-backdrop")).some(
    el => el.classList.contains("open") || getComputedStyle(el).display !== "none"
  );
  document.body.classList.toggle("modal-open", hasOpenModal);
}

function initModalScrollLock() {
  const observer = new MutationObserver(() => {
    syncBodyModalLockState();
  });

  document.querySelectorAll(".modal-backdrop").forEach(backdrop => {
    observer.observe(backdrop, { attributes: true, attributeFilter: ["class", "style"] });

    backdrop.addEventListener("touchmove", (e) => {
      const scrollableBody = e.target.closest(".modal-body");
      if (!scrollableBody) {
        e.preventDefault();
        return;
      }

      if (scrollableBody.scrollHeight <= scrollableBody.clientHeight) {
        e.preventDefault();
      }
    }, { passive: false });

    backdrop.addEventListener("wheel", (e) => {
      const scrollableBody = e.target.closest(".modal-body");
      if (!scrollableBody) {
        e.preventDefault();
      }
    }, { passive: false });
  });

  syncBodyModalLockState();
}

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    const termModal = document.getElementById("glossaryTermModal");
    if (termModal && termModal.classList.contains("open")) {
      closeGlossaryTermDetailModal();
      return;
    }
    const regDescModal = document.getElementById("regStrategyDescModal");
    if (regDescModal && regDescModal.classList.contains("open")) {
      closeRegStrategyDescModal();
      return;
    }
    const chipModal = document.getElementById("chipManagerModal");
    if (chipModal && chipModal.classList.contains("open")) {
      closeChipManagerModal();
      return;
    }
    const needsModal = document.getElementById("needsCardModal");
    if (needsModal && needsModal.classList.contains("open")) {
      closeNeedsCardModal();
      return;
    }
    const calModal = document.getElementById("calendarPickerModal");
    if (calModal && calModal.classList.contains("open")) {
      closeCalendarPicker();
      return;
    }
    closeEmotionModal();
    closeGuideModal();
    closeSettingsModal();
    closeRulerStepModal();
    closeGlossaryModal();
    closePasteFallbackModal();
    closeRecordListModal();
  }
});

const todayStr = getTodayString();
const entryDateEl = document.getElementById("entryDate");
const filterDateEl = document.getElementById("filterDate");
const modalFilterDateEl = document.getElementById("modalFilterDate");
if (entryDateEl) entryDateEl.value = todayStr;
if (filterDateEl) filterDateEl.value = todayStr;
if (modalFilterDateEl) modalFilterDateEl.value = todayStr;

initPickerYearMonthOptions();
syncDateButtonsDisplay();
renderAxisSelectors();
renderGrid();
renderHistory();
renderGlossaryList();
applyGlossaryBadgesToGuideModal();
initAutoExpandFields();
initModalHeaderScrollToTop();
initModalScrollLock();

requestAnimationFrame(() => applyCoordinates(6, 5, { alignY: true, alignX: true }));