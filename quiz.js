const PASSWORD = 'HBS13';

const QUESTIONS = [
  // ── OX 문제 ──────────────────────────────────────────────────────────────────
  {
    id: 3, type: 'ox',
    text: '과학적인 직무 관리는 인간 행동의 다양한 동기를 이해해야 한다는 점에 기반한다.',
    answer: 'X',
    explanation: '과학적 관리론은 인간의 동기보다는 효율성, 표준화, 시간관리에 중점을 둠.'
  },
  {
    id: 6, type: 'ox',
    text: '업무가 단순하고 경쟁이 치열하지 않은 안정적인 환경에서 몰입형 관리 방식이 더욱 효과적이다.',
    answer: 'X',
    explanation: '몰입형 관리는 복잡하고 불확실한 환경에서 적합하며, 단순·안정적 환경에는 과학적 관리가 적절함.'
  },
  {
    id: 11, type: 'ox',
    text: '기업과 구성원간의 경제적 교환관계는 효율성의 원리에 기반한다.',
    answer: 'O',
    explanation: '기업과 구성원은 최소 비용으로 최대 성과를 내기 위해 효율성에 기반한 경제적 교환관계를 형성한다.'
  },
  {
    id: 26, type: 'ox',
    text: '단기 계량 성과의 극대화를 위하여 사회적 교환관계를 구축하는 것이 효과적이다.',
    answer: 'X',
    explanation: '사회적 교환관계는 장기적 성과에 더 효과적입니다.'
  },
  {
    id: 27, type: 'ox',
    text: '시간연구(Time Study) 방식은 업무 수행 절차가 표준화되어 있을 때 적합성이 높다.',
    answer: 'O',
    explanation: '표준화된 작업에 시간연구가 효과적입니다.'
  },
  {
    id: 28, type: 'ox',
    text: '인적자원관리의 번들은 각 제도들이 개별적으로 작동되기 보다는 전체적으로 유기적으로 연결될 때 효과가 증대된다는 점을 반영한다.',
    answer: 'O',
    explanation: 'HR 제도의 통합적 운영이 시너지를 냅니다.'
  },
  {
    id: 29, type: 'ox',
    text: '현실적 직무 소개에서는 다소 과장이 되더라도 경쟁사 대비 본사의 강점을 주로 강조하는 것이 필요하다.',
    answer: 'X',
    explanation: '현실적 직무 소개는 솔직함이 신뢰와 이직률 감소에 중요합니다.'
  },
  {
    id: 30, type: 'ox',
    text: '직무충실화는 업무 수행자의 직무 권한의 폭이 수평적으로 증가되는 직무의 수평적 확장을 의미한다.',
    answer: 'X',
    explanation: '직무충실화는 직무의 수직적 확대를 의미합니다.'
  },
  {
    id: 31, type: 'ox',
    text: '경영참여제도가 효과적으로 정착하기 위해서는 조직 내 정보의 투명한 공개 및 공유가 중요하다.',
    answer: 'O',
    explanation: '정보 공유가 신뢰와 참여를 촉진합니다.'
  },
  {
    id: 32, type: 'ox',
    text: '적극적 고용 개선조치(Affirmative Action)와 같은 정부의 정책은 조직의 다양성 확대에 큰 기여를 했다.',
    answer: 'O',
    explanation: '적극적 고용 개선조치와 같이 여성인적자원의 고용을 증가시키려는 정부의 정책과 더불어 그간 여성 인력의 수적인 확대가 이루어진 것은 사실이다.'
  },
  {
    id: 42, type: 'ox',
    text: '호손효과는 생산성 향상의 원인이 경제적 요인보다는 회사와의 관계에서 구성원들이 인지하는 심리적인 측면에 있다는 것을 주장한다.',
    answer: 'O',
    explanation: '호손효과는 인간관계 중심의 생산성 향상 이론이다.'
  },
  {
    id: 43, type: 'ox',
    text: '역량평가는 기업 경쟁력 제고에 기여하면서도 단기간의 직무 기술 교육에 의하여 쉽게 변하기 어려운 내면적인 측면을 평가하는 방식이다.',
    answer: 'O',
    explanation: '역량은 장기적인 내재 특성을 평가한다.'
  },
  {
    id: 44, type: 'ox',
    text: '직접적 보상은 공평성에 기반하고 간접적 보상은 공정성의 원리에 기반한다.',
    answer: 'X',
    explanation: '간접보상도 공평성 원리에 따라 설계된다.'
  },
  {
    id: 45, type: 'ox',
    text: '직무 크래프팅(job crafting)은 조직의 직무 전체에 대한 시각과 체계적인 설계에 의하여 진행되어야 하기 때문에 상사주도적인 관리 방식이다.',
    answer: 'X',
    explanation: '직무 크래프팅은 구성원이 자율적으로 설계하는 방식이다.'
  },
  {
    id: 46, type: 'ox',
    text: 'IT의 발달로 인하여 미래 사회에서 사람들의 가치는 동질화되기 때문에 다양성 관리의 중요성은 감소할 것이다.',
    answer: 'X',
    explanation: 'IT 발전에도 불구하고 다양성 관리는 더욱 중요해진다.'
  },
  {
    id: 47, type: 'ox',
    text: '직무에 기반하는 관리는 다양성의 근본 원인을 고려하지 못하여 다양한 개인간의 차별을 심화시키는 경향이 있다.',
    answer: 'X',
    explanation: '직무 기반 관리는 오히려 공정한 기준 마련에 기여할 수 있다.'
  },
  {
    id: 58, type: 'ox',
    text: '신입직원의 사내 훈련들은 해당 기업의 가치를 접목시키고 전문경영인으로서의 성장 시키는 것을 목적으로 한다.',
    answer: 'O',
    explanation: '신입직원 교육은 기업 가치 내재화와 전문성 개발을 목표로 한다.'
  },
  {
    id: 59, type: 'ox',
    text: 'MBO는 업무 수행자가 참여하여 자신의 목표 수준을 설정하고, 이를 기반으로 부서의 목표가 설정되는 참여적 경영 방식을 의미한다.',
    answer: 'X',
    explanation: 'MBO는 부서의 목표 기준으로 수행되는 방식이다.'
  },
  {
    id: 63, type: 'ox',
    text: '조직문화는 대표적인 유형자산이다.',
    answer: 'X',
    explanation: '조직문화(Organizational Culture)는 무형자산(intangible asset)의 대표적인 예.'
  },
  {
    id: 64, type: 'ox',
    text: '회사의 가치를 명확하게 소통하고 이러한 목표 달성에 직원들이 기여한 부분에 대하여 공정한 보상을 하는 것은 몰입형 관리의 핵심이다.',
    answer: 'O',
    explanation: '몰입형 관리는 직원이 조직의 가치와 목표에 공감하고 자발적으로 몰입하도록 유도하는 방식(조직 가치 공유 + 공정한 보상 = 몰입형 관리의 핵심).'
  },
  {
    id: 65, type: 'ox',
    text: '민첩하게 자기결정권으로 대응하는 인재역량을 위하여 인터렉티브 방식의 교육이 강화되어야 한다.',
    answer: 'O',
    explanation: '자기결정권과 민첩성 역량 개발을 위해서는 인터랙티브 교육이 적절.'
  },
  {
    id: 66, type: 'ox',
    text: '심리적인 임파워먼트는 일에 대한 의미감을 갖고 자신의 직무 가치에 대한 강한 신념을 갖는 것을 의미한다.',
    answer: 'O',
    explanation: '직무 의미감과 자기 효능감은 심리적 임파워먼트의 핵심 요소.'
  },
  {
    id: 67, type: 'ox',
    text: '임파워먼트의 성공을 위해서는 문화적 또는 산업적 적합성이 중요하다.',
    answer: 'X',
    explanation: '임파워먼트의 성공을 위해서는 문화적 또는 산업적 적합성보다는 체계적으로 분석, 준비하고 실행해가는 관리적인 절차가 더 중요하다.'
  },
  {
    id: 68, type: 'ox',
    text: '몰입형관리는 구성원과 정보를 공유하고 의사결정권을 위임하는 것이 효과적이라는 것을 주장한다.',
    answer: 'O',
    explanation: '몰입형 관리는 정보 공유와 의사결정 위임을 통해 구성원의 자율적 참여를 이끌어낸다.'
  },
  {
    id: 69, type: 'ox',
    text: '인턴사원제와 종합평가제도는 고비용이지만 타당성이나 예측성이 높은 방식이다.',
    answer: 'O',
    explanation: '고비용 선발 도구이지만 직무 적합성과 잠재력 예측에 효과적이다.'
  },
  {
    id: 70, type: 'ox',
    text: '이득분배제도는 개인단위의 보상제도이며, 이윤분배제도는 주로 집단 차원의 보상제도를 의미한다.',
    answer: 'O',
    explanation: '이득분배제도는 개인단위의 보상제도이며, 이윤분배제도는 주로 집단 차원의 보상제도를 의미한다.'
  },
  {
    id: 71, type: 'ox',
    text: '정보공유와 참여 제도의 구축은 참여적 의사결정을 지탱하는 두 교각이다.',
    answer: 'O',
    explanation: '정보 공유와 참여 제도는 구성원의 자율적 의사결정을 가능하게 하는 핵심 기반이다.'
  },
  {
    id: 76, type: 'ox',
    text: '향후 애자일한 조직 관리를 위하여 구성원들의 자발적인 학습이나 창의성 발현의 중요성이 증가한다.',
    answer: 'O',
    explanation: '애자일 조직에서는 구성원의 자율적 학습과 창의적 문제 해결 능력이 핵심 역량이다.'
  },
  {
    id: 79, type: 'ox',
    text: '가시적 영역인 행동과 계량 성과에 대한 평가는 평가의 객관성을 증가시킨다.',
    answer: 'O',
    explanation: '행동과 계량 성과는 눈에 보이고 수치로 측정 가능한 영역이다. 평가자의 주관적 판단이 개입할 여지가 줄어들기 때문에 평가의 객관성과 공정성이 높아진다. BARS(행위기준평가척도)가 대표적인 예로, 구체적인 행동 기준을 제시하여 평가의 일관성과 객관성을 확보하는 방식이다.'
  },
  {
    id: 80, type: 'ox',
    text: '선발제도에서 전통적인 한국적 방식은 Make 전략을 반영한다.',
    answer: 'O',
    explanation: '인재 확보 전략은 크게 Make(내부 육성)와 Buy(외부 채용) 두 가지로 나뉜다. 한국 기업의 전통적인 방식은 신입공채 중심으로 인재를 선발한 뒤, 사내 교육·훈련을 통해 장기적으로 육성하는 Make 전략에 해당한다. 반면 서구 기업(특히 미국)은 필요한 직무에 즉시 투입 가능한 역량자를 외부에서 스카우트하는 Buy 전략 중심이다.'
  },

  // ── 객관식 문제 ─────────────────────────────────────────────────────────────
  {
    id: 1, type: 'mc',
    text: '기업들에게 사회적 교환관계가 필요한 이유로 보기 어려운 것은?',
    options: [
      '지금의 기업 경영환경에 적합한 시각이다.',
      '불확실한 상황에서 믿고 맡기는 관리 방식이 필요하다.',
      '당장의 단기적인 성과만이 목적이다.',
      '회사가 시키는 일만 성실하게 수행하는 구성원은 경쟁원천이 되기 어렵다.'
    ],
    answer: 2,
    explanation: '사회적 교환관계는 장기적 관계와 신뢰를 기반으로 하며, 단기 성과 중심은 그 본질과 거리가 멂.'
  },
  {
    id: 2, type: 'mc',
    text: '다음 중 사회적 교환관계로 볼 수 없는 것은?',
    options: ['고용 안정 제공', '교육 훈련 투자', '의사결정 위임', '당근과 채찍의 관리'],
    answer: 3,
    explanation: '당근과 채찍은 경제적 교환에 기반한 방식으로, 사회적 교환과는 성격이 다름.'
  },
  {
    id: 4, type: 'mc',
    text: '다음 중 테일러에 대한 설명으로 잘못된 것은?',
    options: [
      '미국식 관리 방식의 기초를 마련하였다.',
      '과학적 관리의 철학을 보여주는 표준시간이라는 개념을 만들었다.',
      '직무분석을 만들었다.',
      '호손 공장 실험을 실시하였다.'
    ],
    answer: 3,
    explanation: '호손 실험은 메이요가 수행한 것으로, 테일러와는 관련 없음.'
  },
  {
    id: 5, type: 'mc',
    text: '다음 중 인간관계론과 거리가 먼 것은?',
    options: ['배려적 관리', '관계적인 인간관', '근로자의 내면', '경제적인 인간관'],
    answer: 3,
    explanation: '경제적 인간관은 과학적 관리론의 전제이며, 인간관계론은 정서, 관계를 중시함.'
  },
  {
    id: 7, type: 'mc',
    text: '다양한 인적자원관리 방식들이 일관된 방향으로 운영될 때 시너지 효과를 낸다는 개념은 무엇이라 하는가?',
    options: ['호손효과', '진단효과', '번들효과', '처방효과'],
    answer: 2,
    explanation: '번들효과(HRM Bundle)는 HR 요소들이 일관성과 조화를 이룰 때 조직 성과가 극대화되는 현상.'
  },
  {
    id: 8, type: 'mc',
    text: '기업의 인적자원관리에 주는 시사점이 매우 큰 미국의 장애인고용법은 무엇인가?',
    options: ['EPA', 'PDA', 'OWBPA', 'ADA'],
    answer: 3,
    explanation: 'ADA(미국 장애인법)는 장애인 차별을 금지하고 고용 평등을 보장하는 법.'
  },
  {
    id: 9, type: 'mc',
    text: '선발되어야 마땅한 지원자를 평가 오류로 인해 잘못 떨어뜨린 경우는 무엇인가?',
    options: ['제1유형의 오류', '제2유형의 오류', '제3유형의 오류', '제4유형의 오류'],
    answer: 0,
    explanation: '제1유형의 오류는 합격시켰어야 할 사람을 떨어뜨리는 오류를 의미.'
  },
  {
    id: 10, type: 'mc',
    text: '교육 효과를 증가시키기 위해 큰 비용 없이 시도할 수 있는 것은?',
    options: ['시너지 효과', '사유와 공유 효과', '파레토 효과', '플라시보 효과'],
    answer: 1,
    explanation: '학습자가 생각하고 공유하는 과정을 통해 학습 효과를 높이는 방식으로 비용이 거의 들지 않음.'
  },
  {
    id: 12, type: 'mc',
    text: '인력구성이 다국적화되는 경우에는 어떤 교육이 강화되어야 하는가?',
    options: ['직무교육', '관리자 교육', '문화교육', '영업교육'],
    answer: 2,
    explanation: '다양한 문화적 배경을 이해하고 갈등을 예방하기 위해 문화교육이 강화되어야 한다.'
  },
  {
    id: 13, type: 'mc',
    text: '다음 중 사회적 교환관계 또는 권한위임을 적절하게 구축하였던 사례로 보기 어려운 기업은?',
    options: ['Fedex', 'Nordstrom 백화점', 'Southwest 항공', 'United 항공사'],
    answer: 3,
    explanation: 'United 항공사는 권한위임과 사회적 교환관계가 부족한 사례입니다.'
  },
  {
    id: 14, type: 'mc',
    text: '다음 중 과학적관리와 거리가 먼 것은?',
    options: ['효율성 중시', '단기 계량 성과에 초점', '경제적인 인간관', '관계적인 인간관'],
    answer: 3,
    explanation: '과학적 관리는 관계적 인간관보다는 계량적 효율성에 집중합니다.'
  },
  {
    id: 15, type: 'mc',
    text: '호손 공장실험으로 탄생한 인적자원관리 방법은?',
    options: ['과학적관리', '직무위주 관리', '배려적 관리', '몰입형 관리'],
    answer: 2,
    explanation: '호손 실험은 인간관계론, 즉 배려적 관리를 탄생시켰습니다.'
  },
  {
    id: 16, type: 'mc',
    text: "다음 중 '진단과 처방'적인 접근이 아닌 것은?",
    options: [
      '단기 계량 성과의 문제이면 우선적으로 직무위주의 관리를 실시한다.',
      '이직이 심각한 문제 해결을 위해서는 배려적 관리를 실시한다.',
      '창의적이고 실패로부터 학습하는 문화를 위해서는 과학적관리를 실시한다.',
      '구성원들 간에 응집력이 부족한 문제 해결을 위해서는 배려적 관리를 실시한다.'
    ],
    answer: 2,
    explanation: '창의적 문화에는 과학적 관리보다 배려적 관리가 적합합니다.'
  },
  {
    id: 17, type: 'mc',
    text: '다음 중 AES코퍼레이션이 직원을 선발하는 방식이 아닌 것은?',
    options: [
      '서류 심사를 거친 뒤에는 먼저 전화로 면접을 실시한다.',
      '특정 발전소에서 신규 직원을 뽑을 때에는 해당 발전소에서 근무하고 있는 직원들이 선발을 담당한다.',
      '전체적인 인성과 능력보다는 전문적인 능력을 우선으로 본다.',
      '면접관은 주로 해당 지원자가 AES의 기업문화에 적응할 수 있는 사람인지 판단할 수 있는 질문을 던진다.'
    ],
    answer: 2,
    explanation: 'AES는 전문 능력보다는 기업문화 적합성을 중시합니다.'
  },
  {
    id: 18, type: 'mc',
    text: '다음 중 선발에 있어서 일어나고 있는 변화로 잘못된 설명은?',
    options: [
      '선발에 있어서 차별적인 요소가 명시되면 안된다.',
      '미국은 장애인 고용을 인원수로 접근하고 있다.',
      '개인의 성별, 인종, 외모 등의 요소에 기반하여 차별을 해서는 안 된다.',
      '우리 기업들의 선발 공고에서, 용모단정이나 남성 선호 등의 갈등을 불러 일으킬 수 있는 표현들이 점차 빠지고 있다.'
    ],
    answer: 1,
    explanation: '미국은 장애인 고용을 인원수로 강제하지 않습니다.'
  },
  {
    id: 19, type: 'mc',
    text: '다음 중 딜로이트의 새로운 성과관리 시스템에 반영된 것은?',
    options: ['단계적 목표 설정', '종합평가', '다면평가', '개인 맞춤형 접근 방식'],
    answer: 3,
    explanation: '딜로이트는 개인 맞춤형 피드백을 중심으로 시스템을 개편했습니다.'
  },
  {
    id: 20, type: 'mc',
    text: '인적자원의 특징 중 가치관이나 성격의 특징으로 보기 어려운 것은?',
    options: [
      '개인이 타고난다.',
      '관찰이 비교적 용이하다.',
      '쉽게 변화하지 않는다.',
      '외부에서 잘 보이지 않는다.'
    ],
    answer: 1,
    explanation: '가치관과 성격은 직접 관찰하기 어렵습니다.'
  },
  {
    id: 21, type: 'mc',
    text: '다음 중 임금결정 체계의 방식을 잘못 설명한 것은?',
    options: [
      '직무급에서는 차상위 직무로의 이동에 따라 임금이 상승한다.',
      '직능급에서는 능력의 향상에 따라 임금이 상승한다.',
      '연공급에서는 근속기간의 증가에 따라 임금이 상승한다.',
      '직능급에서는 직무의 증가에 따라 임금이 상승한다.'
    ],
    answer: 3,
    explanation: '직능급은 직무 증가가 아닌 능력 향상에 따른 임금 체계입니다.'
  },
  {
    id: 22, type: 'mc',
    text: '다음 중 직무급에 대한 설명으로 잘못된 것은?',
    options: [
      '국내에서 활동하는 IBM이나 DH와 같은 많은 글로벌기업에서는 직무급제를 활용하고 있다.',
      '우리나라와 같이 속인적 관리가 많이 존재하는 경우 적절한 방식이다.',
      '많은 기업들에서도 직무급의 활용이 점차 증가하는 추세이다.',
      '기존 직무에 대한 평가에 기반하기 때문에 급변하는 시장상황에는 적합성이 떨어진다는 비판이 있다.'
    ],
    answer: 1,
    explanation: '직무급은 속인적 관리 환경에는 적합하지 않습니다.'
  },
  {
    id: 23, type: 'mc',
    text: '다음 중 임파워먼트의 구성요소가 아닌 것은?',
    options: ['구성원의 동기 측면', '리더의 역할 측면', '제도적 측면', '보상의 공평성 측면'],
    answer: 3,
    explanation: '보상의 공평성은 임파워먼트의 직접 구성요소가 아닙니다.'
  },
  {
    id: 24, type: 'mc',
    text: '다음 중 내재적 동기에 대한 설명으로 잘못된 것은?',
    options: [
      '내가 하는 일이 가치있고 누군가에게 도움이 되는 의미있는 일이라고 느끼는 것이다.',
      '업무를 수행하기 위해 필요한 기술이나 역량을 보유하고 있다는 인지이다.',
      '동기 측면에서 중요한 것이 보상의 역할이다.',
      '가장 중요한 것은 결정감 또는 자기 결정감이다.'
    ],
    answer: 2,
    explanation: '보상은 외재적 동기에 해당합니다.'
  },
  {
    id: 25, type: 'mc',
    text: '임파워먼트에 적합한 리더의 역할에 대해 잘못 설명한 것은?',
    options: [
      '자신이 가지고 있는 평가 보상권을 강조하면서 통제 방식으로 관리해야 한다.',
      '리더는 각 업무담당자들이 보기 어려운 전체적인 전략을 세우고 방향을 잡아가야 한다.',
      '스스로 생각하고 결정하는 관리를 하기 위해서는 상사가 명령에서 솔선수범으로 방식을 바꾸어야 한다.',
      '구체적인 업무 수행 방식은 담당자에게 위임한다.'
    ],
    answer: 0,
    explanation: '통제적 관리 방식은 임파워먼트와 맞지 않습니다.'
  },
  {
    id: 33, type: 'mc',
    text: '기업이 앞으로 필요로 하는 21세기의 인재상의 모습과 거리가 먼 것은?',
    options: [
      '창의적인 도전을 자발적으로 하는 인재',
      '명확한 목표를 인지하고 수용하는 인재',
      '스스로의 자기 결정권에 기반한 학습을 하는 인재',
      '민첩한 선택과 반응을 하는 인재'
    ],
    answer: 1,
    explanation: '수동적 목표 수용보다는 자율성과 창의성이 중시된다.'
  },
  {
    id: 34, type: 'mc',
    text: '다음 중 테일러의 과학적 관리의 가장 기초가 되는 방식은?',
    options: ['러다이트 운동', '시간연구', '기계 파괴 운동', '호손효과'],
    answer: 1,
    explanation: '테일러는 작업의 표준화를 위해 시간연구를 기초로 삼았다.'
  },
  {
    id: 35, type: 'mc',
    text: '다음 중 시스코시스템즈에 대한 설명으로 잘못된 것은?',
    options: [
      '시스코시스템즈 직원의 이직률은 30% 정도이다.',
      "'인터넷 업계의 고질라'라고 불리운다.",
      '시스코시스템즈의 탁월한 능력은 조직 전체에 퍼져있는 보완적인 가치들과 관계 있다.',
      '불확실한 상황에서 인재들의 유출을 막기 위해 조화로운 기업문화 구축에 최선을 다하고 있다.'
    ],
    answer: 0,
    explanation: '시스코시스템즈의 본사가 있는 실리콘밸리의 평균 이직율은 거의 30%에 달하고 있지만, 시스코시스템즈 직원의 이직율은 10% 미만이다.'
  },
  {
    id: 36, type: 'mc',
    text: '다음 중 심리적계약에 대한 설명으로 잘못된 것은?',
    options: [
      '회사와 구성원들 간의 서로의 의무에 대한 암묵적인 계약을 말한다.',
      '회사에 대한 정보가 부족한 상태에서의 선발이 가장 대두되는 이슈이다.',
      '관리적으로 매우 심각한 문제를 야기할 수 있다.',
      '법적으로 해결하기 쉬운 편이다.'
    ],
    answer: 3,
    explanation: '심리적 계약은 암묵적인 개념이어서 법적 해결이 어렵다.'
  },
  {
    id: 37, type: 'mc',
    text: '다음 중 신중한 선발에 포함되는 요소가 아닌 것은?',
    options: [
      '매 선발시마다 가급적 많은 지원자를 확보한다.',
      '입사 후에 사용할 수 있는 구체적인 직무 기술을 보고 선발한다.',
      '조직의 성공을 위해 가장 긴요한 기술과 행동, 그리고 태도요소를 명확히 규정할 필요가 있다.',
      '지위가 높은 최고경영진을 선발과정에 참여시킨다.'
    ],
    answer: 1,
    explanation: '입사 후 쉽게 습득 가능한 직무 기술보다 문화적 적합성, 적응성, 태도를 보고 선발해야 한다.'
  },
  {
    id: 38, type: 'mc',
    text: 'MBA출신자를 선발하는 대신 매년 직원 급여 예산의 5%를 직원교육에 투자하고 사내대학을 설립하여 통합적이고 체계적인 교육을 제공하는 회사는?',
    options: ['시스코시스템즈', '사우스위스트항공', '구글', 'PSS 월드메디컬'],
    answer: 3,
    explanation: 'PSS는 외부 인재보다 내부 교육에 투자한다.'
  },
  {
    id: 39, type: 'mc',
    text: '다음 중 임금의 시장추종 정책에 대한 설명은 무엇인가?',
    options: [
      '경쟁기업의 임금수준보다 높게 설정하는 것이다.',
      '경쟁기업과 유사한 임금수준 설정하는 것이다.',
      '경쟁기업의 임금수준 보다 낮게 설정하는 것이다.',
      '인적 자원의 유형에 따라 서로 다른 임금 정책을 적용하는 것이다.'
    ],
    answer: 2,
    explanation: '시장추종은 평균보다 낮은 수준으로 맞추는 전략이다.'
  },
  {
    id: 40, type: 'mc',
    text: '다음 중 이득분배제도의 대표적인 제도는 무엇인가?',
    options: ['Gain sharing', 'Profit sharing', '스캔런 플랜', '팀인센티브'],
    answer: 2,
    explanation: '이득분배제도는 대표적으로 스캔런플랜이 있는데, 스캔런플랜은 미국에서 활용되고 있는 가장 오래된 제도 중의 하나이다.'
  },
  {
    id: 41, type: 'mc',
    text: '다음 참여제도 중 개인 단위의 참여에 속하는 것은?',
    options: ['직무 크래프팅', '품질관리분임조', '자율관리팀', '위원회'],
    answer: 0,
    explanation: '직무 크래프팅은 개인이 직무를 자율적으로 재설계하는 방식이다.'
  },
  {
    id: 48, type: 'mc',
    text: '다음 중 무형자산에 해당하는 것은?',
    options: ['현금등가물', '건물', '토지', '사람'],
    answer: 3,
    explanation: "무형자산은 물리적 형태가 없는 자산으로, '사람'은 회계상 자산은 아니지만 무형자산 개념처럼 기업에 중요한 가치를 창출한다는 의미로 사용됨."
  },
  {
    id: 49, type: 'mc',
    text: "요즘 기업에서 관심 갖는 '관찰 가능한 행동 또는 활동으로 나타나는 우수한 성과를 내는 개인들의 특성'을 의미하는 용어는?",
    options: ['MBO', '인재', '역량', '성과'],
    answer: 2,
    explanation: "역량(Competency)은 성과를 이끄는 가시적 행동과 관련된 개인의 특성을 의미한다."
  },
  {
    id: 50, type: 'mc',
    text: '가시적인 행동의 빈도에 대한 평가로 행위기준평가라고 말하는 평가 방법은?',
    options: ['BARS', '다면평가', '360도 평가', '평가면접'],
    answer: 0,
    explanation: 'BARS(Behaviorally Anchored Rating Scales)는 특정 행동의 기준을 제시해 평가하는 방식이다.'
  },
  {
    id: 51, type: 'mc',
    text: '다음 중 위원회 형태의 참여제도에 대한 설명은?',
    options: [
      '구성원들이 직업관점에서 당면하는 문제들을 동료들과 논의를 통하여 공동으로 해결하는 방식을 의미한다.',
      '직업집단의 직무내용을 특히 수직적 측면에서 충실화하여 현장 구성원들이 자체 관리하도록 자율적 권한을 부여하는 것을 의미한다.',
      '대표적으로 주니어보드가 있다.',
      '구성원들이 스스로 직무를 개척해나가는 과정이다.'
    ],
    answer: 2,
    explanation: '위원회 형태의 참여제도는 구성원들이 위원회 형식으로 조직 운영에 참여하며, 대표 사례가 주니어 보드이다.'
  },
  {
    id: 52, type: 'mc',
    text: '다음 중 인력의 다양화에 대한 설명으로 잘못된 것은?',
    options: [
      '선진 기업들로 회자되는 페이스북이나 구글의 경우, 2018년 여성관리자의 비율이 30%정도에 이르고 있다.',
      '여성 이외에 우리 기업들이 당면한 다양성 관리는 바로 중고령인적자원 관리 이슈이다.',
      '외국노동인력의 증가도 눈여겨 보아야 한다.',
      '그간 우리 기업에서 장애인 인력은 매우 중요한 고려대상이었다.'
    ],
    answer: 3,
    explanation: '우리 기업에서 매우 중요한 고려대상은 여성 인력이었다.'
  },
  {
    id: 53, type: 'mc',
    text: '다양성 관리 전략에서 기업 주도적 전략에 대한 설명으로 잘못된 것은?',
    options: [
      '다양성 관리를 핵심적인 인적자원 확보의 일환으로 성공적으로 실행하는 기업들이 늘어나야 한다.',
      '다양성 관리에서 국가간에 차이는 크지 않은 편이다.',
      '우리 기업들은 제반 관리 방식에서 미국적 방식을 많이 활용하고 있다.',
      '기업이 인력 다양화의 강점을 숙지하고 이를 전략적으로 관리하기 위하여 소수 인력들이 활동할 수 있는 문화를 구축해야 한다.'
    ],
    answer: 1,
    explanation: '다양성 관리는 문화, 제도, 역사에 따라 국가 간 차이가 크므로 이 설명은 잘못되었다.'
  },
  {
    id: 54, type: 'mc',
    text: '다음 중 자원기반이론의 조건이 아닌 것은?',
    options: ['가치를 창출해야 한다.', '독특해야 한다.', '재무적 자산이 풍부해야 한다.', '모방이 어려워야 한다.'],
    answer: 2,
    explanation: '자원기반이론은 독특한 가치를 창출하고 모방이 어려워야 한다는 조건을 제시한다.'
  },
  {
    id: 55, type: 'mc',
    text: '몰입형 관리 방식을 설명할 수 있는 시각은?',
    options: ['균형적 시각', '배려적 시각', '경제적 시각', '효율적 시각'],
    answer: 0,
    explanation: '몰입형 관리방식은 균형적 시각을 말한다.'
  },
  {
    id: 56, type: 'mc',
    text: '그날 관객의 질문에 따라 범인이 달라지며 연극의 진행이 달라지는 인터렉티브 방식을 활용하는 연극은 무엇인가?',
    options: ['세익스피어', '쉬어 매드니스', '마틸다', '오페라의 유령'],
    answer: 1,
    explanation: '쉬어 매드니스는 인터렉티브 방식을 활용한 연극이다.'
  },
  {
    id: 57, type: 'mc',
    text: '다음 중 평가의 역할로 보기 어려운 것은?',
    options: ['피드백 제공', '교육과 역량 개발에 대한 기회 발굴', '빠른 생산성의 증가', '보상을 위한 기초 자료로 활용'],
    answer: 2,
    explanation: '평가의 역할은 피드백 제공, 교육과 역량 개발에 대한 기회 발굴, 보상이다.'
  },
  {
    id: 60, type: 'mc',
    text: '성과주의의 핵심인 개인성과급제는 동일한 제도를 활용하여도 기업에서의 결과가 상반되게 나타나는 이유가 아닌 것은?',
    options: [
      '조직과 구성원의 관계에 대한 문제',
      '제도 자체의 문제',
      '철학의 문제',
      '기업의 가치관의 문제'
    ],
    answer: 1,
    explanation: '동일한 제도를 사용한다고 했으므로, 제도 자체는 고정값이고 문제의 원인일 수 없습니다.'
  },
  {
    id: 61, type: 'mc',
    text: '다음 중 두 짝이 잘못 연결된 것은?',
    options: [
      '직무 위주 - 과학적 관리',
      '배려 위주 - 인간관계론',
      '균형적 시각 - 몰입형 관리',
      '고성과조직 - 과학적 관리'
    ],
    answer: 3,
    explanation: '고성과조직은 자율, 팀워크, 학습조직 등 현대적 관리 패러다임에 가깝고, 전통적 과학적 관리와는 거리가 있습니다.'
  },
  {
    id: 62, type: 'mc',
    text: '다음 중 임파워먼트에 대한 설명으로 잘못된 것은?',
    options: [
      "조직원과 구성원에게 업무 재량을 위임하고 의욕과 성과를 이끌어내기 위한 '권한부여'를 의미한다.",
      '미국을 포함한 우리나라 기업에서도 논의가 꽤 이루어졌다.',
      '현장에서 절차보다는 신속 정확하게 이루어지기 위한 적합성이 높다.',
      '미래 인적자원관리의 핵심은 임파워먼트라고 할 수 없다.'
    ],
    answer: 1,
    explanation: '임파워먼트는 미국을 포함한 서양 기업에서는 논의가 꽤 이루어졌지만, 상명하복적인 우리 기업들에 있어서는 아직 생소한 개념이기는 한다.'
  },
  {
    id: 72, type: 'mc',
    text: '교육은 상호 교환적으로 발생할 때 그 효과가 배가되는데, 교육 효과를 증가시키기 위하여 큰 비용 없이 시도해볼 수 있는 것에는 무엇이 있는가?',
    options: ['시너지 효과', '사유와 공유 효과', '파레토 효과', '플라시보 효과'],
    answer: 1,
    explanation: '학습자가 스스로 생각하고 공유하는 과정을 통해 교육 효과를 높이는 방식으로 비용이 거의 들지 않는다.'
  },
  {
    id: 73, type: 'mc',
    text: '다음 중 Buy전략에 대한 설명이 아닌 것은?',
    options: [
      '필요한 인재를 내부 교육개발 등의 투자를 통하여 만들어나가는 전략이다.',
      '역량을 보유한 인재를 외부에서 스카우트 해오는 전략이다.',
      '비용이 과다하게 발생할 수 있다.',
      '기술적으로는 우수하더라도 조직의 가치나 문화에 적응을 잘하지 못하는 경우가 발생할 수 있다.'
    ],
    answer: 0,
    explanation: 'Buy 전략은 외부에서 인재를 스카우트하는 전략이며, 내부 교육개발은 Make 전략에 해당한다.'
  },
  {
    id: 74, type: 'mc',
    text: '다양성 관리 전략에서 직무 기반 관리 전략에 대한 설명으로 잘못된 것은?',
    options: [
      '직무에 대한 분석에 기반하여 인적자원을 배치한다면, 직무와 개인간의 match를 증가시킬 것이라고 설명한다.',
      '직무는 임금과 연계되기 때문에 그러한 직무의 가치에 따라서 임금의 변화가 수반되어야 한다.',
      '핵심축은 임금피크제를 통하여 임금을 삭감시키는 것이다.',
      '미국 기업들은 직무 중심의 관리에 기반하여 왔기 때문에 연공의 증가가 곧바로 고임금으로 이어지는 직격탄에서는 벗어나 있다.'
    ],
    answer: 2,
    explanation: '직무 기반 관리의 핵심은 임금피크제를 통한 임금 삭감이 아니라 직무 가치에 기반한 공정한 보상 체계 구축이다.'
  },
  {
    id: 75, type: 'mc',
    text: '우리 기업들에게서 지금까지의 다양성에 있어서의 핵심 이슈는 무엇이었는가?',
    options: ['여성 인적자원', '중고령 인적자원', '외국인 인적자원', '장애인 인적자원'],
    answer: 0,
    explanation: '우리 기업의 다양성 관리에서 가장 핵심 이슈는 여성 인적자원 관리였다.'
  },
  {
    id: 77, type: 'mc',
    text: '참여가 아니라 하향식으로 설정되는 목표의 효과를 말하는 것은 무엇인가?',
    options: ['목표의 cascade 현상', '목표의 bottom up 현상', '목표의 top down 현상', '목표의 basement 현상'],
    answer: 0,
    explanation: "MBO의 핵심은 참여가 아니라 하향식으로 설정되는 목표의 효과이다. 이러한 면이 '목표의 cascade 현상'으로 설명된다. cascade는 폭포처럼 위에서 아래로 흘러내린다는 의미로, 상위 목표가 하위 조직으로 순차적으로 전달·분해되는 방식을 뜻한다."
  },
  {
    id: 78, type: 'mc',
    text: '다음 중 자율관리팀 활용 정도에 대한 설명으로 잘못된 것은?',
    options: [
      '미국에서는 2000년에 이미 Fortune 1,000 기업의 79%가 활용하고 있는 제도이다.',
      '미국 제조 기업의 경우는 81%의 기업이 활용한다.',
      '고성과 조직으로 회자되는 기업들에서는 다소간의 정도의 차이는 있지만, 자율관리팀의 활용이 공통적인 요소로 등장하고 있다.',
      '우리 기업 정서와도 본연적으로 잘 맞는 편이다.'
    ],
    answer: 3,
    explanation: '자율관리팀은 구성원 스스로 업무를 계획·실행·통제하는 방식으로, 수평적 자율문화가 전제되어야 효과적이다. 우리나라 기업은 전통적으로 위계 중심·상명하복 문화가 강하기 때문에 자율관리팀이 본연적으로 잘 맞는다고 보기 어렵다.'
  }
];

