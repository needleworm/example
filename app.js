const audienceData = {
  jobseeker: [
    {
      badge: '취업지원',
      title: '국민취업지원제도',
      desc: '취업을 원하는 국민에게 취업지원서비스와 생계지원(구직촉진수당)을 함께 제공합니다.'
    },
    {
      badge: '생계안정',
      title: '실업급여(구직급여)',
      desc: '비자발적 퇴직 후 재취업 활동을 하는 동안 일정 기간 급여를 지급해 생활 안정을 돕습니다.'
    },
    {
      badge: '직업훈련',
      title: '국민내일배움카드',
      desc: '직업능력개발 훈련 비용을 지원하여 구직자와 재직자의 역량 강화를 돕습니다.'
    },
    {
      badge: '일자리 연결',
      title: '고용24 통합 취업알선',
      desc: '전국 고용센터와 연계해 맞춤형 일자리 정보와 이력서·면접 컨설팅을 제공합니다.'
    }
  ],
  worker: [
    {
      badge: '임금보호',
      title: '최저임금 및 임금체불 예방',
      desc: '법정 최저임금 준수를 감독하고, 체불 임금 발생 시 대지급금 제도 등으로 권익을 보호합니다.'
    },
    {
      badge: '근로시간',
      title: '주 52시간제 및 연차·휴가',
      desc: '적정 근로시간 준수와 연차유급휴가 보장을 통해 일과 삶의 균형을 지원합니다.'
    },
    {
      badge: '일터안전',
      title: '산업재해보상보험',
      desc: '업무상 재해나 질병 발생 시 치료비(요양급여)와 휴업급여 등을 신속히 지원합니다.'
    },
    {
      badge: '직장문화',
      title: '직장 내 괴롭힘·성희롱 예방',
      desc: '근로자의 인격권 보호를 위해 신고 접수, 조사 지도 및 예방 교육을 실시합니다.'
    }
  ],
  employer: [
    {
      badge: '채용지원',
      title: '고용장려금 지원',
      desc: '청년·고령자·취약계층을 신규 채용하거나 고용을 유지하는 기업에 인건비 일부를 지원합니다.'
    },
    {
      badge: '안전관리',
      title: '중대재해 예방 컨설팅',
      desc: '안전보건관리체계 구축을 위한 무료 컨설팅과 안전시설 개선 자금을 지원합니다.'
    },
    {
      badge: '인력양성',
      title: '사업주 직업능력개발 훈련',
      desc: '소속 근로자의 직무 역량 향상을 위해 기업이 실시하는 교육·훈련 비용을 지원합니다.'
    },
    {
      badge: '노무관리',
      title: '표준근로계약서 및 노무상담',
      desc: '근로기준법 준수를 위한 표준근로계약서 보급 및 일터혁신 컨설팅을 제공합니다.'
    }
  ],
  youth: [
    {
      badge: '청년',
      title: '청년도전지원사업 & 일경험',
      desc: '구직단념 청년의 자신감 회복 프로그램과 다양한 직무 일경험 기회를 제공합니다.'
    },
    {
      badge: '여성·육아',
      title: '모성보호 및 육아휴직 지원',
      desc: '출산전후휴가급여, 육아휴직급여, 육아기 근로시간 단축 제도를 운영합니다.'
    },
    {
      badge: '고령자',
      title: '고령자 계속고용장려금',
      desc: '정년 이후에도 계속 일할 수 있도록 재고용·정년연장 기업을 지원합니다.'
    },
    {
      badge: '장애인',
      title: '장애인 고용지원 및 직업훈련',
      desc: '장애인 맞춤형 취업알선, 보조공학기기 지원, 근로지원인 서비스를 제공합니다.'
    }
  ]
};

