export function Footer() {
  return (
    <footer className="mt-16 border-t border-gray-10 bg-gray-5">
      <div className="mx-auto max-w-container px-4 py-10">
        <p className="text-label-m text-gray-90">우리 동네 재난 대비 가이드</p>
        <p className="mt-2 text-body-s text-gray-60">
          재난 발생 시에는 즉시 119 또는 행정안전부 안전신문고로 신고하세요.
        </p>
        <p className="mt-4 text-body-xs text-gray-50">
          본 서비스는 KRDS(대한민국 디지털정부 디자인시스템) 기반으로 제작된
          해커톤 프로토타입입니다. 데이터 출처: 공공데이터포털·행정안전부.
        </p>
      </div>
    </footer>
  );
}
