'use client';

import { useState } from 'react';
import {
  SIDO,
  FAMILY_OPTIONS,
  DISASTER_TYPES,
  type DisasterType,
} from '@/lib/data';

const severityStyle: Record<DisasterType['severity'], string> = {
  danger: 'bg-danger-bg text-danger',
  warning: 'bg-warning-bg text-warning',
  info: 'bg-info-bg text-info',
};

export function GuideApp() {
  const [sido, setSido] = useState('');
  const [sigungu, setSigungu] = useState('');
  const [family, setFamily] = useState<string[]>([]);
  const [submitted, setSubmitted] = useState(false);

  const toggleFamily = (id: string) =>
    setFamily((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
    );

  const region = sido ? `${sido} ${sigungu}`.trim() : '';
  const familyLabels = FAMILY_OPTIONS.filter((f) => family.includes(f.id));

  return (
    <div className="mx-auto max-w-container px-4">
      {/* 입력(진단) 카드 */}
      <section id="guide" className="py-8">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            setSubmitted(true);
          }}
          className="rounded-krds-lg border border-gray-10 bg-white p-6 shadow-sm md:p-8"
        >
          <h2 className="text-heading-m text-gray-90">내 정보 입력</h2>
          <p className="mt-1 text-body-s text-gray-60">
            거주 지역과 가족 구성을 입력하면 맞춤 가이드를 보여드립니다.
          </p>

          {/* 지역 */}
          <fieldset className="mt-6">
            <legend className="text-label-m text-gray-90">거주 지역</legend>
            <div className="mt-2 grid gap-3 sm:grid-cols-2">
              <select
                value={sido}
                onChange={(e) => setSido(e.target.value)}
                className="h-12 rounded-krds border border-gray-30 px-3 text-body-m focus:border-primary"
                aria-label="시도 선택"
              >
                <option value="">시/도 선택</option>
                {SIDO.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
              <input
                value={sigungu}
                onChange={(e) => setSigungu(e.target.value)}
                placeholder="시/군/구 입력 (예: 종로구)"
                className="h-12 rounded-krds border border-gray-30 px-3 text-body-m focus:border-primary"
                aria-label="시군구 입력"
              />
            </div>
          </fieldset>

          {/* 가족 구성 */}
          <fieldset className="mt-6">
            <legend className="text-label-m text-gray-90">
              가족 구성 <span className="text-body-s text-gray-50">(해당 항목 선택)</span>
            </legend>
            <div className="mt-2 flex flex-wrap gap-2">
              {FAMILY_OPTIONS.map((f) => {
                const active = family.includes(f.id);
                return (
                  <button
                    type="button"
                    key={f.id}
                    onClick={() => toggleFamily(f.id)}
                    aria-pressed={active}
                    className={`rounded-full border px-4 py-2 text-label-s transition ${
                      active
                        ? 'border-primary bg-primary-5 text-primary-70'
                        : 'border-gray-30 text-gray-70 hover:border-gray-40'
                    }`}
                  >
                    {f.label}
                  </button>
                );
              })}
            </div>
          </fieldset>

          <button
            type="submit"
            disabled={!sido}
            className="mt-8 h-12 w-full rounded-krds bg-primary text-label-l text-white transition hover:bg-primary-60 disabled:bg-gray-30 sm:w-auto sm:px-8"
          >
            맞춤 가이드 보기
          </button>
        </form>
      </section>

      {/* 결과(껍데기) */}
      {submitted && (
        <section className="pb-4" aria-live="polite">
          <div className="rounded-krds-lg bg-primary-5 p-5">
            <p className="text-body-s text-primary-70">맞춤 결과</p>
            <p className="mt-1 text-heading-s text-gray-90">
              {region || '선택한 지역'}
              {familyLabels.length > 0 && (
                <span className="text-body-m text-gray-60">
                  {' '}· {familyLabels.map((f) => f.label).join(', ')} 동반 가구
                </span>
              )}
            </p>
          </div>

          {/* 재난 유형별 행동요령 카드 */}
          <h3 className="mt-8 text-heading-m text-gray-90">재난 유형별 행동요령</h3>
          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {DISASTER_TYPES.map((d) => (
              <article
                key={d.id}
                className="rounded-krds-lg border border-gray-10 bg-white p-5 transition hover:shadow-md"
              >
                <div className="flex items-center gap-3">
                  <span aria-hidden className="text-2xl">
                    {d.icon}
                  </span>
                  <h4 className="text-heading-s text-gray-90">{d.name}</h4>
                  <span
                    className={`ml-auto rounded-full px-2.5 py-1 text-body-xs ${severityStyle[d.severity]}`}
                  >
                    {d.severity === 'danger' ? '위험' : d.severity === 'warning' ? '주의' : '안내'}
                  </span>
                </div>
                <p className="mt-3 text-body-s text-gray-70">{d.summary}</p>
                <a
                  href="#"
                  className="mt-4 inline-block text-label-s text-primary hover:underline"
                >
                  자세한 행동요령 보기 →
                </a>
              </article>
            ))}
          </div>

          {/* 맞춤 안내 + 대피소 (껍데기) */}
          <div className="mt-8 grid gap-4 lg:grid-cols-2">
            <div className="rounded-krds-lg border border-gray-10 bg-white p-5">
              <h3 className="text-heading-s text-gray-90">우리 가족 맞춤 안내</h3>
              {familyLabels.length === 0 ? (
                <p className="mt-3 text-body-s text-gray-60">
                  가족 구성을 선택하면 맞춤 준비물·대피 팁이 표시됩니다.
                </p>
              ) : (
                <ul className="mt-3 space-y-2">
                  {familyLabels.map((f) => (
                    <li key={f.id} className="flex gap-2 text-body-s text-gray-70">
                      <span aria-hidden className="text-primary">•</span>
                      <span>
                        <b className="text-gray-90">{f.label}</b> — {f.hint}
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
            <div id="shelter" className="rounded-krds-lg border border-gray-10 bg-white p-5">
              <h3 className="text-heading-s text-gray-90">가까운 대피소</h3>
              <div className="mt-3 grid h-40 place-items-center rounded-krds bg-gray-5 text-body-s text-gray-50">
                지도 영역 (당일 카카오맵 + 대피소 데이터 연동)
              </div>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
