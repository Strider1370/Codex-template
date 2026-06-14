// 껍데기용 정적 데이터 (당일 공공데이터로 교체)

export const SIDO = [
  '서울특별시', '부산광역시', '대구광역시', '인천광역시', '광주광역시',
  '대전광역시', '울산광역시', '세종특별자치시', '경기도', '강원특별자치도',
  '충청북도', '충청남도', '전북특별자치도', '전라남도', '경상북도',
  '경상남도', '제주특별자치도',
];

export type FamilyOption = { id: string; label: string; hint: string };

export const FAMILY_OPTIONS: FamilyOption[] = [
  { id: 'infant', label: '영유아', hint: '비상 분유·기저귀 안내' },
  { id: 'pregnant', label: '임산부', hint: '우선 대피·의료 안내' },
  { id: 'elderly', label: '노인', hint: '거동 보조·복약 안내' },
  { id: 'disabled', label: '장애인', hint: '맞춤 대피 지원 안내' },
  { id: 'pet', label: '반려동물', hint: '동반 대피소 안내' },
];

export type DisasterType = {
  id: string;
  name: string;
  icon: string;
  severity: 'danger' | 'warning' | 'info';
  summary: string;
};

export const DISASTER_TYPES: DisasterType[] = [
  { id: 'earthquake', name: '지진', icon: '🏚️', severity: 'danger', summary: '흔들림이 멈출 때까지 몸을 보호하고, 진동이 멈추면 대피하세요.' },
  { id: 'flood', name: '호우·침수', icon: '🌊', severity: 'warning', summary: '저지대·지하공간을 피하고 높은 곳으로 이동하세요.' },
  { id: 'heatwave', name: '폭염', icon: '☀️', severity: 'warning', summary: '낮 시간 외출을 자제하고 무더위쉼터를 이용하세요.' },
  { id: 'coldwave', name: '한파', icon: '❄️', severity: 'info', summary: '동파·저체온증에 대비하고 한파쉼터를 확인하세요.' },
  { id: 'fire', name: '화재', icon: '🔥', severity: 'danger', summary: '낮은 자세로 대피하고 엘리베이터 사용을 금지하세요.' },
  { id: 'typhoon', name: '태풍', icon: '🌀', severity: 'warning', summary: '창문을 고정하고 외출을 삼가세요.' },
];
