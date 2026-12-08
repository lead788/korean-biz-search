'use strict';

const { ApickError, request, pollUntilDone } = require('./client.cjs');

const OPS = {
	searchBusinesses: { path: "/rest/biz_search", method: "POST" },
};

/** 사업자 통합 검색 */
function searchBusinesses(input, options) {
	return request(OPS.searchBusinesses, input, options);
}

function createClient(defaults) {
	const base = defaults || {};
	function bind(fn) { return function (input, options) { return fn(input, Object.assign({}, base, options)); }; }
	return {
		searchBusinesses: bind(searchBusinesses),
	};
}

module.exports = searchBusinesses;
module.exports.default = searchBusinesses;
Object.assign(module.exports, { searchBusinesses, createClient, ApickError });