// ── 상태 ──────────────────────────────────────────────────────────────────────
const state = {
  questions: [],
  currentIndex: 0,
  selectedAnswer: null,
  correctCount: 0
};

// ── 유틸 ──────────────────────────────────────────────────────────────────────
function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function showScreen(id) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.getElementById(id).classList.add('active');
}

// ── 비밀번호 ─────────────────────────────────────────────────────────────────
function checkPassword() {
  const input = document.getElementById('pw-input').value.trim();
  if (input === PASSWORD) {
    showScreen('screen-start');
  } else {
    const err = document.getElementById('pw-error');
    err.textContent = '비밀번호가 올바르지 않습니다.';
    err.style.display = 'block';
    document.getElementById('pw-input').value = '';
    document.getElementById('pw-input').focus();
  }
}

// ── 퀴즈 초기화 ───────────────────────────────────────────────────────────────
function init() {
  state.questions = shuffle(QUESTIONS);
  state.currentIndex = 0;
  state.selectedAnswer = null;
  state.correctCount = 0;
  showScreen('screen-quiz');
  renderQuestion();
}

// ── 문제 렌더링 ───────────────────────────────────────────────────────────────
function renderQuestion() {
  const q = state.questions[state.currentIndex];
  const num = state.currentIndex + 1;
  const total = state.questions.length;

  document.getElementById('q-current').textContent = num;
  document.getElementById('q-total').textContent = total;
  document.getElementById('progress-bar').style.width = `${(num / total) * 100}%`;
  document.getElementById('q-type-badge').textContent = q.type === 'ox' ? 'OX형' : '객관식';
  document.getElementById('q-number-label').textContent = `문제 ${num}`;
  document.getElementById('q-text').textContent = q.text;

  const oxArea = document.getElementById('answer-ox');
  const mcArea = document.getElementById('answer-mc');

  if (q.type === 'ox') {
    oxArea.style.display = 'grid';
    mcArea.style.display = 'none';
    document.querySelectorAll('.ox-btn').forEach(b => b.classList.remove('selected'));
  } else {
    oxArea.style.display = 'none';
    mcArea.style.display = 'flex';
    document.querySelectorAll('.mc-btn').forEach((btn, i) => {
      btn.querySelector('.mc-text').textContent = q.options[i];
      btn.classList.remove('selected');
    });
  }

  state.selectedAnswer = null;
  document.getElementById('btn-submit').disabled = true;
}

