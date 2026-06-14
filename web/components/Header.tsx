export function Header() {
  return (
    <header className="border-b border-gray-10 bg-white">
      {/* KRDS 마스트헤드: 정부 식별 영역 */}
      <div className="bg-gray-5">
        <div className="mx-auto flex h-9 max-w-container items-center px-4">
          <span className="text-body-xs text-gray-60">
            이 사이트는 재난 대비 안내를 위한 공공서비스입니다
          </span>
        </div>
      </div>
      {/* 서비스 헤더 */}
      <div className="mx-auto flex h-16 max-w-container items-center justify-between px-4">
        <a href="/" className="flex items-center gap-2">
          <span
            aria-hidden
            className="grid h-8 w-8 place-items-center rounded-krds bg-primary text-white"
          >
            🛟
          </span>
          <span className="text-heading-s text-gray-90">
            우리 동네 재난 대비 가이드
          </span>
        </a>
        <nav aria-label="주요 메뉴" className="hidden gap-6 md:flex">
          <a href="#guide" className="text-label-m text-gray-70 hover:text-primary">
            맞춤 가이드
          </a>
          <a href="#shelter" className="text-label-m text-gray-70 hover:text-primary">
            대피소 찾기
          </a>
          <a href="#alert" className="text-label-m text-gray-70 hover:text-primary">
            실시간 경보
          </a>
        </nav>
      </div>
    </header>
  );
}