const missionsData = [
  {
    id: 'employment',
    icon: '💼',
    category: '고용정책',
    title: '고용정책 및 일자리 지원',
    summary: '국민 누구나 원하는 일자리를 찾고 안정적으로 일할 수 있도록 맞춤형 고용서비스를 제공합니다.',
    details: [
      '전국 고용센터 및 고용24를 통한 구인·구직 매칭',
      '국민취업지원제도를 통한 취업지원 및 구직촉진수당 지급',
      '청년·여성·중장년 등 계층별 맞춤형 일자리 사업 추진',
      '지역·산업 맞춤형 일자리 창출 지원'
    ],
    target: '구직자, 이직 희망자, 인력 채용이 필요한 사업주',
    channel: '고용24(work24.go.kr) 또는 전국 고용센터, 국번 없이 1350'
  },
  {
    id: 'labor-standards',
    icon: '⚖️',
    category: '근로기준',
    title: '근로기준 및 임금·근로시간 보호',
    summary: '공정한 근로계약, 최저임금 준수, 임금체불 예방 등 일터의 기본 질서를 지킵니다.',
    details: [
      '근로계약서 작성·교부 및 최저임금 준수 지도·감독',
      '임금체불 예방 및 체불 근로자 대지급금(체당금) 지원',
      '주 52시간 근로시간 준수 및 유연근무제 확산 지원',
      '퇴직금·연차유급휴가·모성보호 등 근로기준법 권리 보호'
    ],
    target: '모든 임금근로자 및 사업주',
    channel: '고용노동부 노동포털(labor.moel.go.kr) 또는 지방고용노동관서'
  },
  {
    id: 'safety',
    icon: '🦺',
    category: '산업안전',
    title: '산업안전 및 중대재해 예방',
    summary: '모든 일터에서 근로자가 안전하고 건강하게 일할 수 있도록 산재 예방 정책을 총괄합니다.',
    details: [
      '산업안전보건법 및 중대재해처벌법 현장 안착 지원',
      '중소·영세 사업장 안전보건관리체계 구축 컨설팅',
      '건설·제조 등 고위험 업종 집중 점검 및 안전시설 지원',
      '직업병 예방 및 작업환경 측정·관리'
    ],
    target: '전 산업 사업장 및 근로자',
    channel: '안전보건공단(kosha.or.kr) 및 지방고용노동관서 산재예방지도과'
  },
  {
    id: 'training',
    icon: '🎓',
    category: '직업능력개발',
    title: '직업능력개발 및 평생교육',
    summary: '급변하는 산업·기술 환경에 맞춰 국민이 직무 역량을 키울 수 있도록 훈련을 지원합니다.',
    details: [
      '국민내일배움카드를 통한 온·오프라인 직업훈련비 지원',
      'K-디지털 트레이닝 등 첨단·신기술 분야 인재 양성',
      '국가기술자격 제도 운영 및 일학습병행제 확산',
      '기업 맞춤형 재직자 직무향상 훈련 지원'
    ],
    target: '구직자, 재직자, 자영업자 등 국민 누구나',
    channel: '고용24(work24.go.kr) 직업훈련 메뉴 또는 1350'
  },
  {
    id: 'relations',
    icon: '🤝',
    category: '노사관계',
    title: '노사관계 및 노동권익 보호',
    summary: '대화와 타협을 바탕으로 상생하는 노사문화를 조성하고 취약계층 노동권익을 보호합니다.',
    details: [
      '노사 간 자율적 교섭·협력 및 일터혁신 지원',
      '부당해고·부당노동행위 구제 및 노동위원회 조정·심판',
      '직장 내 괴롭힘·성희롱 예방 및 피해 근로자 보호',
      '비정규직·플랫폼 종사자 등 노무제공자 권익 보호'
    ],
    target: '근로자, 노동조합, 사용자 및 노무제공자',
    channel: '중앙·지방노동위원회 및 고용노동부 고객상담센터(1350)'
  },
  {
    id: 'insurance',
    icon: '🛡️',
    category: '사회보험',
    title: '고용보험 및 산재보험 운영',
    summary: '실업과 산업재해 위험으로부터 국민을 보호하는 튼튼한 노동시장 사회안전망을 운영합니다.',
    details: [
      '실업급여(구직급여), 육아휴직급여 등 고용보험 급여 지급',
      '업무상 사고·질병에 대한 산재보험 요양·휴업·장해급여 지원',
      '예술인·노무제공자 등 고용·산재보험 적용 대상 확대',
      '고용유지지원금 등 사업장 고용안정 지원'
    ],
    target: '근로자, 노무제공자, 예술인, 사업주',
    channel: '근로복지공단(1588-0075) 및 고용24(work24.go.kr)'
  }
];

