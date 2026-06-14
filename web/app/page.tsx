import { GuideApp } from '@/components/GuideApp';

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="bg-primary-5">
        <div className="mx-auto max-w-container px-4 py-14 md:py-20">
          <p className="text-label-m text-primary-70">우리 동네 맞춤 재난 대비</p>
          <h1 className="mt-3 text-display-s text-gray-90 md:text-display-m">
            우리 가족에게 꼭 맞는
            <br />
            재난 대비 가이드
          </h1>
          <p className="mt-4 max-w-2xl text-body-l text-gray-70">
            거주 지역과 가족 구성을 입력하면, 지역·재난 유형별 맞춤 행동요령과
            가까운 대피 정보를 한 번에 안내해 드립니다.
          </p>
        </div>
      </section>

      <GuideApp />
    </>
  );
}
