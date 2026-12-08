# korean-biz-search — 사업자 통합 검색 (Korean business search)

[![npm](https://img.shields.io/npm/v/korean-biz-search.svg)](https://www.npmjs.com/package/korean-biz-search) [![license](https://img.shields.io/npm/l/korean-biz-search.svg)](LICENSE)

**업종·지역·키워드로 사업자를 찾는 통합 검색 Node.js 라이브러리.** Search Korean businesses by industry, region and keyword.

의존성 없음 · Node.js 18+ · TypeScript 타입 포함 · ESM/CommonJS 지원

[에이픽 사이트](https://apick.app/?utm_source=github&utm_medium=lib&utm_campaign=korean-biz-search) · [인증키 발급](https://apick.app/my_page?utm_source=github&utm_medium=lib&utm_campaign=korean-biz-search) · [개발가이드](https://apick.app/dev_guide/biz_search?utm_source=github&utm_medium=lib&utm_campaign=korean-biz-search) · [REST 연동 가이드](https://apick.app/dev_guide/start?utm_source=github&utm_medium=lib&utm_campaign=korean-biz-search) · [전체 API](https://apick.app/all_products_list?utm_source=github&utm_medium=lib&utm_campaign=korean-biz-search)

> 이 기능은 [에이픽(APICK)](https://apick.app/?utm_source=github&utm_medium=lib&utm_campaign=korean-biz-search)의 일부입니다. **인증키 하나로 계좌·신분증·사업자·등기·차량·부동산·택배·OCR·AI 생성까지 에이픽의 모든 API를 그대로 쓸 수 있습니다.**

## 30초 시작

```bash
npm install korean-biz-search
```

```js
const { searchBusinesses } = require('korean-biz-search');

// 인증키는 APICK_API_KEY 환경변수 또는 { apiKey } 옵션으로 전달합니다.
const result = await searchBusinesses({ keyword: 'sample-keyword', company_name: 'sample-company_name' });
console.log(result.data);
```

## 에이픽 인증키 발급받기

1. [에이픽 사이트](https://apick.app/?utm_source=github&utm_medium=lib&utm_campaign=korean-biz-search)에서 회원가입합니다. 승인·심사·계약은 없고, 가입하면 무료 포인트가 지급됩니다.
2. 로그인한 뒤 [마이페이지](https://apick.app/my_page?utm_source=github&utm_medium=lib&utm_campaign=korean-biz-search)의 내 정보에서 API 인증키를 발급받아 복사합니다.
3. 터미널에서 환경변수로 등록합니다. 코드에는 키를 직접 적지 않는 것을 권장합니다.

```bash
# macOS / Linux
export APICK_API_KEY=YOUR_API_KEY

# Windows PowerShell
$env:APICK_API_KEY = "YOUR_API_KEY"
```

같은 인증키로 이 패키지뿐 아니라 에이픽의 모든 API를 쓸 수 있습니다. 시작 방법은 [시작하기 가이드](https://apick.app/dev_guide/start?utm_source=github&utm_medium=lib&utm_campaign=korean-biz-search)에서 자세히 볼 수 있습니다.

## 먼저 요금 없이 체험하기

1. [에이픽](https://apick.app/?utm_source=github&utm_medium=lib&utm_campaign=korean-biz-search)에 가입하고 인증키를 발급받습니다. 가입하면 무료 포인트가 지급됩니다.
2. `{ test: true }` 옵션을 주면 요금이 차감되지 않는 고정 응답으로 연동을 확인할 수 있습니다. 응답 값은 형식 확인용 예시이며 실제 조회 결과가 아닙니다.

```js
await searchBusinesses({ keyword: 'sample-keyword', company_name: 'sample-company_name' }, { test: true });
```

## REST API 로 직접 호출하기 (RESTful 연동 가이드)

라이브러리 없이 어떤 언어에서든 HTTP 로 호출할 수 있습니다. 요청 주소는 `https://apick.app` 이고, 인증은 `Authorization: Bearer <인증키>` 헤더로 합니다. 주소 끝에 `/test` 를 붙이면 요금 없이 응답 형식을 확인할 수 있습니다.

**사업자 통합 검색** — 요금 없이 먼저 확인(`/test`):

```bash
curl -X POST https://apick.app/rest/biz_search/test \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"keyword":"sample-keyword","company_name":"sample-company_name"}'
```

실제 호출은 같은 요청에서 주소의 `/test` 만 빼면 됩니다:

```bash
curl -X POST https://apick.app/rest/biz_search \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"keyword":"sample-keyword","company_name":"sample-company_name"}'
```

- 성공하면 JSON(또는 PDF 파일)이 오고, 오류는 HTTP 상태와 `error` 정보로 옵니다. 오류 응답은 요금이 차감되지 않습니다.
- 모든 입력값·응답 예시·오류 코드는 [사업자 통합 검색 개발가이드](https://apick.app/dev_guide/biz_search?utm_source=github&utm_medium=lib&utm_campaign=korean-biz-search)에 있습니다.

## 라이브러리로 바로 호출하기

먼저 `npm install korean-biz-search` 를 한 뒤 한 줄로 응답을 확인해 볼 수 있습니다(Node.js 18+).

```bash
node -e "require('korean-biz-search').searchBusinesses({'keyword':'sample-keyword','company_name':'sample-company_name'}, { test: true }).then(console.log)"
```

코드에서는 인증키를 환경변수(`APICK_API_KEY`)로 두면 옵션 없이 바로 호출됩니다.

```js
const { searchBusinesses } = require('korean-biz-search');

const result = await searchBusinesses({ keyword: 'sample-keyword', company_name: 'sample-company_name' });
console.log(result);
```

## 제공 함수

| 함수 | 설명 | 판매가 |
| --- | --- | --- |
| `searchBusinesses()` | 사업자 통합 검색 | 20P |

요금은 실제 호출 기준으로 차감되며 오류 응답은 차감되지 않습니다. 자세한 단가와 규칙은 개발가이드를 확인하세요.

### `searchBusinesses(input, options?)` — 사업자 통합 검색

| 파라미터 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `keyword` | string | 선택 | 회사명·대표자명·주소·업종을 한 번에 검색하는 통합 키워드입니다. 예: `강남구 커피`. |
| `company_name` | string | 선택 | 회사명(상호)으로 검색합니다. 일부만 입력해도 됩니다. 예: `에이픽`. |
| `ceo_name` | string | 선택 | 대표자명으로 검색합니다. |
| `biz_no` | string | 선택 | 사업자등록번호 10자리로 검색합니다. 하이픈을 넣어도 숫자만 남겨 처리합니다. 예: `123-45-67890`. |
| `corp_no` | string | 선택 | 법인등록번호 13자리로 검색합니다. 하이픈을 넣어도 숫자만 남겨 처리합니다. 예: `110111-1234567`. |
| `email` | string | 선택 | 이메일로 검색합니다. 이메일을 보유한 사업자만 찾습니다. |
| `phone` | string | 선택 | 전화번호로 검색합니다. 예: `02-1234-5678`. 전화번호를 보유한 사업자만 찾습니다. |
| `address` | string | 선택 | 주소로 검색합니다. 예: `서울특별시 강남구 테헤란로`. |
| `industry` | string | 선택 | 업종으로 검색합니다. 예: `커피숍`. |
| `sido` | string | 선택 | 시·도로 거릅니다. 예: `서울특별시`. |
| `sigungu` | string | 선택 | 시·군·구로 거릅니다. 예: `강남구`. |
| `biz_type` | string | 선택 | 법인/개인사업자 구분입니다. `corp` 법인, `individual` 개인사업자. 구분 정보가 없는 사업자는 어느 쪽에도 잡히지 않습니다. |
| `status` | string | 선택 | 사업자상태입니다. `active` 영업, `closed` 폐업, `suspended` 휴업, `unknown` 상태 정보 없음. |
| `exclude_status` | string | 선택 | 결과에서 뺄 사업자상태입니다. 쉼표로 여러 개를 보냅니다. `closed,suspended`이면 휴·폐업을 빼고, 영업 중이거나 상태를 확인하지 못한 사업자를 남깁니다. 영업 중만 보려면 `status=active`를 씁니다. |
| `founded_from` | string | 선택 | 개업일 범위의 시작입니다. `2015`(2015-01-01부터)·`2015-03`·`2015-03-01` 형식으로 보냅니다. |
| `founded_to` | string | 선택 | 개업일 범위의 끝입니다. `2020`(2020-12-31까지)·`2020-06`·`2020-06-30` 형식으로 보냅니다. |
| `employees` | string | 선택 | 종업원 수 구간입니다. `1-4`·`5-9`·`10-49`·`50-299`·`300+` 중 하나입니다. |
| `contact` | string | 선택 | 보유 연락처 종류입니다. `any` 연락처 1개 이상, `tel` 유선(팩스 포함), `mobile` 휴대폰, `email` 이메일, `fax` 팩스. |
| `has_homepage` | string | 선택 | `1`이면 홈페이지가 있는 사업자만, `0`이면 홈페이지가 없는 사업자만 찾습니다. |
| `has_email` | string | 선택 | `1`이면 이메일을 보유한 사업자만, `0`이면 보유하지 않은 사업자만 찾습니다. `contact=email`과 같습니다. |
| `has_phone` | string | 선택 | `1`이면 전화번호(유선·휴대폰·팩스)를 보유한 사업자만, `0`이면 보유하지 않은 사업자만 찾습니다. |
| `page` | string | 선택 | 페이지 번호(기본 1, 최대 1000)입니다. 한 페이지 10건입니다. |

응답 예시:

```json
{
  "data": {
    "page": 1,
    "per_page": 10,
    "total": 234,
    "total_pages": 24,
    "max_page": 1000,
    "items": [
      {
        "id": "a1b2c3d4e5",
        "name": "에이픽커피 강남점",
        "name_raw": "에이픽커피 강남점",
        "biz_no": "1234567890",
        "ceo_name": "홍길동",
        "addr": "서울특별시 강남구",
        "industry_name": "커피전문점",
        "status": "active",
        "status_label": "영업",
        "founded_at": "2019-03"
      }
    ]
  },
  "api": {
    "success": true,
    "cost": 20,
    "ms": 214,
    "pl_id": 9734570
  }
}
```

## 옵션

```js
{ apiKey, test, baseUrl, timeoutMs }
```

- `apiKey` — 생략하면 `APICK_API_KEY` 환경변수를 사용합니다.
- `test` — `true` 이면 요금 없는 고정 응답으로 호출합니다.
- 실패하면 `ApickError`(`status`, `code`, `message`, `response`)를 던집니다.

## AI 에이전트로 쓰기

Claude·Cursor 같은 MCP 클라이언트에서는 [`apick-mcp`](https://www.npmjs.com/package/apick-mcp)로 에이픽 도구를 바로 쓸 수 있습니다.

## 에이픽 하나로 모든 API

이 패키지는 에이픽이 제공하는 수많은 API 중 하나입니다. 같은 인증키로 다른 기능을 추가해도 새 계약·새 심사·새 연동 방식이 필요 없습니다.

- **가입 한 번으로 시작** — 승인·심사·계약 없이 회원가입만으로 바로 연동합니다.
- **필요한 기능을 그때그때 추가** — 계좌·본인 확인, 사업자·기업 정보, 등기부등본, 차량·부동산, 택배, 주소, 문서 OCR, 음성·이미지·영상 생성까지 모두 같은 인증키와 같은 요청 형식입니다.
- **쓴 만큼만, 가격은 모두 공개** — 월 고정비 없이 건당 판매가를 먼저 확인하고, 정상 처리된 요청에만 포인트가 차감됩니다.
- **체험부터 무료로** — `test: true` 옵션은 요금 없이 응답 형식을 확인합니다.
- **개발자도, 비개발자도** — REST·npm 라이브러리·AI 도구(MCP)로 같은 요금에 연결하고, 개발 없이 사이트에서 바로 쓰는 업무도 있습니다.

[에이픽에서 전체 API 보기](https://apick.app/all_products_list?utm_source=github&utm_medium=lib&utm_campaign=korean-biz-search) · [다른 기능별 패키지 모음](https://github.com/lead788/awesome-korean-api)

## 자주 묻는 질문

**어떤 상황에 쓰나요?**

영업 대상 발굴, 거래처 후보 탐색처럼 조건에 맞는 사업자를 찾아야 할 때 씁니다.

**오류 응답은 요금이 차감되나요?**

아니요. 오류 응답은 요금이 차감되지 않고, 정상 처리된 요청에만 포인트가 차감됩니다.

**먼저 요금 없이 연동을 확인할 수 있나요?**

`{ test: true }` 옵션을 주면 요금이 차감되지 않는 고정 응답으로 요청·응답 형식을 확인할 수 있습니다.

## 함께 쓰는 라이브러리

| 패키지 | npm | GitHub |
| --- | --- | --- |
| korean-biz-detail | [npm](https://www.npmjs.com/package/korean-biz-detail) | [GitHub](https://github.com/lead788/korean-biz-detail) |

## 링크

- [개발가이드](https://apick.app/dev_guide/biz_search?utm_source=github&utm_medium=lib&utm_campaign=korean-biz-search)
- [에이픽](https://apick.app/?utm_source=github&utm_medium=lib&utm_campaign=korean-biz-search)
- 통합 SDK: [`apick-api`](https://www.npmjs.com/package/apick-api)

## 라이선스

MIT
