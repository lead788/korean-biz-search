export interface ApickOptions {
	/** 에이픽 인증키. 생략하면 APICK_API_KEY 환경변수를 씁니다. */
	apiKey?: string;
	/** true 이면 요금이 차감되지 않는 고정 응답(/test)으로 호출합니다. */
	test?: boolean;
	baseUrl?: string;
	timeoutMs?: number;
}
export interface PollOptions extends ApickOptions { intervalMs?: number; waitTimeoutMs?: number; format?: "pdf" | "json"; }
export interface ApickResponse<T = Record<string, unknown>> {
	data: T;
	api: { success: boolean; cost: number; ms?: number; pl_id?: number };
}
export interface ApickPdfResult { status: number; contentType: "application/pdf"; buffer: Buffer; }
export interface ApickWaiting { status: 202; waiting: true; retryAfter: number | null; data: unknown; api?: unknown; }
export class ApickError extends Error {
	status: number;
	code: string | null;
	response: unknown;
}

export interface SearchBusinessesInput {
	/** 회사명·대표자명·주소·업종을 한 번에 검색하는 통합 키워드입니다. 예: `강남구 커피`. */
	keyword?: string;
	/** 회사명(상호)으로 검색합니다. 일부만 입력해도 됩니다. 예: `에이픽`. */
	company_name?: string;
	/** 대표자명으로 검색합니다. */
	ceo_name?: string;
	/** 사업자등록번호 10자리로 검색합니다. 하이픈을 넣어도 숫자만 남겨 처리합니다. 예: `123-45-67890`. */
	biz_no?: string;
	/** 법인등록번호 13자리로 검색합니다. 하이픈을 넣어도 숫자만 남겨 처리합니다. 예: `110111-1234567`. */
	corp_no?: string;
	/** 이메일로 검색합니다. 이메일을 보유한 사업자만 찾습니다. */
	email?: string;
	/** 전화번호로 검색합니다. 예: `02-1234-5678`. 전화번호를 보유한 사업자만 찾습니다. */
	phone?: string;
	/** 주소로 검색합니다. 예: `서울특별시 강남구 테헤란로`. */
	address?: string;
	/** 업종으로 검색합니다. 예: `커피숍`. */
	industry?: string;
	/** 시·도로 거릅니다. 예: `서울특별시`. */
	sido?: string;
	/** 시·군·구로 거릅니다. 예: `강남구`. */
	sigungu?: string;
	/** 법인/개인사업자 구분입니다. `corp` 법인, `individual` 개인사업자. 구분 정보가 없는 사업자는 어느 쪽에도 잡히지 않습니다. */
	biz_type?: string;
	/** 사업자상태입니다. `active` 영업, `closed` 폐업, `suspended` 휴업, `unknown` 상태 정보 없음. */
	status?: string;
	/** 결과에서 뺄 사업자상태입니다. 쉼표로 여러 개를 보냅니다. `closed,suspended`이면 휴·폐업을 빼고, 영업 중이거나 상태를 확인하지 못한 사업자를 남깁니다. 영업 중만 보려면 `status=active`를 씁니다. */
	exclude_status?: string;
	/** 개업일 범위의 시작입니다. `2015`(2015-01-01부터)·`2015-03`·`2015-03-01` 형식으로 보냅니다. */
	founded_from?: string;
	/** 개업일 범위의 끝입니다. `2020`(2020-12-31까지)·`2020-06`·`2020-06-30` 형식으로 보냅니다. */
	founded_to?: string;
	/** 종업원 수 구간입니다. `1-4`·`5-9`·`10-49`·`50-299`·`300+` 중 하나입니다. */
	employees?: string;
	/** 보유 연락처 종류입니다. `any` 연락처 1개 이상, `tel` 유선(팩스 포함), `mobile` 휴대폰, `email` 이메일, `fax` 팩스. */
	contact?: string;
	/** `1`이면 홈페이지가 있는 사업자만, `0`이면 홈페이지가 없는 사업자만 찾습니다. */
	has_homepage?: string;
	/** `1`이면 이메일을 보유한 사업자만, `0`이면 보유하지 않은 사업자만 찾습니다. `contact=email`과 같습니다. */
	has_email?: string;
	/** `1`이면 전화번호(유선·휴대폰·팩스)를 보유한 사업자만, `0`이면 보유하지 않은 사업자만 찾습니다. */
	has_phone?: string;
	/** 페이지 번호(기본 1, 최대 1000)입니다. 한 페이지 10건입니다. */
	page?: string;
}
/** 사업자 통합 검색 */
export function searchBusinesses(input: SearchBusinessesInput, options?: ApickOptions): Promise<ApickResponse>;

export interface ApickClient {
	searchBusinesses(input: SearchBusinessesInput, options?: ApickOptions): Promise<ApickResponse>;
}
export function createClient(defaults?: ApickOptions): ApickClient;
declare const main: typeof searchBusinesses;
export default main;