const faqData = [
  {
    q: '실업급여(구직급여)는 어떤 경우에 받을 수 있나요?',
    a: '이직일 이전 18개월간 피보험단위기간이 통산 180일 이상이고, 권고사직·계약만료·정년 등 비자발적 사유로 퇴직한 뒤 적극적인 재취업 활동을 하는 경우 수급 자격을 인정받을 수 있습니다.'
  },
  {
    q: '임금을 제때 받지 못했을 때(임금체불) 어떻게 신고하나요?',
    a: '사업장 소재지 관할 지방고용노동관서에 방문하거나 고용노동부 노동포털(labor.moel.go.kr)에서 온라인으로 임금체불 진정서를 제출할 수 있습니다. 국번 없이 1350으로 사전 상담도 가능합니다.'
  },
  {
    q: '국민내일배움카드는 누구나 신청할 수 있나요?',
    a: '국민 누구나(일부 현직 공무원, 사립학교 교직원, 고소득 자영업자 등 제외) 고용24(work24.go.kr) 또는 가까운 고용센터에서 신청할 수 있으며, 훈련비 지원 한도 내에서 원하는 직무 훈련을 수강할 수 있습니다.'
  },
  {
    q: '근로계약서를 작성하지 않았거나 교부받지 못하면 어떻게 되나요?',
    a: '사용자는 근로계약 체결 시 임금, 소정근로시간, 휴일, 연차유급휴가 등 주요 근로조건을 서면으로 명시하여 근로자에게 교부해야 합니다. 미교부 시 관할 노동관서에 신고할 수 있습니다.'
  }
];

// DOM 요소
const audienceContent = document.getElementById('audienceContent');
const tabButtons = document.querySelectorAll('.tab-btn');
const missionsGrid = document.getElementById('missionsGrid');
const faqList = document.getElementById('faqList');

const searchForm = document.getElementById('searchForm');
const searchInput = document.getElementById('searchInput');
const searchResultsSection = document.getElementById('searchResultsSection');
const searchResultsTitle = document.getElementById('searchResultsTitle');
const searchResultsList = document.getElementById('searchResultsList');
const clearSearchBtn = document.getElementById('clearSearchBtn');
const tagButtons = document.querySelectorAll('.tag-btn');

const modal = document.getElementById('detailModal');
const modalBackdrop = document.getElementById('modalBackdrop');
const modalCloseBtn = document.getElementById('modalCloseBtn');
const modalConfirmBtn = document.getElementById('modalConfirmBtn');
const modalCategory = document.getElementById('modalCategory');
const modalTitle = document.getElementById('modalTitle');
const modalSummary = document.getElementById('modalSummary');
const modalBody = document.getElementById('modalBody');

function renderAudience(key) {
  const items = audienceData[key] || [];
  audienceContent.innerHTML = items
    .map(
      (item) => `
      <article class="info-card">
        <span class="badge">${item.badge}</span>
        <h3>${item.title}</h3>
        <p>${item.desc}</p>
      </article>
    `
    )
    .join('');
}

function renderMissions() {
  missionsGrid.innerHTML = missionsData
    .map(
      (m) => `
      <article class="mission-card" data-id="${m.id}" tabindex="0" role="button" aria-label="${m.title} 상세 보기">
        <div class="mission-icon" aria-hidden="true">${m.icon}</div>
        <h3>${m.title}</h3>
        <p>${m.summary}</p>
        <span class="mission-more">자세히 보기 →</span>
      </article>
    `
    )
    .join('');
}

function renderFaq() {
  faqList.innerHTML = faqData
    .map(
      (item, idx) => `
      <div class="faq-item${idx === 0 ? ' open' : ''}">
        <button type="button" class="faq-question" aria-expanded="${idx === 0}">${item.q}</button>
        <div class="faq-answer">${item.a}</div>
      </div>
    `
    )
    .join('');
}

