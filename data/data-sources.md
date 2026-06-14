# 공공데이터 소스 목록 (해커톤용)

> 구분 원칙: **자주 안 바뀌는 위치/시설/조건 = 정적 다운로드**, **시시각각 바뀌는 상태/경보/측정값 = 실시간 API**
>
> ⚠️ 이 컨테이너의 네트워크 정책상 한국 정부 도메인(`data.go.kr`, `safetydata.go.kr`, `data.seoul.go.kr`)은
> 모두 403 차단됨. GitHub 등 오픈소스 미러만 접근 가능. → 정부포털 데이터는 **사람이 직접 신청/다운로드** 필요.

## ✅ 이미 받아둔 데이터 (인증 불필요, GitHub 미러)

`data/boundaries/` — 출처: southkorea/southkorea-maps (kostat 2018)

| 파일 | 내용 | 비고 |
|---|---|---|
| `skorea-provinces-geo.json` | 시도 경계 17개 (GeoJSON, props: name/code/name_eng) | 바로 사용 가능 |
| `skorea-provinces-topo.json` | 시도 경계 (TopoJSON, 경량 860KB) | topojson-client 변환 |
| `skorea-municipalities-topo.json` | 시군구 경계 (TopoJSON, 1.9MB) | topojson-client 변환 |

## 🔑 직접 신청 필요 (사용자가 미리 발급해둘 것)

### 지도
- **카카오맵 JS SDK 키** — developers.kakao.com (도메인 등록 필요). UTMK(EPSG:5179) 좌표 변환은 proj4js.

### 복지·혜택 (정적 비중 높음 — 받아서 박제)
| 데이터 | 출처 | 형태 |
|---|---|---|
| 대한민국 공공서비스(혜택) 정보 (보조금24) | data.go.kr/data/15113968 | API + 다운로드 |
| 중앙부처 복지서비스 목록 (복지로) | data.go.kr | 다운로드 |
| 청년정책 (온통청년) | data.go.kr | API/다운로드 |

### 생활·안전 (실시간 API 비중 높음)
정적 (전국표준데이터 — CSV 다운로드):
| 데이터 | 출처 |
|---|---|
| 전국무더위쉼터표준데이터 | data.go.kr/data/15013199 |
| 전국한파쉼터 | data.go.kr |
| 전국어린이보호구역표준데이터 | data.go.kr/data/15012891 |
| 전국CCTV표준데이터 | data.go.kr/data/15013094 |
| 생활안전지도 치안안전시설(경찰/지구대) | data.go.kr/data/15101889 |
| 대피소/지진옥외대피소/비상급수시설 | safekorea.go.kr |
| 안전비상벨 위치 | data.go.kr |
| 산사태위험지구/우려지역 | data.go.kr/data/15139763 |

실시간 API (키 발급 + 호출코드 미리 작성):
| API | 출처 | 내용 |
|---|---|---|
| 긴급재난문자 | safetydata.go.kr (가입+활용신청) | 실시간 재난문자 |
| 대기오염정보(에어코리아) | data.go.kr/data/15073861 | 실시간 미세먼지/PM2.5 |
| 기상특보 | data.go.kr (기상청) | 한파·폭염·호우 등 12종 |
| 단기예보/초단기실황 | data.go.kr (기상청) | 동네날씨 |
| 지진정보 | data.go.kr (기상청) | 지진 통보 |
| 침수/도로통제·IoT센싱 | safetydata.go.kr | 실시간 |

## ⚠️ 리스크 메모
- data.go.kr API: 신청 후 자동승인(즉시)도 있으나 일부 1~2일 심사. **지금 미리 신청.**
- safetydata.go.kr: 별도 가입 + 활용신청 필요.
- 모든 실시간 API는 **호출 실패 시 정적 백업으로 fallback** 하도록 구현 → 데모 안정성.