// ── 답안 선택 ─────────────────────────────────────────────────────────────────
function selectOX(value) {
  state.selectedAnswer = value;
  document.querySelectorAll('.ox-btn').forEach(b =>
    b.classList.toggle('selected', b.dataset.value === value)
  );
  document.getElementById('btn-submit').disabled = false;
}

function selectMC(index) {
  state.selectedAnswer = index;
  document.querySelectorAll('.mc-btn').forEach((b, i) =>
    b.classList.toggle('selected', i === index)
  );
  document.getElementById('btn-submit').disabled = false;
}

// ── 제출 ─────────────────────────────────────────────────────────────────────
function submitAnswer() {
  const q = state.questions[state.currentIndex];
  const isCorrect = state.selectedAnswer === q.answer;
  if (isCorrect) state.correctCount++;
  showFeedbackModal(isCorrect, q);
}

// ── 모달 (맞추던 틀리던 해설 항상 표시) ──────────────────────────────────────
function showFeedbackModal(isCorrect, q) {
  const overlay = document.getElementById('modal-overlay');
  const box = document.getElementById('modal-box');
  const isLast = state.currentIndex === state.questions.length - 1;

  box.className = 'modal-box ' + (isCorrect ? 'correct' : 'wrong');
  document.getElementById('modal-verdict').textContent = isCorrect ? '정답입니다!' : '오답입니다';
  document.getElementById('modal-emoji').textContent = isCorrect ? '🎉' : '😢';

  const correctAnswerLine = document.getElementById('correct-answer-line');

  if (!isCorrect) {
    correctAnswerLine.style.display = 'block';
    let correctLabel;
    if (q.type === 'ox') {
      correctLabel = q.answer;
    } else {
      const nums = ['①', '②', '③', '④'];
      correctLabel = `${nums[q.answer]} ${q.options[q.answer]}`;
    }
    document.getElementById('modal-correct-answer').textContent = correctLabel;
  } else {
    correctAnswerLine.style.display = 'none';
  }

  document.getElementById('modal-exp-text').textContent = q.explanation;
  document.getElementById('btn-next').textContent = isLast ? '결과 보기' : '다음 문제 →';
  overlay.classList.add('visible');
}