function openModal(mission) {
  modalCategory.textContent = mission.category;
  modalTitle.textContent = mission.title;
  modalSummary.textContent = mission.summary;
  modalBody.innerHTML = `
    <h4>주요 추진 내용</h4>
    <ul>${mission.details.map((d) => `<li>${d}</li>`).join('')}</ul>
    <h4>주요 대상</h4>
    <p style="color: var(--text-muted); font-size: 0.94rem;">${mission.target}</p>
    <h4>신청 및 문의처</h4>
    <p style="color: var(--text-muted); font-size: 0.94rem;">${mission.channel}</p>
  `;
  modal.hidden = false;
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  modal.hidden = true;
  document.body.style.overflow = '';
}

function runSearch(rawQuery) {
  const query = rawQuery.trim().toLowerCase();
  if (!query) {
    searchResultsSection.hidden = true;
    return;
  }

  const results = [];

  missionsData.forEach((m) => {
    const haystack = `${m.category} ${m.title} ${m.summary} ${m.details.join(' ')}`.toLowerCase();
    if (haystack.includes(query)) {
      results.push({
        badge: m.category,
        title: m.title,
        desc: m.summary,
        missionId: m.id
      });
    }
  });

  Object.values(audienceData)
    .flat()
    .forEach((item) => {
      const haystack = `${item.badge} ${item.title} ${item.desc}`.toLowerCase();
      if (haystack.includes(query)) {
        results.push({
          badge: item.badge,
          title: item.title,
          desc: item.desc
        });
      }
    });

  faqData.forEach((f) => {
    if (`${f.q} ${f.a}`.toLowerCase().includes(query)) {
      results.push({
        badge: 'FAQ',
        title: f.q,
        desc: f.a
      });
    }
  });

  searchResultsTitle.textContent = `"${rawQuery.trim()}" 검색 결과 (${results.length}건)`;
  if (results.length === 0) {
    searchResultsList.innerHTML = `
      <div class="info-card">
        <h3>검색 결과가 없습니다</h3>
        <p>다른 키워드(예: 실업급여, 임금체불, 산업안전, 내일배움카드)로 검색해 보세요.</p>
      </div>
    `;
  } else {
    searchResultsList.innerHTML = results
      .map(
        (r) => `
        <article class="info-card">
          <span class="badge">${r.badge}</span>
          <h3>${r.title}</h3>
          <p>${r.desc}</p>
        </article>
      `
      )
      .join('');
  }

  searchResultsSection.hidden = false;
  searchResultsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// 이벤트 바인딩
tabButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    tabButtons.forEach((b) => {
      b.classList.remove('active');
      b.setAttribute('aria-selected', 'false');
    });
    btn.classList.add('active');
    btn.setAttribute('aria-selected', 'true');
    renderAudience(btn.dataset.target);
  });
});

missionsGrid.addEventListener('click', (e) => {
  const card = e.target.closest('.mission-card');
  if (!card) return;
  const mission = missionsData.find((m) => m.id === card.dataset.id);
  if (mission) openModal(mission);
});

missionsGrid.addEventListener('keydown', (e) => {
  if (e.key !== 'Enter' && e.key !== ' ') return;
  const card = e.target.closest('.mission-card');
  if (!card) return;
  e.preventDefault();
  const mission = missionsData.find((m) => m.id === card.dataset.id);
  if (mission) openModal(mission);
});

faqList.addEventListener('click', (e) => {
  const btn = e.target.closest('.faq-question');
  if (!btn) return;
  const item = btn.parentElement;
  const isOpen = item.classList.toggle('open');
  btn.setAttribute('aria-expanded', String(isOpen));
});

searchForm.addEventListener('submit', (e) => {
  e.preventDefault();
  runSearch(searchInput.value);
});

tagButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    searchInput.value = btn.dataset.query;
    runSearch(btn.dataset.query);
  });
});

clearSearchBtn.addEventListener('click', () => {
  searchInput.value = '';
  searchResultsSection.hidden = true;
});

modalBackdrop.addEventListener('click', closeModal);
modalCloseBtn.addEventListener('click', closeModal);
modalConfirmBtn.addEventListener('click', closeModal);
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && !modal.hidden) closeModal();
});

// 초기 렌더링
renderAudience('jobseeker');
renderMissions();
renderFaq();