function closeModalAndNext() {
  document.getElementById('modal-overlay').classList.remove('visible');
  if (state.currentIndex < state.questions.length - 1) {
    state.currentIndex++;
    renderQuestion();
  } else {
    showResultScreen();
  }
}

// ── 결과 화면 ─────────────────────────────────────────────────────────────────
function showResultScreen() {
  const score = Math.round((state.correctCount / QUESTIONS.length) * 100);
  const grade =
    score >= 90 ? '우수 ⭐' :
    score >= 70 ? '양호 👍' :
    score >= 50 ? '보통 📚' : '미흡 💪';

  document.getElementById('result-score').textContent = `${score}점`;
  document.getElementById('result-grade').textContent = grade;
  document.getElementById('stat-correct').textContent = state.correctCount;
  document.getElementById('stat-wrong').textContent = QUESTIONS.length - state.correctCount;
  document.getElementById('result-emoji').textContent = score >= 70 ? '🏆' : '📝';

  showScreen('screen-result');
}

// ── 이벤트 바인딩 ────────────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('btn-pw').addEventListener('click', checkPassword);
  document.getElementById('pw-input').addEventListener('keydown', e => {
    if (e.key === 'Enter') checkPassword();
  });

  document.getElementById('btn-start').addEventListener('click', init);
  document.getElementById('btn-retry').addEventListener('click', init);

  document.getElementById('btn-submit').addEventListener('click', submitAnswer);
  document.getElementById('btn-next').addEventListener('click', closeModalAndNext);

  document.querySelectorAll('.ox-btn').forEach(btn => {
    btn.addEventListener('click', () => selectOX(btn.dataset.value));
  });

  document.querySelectorAll('.mc-btn').forEach((btn, i) => {
    btn.addEventListener('click', () => selectMC(i));
  });
});
