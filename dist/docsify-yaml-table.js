(function () {
	'use strict';

	/*! js-yaml 5.5.0 https://github.com/nodeca/js-yaml @license MIT */
	//#region src/tag.ts
	/**
	* Returned by a scalar resolver when the source does not match its tag.
	*
	* @category Tags
	*/
	var NOT_RESOLVED = Symbol("NOT_RESOLVED");
	/**
	* Create a normalized scalar tag definition.
	*
	* @category Tags
	*/
	function defineScalarTag(tagName, options) {
		return {
			tagName,
			nodeKind: "scalar",
			implicit: options.implicit ?? false,
			matchByTagPrefix: options.matchByTagPrefix ?? false,
			implicitFirstChars: options.implicitFirstChars ?? null,
			resolve: options.resolve,
			identify: options.identify,
			represent: options.represent ?? ((data) => String(data)),
			representTagName: options.representTagName ?? (() => tagName)
		};
	}
	/**
	* Create a normalized sequence tag definition.
	*
	* @category Tags
	*/
	function defineSequenceTag(tagName, options) {
		const carrierIsResult = options.finalize === void 0;
		return {
			tagName,
			nodeKind: "sequence",
			implicit: false,
			matchByTagPrefix: options.matchByTagPrefix ?? false,
			create: options.create,
			addItem: options.addItem,
			finalize: options.finalize ?? ((carrier) => carrier),
			carrierIsResult,
			identify: options.identify,
			represent: options.represent ?? ((data) => data),
			representTagName: options.representTagName ?? (() => tagName)
		};
	}
	/**
	* Create a normalized mapping tag definition.
	*
	* @category Tags
	*/
	function defineMappingTag(tagName, options) {
		const carrierIsResult = options.finalize === void 0;
		return {
			tagName,
			nodeKind: "mapping",
			implicit: false,
			matchByTagPrefix: options.matchByTagPrefix ?? false,
			create: options.create,
			addPair: options.addPair,
			has: options.has,
			keys: options.keys,
			get: options.get,
			finalize: options.finalize ?? ((carrier) => carrier),
			carrierIsResult,
			identify: options.identify,
			represent: options.represent ?? ((data) => data),
			representTagName: options.representTagName ?? (() => tagName)
		};
	}
	//#endregion
	//#region src/tag/scalar/str.ts
	/** @category Tags */
	var strTag = defineScalarTag("tag:yaml.org,2002:str", {
		resolve: (source) => source,
		identify: (data) => typeof data === "string"
	});
	//#endregion
	//#region src/tag/scalar/null_core.ts
	var NULL_VALUES$1 = [
		"",
		"~",
		"null",
		"Null",
		"NULL"
	];
	/** @category Tags */
	var nullCoreTag = defineScalarTag("tag:yaml.org,2002:null", {
		implicit: true,
		implicitFirstChars: [
			"",
			"~",
			"n",
			"N"
		],
		resolve: (source) => {
			if (NULL_VALUES$1.indexOf(source) !== -1) return null;
			return NOT_RESOLVED;
		},
		identify: (object) => object === null,
		represent: () => "null"
	});
	//#endregion
	//#region src/tag/scalar/null_json.ts
	/** @category Tags */
	var nullJsonTag = defineScalarTag("tag:yaml.org,2002:null", {
		implicit: true,
		implicitFirstChars: ["n"],
		resolve: (source, isExplicit) => {
			if (source === "null" || isExplicit && source === "") return null;
			return NOT_RESOLVED;
		},
		identify: (object) => object === null,
		represent: () => "null"
	});
	//#endregion
	//#region src/tag/scalar/null_yaml11.ts
	var NULL_VALUES = [
		"",
		"~",
		"null",
		"Null",
		"NULL"
	];
	/** @category Tags */
	var nullYaml11Tag = defineScalarTag("tag:yaml.org,2002:null", {
		implicit: true,
		implicitFirstChars: [
			"",
			"~",
			"n",
			"N"
		],
		resolve: (source) => {
			if (NULL_VALUES.indexOf(source) !== -1) return null;
			return NOT_RESOLVED;
		},
		identify: (object) => object === null,
		represent: () => "null"
	});
	//#endregion
	//#region src/tag/scalar/bool_core.ts
	var TRUE_VALUES$2 = [
		"true",
		"True",
		"TRUE"
	];
	var FALSE_VALUES$2 = [
		"false",
		"False",
		"FALSE"
	];
	/** @category Tags */
	var boolCoreTag = defineScalarTag("tag:yaml.org,2002:bool", {
		implicit: true,
		implicitFirstChars: [
			"t",
			"T",
			"f",
			"F"
		],
		resolve: (source) => {
			if (TRUE_VALUES$2.indexOf(source) !== -1) return true;
			if (FALSE_VALUES$2.indexOf(source) !== -1) return false;
			return NOT_RESOLVED;
		},
		identify: (object) => Object.prototype.toString.call(object) === "[object Boolean]",
		represent: (object) => object ? "true" : "false"
	});
	//#endregion
	//#region src/tag/scalar/bool_json.ts
	var TRUE_VALUES$1 = ["true"];
	var FALSE_VALUES$1 = ["false"];
	/** @category Tags */
	var boolJsonTag = defineScalarTag("tag:yaml.org,2002:bool", {
		implicit: true,
		implicitFirstChars: ["t", "f"],
		resolve: (source) => {
			if (TRUE_VALUES$1.indexOf(source) !== -1) return true;
			if (FALSE_VALUES$1.indexOf(source) !== -1) return false;
			return NOT_RESOLVED;
		},
		identify: (object) => Object.prototype.toString.call(object) === "[object Boolean]",
		represent: (object) => object ? "true" : "false"
	});
	//#endregion
	//#region src/tag/scalar/bool_yaml11.ts
	var TRUE_VALUES = [
		"true",
		"True",
		"TRUE",
		"y",
		"Y",
		"yes",
		"Yes",
		"YES",
		"on",
		"On",
		"ON"
	];
	var FALSE_VALUES = [
		"false",
		"False",
		"FALSE",
		"n",
		"N",
		"no",
		"No",
		"NO",
		"off",
		"Off",
		"OFF"
	];
	/** @category Tags */
	var boolYaml11Tag = defineScalarTag("tag:yaml.org,2002:bool", {
		implicit: true,
		implicitFirstChars: [
			"y",
			"Y",
			"n",
			"N",
			"t",
			"T",
			"f",
			"F",
			"o",
			"O"
		],
		resolve: (source) => {
			if (TRUE_VALUES.indexOf(source) !== -1) return true;
			if (FALSE_VALUES.indexOf(source) !== -1) return false;
			return NOT_RESOLVED;
		},
		identify: (object) => Object.prototype.toString.call(object) === "[object Boolean]",
		represent: (object) => object ? "true" : "false"
	});
	//#endregion
	//#region src/tag/scalar/int_core.ts
	var YAML_INTEGER_IMPLICIT_PATTERN$1 = /* @__PURE__ */ new RegExp("^(?:0o[0-7]+|0x[0-9a-fA-F]+|[-+]?[0-9]+)$");
	var YAML_INTEGER_EXPLICIT_PATTERN$1 = /* @__PURE__ */ new RegExp("^(?:[-+]?0b[0-1]+|[-+]?0o[0-7]+|[-+]?0x[0-9a-fA-F]+|[-+]?[0-9]+)$");
	function parseYamlInteger$2(source) {
		let value = source;
		let sign = 1;
		if (value[0] === "-" || value[0] === "+") {
			if (value[0] === "-") sign = -1;
			value = value.slice(1);
		}
		if (value.startsWith("0b")) return sign * parseInt(value.slice(2), 2);
		if (value.startsWith("0o")) return sign * parseInt(value.slice(2), 8);
		if (value.startsWith("0x")) return sign * parseInt(value.slice(2), 16);
		return sign * parseInt(value, 10);
	}
	function resolveYamlInteger$2(source, isExplicit) {
		if (isExplicit) {
			if (!YAML_INTEGER_EXPLICIT_PATTERN$1.test(source)) return NOT_RESOLVED;
		} else if (!YAML_INTEGER_IMPLICIT_PATTERN$1.test(source)) return NOT_RESOLVED;
		const result = parseYamlInteger$2(source);
		return Number.isFinite(result) ? result : NOT_RESOLVED;
	}
	/** @category Tags */
	var intCoreTag = defineScalarTag("tag:yaml.org,2002:int", {
		implicit: true,
		implicitFirstChars: [
			"-",
			"+",
			..."0123456789"
		],
		resolve: resolveYamlInteger$2,
		identify: (object) => Number.isInteger(object) && !Object.is(object, -0) && object.toString(10).indexOf("e") < 0,
		represent: (object) => object.toString(10)
	});
	//#endregion
	//#region src/tag/scalar/int_json.ts
	var YAML_INTEGER_IMPLICIT_PATTERN = /* @__PURE__ */ new RegExp("^-?(?:0|[1-9][0-9]*)$");
	var YAML_INTEGER_EXPLICIT_PATTERN = /* @__PURE__ */ new RegExp("^(?:[-+]?0b[0-1]+|[-+]?0o[0-7]+|[-+]?0x[0-9a-fA-F]+|[-+]?[0-9]+)$");
	function parseYamlInteger$1(source) {
		let value = source;
		let sign = 1;
		if (value[0] === "-" || value[0] === "+") {
			if (value[0] === "-") sign = -1;
			value = value.slice(1);
		}
		if (value.startsWith("0b")) return sign * parseInt(value.slice(2), 2);
		if (value.startsWith("0o")) return sign * parseInt(value.slice(2), 8);
		if (value.startsWith("0x")) return sign * parseInt(value.slice(2), 16);
		return sign * parseInt(value, 10);
	}
	function resolveYamlInteger$1(source, isExplicit) {
		if (isExplicit) {
			if (!YAML_INTEGER_EXPLICIT_PATTERN.test(source)) return NOT_RESOLVED;
		} else if (!YAML_INTEGER_IMPLICIT_PATTERN.test(source)) return NOT_RESOLVED;
		const result = parseYamlInteger$1(source);
		return Number.isFinite(result) ? result : NOT_RESOLVED;
	}
	/** @category Tags */
	var intJsonTag = defineScalarTag("tag:yaml.org,2002:int", {
		implicit: true,
		implicitFirstChars: ["-", ..."0123456789"],
		resolve: resolveYamlInteger$1,
		identify: (object) => Number.isInteger(object) && !Object.is(object, -0) && object.toString(10).indexOf("e") < 0,
		represent: (object) => object.toString(10)
	});
	//#endregion
	//#region src/tag/scalar/int_yaml11.ts
	var YAML_INTEGER_PATTERN = /* @__PURE__ */ new RegExp("^(?:[-+]?0b[0-1_]+|[-+]?0[0-7_]+|[-+]?0x[0-9a-fA-F_]+|[-+]?[0-9][0-9_]*(?::[0-5]?[0-9])+|[-+]?(?:0|[1-9][0-9_]*))$");
	function parseYamlInteger(source) {
		let value = source.replace(/_/g, "");
		let sign = 1;
		if (value[0] === "-" || value[0] === "+") {
			if (value[0] === "-") sign = -1;
			value = value.slice(1);
		}
		if (value.startsWith("0b")) return sign * parseInt(value.slice(2), 2);
		if (value.startsWith("0x")) return sign * parseInt(value.slice(2), 16);
		if (value.includes(":")) {
			let result = 0;
			for (const part of value.split(":")) result = result * 60 + Number(part);
			return sign * result;
		}
		if (value !== "0" && value[0] === "0") return sign * parseInt(value, 8);
		return sign * parseInt(value, 10);
	}
	function resolveYamlInteger(source) {
		if (!YAML_INTEGER_PATTERN.test(source)) return NOT_RESOLVED;
		const result = parseYamlInteger(source);
		return Number.isFinite(result) ? result : NOT_RESOLVED;
	}
	/** @category Tags */
	var intYaml11Tag = defineScalarTag("tag:yaml.org,2002:int", {
		implicit: true,
		implicitFirstChars: [
			"-",
			"+",
			..."0123456789"
		],
		resolve: resolveYamlInteger,
		identify: (object) => Number.isInteger(object) && !Object.is(object, -0) && object.toString(10).indexOf("e") < 0,
		represent: (object) => object.toString(10)
	});
	//#endregion
	//#region src/tag/scalar/float_core.ts
	var YAML_FLOAT_PATTERN$1 = /* @__PURE__ */ new RegExp("^(?:[-+]?[0-9]+(?:\\.[0-9]*)?(?:[eE][-+]?[0-9]+)?|[-+]?\\.[0-9]+(?:[eE][-+]?[0-9]+)?|[-+]?\\.(?:inf|Inf|INF)|\\.(?:nan|NaN|NAN))$");
	var YAML_FLOAT_SPECIAL_PATTERN$1 = /* @__PURE__ */ new RegExp("^(?:[-+]?\\.(?:inf|Inf|INF)|\\.(?:nan|NaN|NAN))$");
	function resolveYamlFloat$2(source) {
		if (!YAML_FLOAT_PATTERN$1.test(source)) return NOT_RESOLVED;
		let value = source.toLowerCase();
		const sign = value[0] === "-" ? -1 : 1;
		if ("+-".includes(value[0])) value = value.slice(1);
		if (value === ".inf") return sign === 1 ? Number.POSITIVE_INFINITY : Number.NEGATIVE_INFINITY;
		if (value === ".nan") return NaN;
		const result = sign * parseFloat(value);
		if (Number.isFinite(result) || YAML_FLOAT_SPECIAL_PATTERN$1.test(source)) return result;
		return NOT_RESOLVED;
	}
	function representYamlFloat$2(object) {
		if (isNaN(object)) return ".nan";
		if (object === Number.POSITIVE_INFINITY) return ".inf";
		if (object === Number.NEGATIVE_INFINITY) return "-.inf";
		if (Object.is(object, -0)) return "-0.0";
		const result = object.toString(10);
		return /^[-+]?[0-9]+e/.test(result) ? result.replace("e", ".e") : result;
	}
	/** @category Tags */
	var floatCoreTag = defineScalarTag("tag:yaml.org,2002:float", {
		implicit: true,
		implicitFirstChars: [
			"-",
			"+",
			".",
			..."0123456789"
		],
		resolve: resolveYamlFloat$2,
		identify: (object) => typeof object === "number" && (!Number.isInteger(object) || Object.is(object, -0) || object.toString(10).indexOf("e") >= 0),
		represent: representYamlFloat$2
	});
	//#endregion
	//#region src/tag/scalar/float_json.ts
	var YAML_FLOAT_IMPLICIT_PATTERN = /* @__PURE__ */ new RegExp("^-?(?:0|[1-9][0-9]*)(?:\\.[0-9]*)?(?:[eE][-+]?[0-9]+)?$");
	var YAML_FLOAT_EXPLICIT_PATTERN = /* @__PURE__ */ new RegExp("^(?:[-+]?[0-9]+(?:\\.[0-9]*)?(?:[eE][-+]?[0-9]+)?|[-+]?\\.[0-9]+(?:[eE][-+]?[0-9]+)?|[-+]?\\.(?:inf|Inf|INF)|\\.(?:nan|NaN|NAN))$");
	function resolveYamlFloat$1(source, isExplicit) {
		if (isExplicit) {
			if (!YAML_FLOAT_EXPLICIT_PATTERN.test(source)) return NOT_RESOLVED;
			let value = source.toLowerCase();
			const sign = value[0] === "-" ? -1 : 1;
			if ("+-".includes(value[0])) value = value.slice(1);
			if (value === ".inf") return sign === 1 ? Number.POSITIVE_INFINITY : Number.NEGATIVE_INFINITY;
			if (value === ".nan") return NaN;
			const result = sign * parseFloat(value);
			return Number.isFinite(result) ? result : NOT_RESOLVED;
		}
		if (!YAML_FLOAT_IMPLICIT_PATTERN.test(source)) return NOT_RESOLVED;
		const result = Number(source);
		if (Number.isFinite(result)) return result;
		return NOT_RESOLVED;
	}
	function representYamlFloat$1(object) {
		if (isNaN(object)) return ".nan";
		if (object === Number.POSITIVE_INFINITY) return ".inf";
		if (object === Number.NEGATIVE_INFINITY) return "-.inf";
		if (Object.is(object, -0)) return "-0.0";
		const result = object.toString(10);
		return /^[-+]?[0-9]+e/.test(result) ? result.replace("e", ".e") : result;
	}
	/** @category Tags */
	var floatJsonTag = defineScalarTag("tag:yaml.org,2002:float", {
		implicit: true,
		implicitFirstChars: ["-", ..."0123456789"],
		resolve: resolveYamlFloat$1,
		identify: (object) => typeof object === "number" && (!Number.isInteger(object) || Object.is(object, -0) || object.toString(10).indexOf("e") >= 0),
		represent: representYamlFloat$1
	});
	//#endregion
	//#region src/tag/scalar/float_yaml11.ts
	var YAML_FLOAT_PATTERN = /* @__PURE__ */ new RegExp("^(?:[-+]?(?:(?:[0-9][0-9_]*)?\\.[0-9_]*)(?:[eE][-+][0-9]+)?|[-+]?[0-9][0-9_]*(?::[0-5]?[0-9])+\\.[0-9_]*|[-+]?\\.(?:inf|Inf|INF)|\\.(?:nan|NaN|NAN))$");
	var YAML_FLOAT_SPECIAL_PATTERN = /* @__PURE__ */ new RegExp("^(?:[-+]?\\.(?:inf|Inf|INF)|\\.(?:nan|NaN|NAN))$");
	function resolveYamlFloat(source) {
		if (!YAML_FLOAT_PATTERN.test(source)) return NOT_RESOLVED;
		let value = source.toLowerCase().replace(/_/g, "");
		const sign = value[0] === "-" ? -1 : 1;
		if ("+-".includes(value[0])) value = value.slice(1);
		if (value === ".inf") return sign === 1 ? Number.POSITIVE_INFINITY : Number.NEGATIVE_INFINITY;
		if (value === ".nan") return NaN;
		let result = 0;
		if (value.includes(":")) {
			for (const part of value.split(":")) result = result * 60 + Number(part);
			result *= sign;
		} else result = sign * parseFloat(value);
		if (Number.isFinite(result) || YAML_FLOAT_SPECIAL_PATTERN.test(source)) return result;
		return NOT_RESOLVED;
	}
	function representYamlFloat(object) {
		if (isNaN(object)) return ".nan";
		if (object === Number.POSITIVE_INFINITY) return ".inf";
		if (object === Number.NEGATIVE_INFINITY) return "-.inf";
		if (Object.is(object, -0)) return "-0.0";
		const result = object.toString(10);
		return /^[-+]?[0-9]+e/.test(result) ? result.replace("e", ".e") : result;
	}
	/** @category Tags */
	var floatYaml11Tag = defineScalarTag("tag:yaml.org,2002:float", {
		implicit: true,
		implicitFirstChars: [
			"-",
			"+",
			".",
			..."0123456789"
		],
		resolve: resolveYamlFloat,
		identify: (object) => typeof object === "number" && (!Number.isInteger(object) || Object.is(object, -0) || object.toString(10).indexOf("e") >= 0),
		represent: representYamlFloat
	});
	//#endregion
	//#region src/tag/scalar/merge.ts
	/**
	* Enables merge keys in {@link CORE_SCHEMA} when added with
	* {@link Schema.withTags}.
	*
	* @category Tags
	*/
	var mergeTag = defineScalarTag("tag:yaml.org,2002:merge", {
		implicit: true,
		implicitFirstChars: ["<"],
		resolve: (source, isExplicit) => {
			if (source === "<<" || isExplicit && source === "") return "<<";
			return NOT_RESOLVED;
		},
		identify: () => false
	});
	//#endregion
	//#region src/tag/scalar/binary.ts
	var BASE64_PATTERN = /^[A-Za-z0-9+/]*={0,2}$/;
	function resolveYamlBinary(source) {
		const input = source.replace(/\s/g, "");
		if (input.length % 4 !== 0 || !BASE64_PATTERN.test(input)) return NOT_RESOLVED;
		const binary = atob(input);
		const result = new Uint8Array(binary.length);
		for (let index = 0; index < binary.length; index++) result[index] = binary.charCodeAt(index);
		return result;
	}
	function representYamlBinary(object) {
		let binary = "";
		for (let index = 0; index < object.length; index++) binary += String.fromCharCode(object[index]);
		return btoa(binary);
	}
	/**
	* The `!!binary` tag, represented as a `Uint8Array`.
	*
	* @category Tags
	*/
	var binaryTag = defineScalarTag("tag:yaml.org,2002:binary", {
		resolve: resolveYamlBinary,
		identify: (object) => Object.prototype.toString.call(object) === "[object Uint8Array]",
		represent: representYamlBinary
	});
	//#endregion
	//#region src/tag/scalar/timestamp.ts
	var YAML_DATE_REGEXP = /* @__PURE__ */ new RegExp("^([0-9][0-9][0-9][0-9])-([0-9][0-9])-([0-9][0-9])$");
	var YAML_TIMESTAMP_REGEXP = /* @__PURE__ */ new RegExp("^([0-9][0-9][0-9][0-9])-([0-9][0-9]?)-([0-9][0-9]?)(?:[Tt]|[ \\t]+)([0-9][0-9]?):([0-9][0-9]):([0-9][0-9])(?:\\.([0-9]*))?(?:[ \\t]*(Z|([-+])([0-9][0-9]?)(?::([0-9][0-9]))?))?$");
	function makeUtcDate(year, month, day, hour = 0, minute = 0, second = 0, fraction = 0) {
		const date = new Date(Date.UTC(year, month, day, hour, minute, second, fraction));
		date.setUTCFullYear(year, month, day);
		return date;
	}
	function resolveYamlTimestamp(source) {
		let match = YAML_DATE_REGEXP.exec(source);
		if (match === null) match = YAML_TIMESTAMP_REGEXP.exec(source);
		if (match === null) return NOT_RESOLVED;
		const year = +match[1];
		const month = +match[2] - 1;
		const day = +match[3];
		if (!match[4]) {
			const date = makeUtcDate(year, month, day);
			if (date.getUTCFullYear() !== year || date.getUTCMonth() !== month || date.getUTCDate() !== day) return NOT_RESOLVED;
			return date;
		}
		const hour = +match[4];
		const minute = +match[5];
		const second = +match[6];
		let fraction = 0;
		if (hour > 23 || minute > 59 || second > 59) return NOT_RESOLVED;
		if (match[7]) {
			let value = match[7].slice(0, 3);
			while (value.length < 3) value += "0";
			fraction = +value;
		}
		const date = makeUtcDate(year, month, day, hour, minute, second, fraction);
		if (date.getUTCFullYear() !== year || date.getUTCMonth() !== month || date.getUTCDate() !== day) return NOT_RESOLVED;
		if (match[9]) {
			const offsetHour = +match[10];
			const offsetMinute = +(match[11] || 0);
			if (offsetHour > 23 || offsetMinute > 59) return NOT_RESOLVED;
			const offset = (offsetHour * 60 + offsetMinute) * 6e4;
			date.setTime(date.getTime() - (match[9] === "-" ? -offset : offset));
		}
		return date;
	}
	/**
	* The YAML 1.1 `!!timestamp` tag, represented as a JavaScript `Date`.
	*
	* @category Tags
	*/
	var timestampTag = defineScalarTag("tag:yaml.org,2002:timestamp", {
		implicit: true,
		implicitFirstChars: [..."0123456789"],
		resolve: resolveYamlTimestamp,
		identify: (object) => object instanceof Date,
		represent: (object) => object.toISOString()
	});
	//#endregion
	//#region src/tag/sequence/seq.ts
	/** @category Tags */
	var seqTag = defineSequenceTag("tag:yaml.org,2002:seq", {
		create: () => [],
		addItem: (container, item) => {
			container.push(item);
		},
		identify: Array.isArray
	});
	//#endregion
	//#region src/common/object.ts
	function isPlainObject$1(data) {
		if (data === null || typeof data !== "object" || Array.isArray(data)) return false;
		const prototype = Object.getPrototypeOf(data);
		return prototype === null || prototype === Object.prototype;
	}
	function pick(object, keys) {
		const result = {};
		for (const key of keys) if (object[key] !== void 0) result[key] = object[key];
		return result;
	}
	//#endregion
	//#region src/tag/sequence/omap.ts
	/**
	* Provided only for YAML 1.1 compatibility and supported by the loader only.
	* JavaScript has no dedicated class to represent this type, so it cannot be
	* identified and dumped.
	*
	* ```yaml
	* !!omap
	*   - one: 1
	*   - two: 2
	* ```
	*
	* is loaded as
	*
	* ```javascript
	* [
	*   { one: 1 },
	*   { two: 2 }
	* ]
	* ```
	*
	* @category Tags
	*/
	var omapTag = defineSequenceTag("tag:yaml.org,2002:omap", {
		create: () => ({
			list: [],
			seen: /* @__PURE__ */ new Set()
		}),
		addItem: (carrier, item) => {
			let key;
			if (item instanceof Map) {
				if (item.size !== 1) return "cannot resolve an ordered map item";
				key = item.keys().next().value;
			} else if (isPlainObject$1(item)) {
				const itemKeys = Object.keys(item);
				if (itemKeys.length !== 1) return "cannot resolve an ordered map item";
				key = itemKeys[0];
			} else return "cannot resolve an ordered map item";
			if (carrier.seen.has(key)) return "duplicate key in ordered map";
			carrier.seen.add(key);
			carrier.list.push(item);
			return "";
		},
		finalize: (carrier) => carrier.list,
		identify: () => false
	});
	//#endregion
	//#region src/tag/sequence/pairs.ts
	/**
	* Provided only for YAML 1.1 compatibility and supported by the loader only.
	* JavaScript has no dedicated class to represent this type, so it cannot be
	* identified and dumped.
	*
	* ```yaml
	* !!pairs
	*   - one: 1
	*   - two: 2
	* ```
	*
	* is loaded as
	*
	* ```javascript
	* [
	*   ['one', 1],
	*   ['two', 2]
	* ]
	* ```
	*
	* @category Tags
	*/
	var pairsTag = defineSequenceTag("tag:yaml.org,2002:pairs", {
		create: () => [],
		addItem: (container, item) => {
			if (item instanceof Map) {
				if (item.size !== 1) return "cannot resolve a pairs item";
				container.push(item.entries().next().value);
				return "";
			}
			if (Object.prototype.toString.call(item) !== "[object Object]") return "cannot resolve a pairs item";
			const object = item;
			const keys = Object.keys(object);
			if (keys.length !== 1) return "cannot resolve a pairs item";
			container.push([keys[0], object[keys[0]]]);
			return "";
		},
		identify: () => false
	});
	//#endregion
	//#region src/tag/mapping/map.ts
	/**
	* This is the default mapping implementation. It uses `{}` objects and has only
	* partial functionality due to language limitations. This choice was made
	* because users expect to get JavaScript objects, and it was left unchanged to
	* avoid too many breaking changes in the v5 release.
	*
	* Side effects:
	*
	* - `Object.hasOwn()` checks or `for...of` loops are required for safe use (to
	*   avoid falling through to prototypes).
	* - Only scalar string keys are supported properly.
	* - Other scalar keys, such as `null` and numbers, are converted to strings.
	*   This is historical behaviour, and it can cause side effects such as
	*   problems with `!!merge`.
	*
	* Note that non-string scalar keys may be deprecated in future versions.
	*
	* Ideally, use {@link realMapTag} instead.
	*
	* @category Tags
	*/
	var mapTag = defineMappingTag("tag:yaml.org,2002:map", {
		create: () => ({}),
		identify: isPlainObject$1,
		represent: (o) => {
			const map = /* @__PURE__ */ new Map();
			for (const key of Object.keys(o)) map.set(key, o[key]);
			return map;
		},
		addPair: (container, key, value) => {
			if (key !== null && typeof key === "object") return "object-based map does not support complex keys";
			const normalizedKey = String(key);
			if (normalizedKey === "__proto__") Object.defineProperty(container, normalizedKey, {
				value,
				enumerable: true,
				configurable: true,
				writable: true
			});
			else container[normalizedKey] = value;
			return "";
		},
		has: (container, key) => {
			if (key !== null && typeof key === "object") return false;
			return Object.prototype.hasOwnProperty.call(container, String(key));
		},
		keys: (container) => Object.keys(container),
		get: (container, key) => {
			const normalizedKey = String(key);
			if (!Object.prototype.hasOwnProperty.call(container, normalizedKey)) return null;
			return container[normalizedKey];
		}
	});
	//#endregion
	//#region src/tag/mapping/set.ts
	/**
	* The YAML 1.1 `!!set` tag, represented as a JavaScript `Set`.
	*
	* @category Tags
	*/
	var setTag = defineMappingTag("tag:yaml.org,2002:set", {
		create: () => /* @__PURE__ */ new Set(),
		identify: (data) => data instanceof Set,
		represent: (data) => {
			const map = /* @__PURE__ */ new Map();
			for (const key of data) map.set(key, null);
			return map;
		},
		addPair: (container, key, value) => {
			if (value !== null) return "cannot resolve a set item";
			container.add(key);
			return "";
		},
		has: (container, key) => container.has(key),
		keys: (container) => container.keys(),
		get: () => null
	});
	//#endregion
	//#region src/schema.ts
	function createTagDefinitionMap() {
		return {
			scalar: Object.create(null),
			sequence: Object.create(null),
			mapping: Object.create(null)
		};
	}
	function createTagDefinitionListMap() {
		return {
			scalar: [],
			sequence: [],
			mapping: []
		};
	}
	function compileTags(tags) {
		const result = [];
		for (const tag of tags) {
			let index = result.length;
			for (let previousIndex = 0; previousIndex < result.length; previousIndex++) {
				const previous = result[previousIndex];
				if (previous.nodeKind === tag.nodeKind && previous.tagName === tag.tagName && previous.matchByTagPrefix === tag.matchByTagPrefix) {
					index = previousIndex;
					break;
				}
			}
			result[index] = tag;
		}
		return result;
	}
	/**
	* Controls tag resolution when loading and type selection when dumping.
	*
	* @category Schemas
	*/
	var Schema = class Schema {
		tags;
		/** @internal */
		implicitScalarTags;
		/**
		* Dispatch implicit scalar resolvers by `source.charAt(0)`. Each bucket holds
		* the resolvers that may match that key, in schema order; a key absent from
		* the map uses
		* {@link Schema.implicitScalarAnyFirstChar}
		* (resolvers that declared no first-char constraint, so they apply to any
		* first character).
		*/
		implicitScalarByFirstChar;
		implicitScalarAnyFirstChar;
		/**
		* The default scalar tag (`!!str`), resolved once so the composer's fallback
		* for unresolved plain scalars avoids a keyed lookup per scalar.
		*
		* @internal
		*/
		defaultScalarTag;
		/**
		* The default container tags (`!!seq` / `!!map`), used by the dumper: when a
		* value is identified by its default tag, the tag is implicit and not
		* printed. Undefined if the schema does not define them (then such values
		* can't be dumped).
		*
		* @internal
		*/
		defaultSequenceTag;
		/** @internal */
		defaultMappingTag;
		exact;
		prefix;
		constructor(tags) {
			const compiledTags = compileTags(tags);
			const implicitScalarTags = [];
			const exact = createTagDefinitionMap();
			const prefix = createTagDefinitionListMap();
			for (const tag of compiledTags) {
				if (tag.nodeKind === "scalar" && tag.implicit) {
					if (tag.matchByTagPrefix) throw new Error("Implicit scalar tags cannot match by tag prefix");
					implicitScalarTags.push(tag);
				}
				switch (tag.nodeKind) {
					case "scalar":
						if (tag.matchByTagPrefix) prefix.scalar.push(tag);
						else exact.scalar[tag.tagName] = tag;
						break;
					case "sequence":
						if (tag.matchByTagPrefix) prefix.sequence.push(tag);
						else exact.sequence[tag.tagName] = tag;
						break;
					case "mapping": if (tag.matchByTagPrefix) prefix.mapping.push(tag);
					else exact.mapping[tag.tagName] = tag;
				}
			}
			const implicitScalarAnyFirstChar = implicitScalarTags.filter((tag) => tag.implicitFirstChars === null);
			const keys = /* @__PURE__ */ new Set();
			for (const tag of implicitScalarTags) if (tag.implicitFirstChars !== null) for (const key of tag.implicitFirstChars) keys.add(key);
			const implicitScalarByFirstChar = /* @__PURE__ */ new Map();
			for (const key of keys) implicitScalarByFirstChar.set(key, implicitScalarTags.filter((tag) => tag.implicitFirstChars === null || tag.implicitFirstChars.indexOf(key) !== -1));
			const defaultScalarTag = exact.scalar["tag:yaml.org,2002:str"];
			if (!defaultScalarTag) throw new Error("schema does not define the default scalar tag (tag:yaml.org,2002:str)");
			this.tags = compiledTags;
			this.implicitScalarTags = implicitScalarTags;
			this.implicitScalarByFirstChar = implicitScalarByFirstChar;
			this.implicitScalarAnyFirstChar = implicitScalarAnyFirstChar;
			this.defaultScalarTag = defaultScalarTag;
			this.defaultSequenceTag = exact.sequence["tag:yaml.org,2002:seq"];
			this.defaultMappingTag = exact.mapping["tag:yaml.org,2002:map"];
			this.exact = exact;
			this.prefix = prefix;
		}
		/** @internal */
		lookupScalarTag(tagName) {
			const exactTag = this.exact.scalar[tagName];
			if (exactTag) return exactTag;
			for (const tag of this.prefix.scalar) if (tagName.startsWith(tag.tagName)) return tag;
		}
		/** @internal */
		lookupSequenceTag(tagName) {
			const exactTag = this.exact.sequence[tagName];
			if (exactTag) return exactTag;
			for (const tag of this.prefix.sequence) if (tagName.startsWith(tag.tagName)) return tag;
		}
		/** @internal */
		lookupMappingTag(tagName) {
			const exactTag = this.exact.mapping[tagName];
			if (exactTag) return exactTag;
			for (const tag of this.prefix.mapping) if (tagName.startsWith(tag.tagName)) return tag;
		}
		/** @internal */
		resolveImplicitScalarTag(source) {
			const candidates = this.implicitScalarByFirstChar.get(source.charAt(0)) ?? this.implicitScalarAnyFirstChar;
			for (const tag of candidates) {
				const value = tag.resolve(source, false, tag.tagName);
				if (value !== NOT_RESOLVED) return {
					value,
					tag
				};
			}
			const tag = this.defaultScalarTag;
			return {
				value: tag.resolve(source, false, tag.tagName),
				tag
			};
		}
		/**
		* Creates a new schema with the specified tags added. If a tag already
		* exists, it is replaced by the specified tag.
		*
		* @example
		*
		* ```javascript
		* import { CORE_SCHEMA, mergeTag, realMapTag } from 'js-yaml'
		*
		* const schema = CORE_SCHEMA.withTags(mergeTag, realMapTag)
		* ```
		*/
		withTags(...tags) {
			let flatTags = [];
			for (const tag of tags) flatTags = flatTags.concat(tag);
			return new Schema([...this.tags, ...flatTags]);
		}
	};
	/**
	* The YAML 1.2 Failsafe Schema: strings, sequences, and mappings.
	*
	* @category Schemas
	*/
	var FAILSAFE_SCHEMA = new Schema([
		strTag,
		seqTag,
		mapTag
	]);
	/**
	* The YAML 1.2 JSON Schema. It uses JSON scalar forms while retaining YAML
	* collection syntax.
	*
	* @category Schemas
	*/
	new Schema([
		...FAILSAFE_SCHEMA.tags,
		nullJsonTag,
		boolJsonTag,
		intJsonTag,
		floatJsonTag
	]);
	/**
	* The default schema for the loaders. Note, {@link CORE_SCHEMA} comes
	* without the `!!merge` tag. You can easily enable it if needed.
	*
	* @example
	* Enable {@link mergeTag}:
	*
	* ```javascript
	* import { load, CORE_SCHEMA, mergeTag } from 'js-yaml'
	*
	* try {
	*   load(data, { schema: CORE_SCHEMA.withTags(mergeTag) })
	* } catch (e) {
	*   console.error(e)
	* }
	* ```
	*
	* @category Schemas
	*/
	var CORE_SCHEMA = new Schema([
		...FAILSAFE_SCHEMA.tags,
		nullCoreTag,
		boolCoreTag,
		intCoreTag,
		floatCoreTag
	]);
	/**
	* YAML 1.1-compatible schema.
	*
	* @category Schemas
	*/
	var YAML11_SCHEMA = new Schema([
		...FAILSAFE_SCHEMA.tags,
		nullYaml11Tag,
		boolYaml11Tag,
		intYaml11Tag,
		floatYaml11Tag,
		timestampTag,
		mergeTag,
		binaryTag,
		omapTag,
		pairsTag,
		setTag
	]);
	/**
	* The dumper schema for maximum compatibility. It combines all supported type
	* variants from YAML 1.1 and YAML 1.2 so strings matching any of them are
	* quoted. This makes the generated YAML more compatible with other parsers.
	*
	* The schema is based on YAML 1.1, but extends `!!int` and `!!float` to accept
	* both YAML 1.1 and Core Schema forms, since Core Schema supports some forms
	* that YAML 1.1 does not.
	*
	* @category Schemas
	*/
	YAML11_SCHEMA.withTags({
		...intYaml11Tag,
		resolve: (source, isExplicit, tagName) => {
			const result = intYaml11Tag.resolve(source, isExplicit, tagName);
			return result === NOT_RESOLVED ? intCoreTag.resolve(source, isExplicit, tagName) : result;
		}
	}, {
		...floatYaml11Tag,
		resolve: (source, isExplicit, tagName) => {
			const result = floatYaml11Tag.resolve(source, isExplicit, tagName);
			return result === NOT_RESOLVED ? floatCoreTag.resolve(source, isExplicit, tagName) : result;
		}
	});
	//#endregion
	//#region src/tag/mapping/real_map.ts
	/**
	* Recommended when non-string keys are actually needed. It uses native
	* JavaScript `Map` objects, so keys keep their constructed types instead of
	* being converted to strings.
	*
	* It is not the default to avoid widespread breaking changes in existing
	* projects. `Map` has a different access API and does not pass deep equality
	* checks against `{}`-based fixtures. Alongside the other changes in v5,
	* making it the default was considered too disruptive.
	*
	* If these differences are acceptable for your project, we recommend using
	* {@link realMapTag} to guarantee the absence of problems and side effects.
	*
	* @example
	* Enable {@link realMapTag}:
	*
	* ```javascript
	* import { load, CORE_SCHEMA, realMapTag } from 'js-yaml'
	*
	* try {
	*   load(data, { schema: CORE_SCHEMA.withTags(realMapTag) })
	* } catch (e) {
	*   console.error(e)
	* }
	* ```
	*
	* @category Tags
	*/
	defineMappingTag("tag:yaml.org,2002:map", {
		create: () => /* @__PURE__ */ new Map(),
		addPair: (container, key, value) => {
			container.set(key, value);
			return "";
		},
		has: (container, key) => container.has(key),
		keys: (container) => container.keys(),
		get: (container, key) => container.get(key),
		identify: (data) => data instanceof Map || isPlainObject$1(data),
		represent: (data) => {
			if (data instanceof Map) return data;
			const map = /* @__PURE__ */ new Map();
			const obj = data;
			for (const key of Object.keys(obj)) map.set(key, obj[key]);
			return map;
		}
	});
	//#endregion
	//#region src/tag/mapping/legacy_map.ts
	function normalizeKey(key) {
		if (Array.isArray(key)) {
			const array = Array.prototype.slice.call(key);
			for (let index = 0; index < array.length; index++) {
				if (Array.isArray(array[index])) return null;
				if (typeof array[index] === "object" && Object.prototype.toString.call(array[index]) === "[object Object]") array[index] = "[object Object]";
			}
			return String(array);
		}
		if (typeof key === "object" && Object.prototype.toString.call(key) === "[object Object]") return "[object Object]";
		return String(key);
	}
	/**
	* This implementation exists solely to reproduce v4 behavior exactly. Its use
	* is strongly discouraged. If complex or non-string keys are needed, use
	* {@link realMapTag} instead.
	*
	* @category Tags
	*/
	defineMappingTag("tag:yaml.org,2002:map", {
		create: () => ({}),
		identify: isPlainObject$1,
		represent: (o) => {
			const map = /* @__PURE__ */ new Map();
			for (const key of Object.keys(o)) map.set(key, o[key]);
			return map;
		},
		addPair: (container, key, value) => {
			const normalizedKey = normalizeKey(key);
			if (normalizedKey === null) return "nested arrays are not supported inside keys";
			if (normalizedKey === "__proto__") Object.defineProperty(container, normalizedKey, {
				value,
				enumerable: true,
				configurable: true,
				writable: true
			});
			else container[normalizedKey] = value;
			return "";
		},
		has: (container, key) => {
			const normalizedKey = normalizeKey(key);
			return normalizedKey !== null && Object.prototype.hasOwnProperty.call(container, normalizedKey);
		},
		keys: (container) => Object.keys(container),
		get: (container, key) => {
			const normalizedKey = String(key);
			if (!Object.prototype.hasOwnProperty.call(container, normalizedKey)) return null;
			return container[normalizedKey];
		}
	});
	//#endregion
	//#region src/common/snippet.ts
	var DEFAULT_SNIPPET_OPTIONS = {
		maxLength: 79,
		indent: 1,
		linesBefore: 3,
		linesAfter: 2
	};
	function getLine(buffer, lineStart, lineEnd, position, maxLineLength) {
		let head = "";
		let tail = "";
		const maxHalfLength = Math.floor(maxLineLength / 2) - 1;
		if (position - lineStart > maxHalfLength) {
			head = " ... ";
			lineStart = position - maxHalfLength + head.length;
		}
		if (lineEnd - position > maxHalfLength) {
			tail = " ...";
			lineEnd = position + maxHalfLength - tail.length;
		}
		return {
			str: head + buffer.slice(lineStart, lineEnd).replace(/\t/g, "→") + tail,
			pos: position - lineStart + head.length
		};
	}
	function padStart(string, max) {
		return " ".repeat(Math.max(max - string.length, 0)) + string;
	}
	function makeSnippet(mark, options) {
		if (!mark.buffer) return null;
		const opts = {
			...DEFAULT_SNIPPET_OPTIONS,
			...options
		};
		const re = /\r?\n|\r|\0/g;
		const lineStarts = [0];
		const lineEnds = [];
		let match;
		let foundLineNo = -1;
		while (match = re.exec(mark.buffer)) {
			lineEnds.push(match.index);
			lineStarts.push(match.index + match[0].length);
			if (mark.position <= match.index && foundLineNo < 0) foundLineNo = lineStarts.length - 2;
		}
		if (foundLineNo < 0) foundLineNo = lineStarts.length - 1;
		let result = "";
		const lineNoLength = Math.min(mark.line + opts.linesAfter, lineEnds.length).toString().length;
		const maxLineLength = opts.maxLength - (opts.indent + lineNoLength + 3);
		for (let i = 1; i <= opts.linesBefore; i++) {
			if (foundLineNo - i < 0) break;
			const line = getLine(mark.buffer, lineStarts[foundLineNo - i], lineEnds[foundLineNo - i], mark.position - (lineStarts[foundLineNo] - lineStarts[foundLineNo - i]), maxLineLength);
			result = `${" ".repeat(opts.indent)}${padStart((mark.line - i + 1).toString(), lineNoLength)} | ${line.str}\n${result}`;
		}
		const line = getLine(mark.buffer, lineStarts[foundLineNo], lineEnds[foundLineNo], mark.position, maxLineLength);
		result += `${" ".repeat(opts.indent)}${padStart((mark.line + 1).toString(), lineNoLength)} | ${line.str}\n`;
		result += `${"-".repeat(opts.indent + lineNoLength + 3 + line.pos)}^\n`;
		for (let i = 1; i <= opts.linesAfter; i++) {
			if (foundLineNo + i >= lineEnds.length) break;
			const line = getLine(mark.buffer, lineStarts[foundLineNo + i], lineEnds[foundLineNo + i], mark.position - (lineStarts[foundLineNo] - lineStarts[foundLineNo + i]), maxLineLength);
			result += `${" ".repeat(opts.indent)}${padStart((mark.line + i + 1).toString(), lineNoLength)} | ${line.str}\n`;
		}
		return result.replace(/\n$/, "");
	}
	//#endregion
	//#region src/common/exception.ts
	function formatError(exception, compact) {
		let where = "";
		if (!exception.mark) return exception.reason;
		if (exception.mark.name) where += `in "${exception.mark.name}" `;
		where += `(${exception.mark.line + 1}:${exception.mark.column + 1})`;
		if (!compact && exception.mark.snippet) where += `\n\n${exception.mark.snippet}`;
		return `${exception.reason} ${where}`;
	}
	/**
	* A YAML error. Unlike an ordinary `Error`, it adds a source snippet showing
	* the location of the problem to the error message, when available.
	*
	* @category Main
	*/
	var YAMLException = class YAMLException extends Error {
		reason;
		mark;
		/**
		* Optional `mark` contains source snippet data. Usually, use
		* {@link YAMLException.throwAt} instead of passing it directly.
		*/
		constructor(reason, mark) {
			super();
			this.name = "YAMLException";
			this.reason = reason;
			this.mark = mark;
			this.message = formatError(this, false);
			if (Error.captureStackTrace) Error.captureStackTrace(this, this.constructor);
		}
		/**
		* Returns the formatted error, omitting the source snippet in compact mode.
		*/
		toString(compact) {
			return `${this.name}: ${formatError(this, compact)}`;
		}
		/**
		* Builds a YAMLException with a source snippet and throws it. `source` is
		* the raw input text; `position` is an offset into it.
		*/
		static throwAt(source, position, message, filename = "") {
			let line = 0;
			let lineStart = 0;
			for (let index = 0; index < position; index++) {
				const ch = source.charCodeAt(index);
				if (ch === 10) {
					line++;
					lineStart = index + 1;
				} else if (ch === 13) {
					line++;
					if (source.charCodeAt(index + 1) === 10) index++;
					lineStart = index + 1;
				}
			}
			const mark = {
				name: filename,
				buffer: source,
				position,
				line,
				column: position - lineStart
			};
			mark.snippet = makeSnippet(mark);
			throw new YAMLException(message, mark);
		}
	};
	//#endregion
	//#region src/parser/events.ts
	/** @category Events */
	var EVENT_ID = {
		DOCUMENT: 1,
		SEQUENCE: 2,
		MAPPING: 3,
		SCALAR: 4,
		ALIAS: 5,
		POP: 6
	};
	/** @category Nodes */
	var SCALAR_STYLE = {
		PLAIN: 1,
		SINGLE_QUOTED: 2,
		DOUBLE_QUOTED: 3,
		LITERAL_BLOCK: 4,
		FOLDED_BLOCK: 5
	};
	/** @category Nodes */
	var COLLECTION_STYLE = {
		BLOCK: 1,
		FLOW: 2
	};
	/** @category Nodes */
	var CHOMPING_MODE = {
		CLIP: 1,
		STRIP: 2,
		KEEP: 3
	};
	//#endregion
	//#region src/parser/parser_scalar.ts
	var NO_RANGE$3 = -1;
	function simpleEscapeSequence(c) {
		switch (c) {
			case 48: return "\0";
			case 97: return "\x07";
			case 98: return "\b";
			case 116: return "	";
			case 9: return "	";
			case 110: return "\n";
			case 118: return "\v";
			case 102: return "\f";
			case 114: return "\r";
			case 101: return "\x1B";
			case 32: return " ";
			case 34: return "\"";
			case 47: return "/";
			case 92: return "\\";
			case 78: return "";
			case 95: return "\xA0";
			case 76: return "\u2028";
			case 80: return "\u2029";
			default: return "";
		}
	}
	var simpleEscapeCheck = new Array(256);
	var simpleEscapeMap = new Array(256);
	for (let i = 0; i < 256; i++) {
		simpleEscapeCheck[i] = simpleEscapeSequence(i) ? 1 : 0;
		simpleEscapeMap[i] = simpleEscapeSequence(i);
	}
	function charFromCodepoint(c) {
		if (c <= 65535) return String.fromCharCode(c);
		return String.fromCharCode((c - 65536 >> 10) + 55296, (c - 65536 & 1023) + 56320);
	}
	function fromHexCode$1(c) {
		if (c >= 48 && c <= 57) return c - 48;
		return (c | 32) - 97 + 10;
	}
	function escapedHexLen$1(c) {
		if (c === 120) return 2;
		if (c === 117) return 4;
		return 8;
	}
	function skipFoldedBreaks(input, position, end) {
		let breaks = 0;
		while (position < end) {
			const ch = input.charCodeAt(position);
			if (ch === 10) {
				breaks++;
				position++;
			} else if (ch === 13) {
				breaks++;
				position++;
				if (input.charCodeAt(position) === 10) position++;
			} else if (ch === 32 || ch === 9) position++;
			else break;
		}
		return {
			position,
			breaks
		};
	}
	function foldedBreaks(count) {
		if (count === 1) return " ";
		return "\n".repeat(count - 1);
	}
	function getPlainValue(input, start, end) {
		let result = "";
		let position = start;
		let captureStart = start;
		let captureEnd = start;
		while (position < end) {
			const ch = input.charCodeAt(position);
			if (ch === 10 || ch === 13) {
				result += input.slice(captureStart, captureEnd);
				const fold = skipFoldedBreaks(input, position, end);
				result += foldedBreaks(fold.breaks);
				position = captureStart = captureEnd = fold.position;
			} else {
				position++;
				if (ch !== 32 && ch !== 9) captureEnd = position;
			}
		}
		return result + input.slice(captureStart, captureEnd);
	}
	function getSingleQuotedValue(input, start, end) {
		let result = "";
		let position = start;
		let captureStart = start;
		let captureEnd = start;
		while (position < end) {
			const ch = input.charCodeAt(position);
			if (ch === 39) {
				result += input.slice(captureStart, position) + "'";
				position += 2;
				captureStart = captureEnd = position;
			} else if (ch === 10 || ch === 13) {
				result += input.slice(captureStart, captureEnd);
				const fold = skipFoldedBreaks(input, position, end);
				result += foldedBreaks(fold.breaks);
				position = captureStart = captureEnd = fold.position;
			} else {
				position++;
				if (ch !== 32 && ch !== 9) captureEnd = position;
			}
		}
		return result + input.slice(captureStart, end);
	}
	function getDoubleQuotedValue(input, start, end) {
		let result = "";
		let position = start;
		let captureStart = start;
		let captureEnd = start;
		while (position < end) {
			const ch = input.charCodeAt(position);
			if (ch === 92) {
				result += input.slice(captureStart, position);
				position++;
				const escaped = input.charCodeAt(position);
				if (escaped === 10 || escaped === 13) position = skipFoldedBreaks(input, position, end).position;
				else if (escaped < 256 && simpleEscapeCheck[escaped]) {
					result += simpleEscapeMap[escaped];
					position++;
				} else {
					let hexLength = escapedHexLen$1(escaped);
					let hexResult = 0;
					for (; hexLength > 0; hexLength--) {
						position++;
						const digit = fromHexCode$1(input.charCodeAt(position));
						hexResult = (hexResult << 4) + digit;
					}
					result += charFromCodepoint(hexResult);
					position++;
				}
				captureStart = captureEnd = position;
			} else if (ch === 10 || ch === 13) {
				result += input.slice(captureStart, captureEnd);
				const fold = skipFoldedBreaks(input, position, end);
				result += foldedBreaks(fold.breaks);
				position = captureStart = captureEnd = fold.position;
			} else {
				position++;
				if (ch !== 32 && ch !== 9) captureEnd = position;
			}
		}
		return result + input.slice(captureStart, end);
	}
	function getBlockValue(input, start, end, indent, chomping, folded) {
		const textIndent = indent < 0 ? 0 : indent;
		const region = input.slice(start, end).replace(/\r\n?/g, "\n");
		const lines = region === "" ? [] : (region.endsWith("\n") ? region.slice(0, -1) : region).split("\n");
		let result = "";
		let didReadContent = false;
		let emptyLines = 0;
		let atMoreIndented = false;
		for (const line of lines) {
			let column = 0;
			while (column < textIndent && line.charCodeAt(column) === 32) column++;
			if (indent < 0 || column >= line.length) {
				emptyLines++;
				continue;
			}
			const content = line.slice(textIndent);
			const first = content.charCodeAt(0);
			if (folded) {
				if (first === 32 || first === 9) {
					atMoreIndented = true;
					result += "\n".repeat(didReadContent ? 1 + emptyLines : emptyLines);
				} else if (atMoreIndented) {
					atMoreIndented = false;
					result += "\n".repeat(emptyLines + 1);
				} else if (emptyLines === 0) {
					if (didReadContent) result += " ";
				} else result += "\n".repeat(emptyLines);
			} else result += "\n".repeat(didReadContent ? 1 + emptyLines : emptyLines);
			result += content;
			didReadContent = true;
			emptyLines = 0;
		}
		if (chomping === CHOMPING_MODE.KEEP) result += "\n".repeat(didReadContent ? 1 + emptyLines : emptyLines);
		else if (chomping !== CHOMPING_MODE.STRIP) {
			if (didReadContent) result += "\n";
		}
		return result;
	}
	/**
	* Decodes the scalar referenced by event offsets in `input`.
	*
	* @category Events
	*/
	function getScalarValue(input, scalar) {
		if (scalar.valueStart === NO_RANGE$3) return "";
		const { valueStart, valueEnd } = scalar;
		if (scalar.fast) return input.slice(valueStart, valueEnd);
		switch (scalar.style) {
			case SCALAR_STYLE.SINGLE_QUOTED: return getSingleQuotedValue(input, valueStart, valueEnd);
			case SCALAR_STYLE.DOUBLE_QUOTED: return getDoubleQuotedValue(input, valueStart, valueEnd);
			case SCALAR_STYLE.LITERAL_BLOCK: return getBlockValue(input, valueStart, valueEnd, scalar.indent, scalar.chomping, false);
			case SCALAR_STYLE.FOLDED_BLOCK: return getBlockValue(input, valueStart, valueEnd, scalar.indent, scalar.chomping, true);
			default: return getPlainValue(input, valueStart, valueEnd);
		}
	}
	//#endregion
	//#region src/common/tagname.ts
	var DEFAULT_TAG_HANDLERS = Object.assign(Object.create(null), {
		"!": "!",
		"!!": "tag:yaml.org,2002:"
	});
	function tagPercentDecode(source) {
		let result = "";
		let index = 0;
		while (index < source.length) {
			if (source.charCodeAt(index) !== 37) {
				result += source[index++];
				continue;
			}
			let ch = parseInt(source.slice(index + 1, index + 3), 16);
			index += 3;
			if (ch >= 192) {
				let remaining = ch < 224 ? 1 : ch < 240 ? 2 : 3;
				ch &= (1 << 6 - remaining) - 1;
				while (remaining-- > 0) {
					ch = ch << 6 | parseInt(source.slice(index + 1, index + 3), 16) & 63;
					index += 3;
				}
			}
			if (ch < 65536) result += String.fromCharCode(ch);
			else {
				ch -= 65536;
				result += String.fromCharCode(55296 | ch >> 10, 56320 | ch & 1023);
			}
		}
		return result;
	}
	function tagNameFull(rawTag, tagHandlers) {
		if (rawTag.startsWith("!<") && rawTag.endsWith(">")) return tagPercentDecode(rawTag.slice(2, -1));
		const handleEnd = rawTag.indexOf("!", 1);
		const handle = handleEnd === -1 ? "!" : rawTag.slice(0, handleEnd + 1);
		return tagPercentDecode(tagHandlers?.[handle] ?? DEFAULT_TAG_HANDLERS[handle] ?? handle) + tagPercentDecode(rawTag.slice(handle.length));
	}
	//#endregion
	//#region src/parser/constructor.ts
	var NO_RANGE$2 = -1;
	var MERGE_TAG_NAME = "tag:yaml.org,2002:merge";
	var DEFAULT_CONSTRUCTOR_OPTIONS = {
		filename: "",
		schema: CORE_SCHEMA,
		json: false,
		maxTotalMergeKeys: 1e4,
		maxAliases: -1
	};
	function eventPosition$1(event) {
		if ("tagStart" in event && event.tagStart !== NO_RANGE$2) return event.tagStart;
		if ("anchorStart" in event && event.anchorStart !== NO_RANGE$2) return event.anchorStart;
		if ("valueStart" in event && event.valueStart !== NO_RANGE$2) return event.valueStart;
		if ("start" in event) return event.start;
		return 0;
	}
	function throwError$1(state, message) {
		YAMLException.throwAt(state.source, state.position, message, state.filename);
	}
	function finalizeCollection(state, position, tag, carrier) {
		try {
			return tag.finalize(carrier);
		} catch (error) {
			if (error instanceof YAMLException) throw error;
			YAMLException.throwAt(state.source, position, error instanceof Error ? error.message : String(error), state.filename);
		}
	}
	function constructScalar(state, event) {
		const source = getScalarValue(state.source, event);
		const rawTag = event.tagStart === NO_RANGE$2 ? "" : state.source.slice(event.tagStart, event.tagEnd);
		const strTag = state.schema.defaultScalarTag;
		if (rawTag !== "") {
			if (rawTag === "!") return {
				value: source,
				tag: strTag
			};
			const tagName = tagNameFull(rawTag, state.tagHandlers);
			const scalarTag = state.schema.lookupScalarTag(tagName);
			if (scalarTag) {
				const result = scalarTag.resolve(source, true, tagName);
				if (result === NOT_RESOLVED) throwError$1(state, `cannot resolve a node with !<${tagName}> explicit tag`);
				return {
					value: result,
					tag: scalarTag
				};
			}
			const collectionTagDef = state.schema.lookupMappingTag(tagName) ?? state.schema.lookupSequenceTag(tagName);
			if (collectionTagDef) {
				if (source !== "") throwError$1(state, `cannot resolve a node with !<${tagName}> explicit tag`);
				const carrier = collectionTagDef.create(tagName);
				return {
					value: collectionTagDef.carrierIsResult ? carrier : finalizeCollection(state, state.position, collectionTagDef, carrier),
					tag: collectionTagDef
				};
			}
			throwError$1(state, `unknown scalar tag !<${tagName}>`);
		}
		if (event.style === SCALAR_STYLE.PLAIN) return state.schema.resolveImplicitScalarTag(source);
		return {
			value: strTag.resolve(source, false, strTag.tagName),
			tag: strTag
		};
	}
	function collectionTagName(state, event, defaultTagName) {
		const rawTag = event.tagStart === NO_RANGE$2 ? "" : state.source.slice(event.tagStart, event.tagEnd);
		return rawTag === "" || rawTag === "!" ? defaultTagName : tagNameFull(rawTag, state.tagHandlers);
	}
	function isMappingTag(tag) {
		return tag.nodeKind === "mapping";
	}
	function chargeMergeWork(state) {
		state.totalMergeKeys++;
		if (state.maxTotalMergeKeys !== -1 && state.totalMergeKeys > state.maxTotalMergeKeys) throwError$1(state, `merge keys exceeded maxTotalMergeKeys (${state.maxTotalMergeKeys})`);
	}
	function mergeKeys(state, frame, source, sourceTag) {
		chargeMergeWork(state);
		for (const sourceKey of sourceTag.keys(source)) {
			chargeMergeWork(state);
			if (frame.tag.has(frame.value, sourceKey)) continue;
			const err = frame.tag.addPair(frame.value, sourceKey, sourceTag.get(source, sourceKey));
			if (err) throwError$1(state, err);
			frame.overridable ??= /* @__PURE__ */ new Set();
			frame.overridable.add(sourceKey);
		}
	}
	function mergeSource(state, frame, source, sourceTag) {
		state.position = frame.keyPosition;
		if (isMappingTag(sourceTag)) mergeKeys(state, frame, source, sourceTag);
		else if (sourceTag.nodeKind === "sequence" && Array.isArray(source)) {
			if (source.length > 100) throwError$1(state, "abnormal merge sequence size");
			for (const element of source) {
				const elementTag = state.nodeTags.get(element);
				if (!elementTag) throwError$1(state, "cannot merge mappings; the provided source object is unacceptable");
				mergeKeys(state, frame, element, elementTag);
			}
		} else throwError$1(state, "cannot merge mappings; the provided source object is unacceptable");
	}
	function addMappingValue(state, frame, key, value, tag) {
		state.position = frame.keyPosition;
		if (frame.keyIsMerge) {
			mergeSource(state, frame, value, tag);
			return;
		}
		if (!state.json && frame.tag.has(frame.value, key) && !frame.overridable?.has(key)) throwError$1(state, "duplicated mapping key");
		const err = frame.tag.addPair(frame.value, key, value);
		if (err) throwError$1(state, err);
		frame.overridable?.delete(key);
	}
	function addValue(state, value, tag) {
		const frame = state.frames[state.frames.length - 1];
		if (frame.kind === "document") {
			frame.value = value;
			frame.hasValue = true;
		} else if (frame.kind === "sequence") {
			if (isMappingTag(tag)) state.nodeTags.set(value, tag);
			const err = frame.tag.addItem(frame.value, value, frame.index++);
			if (err) throwError$1(state, err);
		} else if (frame.hasKey) {
			const key = frame.key;
			frame.key = void 0;
			frame.hasKey = false;
			addMappingValue(state, frame, key, value, tag);
		} else {
			frame.key = value;
			frame.keyPosition = state.position;
			frame.hasKey = true;
			frame.keyIsMerge = tag.tagName === MERGE_TAG_NAME;
		}
	}
	function storeAnchor(state, event, value, tag, isValueFinal) {
		if (event.anchorStart !== NO_RANGE$2) {
			const anchor = {
				value,
				tag,
				isValueFinal
			};
			state.anchors.set(state.source.slice(event.anchorStart, event.anchorEnd), anchor);
			return anchor;
		}
		return null;
	}
	/**
	* Constructs JavaScript documents directly from parser events, without an
	* intermediate AST.
	*
	* @category Events
	*/
	function constructFromEvents(events, options) {
		const state = {
			...DEFAULT_CONSTRUCTOR_OPTIONS,
			...options,
			events,
			documents: [],
			eventIndex: 0,
			position: 0,
			frames: [],
			anchors: /* @__PURE__ */ new Map(),
			nodeTags: /* @__PURE__ */ new Map(),
			tagHandlers: Object.create(null),
			totalMergeKeys: 0,
			aliasCount: 0
		};
		while (state.eventIndex < state.events.length) {
			const event = state.events[state.eventIndex++];
			state.position = eventPosition$1(event);
			switch (event.type) {
				case EVENT_ID.DOCUMENT:
					state.anchors = /* @__PURE__ */ new Map();
					state.nodeTags = /* @__PURE__ */ new Map();
					state.aliasCount = 0;
					state.tagHandlers = Object.create(null);
					for (const directive of event.directives) if (directive.kind === "tag") state.tagHandlers[directive.handle] = directive.prefix;
					state.frames.push({
						kind: "document",
						position: state.position,
						value: void 0,
						hasValue: false
					});
					break;
				case EVENT_ID.SCALAR: {
					const { value, tag } = constructScalar(state, event);
					storeAnchor(state, event, value, tag, true);
					addValue(state, value, tag);
					break;
				}
				case EVENT_ID.SEQUENCE: {
					const tagName = collectionTagName(state, event, "tag:yaml.org,2002:seq");
					const tag = state.schema.lookupSequenceTag(tagName);
					if (!tag) throwError$1(state, `unknown sequence tag !<${tagName}>`);
					const value = tag.create(tagName);
					const anchor = storeAnchor(state, event, value, tag, tag.carrierIsResult);
					state.frames.push({
						kind: "sequence",
						position: state.position,
						value,
						tag,
						anchor,
						index: 0
					});
					break;
				}
				case EVENT_ID.MAPPING: {
					const tagName = collectionTagName(state, event, "tag:yaml.org,2002:map");
					const tag = state.schema.lookupMappingTag(tagName);
					if (!tag) throwError$1(state, `unknown mapping tag !<${tagName}>`);
					const value = tag.create(tagName);
					const anchor = storeAnchor(state, event, value, tag, tag.carrierIsResult);
					state.frames.push({
						kind: "mapping",
						position: state.position,
						value,
						tag,
						anchor,
						key: void 0,
						keyPosition: state.position,
						hasKey: false,
						keyIsMerge: false,
						overridable: null
					});
					break;
				}
				case EVENT_ID.ALIAS: {
					if (state.maxAliases !== -1 && ++state.aliasCount > state.maxAliases) throwError$1(state, `aliases exceeded maxAliases (${state.maxAliases})`);
					const name = state.source.slice(event.anchorStart, event.anchorEnd);
					const anchor = state.anchors.get(name);
					if (!anchor) throwError$1(state, `unidentified alias "${name}"`);
					if (!anchor.isValueFinal) throwError$1(state, `recursive alias "${name}" is not supported for tag ${anchor.tag.tagName} because it uses finalize()`);
					addValue(state, anchor.value, anchor.tag);
					break;
				}
				case EVENT_ID.POP: {
					const frame = state.frames.pop();
					if (frame.kind === "mapping" && frame.hasKey) {
						state.position = frame.keyPosition;
						throwError$1(state, "incomplete mapping pair in event stream");
					}
					if (frame.kind === "document") state.documents.push(frame.value);
					else {
						const value = frame.tag.carrierIsResult ? frame.value : finalizeCollection(state, frame.position, frame.tag, frame.value);
						if (frame.anchor) {
							frame.anchor.value = value;
							frame.anchor.isValueFinal = true;
						}
						addValue(state, value, frame.tag);
					}
					break;
				}
			}
		}
		return state.documents;
	}
	//#endregion
	//#region src/parser/parser.ts
	var NO_RANGE$1 = -1;
	var HAS_OWN = Object.prototype.hasOwnProperty;
	var CONTEXT_FLOW_IN = 1;
	var CONTEXT_FLOW_OUT = 2;
	var CONTEXT_BLOCK_IN = 3;
	var CONTEXT_BLOCK_OUT = 4;
	var PATTERN_NON_PRINTABLE = /[\x00-\x08\x0B\x0C\x0E-\x1F\x7F-\x84\x86-\x9F\uFFFE\uFFFF]|[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?:[^\uD800-\uDBFF]|^)[\uDC00-\uDFFF]/;
	var PATTERN_FLOW_INDICATORS = /[,\[\]{}]/;
	var PATTERN_TAG_HANDLE = /^(?:!|!!|![0-9A-Za-z-]+!)$/;
	var NS_URI_CHAR = String.raw`(?:%[0-9A-Fa-f]{2}|[0-9A-Za-z\-#;/?:@&=+$,_.!~*'()\[\]])`;
	var NS_TAG_CHAR = String.raw`(?:%[0-9A-Fa-f]{2}|[0-9A-Za-z\-#;/?:@&=+$.~*'()_])`;
	var PATTERN_TAG_URI = new RegExp(`^(?:${NS_URI_CHAR})*$`);
	var PATTERN_TAG_SUFFIX = new RegExp(`^(?:${NS_TAG_CHAR})+$`);
	var PATTERN_TAG_PREFIX = new RegExp(`^(?:!(?:${NS_URI_CHAR})*|${NS_TAG_CHAR}(?:${NS_URI_CHAR})*)$`);
	var DEFAULT_PARSER_OPTIONS = {
		filename: "",
		maxDepth: 100
	};
	function addDocumentEvent(state, explicitStart, explicitEnd) {
		state.events.push({
			type: EVENT_ID.DOCUMENT,
			explicitStart,
			explicitEnd,
			directives: state.directives
		});
	}
	function addSequenceEvent(state, start, anchorStart, anchorEnd, tagStart, tagEnd, style) {
		state.events.push({
			type: EVENT_ID.SEQUENCE,
			start,
			anchorStart,
			anchorEnd,
			tagStart,
			tagEnd,
			style
		});
	}
	function addMappingEvent(state, start, anchorStart, anchorEnd, tagStart, tagEnd, style) {
		state.events.push({
			type: EVENT_ID.MAPPING,
			start,
			anchorStart,
			anchorEnd,
			tagStart,
			tagEnd,
			style
		});
	}
	function insertFlowPairMappingEvent(state, snapshot) {
		state.events.splice(snapshot.eventsLength, 0, {
			type: EVENT_ID.MAPPING,
			start: snapshot.position,
			anchorStart: NO_RANGE$1,
			anchorEnd: NO_RANGE$1,
			tagStart: NO_RANGE$1,
			tagEnd: NO_RANGE$1,
			style: COLLECTION_STYLE.FLOW
		});
	}
	function addScalarEvent(state, valueStart, valueEnd, anchorStart, anchorEnd, tagStart, tagEnd, style, chomping = CHOMPING_MODE.CLIP, indent = -1, fast = false) {
		state.events.push({
			type: EVENT_ID.SCALAR,
			valueStart,
			valueEnd,
			anchorStart,
			anchorEnd,
			tagStart,
			tagEnd,
			style,
			chomping,
			indent,
			fast
		});
	}
	function addAliasEvent(state, anchorStart, anchorEnd) {
		state.events.push({
			type: EVENT_ID.ALIAS,
			anchorStart,
			anchorEnd
		});
	}
	function addPopEvent(state) {
		state.events.push({ type: EVENT_ID.POP });
	}
	function addEmptyScalarEvent(state) {
		addScalarEvent(state, NO_RANGE$1, NO_RANGE$1, NO_RANGE$1, NO_RANGE$1, NO_RANGE$1, NO_RANGE$1, SCALAR_STYLE.PLAIN);
	}
	function emptyProperties() {
		return {
			anchorStart: NO_RANGE$1,
			anchorEnd: NO_RANGE$1,
			tagStart: NO_RANGE$1,
			tagEnd: NO_RANGE$1
		};
	}
	function snapshotState(state) {
		return {
			position: state.position,
			line: state.line,
			lineStart: state.lineStart,
			lineIndent: state.lineIndent,
			firstTabInLine: state.firstTabInLine,
			eventsLength: state.events.length
		};
	}
	function restoreState(state, snapshot) {
		state.position = snapshot.position;
		state.line = snapshot.line;
		state.lineStart = snapshot.lineStart;
		state.lineIndent = snapshot.lineIndent;
		state.firstTabInLine = snapshot.firstTabInLine;
		state.events.length = snapshot.eventsLength;
	}
	function throwError(state, message) {
		YAMLException.throwAt(state.input.slice(0, state.length), state.position, message, state.filename);
	}
	function isEol(c) {
		return c === 10 || c === 13;
	}
	function isWhiteSpace(c) {
		return c === 9 || c === 32;
	}
	function isWsOrEol(c) {
		return isWhiteSpace(c) || isEol(c);
	}
	function isWsOrEolOrEnd(c) {
		return c === 0 || isWsOrEol(c);
	}
	function isFlowIndicator(c) {
		return c === 44 || c === 91 || c === 93 || c === 123 || c === 125;
	}
	function fromDecimalCode(c) {
		return c >= 48 && c <= 57 ? c - 48 : -1;
	}
	function fromHexCode(c) {
		if (c >= 48 && c <= 57) return c - 48;
		const lc = c | 32;
		if (lc >= 97 && lc <= 102) return lc - 97 + 10;
		return -1;
	}
	function escapedHexLen(c) {
		if (c === 120) return 2;
		if (c === 117) return 4;
		if (c === 85) return 8;
		return 0;
	}
	function isSimpleEscape(c) {
		return c === 48 || c === 97 || c === 98 || c === 116 || c === 9 || c === 110 || c === 118 || c === 102 || c === 114 || c === 101 || c === 32 || c === 34 || c === 47 || c === 92 || c === 78 || c === 95 || c === 76 || c === 80;
	}
	function consumeLineBreak(state) {
		if (state.input.charCodeAt(state.position) === 10) state.position++;
		else {
			state.position++;
			if (state.input.charCodeAt(state.position) === 10) state.position++;
		}
		state.line++;
		state.lineStart = state.position;
		state.lineIndent = 0;
		state.firstTabInLine = -1;
	}
	function skipSeparationSpace(state, allowComments) {
		let lineBreaks = 0;
		let ch = state.input.charCodeAt(state.position);
		let hasSeparation = state.position === state.lineStart || isWsOrEol(state.input.charCodeAt(state.position - 1));
		while (ch !== 0) {
			while (isWhiteSpace(ch)) {
				hasSeparation = true;
				if (ch === 9 && state.firstTabInLine === -1) state.firstTabInLine = state.position;
				ch = state.input.charCodeAt(++state.position);
			}
			if (allowComments && hasSeparation && ch === 35) do
				ch = state.input.charCodeAt(++state.position);
			while (!isEol(ch) && ch !== 0);
			if (!isEol(ch)) break;
			consumeLineBreak(state);
			lineBreaks++;
			hasSeparation = true;
			ch = state.input.charCodeAt(state.position);
			while (ch === 32) {
				state.lineIndent++;
				ch = state.input.charCodeAt(++state.position);
			}
		}
		return lineBreaks;
	}
	function testDocumentSeparator(state, position = state.position) {
		const ch = state.input.charCodeAt(position);
		if ((ch === 45 || ch === 46) && ch === state.input.charCodeAt(position + 1) && ch === state.input.charCodeAt(position + 2)) {
			const following = state.input.charCodeAt(position + 3);
			return following === 0 || isWsOrEol(following);
		}
		return false;
	}
	function skipByteOrderMark(state) {
		if (state.position === state.lineStart && state.input.charCodeAt(state.position) === 65279) {
			state.position++;
			state.lineStart = state.position;
		}
	}
	function testDocumentBoundary(state) {
		if (state.position !== state.lineStart) return false;
		if (testDocumentSeparator(state)) return true;
		if (state.input.charCodeAt(state.position) !== 65279) return false;
		const snapshot = snapshotState(state);
		skipByteOrderMark(state);
		skipSeparationSpace(state, true);
		const ch = state.input.charCodeAt(state.position);
		const result = state.position === state.lineStart && (ch === 37 || ch === 45 && testDocumentSeparator(state));
		restoreState(state, snapshot);
		return result;
	}
	function skipUntilLineEnd(state) {
		let ch = state.input.charCodeAt(state.position);
		while (ch !== 0 && !isEol(ch)) ch = state.input.charCodeAt(++state.position);
	}
	function checkPrintable(state, start, end) {
		const match = PATTERN_NON_PRINTABLE.exec(state.input.slice(start, end));
		if (match !== null) {
			state.position = start + match.index + match[0].length - 1;
			throwError(state, "the stream contains non-printable characters");
		}
	}
	function readTagProperty(state, props, inFlow) {
		if (state.input.charCodeAt(state.position) !== 33) return false;
		if (props.tagStart !== NO_RANGE$1) throwError(state, "duplication of a tag property");
		const start = state.position;
		let isVerbatim = false;
		let isNamed = false;
		let tagHandle = "!";
		let ch = state.input.charCodeAt(++state.position);
		if (ch === 60) {
			isVerbatim = true;
			ch = state.input.charCodeAt(++state.position);
		} else if (ch === 33) {
			isNamed = true;
			tagHandle = "!!";
			ch = state.input.charCodeAt(++state.position);
		}
		let suffixStart = state.position;
		let tagName;
		if (isVerbatim) {
			while (ch !== 0 && ch !== 62) ch = state.input.charCodeAt(++state.position);
			if (ch !== 62) throwError(state, "unexpected end of the stream within a verbatim tag");
			tagName = state.input.slice(suffixStart, state.position);
			state.position++;
		} else {
			while (ch !== 0 && !isWsOrEol(ch) && !(inFlow && isFlowIndicator(ch))) {
				if (ch === 33) {
					if (!isNamed) {
						tagHandle = state.input.slice(suffixStart - 1, state.position + 1);
						if (!PATTERN_TAG_HANDLE.test(tagHandle)) throwError(state, "named tag handle cannot contain such characters");
						isNamed = true;
						suffixStart = state.position + 1;
					} else throwError(state, "tag suffix cannot contain exclamation marks");
				}
				ch = state.input.charCodeAt(++state.position);
			}
			tagName = state.input.slice(suffixStart, state.position);
			if (PATTERN_FLOW_INDICATORS.test(tagName)) throwError(state, "tag suffix cannot contain flow indicator characters");
		}
		if (tagName && !(isVerbatim ? PATTERN_TAG_URI.test(tagName) : PATTERN_TAG_SUFFIX.test(tagName))) throwError(state, `tag name cannot contain such characters: ${tagName}`);
		if (!isVerbatim && tagHandle !== "!" && tagHandle !== "!!" && !HAS_OWN.call(state.tagHandlers, tagHandle)) throwError(state, `undeclared tag handle "${tagHandle}"`);
		props.tagStart = start;
		props.tagEnd = state.position;
		return true;
	}
	function readAnchorProperty(state, props) {
		if (state.input.charCodeAt(state.position) !== 38) return false;
		if (props.anchorStart !== NO_RANGE$1) throwError(state, "duplication of an anchor property");
		state.position++;
		const start = state.position;
		while (state.input.charCodeAt(state.position) !== 0 && !isWsOrEol(state.input.charCodeAt(state.position)) && !isFlowIndicator(state.input.charCodeAt(state.position))) state.position++;
		if (state.position === start) throwError(state, "name of an anchor node must contain at least one character");
		props.anchorStart = start;
		props.anchorEnd = state.position;
		return true;
	}
	function readAlias(state, props) {
		if (state.input.charCodeAt(state.position) !== 42) return false;
		if (props.anchorStart !== NO_RANGE$1 || props.tagStart !== NO_RANGE$1) throwError(state, "alias node should not have any properties");
		state.position++;
		const start = state.position;
		while (state.input.charCodeAt(state.position) !== 0 && !isWsOrEol(state.input.charCodeAt(state.position)) && !isFlowIndicator(state.input.charCodeAt(state.position))) state.position++;
		if (state.position === start) throwError(state, "name of an alias node must contain at least one character");
		addAliasEvent(state, start, state.position);
		return true;
	}
	function readFlowScalarBreak(state, nodeIndent) {
		skipSeparationSpace(state, false);
		if (state.lineIndent < nodeIndent) throwError(state, "deficient indentation");
	}
	function readSingleQuotedScalar(state, nodeIndent, props) {
		if (state.input.charCodeAt(state.position) !== 39) return false;
		state.position++;
		const start = state.position;
		let simple = true;
		while (state.input.charCodeAt(state.position) !== 0) {
			const ch = state.input.charCodeAt(state.position);
			if (ch === 39) {
				if (state.input.charCodeAt(state.position + 1) === 39) {
					simple = false;
					state.position += 2;
					continue;
				}
				const end = state.position;
				state.position++;
				addScalarEvent(state, start, end, props.anchorStart, props.anchorEnd, props.tagStart, props.tagEnd, SCALAR_STYLE.SINGLE_QUOTED, CHOMPING_MODE.CLIP, -1, simple);
				return true;
			}
			if (isEol(ch)) {
				simple = false;
				readFlowScalarBreak(state, nodeIndent);
			} else if (state.position === state.lineStart && testDocumentSeparator(state)) throwError(state, "unexpected end of the document within a single quoted scalar");
			else if (ch !== 9 && ch < 32) throwError(state, "expected valid JSON character");
			else state.position++;
		}
		throwError(state, "unexpected end of the stream within a single quoted scalar");
	}
	function readDoubleQuotedScalar(state, nodeIndent, props) {
		if (state.input.charCodeAt(state.position) !== 34) return false;
		state.position++;
		const start = state.position;
		let simple = true;
		while (state.input.charCodeAt(state.position) !== 0) {
			const ch = state.input.charCodeAt(state.position);
			if (ch === 34) {
				const end = state.position;
				state.position++;
				addScalarEvent(state, start, end, props.anchorStart, props.anchorEnd, props.tagStart, props.tagEnd, SCALAR_STYLE.DOUBLE_QUOTED, CHOMPING_MODE.CLIP, -1, simple);
				return true;
			}
			if (ch === 92) {
				simple = false;
				const escaped = state.input.charCodeAt(++state.position);
				if (isEol(escaped)) readFlowScalarBreak(state, nodeIndent);
				else if (isSimpleEscape(escaped)) state.position++;
				else {
					let hexLength = escapedHexLen(escaped);
					if (hexLength === 0) throwError(state, "unknown escape sequence");
					while (hexLength-- > 0) {
						state.position++;
						if (fromHexCode(state.input.charCodeAt(state.position)) < 0) throwError(state, "expected hexadecimal character");
					}
					state.position++;
				}
			} else if (isEol(ch)) {
				simple = false;
				readFlowScalarBreak(state, nodeIndent);
			} else if (state.position === state.lineStart && testDocumentSeparator(state)) throwError(state, "unexpected end of the document within a double quoted scalar");
			else if (ch !== 9 && ch < 32) throwError(state, "expected valid JSON character");
			else state.position++;
		}
		throwError(state, "unexpected end of the stream within a double quoted scalar");
	}
	function readBlockScalar(state, parentIndent, props) {
		const ch = state.input.charCodeAt(state.position);
		let chomping = CHOMPING_MODE.CLIP;
		let indent = -1;
		let detectedIndent = false;
		if (ch !== 124 && ch !== 62) return false;
		const style = ch === 124 ? SCALAR_STYLE.LITERAL_BLOCK : SCALAR_STYLE.FOLDED_BLOCK;
		state.position++;
		while (state.input.charCodeAt(state.position) !== 0) {
			const current = state.input.charCodeAt(state.position);
			const digit = fromDecimalCode(current);
			if (current === 43 || current === 45) {
				if (chomping !== CHOMPING_MODE.CLIP) throwError(state, "repeat of a chomping mode identifier");
				chomping = current === 43 ? CHOMPING_MODE.KEEP : CHOMPING_MODE.STRIP;
				state.position++;
			} else if (digit >= 0) {
				if (digit === 0) throwError(state, "bad explicit indentation width of a block scalar; it cannot be less than one");
				if (detectedIndent) throwError(state, "repeat of an indentation width identifier");
				indent = parentIndent + digit - 1;
				detectedIndent = true;
				state.position++;
			} else break;
		}
		let hadWhitespace = false;
		while (isWhiteSpace(state.input.charCodeAt(state.position))) {
			hadWhitespace = true;
			state.position++;
		}
		if (hadWhitespace && state.input.charCodeAt(state.position) === 35) skipUntilLineEnd(state);
		if (isEol(state.input.charCodeAt(state.position))) consumeLineBreak(state);
		else if (state.input.charCodeAt(state.position) !== 0) throwError(state, "a line break is expected");
		let contentIndent = detectedIndent ? indent : -1;
		let maxLeadingIndent = 0;
		const valueStart = state.position;
		let valueEnd = state.position;
		while (state.input.charCodeAt(state.position) !== 0) {
			const linePosition = state.position;
			let column = 0;
			while (state.input.charCodeAt(linePosition + column) === 32) column++;
			const first = state.input.charCodeAt(linePosition + column);
			if (first === 0) {
				if (contentIndent >= 0) {
					if (column > contentIndent) valueEnd = linePosition + column;
				} else if (column > 0) valueEnd = linePosition + column;
				break;
			}
			if (testDocumentBoundary(state)) break;
			if (!detectedIndent && contentIndent === -1 && isEol(first)) maxLeadingIndent = Math.max(maxLeadingIndent, column);
			if (!detectedIndent && contentIndent === -1 && !isEol(first)) {
				if (first === 9 && column < parentIndent) {
					state.position = linePosition + column;
					throwError(state, "tab characters must not be used in indentation");
				}
				if (column >= parentIndent && column < maxLeadingIndent) {
					state.position = linePosition + column;
					throwError(state, "bad indentation of a mapping entry");
				}
			}
			if (contentIndent === -1 && first !== 0 && !isEol(first) && column < parentIndent) {
				state.lineIndent = column;
				state.position = linePosition + column;
				break;
			}
			if (!detectedIndent && first !== 0 && !isEol(first) && contentIndent === -1) contentIndent = column;
			const requiredIndent = contentIndent === -1 ? parentIndent + 1 : contentIndent;
			if (first !== 0 && !isEol(first) && column < requiredIndent) {
				state.lineIndent = column;
				state.position = linePosition + column;
				break;
			}
			skipUntilLineEnd(state);
			valueEnd = state.position;
			if (isEol(state.input.charCodeAt(state.position))) {
				consumeLineBreak(state);
				valueEnd = state.position;
			}
		}
		checkPrintable(state, valueStart, valueEnd);
		addScalarEvent(state, valueStart, valueEnd, props.anchorStart, props.anchorEnd, props.tagStart, props.tagEnd, style, chomping, contentIndent);
		return true;
	}
	function canStartPlainScalar(state, nodeContext) {
		const ch = state.input.charCodeAt(state.position);
		const inFlow = nodeContext === CONTEXT_FLOW_IN;
		if (ch === 0 || isWsOrEol(ch) || ch === 35 || ch === 38 || ch === 42 || ch === 33 || ch === 124 || ch === 62 || ch === 39 || ch === 34 || ch === 37 || ch === 64 || ch === 96 || isFlowIndicator(ch)) return false;
		if (ch === 63 || ch === 45) {
			const following = state.input.charCodeAt(state.position + 1);
			if (isWsOrEolOrEnd(following) || inFlow && isFlowIndicator(following)) return false;
		}
		return true;
	}
	function readPlainScalar(state, nodeIndent, nodeContext, props) {
		if (!canStartPlainScalar(state, nodeContext)) return false;
		const start = state.position;
		let end = state.position;
		let ch = state.input.charCodeAt(state.position);
		const inFlow = nodeContext === CONTEXT_FLOW_IN;
		let multiline = false;
		while (ch !== 0) {
			if (testDocumentBoundary(state)) break;
			if (ch === 58) {
				const following = state.input.charCodeAt(state.position + 1);
				if (isWsOrEolOrEnd(following) || inFlow && isFlowIndicator(following)) break;
			} else if (ch === 35) {
				if (isWsOrEol(state.input.charCodeAt(state.position - 1))) break;
			} else if (inFlow && isFlowIndicator(ch)) break;
			else if (isEol(ch)) {
				const savedPosition = state.position;
				const savedLine = state.line;
				const savedLineStart = state.lineStart;
				const savedLineIndent = state.lineIndent;
				skipSeparationSpace(state, false);
				if (state.lineIndent >= nodeIndent) {
					multiline = true;
					ch = state.input.charCodeAt(state.position);
					continue;
				}
				state.position = savedPosition;
				state.line = savedLine;
				state.lineStart = savedLineStart;
				state.lineIndent = savedLineIndent;
				break;
			}
			if (!isWhiteSpace(ch)) end = state.position + 1;
			ch = state.input.charCodeAt(++state.position);
		}
		if (end === start) return false;
		checkPrintable(state, start, end);
		addScalarEvent(state, start, end, props.anchorStart, props.anchorEnd, props.tagStart, props.tagEnd, SCALAR_STYLE.PLAIN, CHOMPING_MODE.CLIP, -1, !multiline);
		return true;
	}
	function skipFlowSeparationSpace(state, nodeIndent) {
		const startLine = state.line;
		skipSeparationSpace(state, true);
		if (state.line > startLine && state.lineIndent < nodeIndent || state.firstTabInLine !== -1 && state.lineIndent < nodeIndent) throwError(state, "deficient indentation");
	}
	function readFlowCollection(state, nodeIndent, props) {
		const ch = state.input.charCodeAt(state.position);
		const isMapping = ch === 123;
		const start = state.position;
		let readNext = true;
		if (ch !== 91 && ch !== 123) return false;
		const terminator = isMapping ? 125 : 93;
		if (isMapping) addMappingEvent(state, start, props.anchorStart, props.anchorEnd, props.tagStart, props.tagEnd, COLLECTION_STYLE.FLOW);
		else addSequenceEvent(state, start, props.anchorStart, props.anchorEnd, props.tagStart, props.tagEnd, COLLECTION_STYLE.FLOW);
		state.position++;
		while (state.input.charCodeAt(state.position) !== 0) {
			skipFlowSeparationSpace(state, nodeIndent);
			let ch = state.input.charCodeAt(state.position);
			if (ch === terminator) {
				state.position++;
				addPopEvent(state);
				return true;
			} else if (!readNext) throwError(state, "missed comma between flow collection entries");
			else if (ch === 44) throwError(state, "expected the node content, but found ','");
			let isPair = false;
			let isExplicitPair = false;
			if (ch === 63 && isWsOrEol(state.input.charCodeAt(state.position + 1))) {
				isPair = isExplicitPair = true;
				state.position += 1;
				skipFlowSeparationSpace(state, nodeIndent);
			}
			const entryLine = state.line;
			const entryStart = snapshotState(state);
			const keyWasRead = parseNode(state, nodeIndent, CONTEXT_FLOW_IN, false, true);
			skipFlowSeparationSpace(state, nodeIndent);
			ch = state.input.charCodeAt(state.position);
			if ((isMapping || isExplicitPair || state.line === entryLine) && ch === 58) {
				isPair = true;
				state.position++;
				skipFlowSeparationSpace(state, nodeIndent);
				if (!isMapping) {
					insertFlowPairMappingEvent(state, entryStart);
					if (!keyWasRead) addEmptyScalarEvent(state);
				} else if (!keyWasRead) addEmptyScalarEvent(state);
				if (!parseNode(state, nodeIndent, CONTEXT_FLOW_IN, false, true)) addEmptyScalarEvent(state);
				skipFlowSeparationSpace(state, nodeIndent);
				if (!isMapping) addPopEvent(state);
			} else if (isMapping && isPair) {
				if (!keyWasRead) addEmptyScalarEvent(state);
				addEmptyScalarEvent(state);
			} else if (isMapping) addEmptyScalarEvent(state);
			else if (isPair) {
				insertFlowPairMappingEvent(state, entryStart);
				if (!keyWasRead) addEmptyScalarEvent(state);
				addEmptyScalarEvent(state);
				addPopEvent(state);
			}
			ch = state.input.charCodeAt(state.position);
			if (ch === 44) {
				readNext = true;
				state.position++;
			} else readNext = false;
		}
		throwError(state, "unexpected end of the stream within a flow collection");
	}
	function readBlockSequence(state, nodeIndent, props) {
		if (state.firstTabInLine !== -1 || state.input.charCodeAt(state.position) !== 45 || !isWsOrEolOrEnd(state.input.charCodeAt(state.position + 1))) return false;
		addSequenceEvent(state, state.position, props.anchorStart, props.anchorEnd, props.tagStart, props.tagEnd, COLLECTION_STYLE.BLOCK);
		while (state.input.charCodeAt(state.position) === 45 && isWsOrEolOrEnd(state.input.charCodeAt(state.position + 1))) {
			if (state.firstTabInLine !== -1) {
				state.position = state.firstTabInLine;
				throwError(state, "tab characters must not be used in indentation");
			}
			const entryLine = state.line;
			state.position++;
			const hadBreak = skipSeparationSpace(state, true) > 0;
			if (state.firstTabInLine !== -1 && state.input.charCodeAt(state.position) === 45 && isWsOrEolOrEnd(state.input.charCodeAt(state.position + 1))) throwError(state, "bad indentation of a sequence entry");
			if (hadBreak && state.lineIndent <= nodeIndent) addEmptyScalarEvent(state);
			else parseNode(state, nodeIndent, CONTEXT_BLOCK_IN, false, true);
			skipSeparationSpace(state, true);
			if (state.lineIndent < nodeIndent || state.position >= state.length) break;
			if (state.lineIndent > nodeIndent) throwError(state, "bad indentation of a sequence entry");
			if (state.line === entryLine && state.input.charCodeAt(state.position) === 45 && isWsOrEolOrEnd(state.input.charCodeAt(state.position + 1))) throwError(state, "bad indentation of a sequence entry");
		}
		addPopEvent(state);
		return true;
	}
	function readBlockMapping(state, nodeIndent, flowIndent, props) {
		let atExplicitKey = false;
		let detected = false;
		let mappingOpened = false;
		let pendingExplicitKey = false;
		if (state.firstTabInLine !== -1) return false;
		let ch = state.input.charCodeAt(state.position);
		while (ch !== 0) {
			if (!atExplicitKey && state.firstTabInLine !== -1) {
				state.position = state.firstTabInLine;
				throwError(state, "tab characters must not be used in indentation");
			}
			const following = state.input.charCodeAt(state.position + 1);
			const entryLine = state.line;
			if ((ch === 63 || ch === 58) && isWsOrEolOrEnd(following)) {
				if (!mappingOpened) {
					addMappingEvent(state, state.position, props.anchorStart, props.anchorEnd, props.tagStart, props.tagEnd, COLLECTION_STYLE.BLOCK);
					mappingOpened = true;
				}
				if (ch === 63) {
					if (atExplicitKey) addEmptyScalarEvent(state);
					detected = true;
					atExplicitKey = true;
				} else if (atExplicitKey) atExplicitKey = false;
				else {
					addEmptyScalarEvent(state);
					detected = true;
					atExplicitKey = false;
				}
				state.position += 1;
				pendingExplicitKey = true;
			} else {
				if (atExplicitKey) {
					addEmptyScalarEvent(state);
					atExplicitKey = false;
				}
				const beforeKey = snapshotState(state);
				if (!parseNode(state, flowIndent, CONTEXT_FLOW_OUT, false, true)) break;
				if (state.line === entryLine) {
					ch = state.input.charCodeAt(state.position);
					while (isWhiteSpace(ch)) ch = state.input.charCodeAt(++state.position);
					if (ch === 58) {
						ch = state.input.charCodeAt(++state.position);
						if (!isWsOrEolOrEnd(ch)) throwError(state, "a whitespace character is expected after the key-value separator within a block mapping");
						if (!mappingOpened) {
							state.events.splice(beforeKey.eventsLength, 0, {
								type: EVENT_ID.MAPPING,
								start: beforeKey.position,
								anchorStart: props.anchorStart,
								anchorEnd: props.anchorEnd,
								tagStart: props.tagStart,
								tagEnd: props.tagEnd,
								style: COLLECTION_STYLE.BLOCK
							});
							mappingOpened = true;
						}
						detected = true;
						atExplicitKey = false;
						pendingExplicitKey = false;
					} else if (detected) throwError(state, "expected ':' after a mapping key");
					else {
						if (props.anchorStart !== NO_RANGE$1 || props.tagStart !== NO_RANGE$1) {
							restoreState(state, beforeKey);
							return false;
						}
						return true;
					}
				} else if (detected) throwError(state, "can not read a block mapping entry; a multiline key may not be an implicit key");
				else {
					if (props.anchorStart !== NO_RANGE$1 || props.tagStart !== NO_RANGE$1) {
						restoreState(state, beforeKey);
						return false;
					}
					return true;
				}
			}
			if (parseNode(state, nodeIndent, CONTEXT_BLOCK_OUT, true, pendingExplicitKey)) pendingExplicitKey = false;
			if (!atExplicitKey) {
				if (pendingExplicitKey) {
					addEmptyScalarEvent(state);
					pendingExplicitKey = false;
				}
			}
			skipSeparationSpace(state, true);
			ch = state.input.charCodeAt(state.position);
			if ((state.line === entryLine || state.lineIndent > nodeIndent) && ch !== 0) throwError(state, "bad indentation of a mapping entry");
			else if (state.lineIndent < nodeIndent) break;
		}
		if (!detected) return false;
		if (atExplicitKey) addEmptyScalarEvent(state);
		if (mappingOpened) addPopEvent(state);
		return true;
	}
	function parseNode(state, parentIndent, nodeContext, allowToSeek, allowCompact, allowPropertyMapping = true) {
		if (state.depth >= state.maxDepth) throwError(state, `nesting exceeded maxDepth (${state.maxDepth})`);
		state.depth++;
		let indentStatus = 1;
		let atNewLine = false;
		let hasContent = false;
		let propertyStart = null;
		const props = emptyProperties();
		let allowBlockScalars = nodeContext === CONTEXT_BLOCK_OUT || nodeContext === CONTEXT_BLOCK_IN;
		let allowBlockCollections = allowBlockScalars;
		const allowBlockStyles = allowBlockScalars;
		if (allowToSeek && skipSeparationSpace(state, true)) {
			atNewLine = true;
			if (state.lineIndent > parentIndent) indentStatus = 1;
			else if (state.lineIndent === parentIndent) indentStatus = 0;
			else indentStatus = -1;
		}
		if (indentStatus === 1) while (true) {
			const ch = state.input.charCodeAt(state.position);
			const propertyState = snapshotState(state);
			if (atNewLine && indentStatus !== 1 && (ch === 33 || ch === 38)) break;
			if (atNewLine && allowBlockStyles && (props.tagStart !== NO_RANGE$1 || props.anchorStart !== NO_RANGE$1) && (ch === 33 || ch === 38)) {
				const fallbackState = snapshotState(state);
				const flowIndent = parentIndent + 1;
				if (readBlockMapping(state, state.position - state.lineStart, flowIndent, props) && state.events[fallbackState.eventsLength]?.type === EVENT_ID.MAPPING) {
					state.depth--;
					return true;
				}
				restoreState(state, fallbackState);
			}
			if (atNewLine && (ch === 33 && props.tagStart !== NO_RANGE$1 || ch === 38 && props.anchorStart !== NO_RANGE$1)) break;
			if (!readTagProperty(state, props, nodeContext === CONTEXT_FLOW_IN) && !readAnchorProperty(state, props)) break;
			if (propertyStart === null) propertyStart = propertyState;
			if (skipSeparationSpace(state, true)) {
				atNewLine = true;
				allowBlockCollections = allowBlockStyles;
				if (state.lineIndent > parentIndent) indentStatus = 1;
				else if (state.lineIndent === parentIndent) indentStatus = 0;
				else indentStatus = -1;
			} else allowBlockCollections = false;
		}
		if (allowBlockCollections) allowBlockCollections = atNewLine || allowCompact;
		if (indentStatus === 1 || nodeContext === CONTEXT_BLOCK_OUT) {
			const flowIndent = nodeContext === CONTEXT_FLOW_IN || nodeContext === CONTEXT_FLOW_OUT ? parentIndent : parentIndent + 1;
			const blockIndent = state.position - state.lineStart;
			if (indentStatus === 1) {
				if (allowBlockCollections && (readBlockSequence(state, blockIndent, props) || readBlockMapping(state, blockIndent, flowIndent, props)) || readFlowCollection(state, flowIndent, props)) hasContent = true;
				else {
					const ch = state.input.charCodeAt(state.position);
					if (propertyStart !== null && allowPropertyMapping && allowBlockStyles && !allowBlockCollections && ch !== 124 && ch !== 62) {
						const fallbackState = snapshotState(state);
						const propertyIndent = propertyStart.position - propertyStart.lineStart;
						restoreState(state, propertyStart);
						if (readBlockMapping(state, propertyIndent, flowIndent, emptyProperties()) && state.events[fallbackState.eventsLength]?.type === EVENT_ID.MAPPING) hasContent = true;
						else restoreState(state, fallbackState);
					}
					if (!hasContent && (allowBlockScalars && readBlockScalar(state, flowIndent, props) || readSingleQuotedScalar(state, flowIndent, props) || readDoubleQuotedScalar(state, flowIndent, props) || readAlias(state, props) || readPlainScalar(state, flowIndent, nodeContext, props))) hasContent = true;
				}
			} else if (indentStatus === 0) hasContent = allowBlockCollections && readBlockSequence(state, blockIndent, props);
		}
		allowBlockScalars = allowBlockScalars && !hasContent;
		if (!hasContent && (props.anchorStart !== NO_RANGE$1 || props.tagStart !== NO_RANGE$1 || allowBlockScalars)) {
			addScalarEvent(state, NO_RANGE$1, NO_RANGE$1, props.anchorStart, props.anchorEnd, props.tagStart, props.tagEnd, SCALAR_STYLE.PLAIN);
			hasContent = true;
		}
		state.depth--;
		return hasContent || props.anchorStart !== NO_RANGE$1 || props.tagStart !== NO_RANGE$1;
	}
	function readDirective(state) {
		if (state.lineIndent > 0 || state.input.charCodeAt(state.position) !== 37) return false;
		state.position++;
		const nameStart = state.position;
		while (state.input.charCodeAt(state.position) !== 0 && !isWsOrEol(state.input.charCodeAt(state.position))) state.position++;
		const name = state.input.slice(nameStart, state.position);
		const args = [];
		if (name.length === 0) throwError(state, "directive name must not be less than one character in length");
		while (state.input.charCodeAt(state.position) !== 0 && !isEol(state.input.charCodeAt(state.position))) {
			while (isWhiteSpace(state.input.charCodeAt(state.position))) state.position++;
			if (state.input.charCodeAt(state.position) === 35 || isEol(state.input.charCodeAt(state.position)) || state.input.charCodeAt(state.position) === 0) break;
			const start = state.position;
			while (state.input.charCodeAt(state.position) !== 0 && !isWsOrEol(state.input.charCodeAt(state.position))) state.position++;
			args.push(state.input.slice(start, state.position));
		}
		if (isEol(state.input.charCodeAt(state.position))) consumeLineBreak(state);
		if (name === "YAML") {
			if (state.directives.some((directive) => directive.kind === "yaml")) throwError(state, "duplication of %YAML directive");
			if (args.length !== 1) throwError(state, "YAML directive accepts exactly one argument");
			const match = /^([0-9]+)\.([0-9]+)$/.exec(args[0]);
			if (match === null) throwError(state, "ill-formed argument of the YAML directive");
			if (parseInt(match[1], 10) !== 1) throwError(state, "unacceptable YAML version of the document");
			state.directives.push({
				kind: "yaml",
				version: args[0]
			});
		} else if (name === "TAG") {
			if (args.length !== 2) throwError(state, "TAG directive accepts exactly two arguments");
			const [handle, prefix] = args;
			if (!PATTERN_TAG_HANDLE.test(handle)) throwError(state, "ill-formed tag handle (first argument) of the TAG directive");
			if (HAS_OWN.call(state.tagHandlers, handle)) throwError(state, `there is a previously declared suffix for "${handle}" tag handle`);
			if (!PATTERN_TAG_PREFIX.test(prefix)) throwError(state, "ill-formed tag prefix (second argument) of the TAG directive");
			state.tagHandlers[handle] = prefix;
			state.directives.push({
				kind: "tag",
				handle,
				prefix
			});
		}
		return true;
	}
	function readDocument(state) {
		state.directives = [];
		state.tagHandlers = Object.create(null);
		let hasDirectives = false;
		skipSeparationSpace(state, true);
		while (readDirective(state)) {
			hasDirectives = true;
			skipSeparationSpace(state, true);
		}
		let explicitStart = false;
		let explicitEnd = false;
		let allowCompact = true;
		if (state.lineIndent === 0 && state.input.charCodeAt(state.position) === 45 && state.input.charCodeAt(state.position + 1) === 45 && state.input.charCodeAt(state.position + 2) === 45 && isWsOrEolOrEnd(state.input.charCodeAt(state.position + 3))) {
			explicitStart = true;
			const markerLine = state.line;
			state.position += 3;
			skipSeparationSpace(state, true);
			allowCompact = state.line > markerLine;
		} else if (hasDirectives) throwError(state, "directives end mark is expected");
		const documentEventIndex = state.events.length;
		if (!explicitStart && state.position === state.lineStart && state.input.charCodeAt(state.position) === 46 && testDocumentSeparator(state)) {
			state.position += 3;
			skipSeparationSpace(state, true);
			return;
		}
		addDocumentEvent(state, explicitStart, false);
		if (!parseNode(state, state.lineIndent - 1, CONTEXT_BLOCK_OUT, false, allowCompact, allowCompact)) addEmptyScalarEvent(state);
		skipSeparationSpace(state, true);
		if (state.position === state.lineStart && testDocumentSeparator(state)) {
			explicitEnd = state.input.charCodeAt(state.position) === 46;
			if (explicitEnd) {
				const markerLine = state.line;
				state.position += 3;
				skipSeparationSpace(state, true);
				if (state.line === markerLine && state.position < state.length) throwError(state, "end of the stream or a document separator is expected");
			}
		}
		const documentEvent = state.events[documentEventIndex];
		if (documentEvent?.type === EVENT_ID.DOCUMENT) documentEvent.explicitEnd = explicitEnd;
		addPopEvent(state);
		if (!explicitEnd && state.position < state.length && !testDocumentBoundary(state)) throwError(state, "end of the stream or a document separator is expected");
	}
	/**
	* Parses YAML into a flat event stream referencing source text by offsets.
	*
	* @category Events
	*/
	function parseEvents(input, options) {
		const length = input.length;
		const state = {
			...DEFAULT_PARSER_OPTIONS,
			...options,
			input: `${input}\0`,
			length,
			position: 0,
			line: 0,
			lineStart: 0,
			lineIndent: 0,
			firstTabInLine: -1,
			depth: 0,
			directives: [],
			tagHandlers: Object.create(null),
			events: []
		};
		const nullpos = input.indexOf("\0");
		if (nullpos !== -1) YAMLException.throwAt(input, nullpos, "null byte is not allowed in input", state.filename);
		while (state.position < state.length) {
			skipByteOrderMark(state);
			skipSeparationSpace(state, true);
			if (state.position >= state.length) break;
			const documentStart = state.position;
			readDocument(state);
			if (state.position === documentStart)
	 /* c8 ignore next */
			throwError(state, "can not read a document");
		}
		return state.events;
	}
	//#endregion
	//#region src/load.ts
	var DEFAULT_LOAD_OPTIONS = {
		...DEFAULT_PARSER_OPTIONS,
		...DEFAULT_CONSTRUCTOR_OPTIONS
	};
	function loadDocuments(input, options = {}) {
		const opts = {
			...DEFAULT_LOAD_OPTIONS,
			...options
		};
		const source = String(input);
		const PARSER_OPT_KEYS = Object.keys(DEFAULT_PARSER_OPTIONS);
		const CONSTRUCTOR_OPT_KEYS = Object.keys(DEFAULT_CONSTRUCTOR_OPTIONS);
		return constructFromEvents(parseEvents(source, pick(opts, PARSER_OPT_KEYS)), {
			...pick(opts, CONSTRUCTOR_OPT_KEYS),
			source
		});
	}
	/**
	* Parses `string` as a single YAML document. Throws {@link YAMLException} on
	* error. This function does not understand multi-document or empty sources; it
	* throws an exception on those.
	*
	* > [!NOTE]
	* > 1. When processing untrusted input, see the
	* >    [security considerations](../docs/safety.md).
	* > 2. All exceptions MUST be caught, not just {@link YAMLException}.
	* > 3. The default {@link CORE_SCHEMA} comes without the `!!merge` tag. You can
	* >    easily enable it if needed.
	* > 4. The default {@link mapTag} is `{}`-object based, with known limitations
	* >    (see description). For full compatibility use {@link realMapTag}
	* >    instead (it uses native JS `Map`).
	*
	* @example
	* Enable {@link mergeTag} and {@link realMapTag}:
	*
	* ```javascript
	* import { load, CORE_SCHEMA, mergeTag, realMapTag } from 'js-yaml'
	*
	* try {
	*   load(data, { schema: CORE_SCHEMA.withTags(mergeTag, realMapTag) })
	* } catch (e) {
	*   console.error(e)
	* }
	* ```
	*
	* @category Main
	*/
	function load(input, options) {
		const documents = loadDocuments(input, options);
		if (documents.length === 0) throw new YAMLException("expected a document, but the input is empty");
		if (documents.length === 1) return documents[0];
		throw new YAMLException("expected a single document in the stream, but found more");
	}
	//#endregion
	//#region src/ast/styler_defaults.ts
	function hasBit(mask, bit) {
		return (mask & 1 << bit) !== 0;
	}
	/**
	* Default scalar styling rules in application order.
	* See [Scalar styling](../../docs/scalar_styling.md) for usage details.
	*
	* @category AST
	*/
	var DEFAULT_SCALAR_STYLE_RULES = {
		applyQuoteFlowKeysOption,
		doubleQuoteForInvisibles,
		doubleQuoteWhitespaceOnly,
		applyForceQuotesOption,
		tryLongOrMultilineAsBlock,
		quoteInvalidPlain,
		fallbackToDoubleQuoted
	};
	function _preferredQuotedStyle(layout) {
		if (layout.presenterOptions.quoteStyle === "single" && hasBit(layout.allowedStylesMask, SCALAR_STYLE.SINGLE_QUOTED)) return SCALAR_STYLE.SINGLE_QUOTED;
		return SCALAR_STYLE.DOUBLE_QUOTED;
	}
	function applyQuoteFlowKeysOption(layout) {
		if (!layout.presenterOptions.quoteFlowKeys) return;
		if (!layout.isKey || !layout.flowOnly || layout.style !== SCALAR_STYLE.PLAIN) return;
		layout.style = SCALAR_STYLE.DOUBLE_QUOTED;
	}
	function doubleQuoteForInvisibles(layout) {
		if (layout.style === SCALAR_STYLE.PLAIN && /[\t\x7F-\xA0\u2028\u2029\uFEFF\uFFFE\uFFFF]/.test(layout.node.value)) layout.style = SCALAR_STYLE.DOUBLE_QUOTED;
	}
	function doubleQuoteWhitespaceOnly(layout) {
		if (layout.style === SCALAR_STYLE.PLAIN && /^\s+$/.test(layout.node.value)) layout.style = SCALAR_STYLE.DOUBLE_QUOTED;
	}
	function applyForceQuotesOption(layout) {
		if (!layout.presenterOptions.forceQuotes) return;
		if (layout.isKey || layout.style !== SCALAR_STYLE.PLAIN) return;
		if (layout.node.tag !== layout.presenterOptions.schema.defaultScalarTag.tagName) return;
		layout.style = layout.node.value.includes("\n") ? SCALAR_STYLE.DOUBLE_QUOTED : _preferredQuotedStyle(layout);
	}
	function tryLongOrMultilineAsBlock(layout) {
		if (layout.style !== SCALAR_STYLE.PLAIN || layout.isKey) return;
		const value = layout.node.value;
		const multiline = value.indexOf("\n") !== -1;
		if (!hasBit(layout.allowedStylesMask, SCALAR_STYLE.LITERAL_BLOCK)) {
			if (multiline) layout.style = SCALAR_STYLE.DOUBLE_QUOTED;
			return;
		}
		const w = layout.presenterOptions.lineWidth;
		if (w === -1) {
			if (multiline) layout.style = SCALAR_STYLE.LITERAL_BLOCK;
			return;
		}
		const availableWidth = Math.max(Math.min(w, 40), w - layout.shiftOfContent);
		let position = 0;
		let shouldFold = false;
		while (position <= value.length) {
			let lineEnd = value.length;
			const nextLineBreak = value.indexOf("\n", position);
			if (nextLineBreak !== -1) lineEnd = nextLineBreak;
			const line = value.slice(position, lineEnd);
			if (line.length > availableWidth && line[0] !== " " && / [^ \t]/.test(line)) shouldFold = true;
			if (nextLineBreak === -1) break;
			position = nextLineBreak + 1;
		}
		if (shouldFold) layout.style = SCALAR_STYLE.FOLDED_BLOCK;
		else if (multiline) layout.style = SCALAR_STYLE.LITERAL_BLOCK;
	}
	function quoteInvalidPlain(layout) {
		if (layout.style === SCALAR_STYLE.PLAIN && !hasBit(layout.allowedStylesMask, SCALAR_STYLE.PLAIN)) layout.style = _preferredQuotedStyle(layout);
	}
	function fallbackToDoubleQuoted(layout) {
		if (!hasBit(layout.allowedStylesMask, layout.style)) layout.style = SCALAR_STYLE.DOUBLE_QUOTED;
	}
	({
		scalarStyleRules: Object.keys(DEFAULT_SCALAR_STYLE_RULES).map((name) => Reflect.get(DEFAULT_SCALAR_STYLE_RULES, name))});

	function getDefaultExportFromCjs (x) {
		return x && x.__esModule && Object.prototype.hasOwnProperty.call(x, 'default') ? x['default'] : x;
	}

	function getAugmentedNamespace(n) {
	  if (Object.prototype.hasOwnProperty.call(n, '__esModule')) return n;
	  var f = n.default;
		if (typeof f == "function") {
			var a = function a () {
				var isInstance = false;
	      try {
	        isInstance = this instanceof a;
	      } catch (e) {}
				if (isInstance) {
	        return Reflect.construct(f, arguments, this.constructor);
				}
				return f.apply(this, arguments);
			};
			a.prototype = f.prototype;
	  } else a = {};
	  Object.defineProperty(a, '__esModule', {value: true});
		Object.keys(n).forEach(function (k) {
			var d = Object.getOwnPropertyDescriptor(n, k);
			Object.defineProperty(a, k, d.get ? d : {
				enumerable: true,
				get: function () {
					return n[k];
				}
			});
		});
		return a;
	}

	// Adapted from https://github.com/mathiasbynens/he/blob/36afe179392226cf1b6ccdb16ebbb7a5a844d93a/src/he.js#L106-L134
	const decodeMap = new Map([
	    [0, 65_533],
	    // C1 Unicode control character reference replacements
	    [128, 8364],
	    [130, 8218],
	    [131, 402],
	    [132, 8222],
	    [133, 8230],
	    [134, 8224],
	    [135, 8225],
	    [136, 710],
	    [137, 8240],
	    [138, 352],
	    [139, 8249],
	    [140, 338],
	    [142, 381],
	    [145, 8216],
	    [146, 8217],
	    [147, 8220],
	    [148, 8221],
	    [149, 8226],
	    [150, 8211],
	    [151, 8212],
	    [152, 732],
	    [153, 8482],
	    [154, 353],
	    [155, 8250],
	    [156, 339],
	    [158, 382],
	    [159, 376],
	]);
	/**
	 * Replace the given code point with a replacement character if it is a
	 * surrogate or is outside the valid range. Otherwise return the code
	 * point unchanged.
	 * @param codePoint Unicode code point to convert.
	 */
	function replaceCodePoint(codePoint) {
	    if ((codePoint >= 0xd8_00 && codePoint <= 0xdf_ff) ||
	        codePoint > 0x10_ff_ff) {
	        return 0xff_fd;
	    }
	    return decodeMap.get(codePoint) ?? codePoint;
	}

	/**
	 * Shared base64 decode helper for generated decode data.
	 * Assumes global atob is available.
	 * @param input Input string to encode or decode.
	 */
	function decodeBase64(input) {
	    const binary = atob(input);
	    const evenLength = binary.length & -2; // Round down to even length
	    const out = new Uint16Array(evenLength / 2);
	    for (let index = 0, outIndex = 0; index < evenLength; index += 2) {
	        const lo = binary.charCodeAt(index);
	        const hi = binary.charCodeAt(index + 1);
	        out[outIndex++] = lo | (hi << 8);
	    }
	    return out;
	}

	// Generated using scripts/write-decode-map.ts
	/** Packed HTML decode trie data. */
	const htmlDecodeTree = /* #__PURE__ */ decodeBase64("QR08ALkAAgH6AYsDNQR2BO0EPgXZBQEGLAbdBxMISQrvCmQLfQurDKQNLw4fD4YPpA+6D/IPAAAAAAAAAAAAAAAAKhBMEY8TmxUWF2EYLBkxGuAa3RsJHDscWR8YIC8jSCSIJcMl6ie3Ku8rEC0CLjoupS7kLgAIRU1hYmNmZ2xtbm9wcnN0dVQAWgBeAGUAaQBzAHcAfgCBAIQAhwCSAJoAoACsALMAbABpAGcAO4DGAMZAUAA7gCYAJkBjAHUAdABlADuAwQDBQHIiZXZlAAJhAAFpeW0AcgByAGMAO4DCAMJAEGRyAADgNdgE3XIAYQB2AGUAO4DAAMBA8CFoYZFj4SFjcgBhZAAAoFMqAAFncIsAjgBvAG4ABGFmAADgNdg43fAlbHlGdW5jdGlvbgCgYSBpAG4AZwA7gMUAxUAAAWNzpACoAHIAAOA12Jzc6SFnbgCgVCJpAGwAZABlADuAwwDDQG0AbAA7gMQAxEAABGFjZWZvcnN1xQDYANoA7QDxAPYA+QD8AAABY3LJAM8AayNzbGFzaAAAoBYidgHTANUAAKDnKmUAZAAAoAYjeQARZIABY3J0AOAA5QDrAGEidXNlAACgNSLuI291bGxpcwCgLCFhAJJjcgAA4DXYBd1wAGYAAOA12Dnd5SF2ZdhiYwDyAOoAbSJwZXEAAKBOIgAHSE9hY2RlZmhpbG9yc3UXARoBHwE6AVIBVQFiAWQBZgGCAakB6QHtAfIBYwB5ACdkUABZADuAqQCpQIABY3B5ACUBKAE1AfUhdGUGYWmg0iJ0KGFsRGlmZmVyZW50aWFsRAAAoEUhbCJleXMAAKAtIQACYWVpb0EBRAFKAU0B8iFvbgxhZABpAGwAO4DHAMdAcgBjAAhhbiJpbnQAAKAwIm8AdAAKYQABZG5ZAV0BaSJsbGEAuGB0I2VyRG90ALdg8gA5AWkAp2NyImNsZQAAAkRNUFRwAXQBeQF9AW8AdAAAoJkiaSJudXMAAKCWIuwhdXMAoJUiaSJtZXMAAKCXIm8AAAFjc4cBlAFrKndpc2VDb250b3VySW50ZWdyYWwAAKAyImUjQ3VybHkAAAFEUZwBpAFvJXVibGVRdW90ZQAAoB0gdSJvdGUAAKAZIAACbG5wdbABtgHNAdgBbwBuAGWgNyIAoHQqgAFnaXQAvAHBAcUB8iJ1ZW50AKBhIm4AdAAAoC8i7yV1ckludGVncmFsAKAuIgABZnLRAdMBAKACIe8iZHVjdACgECJuLnRlckNsb2Nrd2lzZUNvbnRvdXJJbnRlZ3JhbAAAoDMi7yFzcwCgLypjAHIAAOA12J7ccABDoNMiYQBwAACgTSKABURKU1phY2VmaW9zAAsCEgIVAhgCGwIsAjQCOQI9AnMCfwNvoEUh9CJyYWhkAKARKWMAeQACZGMAeQAFZGMAeQAPZIABZ3JzACECJQIoAuchZXIAoCEgcgAAoKEhaAB2AACg5CoAAWF5MAIzAvIhb24OYRRkbAB0oAciYQCUY3IAAOA12AfdAAFhZkECawIAAWNtRQJnAvIjaXRpY2FsAAJBREdUUAJUAl8CYwJjInV0ZQC0YG8AdAFZAloC2WJiJGxlQWN1dGUA3WJyImF2ZQBgYGkibGRlANxi7yFuZACgxCJmJWVyZW50aWFsRAAAoEYhcAR9AgAAAAAAAIECjgIAABoDZgAA4DXYO91EoagAhQKJAm8AdAAAoNwgcSJ1YWwAAKBQIuIhbGUAA0NETFJVVpkCqAK1Au8C/wIRA28AbgB0AG8AdQByAEkAbgB0AGUAZwByAGEA7ADEAW8AdAKvAgAAAACwAqhgbiNBcnJvdwAAoNMhAAFlb7kC0AJmAHQAgAFBUlQAwQLGAs0CciJyb3cAAKDQIekkZ2h0QXJyb3cAoNQhZQDlACsCbgBnAAABTFLWAugC5SFmdAABQVLcAuECciJyb3cAAKD4J+kkZ2h0QXJyb3cAoPon6SRnaHRBcnJvdwCg+SdpImdodAAAAUFU9gL7AnIicm93AACg0iFlAGUAAKCoInAAQQIGAwAAAAALA3Iicm93AACg0SFvJHduQXJyb3cAAKDVIWUlcnRpY2FsQmFyAACgJSJuAAADQUJMUlRhJAM2AzoDWgNxA3oDciJyb3cAAKGTIUJVLAMwA2EAcgAAoBMpcCNBcnJvdwAAoPUhciJldmUAEWPlIWZ00gJDAwAASwMAAFIDaSVnaHRWZWN0b3IAAKBQKWUkZVZlY3RvcgAAoF4p5SJjdG9yQqC9IWEAcgAAoFYpaSJnaHQA1AFiAwAAaQNlJGVWZWN0b3IAAKBfKeUiY3RvckKgwSFhAHIAAKBXKWUAZQBBoKQiciJyb3cAAKCnIXIAcgBvAPcAtAIAAWN0gwOHA3IAAOA12J/c8iFvaxBhAAhOVGFjZGZnbG1vcHFzdHV4owOlA6kDsAO/A8IDxgPNA9ID8gP9AwEEFAQeBCAEJQRHAEphSAA7gNAA0EBjAHUAdABlADuAyQDJQIABYWl5ALYDuQO+A/Ihb24aYXIAYwA7gMoAykAtZG8AdAAWYXIAAOA12AjdcgBhAHYAZQA7gMgAyEDlIm1lbnQAoAgiAAFhcNYD2QNjAHIAEmF0AHkAUwLhAwAAAADpA20lYWxsU3F1YXJlAACg+yVlJ3J5U21hbGxTcXVhcmUAAKCrJQABZ3D2A/kDbwBuABhhZgAA4DXYPN3zImlsb26VY3UAAAFhaQYEDgRsAFSgdSppImxkZQAAoEIi7CNpYnJpdW0AoMwhAAFjaRgEGwRyAACgMCFtAACgcyphAJdjbQBsADuAywDLQAABaXApBC0E8yF0cwCgAyLvJG5lbnRpYWxFAKBHIYACY2Zpb3MAPQQ/BEMEXQRyBHkAJGRyAADgNdgJ3WwibGVkAFMCTAQAAAAAVARtJWFsbFNxdWFyZQAAoPwlZSdyeVNtYWxsU3F1YXJlAACgqiVwA2UEAABpBAAAAABtBGYAAOA12D3dwSFsbACgACLyI2llcnRyZgCgMSFjAPIAcQQABkpUYWJjZGZnb3JzdIgEiwSOBJMElwSkBKcEqwStBLIE5QTqBGMAeQADZDuAPgA+QO0hbWFkoJMD3GNyImV2ZQAeYYABZWl5AJ0EoASjBOQhaWwiYXIAYwAcYRNkbwB0ACBhcgAA4DXYCt0AoNkicABmAADgNdg+3eUiYXRlcgADRUZHTFNUvwTIBM8E1QTZBOAEcSJ1YWwATKBlIuUhc3MAoNsidSRsbEVxdWFsAACgZyJyI2VhdGVyAACgoirlIXNzAKB3IuwkYW50RXF1YWwAoH4qaSJsZGUAAKBzImMAcgAA4DXYotwAoGsiAARBYWNmaW9zdfkE/QQFBQgFCwUTBSIFKwVSIkRjeQAqZAABY3QBBQQFZQBrAMdiXmDpIXJjJGFyAACgDCFsJWJlcnRTcGFjZQAAoAsh8AEYBQAAGwVmAACgDSHpJXpvbnRhbExpbmUAoAAlAAFjdCYFKAXyABIF8iFvayZhbQBwAEQBMQU5BW8AdwBuAEgAdQBtAPAAAAFxInVhbAAAoE8iAAdFSk9hY2RmZ21ub3N0dVMFVgVZBVwFYwVtBXAFcwV6BZAFtgXFBckFzQVjAHkAFWTsIWlnMmFjAHkAAWRjAHUAdABlADuAzQDNQAABaXlnBWwFcgBjADuAzgDOQBhkbwB0ADBhcgAAoBEhcgBhAHYAZQA7gMwAzEAAoREhYXB/BYsFAAFjZ4MFhQVyACphaSNuYXJ5SQAAoEghbABpAGUA8wD6AvQBlQUAAKUFZaAsIgABZ3KaBZ4F8iFhbACgKyLzI2VjdGlvbgCgwiJpI3NpYmxlAAABQ1SsBbEFbyJtbWEAAKBjIGkibWVzAACgYiCAAWdwdAC8Bb8FwwVvAG4ALmFmAADgNdhA3WEAmWNjAHIAAKAQIWkibGRlAChh6wHSBQAA1QVjAHkABmRsADuAzwDPQIACY2Zvc3UA4QXpBe0F8gX9BQABaXnlBegFcgBjADRhGWRyAADgNdgN3XAAZgAA4DXYQd3jAfcFAAD7BXIAAOA12KXc8iFjeQhk6yFjeQRkgANISmFjZm9zAAwGDwYSBhUGHQYhBiYGYwB5ACVkYwB5AAxk8CFwYZpjAAFleRkGHAbkIWlsNmEaZHIAAOA12A7dcABmAADgNdhC3WMAcgAA4DXYptyABUpUYWNlZmxtb3N0AD0GQAZDBl4GawZkB2gHcAd0B80H2gdjAHkACWQ7gDwAPECAAmNtbnByAEwGTwZSBlUGWwb1IXRlOWHiIWRhm2NnAACg6ifsI2FjZXRyZgCgEiFyAACgniGAAWFleQBkBmcGagbyIW9uPWHkIWlsO2EbZAABZnNvBjQHdAAABUFDREZSVFVWYXKABp4GpAbGBssG3AYDByEHwQIqBwABbnKEBowGZyVsZUJyYWNrZXQAAKDoJ/Ihb3cAoZAhQlKTBpcGYQByAACg5CHpJGdodEFycm93AKDGIWUjaWxpbmcAAKAII28A9QGqBgAAsgZiJWxlQnJhY2tldAAAoOYnbgDUAbcGAAC+BmUkZVZlY3RvcgAAoGEp5SJjdG9yQqDDIWEAcgAAoFkpbCJvb3IAAKAKI2kiZ2h0AAABQVbSBtcGciJyb3cAAKCUIeUiY3RvcgCgTikAAWVy4AbwBmUAAKGjIkFW5gbrBnIicm93AACgpCHlImN0b3IAoFopaSNhbmdsZQBCorIi+wYAAAAA/wZhAHIAAKDPKXEidWFsAACgtCJwAIABRFRWAAoHEQcYB+8kd25WZWN0b3IAoFEpZSRlVmVjdG9yAACgYCnlImN0b3JCoL8hYQByAACgWCnlImN0b3JCoLwhYQByAACgUilpAGcAaAB0AGEAcgByAG8A9wDMAnMAAANFRkdMU1Q/B0cHTgdUB1gHXwfxJXVhbEdyZWF0ZXIAoNoidSRsbEVxdWFsAACgZiJyI2VhdGVyAACgdiLlIXNzAKChKuwkYW50RXF1YWwAoH0qaSJsZGUAAKByInIAAOA12A/dZaDYIuYjdGFycm93AKDaIWkiZG90AD9hgAFucHcAege1B7kHZwAAAkxSbHKCB5QHmwerB+UhZnQAAUFSiAeNB3Iicm93AACg9SfpJGdodEFycm93AKD3J+kkZ2h0QXJyb3cAoPYn5SFmdAABYXLcAqEHaQBnAGgAdABhAHIAcgBvAPcA5wJpAGcAaAB0AGEAcgByAG8A9wDuAmYAAOA12EPdZQByAAABTFK/B8YHZSRmdEFycm93AACgmSHpJGdodEFycm93AKCYIYABY2h0ANMH1QfXB/IAWgYAoLAh8iFva0FhAKBqIgAEYWNlZmlvc3XpB+wH7gf/BwMICQgOCBEIcAAAoAUpeQAcZAABZGzyB/kHaSR1bVNwYWNlAACgXyBsI2ludHJmAACgMyFyAADgNdgQ3e4jdXNQbHVzAKATInAAZgAA4DXYRN1jAPIA/gecY4AESmFjZWZvc3R1ACEIJAgoCDUIgQiFCDsKQApHCmMAeQAKZGMidXRlAENhgAFhZXkALggxCDQI8iFvbkdh5CFpbEVhHWSAAWdzdwA7CGEIfQjhInRpdmWAAU1UVgBECEwIWQhlJWRpdW1TcGFjZQAAoAsgaABpAAABY25SCFMIawBTAHAAYQBjAOUASwhlAHIAeQBUAGgAaQDuAFQI9CFlZAABR0xnCHUIcgBlAGEAdABlAHIARwByAGUAYQB0AGUA8gDrBGUAcwBzAEwAZQBzAPMA2wdMImluZQAKYHIAAOA12BHdAAJCbnB0jAiRCJkInAhyImVhawAAoGAgwiZyZWFraW5nU3BhY2WgYGYAAKAVIUOq7CqzCMIIzQgAAOcIGwkAAAAAAAAtCQAAbwkAAIcJAACdCcAJGQoAADQKAAFvdbYIvAjuI2dydWVudACgYiJwIkNhcAAAoG0ibyh1YmxlVmVydGljYWxCYXIAAKAmIoABbHF4ANII1wjhCOUibWVudACgCSL1IWFsVKBgImkibGRlAADgQiI4A2kic3RzAACgBCJyI2VhdGVyAACjbyJFRkdMU1T1CPoIAgkJCQ0JFQlxInVhbAAAoHEidSRsbEVxdWFsAADgZyI4A3IjZWF0ZXIAAOBrIjgD5SFzcwCgeSLsJGFudEVxdWFsAOB+KjgDaSJsZGUAAKB1IvUhbXBEASAJJwnvI3duSHVtcADgTiI4A3EidWFsAADgTyI4A2UAAAFmczEJRgn0JFRyaWFuZ2xlQqLqIj0JAAAAAEIJYQByAADgzyk4A3EidWFsAACg7CJzAICibiJFR0xTVABRCVYJXAlhCWkJcSJ1YWwAAKBwInIjZWF0ZXIAAKB4IuUhc3MA4GoiOAPsJGFudEVxdWFsAOB9KjgDaSJsZGUAAKB0IuUic3RlZAABR0x1CX8J8iZlYXRlckdyZWF0ZXIA4KIqOAPlI3NzTGVzcwDgoSo4A/IjZWNlZGVzAKGAIkVTjwmVCXEidWFsAADgryo4A+wkYW50RXF1YWwAoOAiAAFlaaAJqQl2JmVyc2VFbGVtZW50AACgDCLnJWh0VHJpYW5nbGVCousitgkAAAAAuwlhAHIAAODQKTgDcSJ1YWwAAKDtIgABcXXDCeAJdSNhcmVTdQAAAWJwywnVCfMhZXRF4I8iOANxInVhbAAAoOIi5SJyc2V0ReCQIjgDcSJ1YWwAAKDjIoABYmNwAOYJ8AkNCvMhZXRF4IIi0iBxInVhbAAAoIgi4yJlZWRzgKGBIkVTVAD6CQAKBwpxInVhbAAA4LAqOAPsJGFudEVxdWFsAKDhImkibGRlAADgfyI4A+UicnNldEXggyLSIHEidWFsAACgiSJpImxkZQCAoUEiRUZUACIKJwouCnEidWFsAACgRCJ1JGxsRXF1YWwAAKBHImkibGRlAACgSSJlJXJ0aWNhbEJhcgAAoCQiYwByAADgNdip3GkAbABkAGUAO4DRANFAnWMAB0VhY2RmZ21vcHJzdHV2XgphCmgKcgp2CnoKgQqRCpYKqwqtCrsKyArNCuwhaWdSYWMAdQB0AGUAO4DTANNAAAFpeWwKcQpyAGMAO4DUANRAHmRiImxhYwBQYXIAAOA12BLdcgBhAHYAZQA7gNIA0kCAAWFlaQCHCooKjQpjAHIATGFnAGEAqWNjInJvbgCfY3AAZgAA4DXYRt3lI25DdXJseQABRFGeCqYKbyV1YmxlUXVvdGUAAKAcIHUib3RlAACgGCAAoFQqAAFjbLEKtQpyAADgNdiq3GEAcwBoADuA2ADYQGkAbAHACsUKZABlADuA1QDVQGUAcwAAoDcqbQBsADuA1gDWQGUAcgAAAUJQ0wrmCgABYXLXCtoKcgAAoD4gYQBjAAABZWvgCuIKAKDeI2UAdAAAoLQjYSVyZW50aGVzaXMAAKDcI4AEYWNmaGlsb3JzAP0KAwsFCwkLCwsMCxELIwtaC3IjdGlhbEQAAKACInkAH2RyAADgNdgT3WkApmOgY/Ujc01pbnVzsWAAAWlwFQsgC24AYwBhAHIAZQBwAGwAYQBuAOUACgVmAACgGSGAobsqZWlvACoLRQtJC+MiZWRlc4CheiJFU1QANAs5C0ALcSJ1YWwAAKCvKuwkYW50RXF1YWwAoHwiaSJsZGUAAKB+Im0AZQAAoDMgAAFkcE0LUQv1IWN0AKAPIm8jcnRpb24AYaA3ImwAAKAdIgABY2leC2ILcgAA4DXYq9yoYwACVWZvc2oLbwtzC3cLTwBUADuAIgAiQHIAAOA12BTdcABmAACgGiFjAHIAAOA12KzcAAZCRWFjZWZoaW9yc3WPC5MLlwupC7YL2AvbC90LhQyTDJoMowzhIXJyAKAQKUcAO4CuAK5AgAFjbnIAnQugC6ML9SF0ZVRhZwAAoOsncgB0oKAhbAAAoBYpgAFhZXkArwuyC7UL8iFvblhh5CFpbFZhIGR2oBwhZSJyc2UAAAFFVb8LzwsAAWxxwwvIC+UibWVudACgCyL1JGlsaWJyaXVtAKDLIXAmRXF1aWxpYnJpdW0AAKBvKXIAAKAcIW8AoWPnIWh0AARBQ0RGVFVWYewLCgwQDDIMNwxeDHwM9gIAAW5y8Av4C2clbGVCcmFja2V0AACg6SfyIW93AKGSIUJM/wsDDGEAcgAAoOUhZSRmdEFycm93AACgxCFlI2lsaW5nAACgCSNvAPUBFgwAAB4MYiVsZUJyYWNrZXQAAKDnJ24A1AEjDAAAKgxlJGVWZWN0b3IAAKBdKeUiY3RvckKgwiFhAHIAAKBVKWwib29yAACgCyMAAWVyOwxLDGUAAKGiIkFWQQxGDHIicm93AACgpiHlImN0b3IAoFspaSNhbmdsZQBCorMiVgwAAAAAWgxhAHIAAKDQKXEidWFsAACgtSJwAIABRFRWAGUMbAxzDO8kd25WZWN0b3IAoE8pZSRlVmVjdG9yAACgXCnlImN0b3JCoL4hYQByAACgVCnlImN0b3JCoMAhYQByAACgUykAAXB1iQyMDGYAAKAdIe4kZEltcGxpZXMAoHAp6SRnaHRhcnJvdwCg2yEAAWNongyhDHIAAKAbIQCgsSHsJGVEZWxheWVkAKD0KYAGSE9hY2ZoaW1vcXN0dQC/DMgMzAzQDOIM5gwKDQ0NFA0ZDU8NVA1YDQABQ2PDDMYMyCFjeSlkeQAoZEYiVGN5ACxkYyJ1dGUAWmEAorwqYWVpedgM2wzeDOEM8iFvbmBh5CFpbF5hcgBjAFxhIWRyAADgNdgW3e8hcnQAAkRMUlXvDPYM/QwEDW8kd25BcnJvdwAAoJMhZSRmdEFycm93AACgkCHpJGdodEFycm93AKCSIXAjQXJyb3cAAKCRIechbWGjY+EkbGxDaXJjbGUAoBgicABmAADgNdhK3XICHw0AAAAAIg10AACgGiLhIXJlgKGhJUlTVQAqDTINSg3uJXRlcnNlY3Rpb24AoJMidQAAAWJwNw1ADfMhZXRFoI8icSJ1YWwAAKCRIuUicnNldEWgkCJxInVhbAAAoJIibiJpb24AAKCUImMAcgAA4DXYrtxhAHIAAKDGIgACYmNtcF8Nag2ODZANc6DQImUAdABFoNAicSJ1YWwAAKCGIgABY2huDYkNZSJlZHMAgKF7IkVTVAB4DX0NhA1xInVhbAAAoLAq7CRhbnRFcXVhbACgfSJpImxkZQAAoH8iVABoAGEA9ADHCwCgESIAodEiZXOVDZ8NciJzZXQARaCDInEidWFsAACghyJlAHQAAKDRIoAFSFJTYWNmaGlvcnMAtQ27Db8NyA3ODdsN3w3+DRgOHQ4jDk8AUgBOADuA3gDeQMEhREUAoCIhAAFIY8MNxg1jAHkAC2R5ACZkAAFidcwNzQ0JYKRjgAFhZXkA1A3XDdoN8iFvbmRh5CFpbGJhImRyAADgNdgX3QABZWnjDe4N8gHoDQAA7Q3lImZvcmUAoDQiYQCYYwABY27yDfkNayNTcGFjZQAA4F8gCiDTInBhY2UAoAkg7CFkZYChPCJFRlQABw4MDhMOcSJ1YWwAAKBDInUkbGxFcXVhbAAAoEUiaSJsZGUAAKBIInAAZgAA4DXYS93pI3BsZURvdACg2yAAAWN0Jw4rDnIAAOA12K/c8iFva2Zh4QpFDlYOYA5qDgAAbg5yDgAAAAAAAAAAAAB5DnwOqA6zDgAADg8RDxYPGg8AAWNySA5ODnUAdABlADuA2gDaQHIAb6CfIeMhaXIAoEkpcgDjAVsOAABdDnkADmR2AGUAbGEAAWl5Yw5oDnIAYwA7gNsA20AjZGIibGFjAHBhcgAA4DXYGN1yAGEAdgBlADuA2QDZQOEhY3JqYQABZGl/Dp8OZQByAAABQlCFDpcOAAFhcokOiw5yAF9gYQBjAAABZWuRDpMOAKDfI2UAdAAAoLUjYSVyZW50aGVzaXMAAKDdI28AbgBQoMMi7CF1cwCgjiIAAWdwqw6uDm8AbgByYWYAAOA12EzdAARBREVUYWRwc78O0g7ZDuEOBQPqDvMOBw9yInJvdwDCoZEhyA4AAMwOYQByAACgEilvJHduQXJyb3cAAKDFIW8kd25BcnJvdwAAoJUhcSV1aWxpYnJpdW0AAKBuKWUAZQBBoKUiciJyb3cAAKClIW8AdwBuAGEAcgByAG8A9wAQA2UAcgAAAUxS+Q4AD2UkZnRBcnJvdwAAoJYh6SRnaHRBcnJvdwCglyFpAGyg0gNvAG4ApWPpIW5nbmFjAHIAAOA12LDcaSJsZGUAaGFtAGwAO4DcANxAgAREYmNkZWZvc3YALQ8xDzUPNw89D3IPdg97D4AP4SFzaACgqyJhAHIAAKDrKnkAEmThIXNobKCpIgCg5ioAAWVyQQ9DDwCgwSKAAWJ0eQBJD00Paw9hAHIAAKAWIGmgFiDjIWFsAAJCTFNUWA9cD18PZg9hAHIAAKAjIukhbmV8YGUkcGFyYXRvcgAAoFgnaSJsZGUAAKBAItQkaGluU3BhY2UAoAogcgAA4DXYGd1wAGYAAOA12E3dYwByAADgNdix3GQiYXNoAACgqiKAAmNlZm9zAI4PkQ+VD5kPng/pIXJjdGHkIWdlAKDAInIAAOA12BrdcABmAADgNdhO3WMAcgAA4DXYstwAAmZpb3OqD64Prw+0D3IAAOA12BvdnmNwAGYAAOA12E/dYwByAADgNdiz3IAEQUlVYWNmb3N1AMgPyw/OD9EP2A/gD+QP6Q/uD2MAeQAvZGMAeQAHZGMAeQAuZGMAdQB0AGUAO4DdAN1AAAFpedwP3w9yAGMAdmErZHIAAOA12BzdcABmAADgNdhQ3WMAcgAA4DXYtNxtAGwAeGEABEhhY2RlZm9z/g8BEAUQDRAQEB0QIBAkEGMAeQAWZGMidXRlAHlhAAFheQkQDBDyIW9ufWEXZG8AdAB7YfIBFRAAABwQbwBXAGkAZAB0AOgAVAhhAJZjcgAAoCghcABmAACgJCFjAHIAAOA12LXc4QtCEEkQTRAAAGcQbRByEAAAAAAAAAAAeRCKEJcQ8hD9EAAAGxEhETIROREAAD4RYwB1AHQAZQA7gOEA4UByImV2ZQADYYCiPiJFZGl1eQBWEFkQWxBgEGUQAOA+IjMDAKA/InIAYwA7gOIA4kB0AGUAO4C0ALRAMGRsAGkAZwA7gOYA5kByoGEgAOA12B7dcgBhAHYAZQA7gOAA4EAAAWVwfBCGEAABZnCAEIQQ8yF5bQCgNSHoAIMQaABhALFjAAFhcI0QWwAAAWNskRCTEHIAAWFnAACgPypkApwQAAAAALEQAKInImFkc3ajEKcQqRCuEG4AZAAAoFUqAKBcKmwib3BlAACgWCoAoFoqAKMgImVsbXJzersQvRDAEN0Q5RDtEACgpCllAACgICJzAGQAYaAhImEEzhDQENIQ1BDWENgQ2hDcEACgqCkAoKkpAKCqKQCgqykAoKwpAKCtKQCgrikAoK8pdAB2oB8iYgBkoL4iAKCdKQABcHTpEOwQaAAAoCIixWDhIXJyAKB8IwABZ3D1EPgQbwBuAAVhZgAA4DXYUt0Ao0giRWFlaW9wBxEJEQ0RDxESERQRAKBwKuMhaXIAoG8qAKBKImQAAKBLInMAJ2DyIW94ZaBIIvEADhFpAG4AZwA7gOUA5UCAAWN0eQAmESoRKxFyAADgNdi23CpgbQBwAGWgSCLxAPgBaQBsAGQAZQA7gOMA40BtAGwAO4DkAORAAAFjaUERRxFvAG4AaQBuAPQA6AFuAHQAAKARKgAITmFiY2RlZmlrbG5vcHJzdWQRaBGXEZ8RpxGrEdIR1hErEjASexKKEn0RThNbE3oTbwB0AACg7SoAAWNybBGJEWsAAAJjZXBzdBF4EX0RghHvIW5nAKBMInAjc2lsb24A9mNyImltZQAAoDUgaQBtAGWgPSJxAACgzSJ2AY0RkRFlAGUAAKC9ImUAZABnoAUjZQAAoAUjcgBrAHSgtSPiIXJrAKC2IwABb3mjEaYRbgDnAHcRMWTxIXVvAKAeIIACY21wcnQAtBG5Eb4RwRHFEeEhdXPloDUi5ABwInR5dgAAoLApcwDpAH0RbgBvAPUA6gCAAWFodwDLEcwRzhGyYwCgNiHlIWVuAKBsInIAAOA12B/dZwCAA2Nvc3R1dncA4xHyEQUSEhIhEiYSKRKAAWFpdQDpEesR7xHwAKMFcgBjAACg7yVwAACgwyKAAWRwdAD4EfwRABJvAHQAAKAAKuwhdXMAoAEqaSJtZXMAAKACKnECCxIAAAAADxLjIXVwAKAGKmEAcgAAoAUm8iNpYW5nbGUAAWR1GhIeEu8hd24AoL0lcAAAoLMlcCJsdXMAAKAEKmUA5QBCD+UAkg9hInJvdwAAoA0pgAFha28ANhJoEncSAAFjbjoSZRJrAIABbHN0AEESRxJNEm8jemVuZ2UAAKDrKXEAdQBhAHIA5QBcBPIjaWFuZ2xlgKG0JWRscgBYElwSYBLvIXduAKC+JeUhZnQAoMIlaSJnaHQAAKC4JWsAAKAjJLEBbRIAAHUSsgFxEgAAcxIAoJIlAKCRJTQAAKCTJWMAawAAoIglAAFlb38ShxJx4D0A5SD1IWl2AOBhIuUgdAAAoBAjAAJwdHd4kRKVEpsSnxJmAADgNdhT3XSgpSJvAG0AAKClIvQhaWUAoMgiAAZESFVWYmRobXB0dXayEsES0RLgEvcS+xIKExoTHxMjEygTNxMAAkxSbHK5ErsSvRK/EgCgVyUAoFQlAKBWJQCgUyUAolAlRFVkdckSyxLNEs8SAKBmJQCgaSUAoGQlAKBnJQACTFJsctgS2hLcEt4SAKBdJQCgWiUAoFwlAKBZJQCjUSVITFJobHLrEu0S7xLxEvMS9RIAoGwlAKBjJQCgYCUAoGslAKBiJQCgXyVvAHgAAKDJKQACTFJscgITBBMGEwgTAKBVJQCgUiUAoBAlAKAMJQCiACVEVWR1EhMUExYTGBMAoGUlAKBoJQCgLCUAoDQlaSJudXMAAKCfIuwhdXMAoJ4iaSJtZXMAAKCgIgACTFJsci8TMRMzEzUTAKBbJQCgWCUAoBglAKAUJQCjAiVITFJobHJCE0QTRhNIE0oTTBMAoGolAKBhJQCgXiUAoDwlAKAkJQCgHCUAAWV2UhNVE3YA5QD5AGIAYQByADuApgCmQAACY2Vpb2ITZhNqE24TcgAA4DXYt9xtAGkAAKBPIG0A5aA9IogRbAAAoVwAYmh0E3YTAKDFKfMhdWIAoMgnbAF+E4QTbABloCIgdAAAoCIgcAAAoU4iRWWJE4sTAKCuKvGgTyI8BeEMqRMAAN8TABQDFB8UAAAjFDQUAAAAAIUUAAAAAI0UAAAAANcU4xT3FPsUAACIFQAAlhWAAWNwcgCuE7ET1RP1IXRlB2GAoikiYWJjZHMAuxO/E8QTzhPSE24AZAAAoEQqciJjdXAAAKBJKgABYXXIE8sTcAAAoEsqcAAAoEcqbwB0AACgQCoA4CkiAP4AAWVv2RPcE3QAAKBBIO4ABAUAAmFlaXXlE+8T9RP4E/AB6hMAAO0TcwAAoE0qbwBuAA1hZABpAGwAO4DnAOdAcgBjAAlhcABzAHOgTCptAACgUCpvAHQAC2GAAWRtbgAIFA0UEhRpAGwAO4C4ALhAcCJ0eXYAAKCyKXQAAIGiADtlGBQZFKJAcgBkAG8A9ABiAXIAAOA12CDdgAFjZWkAKBQqFDIUeQBHZGMAawBtoBMn4SFyawCgEyfHY3IAAKPLJUVjZWZtcz8UQRRHFHcUfBSAFACgwykAocYCZWxGFEkUcQAAoFciZQBhAlAUAAAAAGAUciJyb3cAAAFsclYUWhTlIWZ0AKC6IWkiZ2h0AACguyGAAlJTYWNkAGgUaRRrFG8UcxSuYACgyCRzAHQAAKCbIukhcmMAoJoi4SFzaACgnSJuImludAAAoBAqaQBkAACg7yrjIWlyAKDCKfUhYnN1oGMmaQB0AACgYybsApMUmhS2FAAAwxRvAG4AZaA6APGgVCKrAG0CnxQAAAAAoxRhAHSgLABAYAChASJmbKcUqRTuABMNZQAAAW14rhSyFOUhbnQAoAEiZQDzANIB5wG6FAAAwBRkoEUibwB0AACgbSpuAPQAzAGAAWZyeQDIFMsUzhQA4DXYVN1vAOQA1wEAgakAO3MeAdMUcgAAoBchAAFhb9oU3hRyAHIAAKC1IXMAcwAAoBcnAAFjdeYU6hRyAADgNdi43AABYnDuFPIUZaDPKgCg0SploNAqAKDSKuQhb3QAoO8igANkZWxwcnZ3AAYVEBUbFSEVRBVlFYQV4SFycgABbHIMFQ4VAKA4KQCgNSlwAhYVAAAAABkVcgAAoN4iYwAAoN8i4SFycnCgtiEAoD0pgKIqImJjZG9zACsVMBU6FT4VQRVyImNhcAAAoEgqAAFhdTQVNxVwAACgRipwAACgSipvAHQAAKCNInIAAKBFKgDgKiIA/gACYWxydksVURVuFXMVcgByAG2gtyEAoDwpeQCAAWV2dwBYFWUVaRVxAHACXxUAAAAAYxVyAGUA4wAXFXUA4wAZFWUAZQAAoM4iZSJkZ2UAAKDPImUAbgA7gKQApEBlI2Fycm93AAABbHJ7FX8V5SFmdACgtiFpImdodAAAoLchZQDkAG0VAAFjaYsVkRVvAG4AaQBuAPQAkwFuAHQAAKAxImwiY3R5AACgLSOACUFIYWJjZGVmaGlqbG9yc3R1d3oAuBW7Fb8V1RXgFegV+RUKFhUWHxZUFlcWZRbFFtsW7xb7FgUXChdyAPIAtAJhAHIAAKBlKQACZ2xyc8YVyhXOFdAV5yFlcgCgICDlIXRoAKA4IfIA9QxoAHagECAAoKMiawHZFd4VYSJyb3cAAKAPKWEA4wBfAgABYXnkFecV8iFvbg9hNGQAoUYhYW/tFfQVAAFnciEC8RVyAACgyiF0InNlcQAAoHcqgAFnbG0A/xUCFgUWO4CwALBAdABhALRjcCJ0eXYAAKCxKQABaXIOFhIW8yFodACgfykA4DXYId1hAHIAAAFschsWHRYAoMMhAKDCIYACYWVnc3YAKBauAjYWOhY+Fm0AAKHEIm9zLhY0Fm4AZABzoMQi9SFpdACgZiZhIm1tYQDdY2kAbgAAoPIiAKH3AGlvQxZRFmQAZQAAgfcAO29KFksW90BuI3RpbWVzAACgxyJuAPgAUBZjAHkAUmRjAG8CXhYAAAAAYhZyAG4AAKAeI28AcAAAoA0jgAJscHR1dwBuFnEWdRaSFp4W7CFhciRgZgAA4DXYVd0AotkCZW1wc30WhBaJFo0WcQBkoFAibwB0AACgUSJpIm51cwAAoDgi7CF1cwCgFCLxInVhcmUAoKEiYgBsAGUAYgBhAHIAdwBlAGQAZwDlANcAbgCAAWFkaAClFqoWtBZyAHIAbwD3APUMbwB3AG4AYQByAHIAbwB3APMA8xVhI3Jwb29uAAABbHK8FsAWZQBmAPQAHBZpAGcAaAD0AB4WYgHJFs8WawBhAHIAbwD3AJILbwLUFgAAAADYFnIAbgAAoB8jbwBwAACgDCOAAWNvdADhFukW7BYAAXJ55RboFgDgNdi53FVkbAAAoPYp8iFvaxFhAAFkcvMW9xZvAHQAAKDxImkA5qC/JVsSAAFhaP8WAhdyAPIANQNhAPIA1wvhIm5nbGUAoKYpAAFjaQ4XEBd5AF9k5yJyYXJyAKD/JwAJRGFjZGVmZ2xtbm9wcXJzdHV4MRc4F0YXWxcyBF4XaRd5F40XrBe0F78X2RcVGCEYLRg1GEAYAAFEbzUXgRZvAPQA+BUAAWNzPBdCF3UAdABlADuA6QDpQPQhZXIAoG4qAAJhaW95TRdQF1YXWhfyIW9uG2FyAGOgViI7gOoA6kDsIW9uAKBVIk1kbwB0ABdhAAFEcmIXZhdvAHQAAKBSIgDgNdgi3XKhmipuF3QXYQB2AGUAO4DoAOhAZKCWKm8AdAAAoJgqgKGZKmlscwCAF4UXhxfuInRlcnMAoOcjAKATIWSglSpvAHQAAKCXKoABYXBzAJMXlheiF2MAcgATYXQAeQBzogUinxcAAAAAoRdlAHQAAKAFInAAMaADIDMBqRerFwCgBCAAoAUgAAFnc7AXsRdLYXAAAKACIAABZ3C4F7sXbwBuABlhZgAA4DXYVt2AAWFscwDFF8sXzxdyAHOg1SJsAACg4yl1AHMAAKBxKmkAAKG1A2x21RfYF28AbgC1Y/VjAAJjc3V24BfoF/0XEBgAAWlv5BdWF3IAYwAAoFYiaQLuFwAAAADwF+0ADQThIW50AAFnbPUX+Rd0AHIAAKCWKuUhc3MAoJUqgAFhZWkAAxgGGAoYbABzAD1gcwB0AACgXyJ2AESgYSJEAACgeCrwImFyc2wAoOUpAAFEYRkYHRhvAHQAAKBTInIAcgAAoHEpgAFjZGkAJxgqGO0XcgAAoC8hbwD0AIwCAAFhaDEYMhi3YzuA8ADwQAABbXI5GD0YbAA7gOsA60BvAACgrCCAAWNpcABGGEgYSxhsACFgcwD0ACwEAAFlb08YVxhjAHQAYQB0AGkAbwDuABoEbgBlAG4AdABpAGEAbADlADME4Ql1GAAAgRgAAIMYiBgAAAAAoRilGAAAqhgAALsYvhjRGAAA1xgnGWwAbABpAG4AZwBkAG8AdABzAGUA8QBlF3kARGRtImFsZQAAoEAmgAFpbHIAjRiRGJ0Y7CFpZwCgA/tpApcYAAAAAJoYZwAAoAD7aQBnAACgBPsA4DXYI93sIWlnAKAB++whaWcA4GYAagCAAWFsdACvGLIYthh0AACgbSZpAGcAAKAC+24AcwAAoLElbwBmAJJh8AHCGAAAxhhmAADgNdhX3QABYWvJGMwYbADsAGsEdqDUIgCg2SphI3J0aW50AACgDSoAAWFv2hgiGQABY3PeGB8ZsQPnGP0YBRkSGRUZAAAdGbID7xjyGPQY9xj5GAAA+xg7gL0AvUAAoFMhO4C8ALxAAKBVIQCgWSEAoFshswEBGQAAAxkAoFQhAKBWIbQCCxkOGQAAAAAQGTuAvgC+QACgVyEAoFwhNQAAoFghtgEZGQAAGxkAoFohAKBdITgAAKBeIWwAAKBEIHcAbgAAoCIjYwByAADgNdi73IAIRWFiY2RlZmdpamxub3JzdHYARhlKGVoZXhlmGWkZkhmWGZkZnRmgGa0ZxhnLGc8Z4BkjGmygZyIAoIwqgAFjbXAAUBlTGVgZ9SF0ZfVhbQBhAOSgswM6FgCghipyImV2ZQAfYQABaXliGWUZcgBjAB1hM2RvAHQAIWGAoWUibHFzAMYEcBl6GfGhZSLOBAAAdhlsAGEAbgD0AN8EgKF+KmNkbACBGYQZjBljAACgqSpvAHQAb6CAKmyggioAoIQqZeDbIgD+cwAAoJQqcgAA4DXYJN3noGsirATtIWVsAKA3IWMAeQBTZIChdyJFYWoApxmpGasZAKCSKgCgpSoAoKQqAAJFYWVztBm2Gb0ZwhkAoGkicABwoIoq8iFveACgiipxoIgq8aCIKrUZaQBtAACg5yJwAGYAAOA12FjdYQB2AOUAYwIAAWNp0xnWGXIAAKAKIW0AAKFzImVs3BneGQCgjioAoJAqAIM+ADtjZGxxco0E6xn0GfgZ/BkBGgABY2nvGfEZAKCnKnIAAKB6Km8AdAAAoNci0CFhcgCglSl1ImVzdAAAoHwqgAJhZGVscwAKGvQZFhrVBCAa8AEPGgAAFBpwAHIAbwD4AFkZcgAAoHgpcQAAAWxxxAQbGmwAZQBzAPMASRlpAO0A5AQAAWVuJxouGnIjdG5lcXEAAOBpIgD+xQAsGgAFQWFiY2Vma29zeUAaQxpmGmoabRqDGocalhrCGtMacgDyAMwCAAJpbG1yShpOGlAaVBpyAHMA8ABxD2YAvWBpAGwA9AASBQABZHJYGlsaYwB5AEpkAKGUIWN3YBpkGmkAcgAAoEgpAKCtIWEAcgAAoA8h6SFyYyVhgAFhbHIAcxp7Gn8a8iF0c3WgZSZpAHQAAKBlJuwhaXAAoCYg4yFvbgCguSJyAADgNdgl3XMAAAFld4wakRphInJvdwAAoCUpYSJyb3cAAKAmKYACYW1vcHIAnxqjGqcauhq+GnIAcgAAoP8h9CFodACgOyJrAAABbHKsGrMaZSRmdGFycm93AACgqSHpJGdodGFycm93AKCqIWYAAOA12Fnd4iFhcgCgFSCAAWNsdADIGswa0BpyAADgNdi93GEAcwDoAGka8iFvaydhAAFicNca2xr1IWxsAKBDIOghZW4AoBAg4Qr2GgAA/RoAAAgbExsaGwAAIRs7GwAAAAA+G2IbmRuVG6sbAACyG80b0htjAHUAdABlADuA7QDtQAChYyBpeQEbBhtyAGMAO4DuAO5AOGQAAWN4CxsNG3kANWRjAGwAO4ChAKFAAAFmcssCFhsA4DXYJt1yAGEAdgBlADuA7ADsQIChSCFpbm8AJxsyGzYbAAFpbisbLxtuAHQAAKAMKnQAAKAtIuYhaW4AoNwpdABhAACgKSHsIWlnM2GAAWFvcABDG1sbXhuAAWNndABJG0sbWRtyACthgAFlbHAAcQVRG1UbaQBuAOUAyAVhAHIA9AByBWgAMWFmAACgtyJlAGQAtWEAoggiY2ZvdGkbbRt1G3kb4SFyZQCgBSFpAG4AdKAeImkAZQAAoN0pZABvAPQAWxsAoisiY2VscIEbhRuPG5QbYQBsAACguiIAAWdyiRuNG2UAcgDzACMQ4wCCG2EicmhrAACgFyryIW9kAKA8KgACY2dwdJ8boRukG6gbeQBRZG8AbgAvYWYAAOA12FrdYQC5Y3UAZQBzAHQAO4C/AL9AAAFjabUbuRtyAADgNdi+3G4AAKIIIkVkc3bCG8QbyBvQAwCg+SJvAHQAAKD1Inag9CIAoPMiaaBiIOwhZGUpYesB1hsAANkbYwB5AFZkbAA7gO8A70AAA2NmbW9zdeYb7hvyG/Ub+hsFHAABaXnqG+0bcgBjADVhOWRyAADgNdgn3eEhdGg3YnAAZgAA4DXYW93jAf8bAAADHHIAAOA12L/c8iFjeVhk6yFjeVRkAARhY2ZnaGpvcxUcGhwiHCYcKhwtHDAcNRzwIXBhdqC6A/BjAAFleR4cIRzkIWlsN2E6ZHIAAOA12CjdciJlZW4AOGFjAHkARWRjAHkAXGRwAGYAAOA12FzdYwByAADgNdjA3IALQUJFSGFiY2RlZmdoamxtbm9wcnN0dXYAXhxtHHEcdRx5HN8cBx0dHTwd3B3tHfEdAR4EHh0eLB5FHrwewx7hHgkfPR9LH4ABYXJ0AGQcZxxpHHIA8gBvB/IAxQLhIWlsAKAbKeEhcnIAoA4pZ6BmIgCgiyphAHIAAKBiKWMJjRwAAJAcAACVHAAAAAAAAAAAAACZHJwcAACmHKgcrRwAANIc9SF0ZTph7SJwdHl2AKC0KXIAYQDuAFoG4iFkYbtjZwAAoegnZGyhHKMcAKCRKeUAiwYAoIUqdQBvADuAqwCrQHIAgKOQIWJmaGxwc3QAuhy/HMIcxBzHHMoczhxmoOQhcwAAoB8pcwAAoB0p6wCyGnAAAKCrIWwAAKA5KWkAbQAAoHMpbAAAoKIhAKGrKmFl1hzaHGkAbAAAoBkpc6CtKgDgrSoA/oABYWJyAOUc6RztHHIAcgAAoAwpcgBrAACgcicAAWFr8Rz4HGMAAAFla/Yc9xx7YFtgAAFlc/wc/hwAoIspbAAAAWR1Ax0FHQCgjykAoI0pAAJhZXV5Dh0RHRodHB3yIW9uPmEAAWRpFR0YHWkAbAA8YewAowbiAPccO2QAAmNxcnMkHScdLB05HWEAAKA2KXUAbwDyoBwgqhEAAWR1MB00HeghYXIAoGcpcyJoYXIAAKBLKWgAAKCyIQCiZCJmZ3FzRB1FB5Qdnh10AIACYWhscnQATh1WHWUdbB2NHXIicm93AHSgkCFhAOkAzxxhI3Jwb29uAAABZHVeHWId7yF3bgCgvSFwAACgvCHlJGZ0YXJyb3dzAKDHIWkiZ2h0AIABYWhzAHUdex2DHXIicm93APOglCGdBmEAcgBwAG8AbwBuAPMAzgtxAHUAaQBnAGEAcgByAG8A9wBlGugkcmVldGltZXMAoMsi8aFkIk0HAACaHWwAYQBuAPQAXgcAon0qY2Rnc6YdqR2xHbcdYwAAoKgqbwB0AG+gfypyoIEqAKCDKmXg2iIA/nMAAKCTKoACYWRlZ3MAwB3GHcod1h3ZHXAAcAByAG8A+ACmHG8AdAAAoNYicQAAAWdxzx3SHXQA8gBGB2cAdADyAHQcdADyAFMHaQDtAGMHgAFpbHIA4h3mHeod8yFodACgfClvAG8A8gDKBgDgNdgp3UWgdiIAoJEqYQH1Hf4dcgAAAWR1YB35HWygvCEAoGopbABrAACghCVjAHkAWWQAomoiYWNodAweDx4VHhkecgDyAGsdbwByAG4AZQDyAGAW4SFyZACgaylyAGkAAKD6JQABaW8hHiQe5CFvdEBh9SFzdGGgsCPjIWhlAKCwIwACRWFlczMeNR48HkEeAKBoInAAcKCJKvIhb3gAoIkqcaCHKvGghyo0HmkAbQAAoOYiAARhYm5vcHR3elIeXB5fHoUelh6mHqsetB4AAW5yVh5ZHmcAAKDsJ3IAAKD9IXIA6wCwBmcAgAFsbXIAZh52Hnse5SFmdAABYXKIB2weaQBnAGgAdABhAHIAcgBvAPcAkwfhInBzdG8AoPwnaQBnAGgAdABhAHIAcgBvAPcAmgdwI2Fycm93AAABbHKNHpEeZQBmAPQAxhxpImdodAAAoKwhgAFhZmwAnB6fHqIecgAAoIUpAOA12F3ddQBzAACgLSppIm1lcwAAoDQqYQGvHrMecwB0AACgFyLhAIoOZaHKJbkeRhLuIWdlAKDKJWEAcgBsoCgAdAAAoJMpgAJhY2htdADMHs8e1R7bHt0ecgDyAJ0GbwByAG4AZQDyANYWYQByAGSgyyEAoG0pAKAOIHIAaQAAoL8iAANhY2hpcXTrHu8e1QfzHv0eBh/xIXVvAKA5IHIAAOA12MHcbQDloXIi+h4AAPweAKCNKgCgjyoAAWJ19xwBH28AcqAYIACgGiDyIW9rQmEAhDwAO2NkaGlscXJCBhcfxh0gHyQfKB8sHzEfAAFjaRsfHR8AoKYqcgAAoHkqcgBlAOUAkx3tIWVzAKDJIuEhcnIAoHYpdSJlc3QAAKB7KgABUGk1HzkfYQByAACglillocMlAgdfEnIAAAFkdUIfRx9zImhhcgAAoEop6CFhcgCgZikAAWVuTx9WH3IjdG5lcXEAAOBoIgD+xQBUHwAHRGFjZGVmaGlsbm9wc3VuH3Ifoh+rH68ftx+7H74f5h/uH/MfBwj/HwsgxCFvdACgOiIAAmNscHJ5H30fiR+eH3IAO4CvAK9AAAFldIEfgx8AoEImZaAgJ3MAZQAAoCAnc6CmIXQAbwCAoaYhZGx1AJQfmB+cH28AdwDuAHkDZQBmAPQA6gbwAOkO6yFlcgCgriUAAW95ph+qH+0hbWEAoCkqPGThIXNoAKAUIOElc3VyZWRhbmdsZQCgISJyAADgNdgq3W8AAKAnIYABY2RuAMQfyR/bH3IAbwA7gLUAtUBhoiMi0B8AANMf1x9zAPQAKxFpAHIAAKDwKm8AdAA7gLcAt0B1AHMA4qESIh4TAADjH3WgOCIAoCoqYwHqH+0fcAAAoNsq8gB+GnAAbAB1APMACAgAAWRw9x/7H+UhbHMAoKciZgAA4DXYXt0AAWN0AyAHIHIAAOA12MLc8CFvcwCgPiJsobwDECAVIPQiaW1hcACguCJhAPAAEyAADEdMUlZhYmNkZWZnaGlqbG1vcHJzdHV2dzwgRyBmIG0geSCqILgg2iDeIBEhFSEyIUMhTSFQIZwhnyHSIQAiIyKLIrEivyIUIwABZ3RAIEMgAODZIjgD9uBrItIgBwmAAWVsdABNIF8gYiBmAHQAAAFhclMgWCByInJvdwAAoM0h6SRnaHRhcnJvdwCgziEA4NgiOAP24Goi0iBfCekkZ2h0YXJyb3cAoM8hAAFEZHEgdSDhIXNoAKCvIuEhc2gAoK4igAJiY25wdACCIIYgiSCNIKIgbABhAACgByL1IXRlRGFnAADgICLSIACiSSJFaW9wlSCYIJwgniAA4HAqOANkAADgSyI4A3MASWFyAG8A+AAyCnUAcgBhoG4mbADzoG4mmwjzAa8gAACzIHAAO4CgAKBAbQBwAOXgTiI4AyoJgAJhZW91eQDBIMogzSDWINkg8AHGIAAAyCAAoEMqbwBuAEhh5CFpbEZhbgBnAGSgRyJvAHQAAOBtKjgDcAAAoEIqPWThIXNoAKATIACjYCJBYWRxc3jpIO0g+SD+IAIhDCFyAHIAAKDXIXIAAAFocvIg9SBrAACgJClvoJch9wAGD28AdAAA4FAiOAN1AGkA9gC7CAABZWkGIQohYQByAACgKCntAN8I6SFzdPOgBCLlCHIAAOA12CvdAAJFZXN0/wgcISshLiHxoXEiIiEAABMJ8aFxIgAJAAAnIWwAYQBuAPQAEwlpAO0AGQlyoG8iAKBvIoABQWFwADghOyE/IXIA8gBeIHIAcgAAoK4hYQByAACg8ipzogsiSiEAAAAAxwtkoPwiAKD6ImMAeQBaZIADQUVhZGVzdABcIV8hYiFmIWkhkyGWIXIA8gBXIADgZiI4A3IAcgAAoJohcgAAoCUggKFwImZxcwBwIYQhjiF0AAABYXJ1IXohcgByAG8A9wBlIWkAZwBoAHQAYQByAHIAbwD3AD4h8aFwImAhAACKIWwAYQBuAPQAZwlz4H0qOAMAoG4iaQDtAG0JcqBuImkA5aDqIkUJaQDkADoKAAFwdKMhpyFmAADgNdhf3YCBrAA7aW4AriGvIcchrEBuAIChCSJFZHYAtyG6Ib8hAOD5IjgDbwB0AADg9SI4A+EB1gjEIcYhAKD3IgCg9iJpAHagDCLhAagJzyHRIQCg/iIAoP0igAFhb3IA2CHsIfEhcgCAoSYiYXN0AOAh5SHpIWwAbABlAOwAywhsAADg/SrlIADgAiI4A2wiaW50AACgFCrjoYAi9yEAAPohdQDlAJsJY+CvKjgDZaCAIvEAkwkAAkFhaXQHIgoiFyIeInIA8gBsIHIAcgAAoZshY3cRIhQiAOAzKTgDAOCdITgDZyRodGFycm93AACgmyFyAGkA5aDrIr4JgANjaGltcHF1AC8iPCJHIpwhTSJQIloigKGBImNlcgA2Iv0JOSJ1AOUABgoA4DXYw9zvIXJ0bQKdIQAAAABEImEAcgDhAOEhbQBloEEi8aBEIiYKYQDyAMsIcwB1AAABYnBWIlgi5QDUCeUA3wmAAWJjcABgInMieCKAoYQiRWVzAGci7glqIgDgxSo4A2UAdABl4IIi0iBxAPGgiCJoImMAZaCBIvEA/gmAoYUiRWVzAH8iFgqCIgDgxio4A2UAdABl4IMi0iBxAPGgiSKAIgACZ2lscpIilCKaIpwi7AAMCWwAZABlADuA8QDxQOcAWwlpI2FuZ2xlAAABbHKkIqoi5SFmdGWg6iLxAEUJaSJnaHQAZaDrIvEAvgltoL0DAKEjAGVzuCK8InIAbwAAoBYhcAAAoAcggARESGFkZ2lscnMAziLSItYi2iLeIugi7SICIw8j4SFzaACgrSLhIXJyAKAEKXAAAOBNItIg4SFzaACgrCIAAWV04iLlIgDgZSLSIADgPgDSIG4iZmluAACg3imAAUFldADzIvci+iJyAHIAAKACKQDgZCLSIHLgPADSIGkAZQAA4LQi0iAAAUF0BiMKI3IAcgAAoAMp8iFpZQDgtSLSIGkAbQAA4Dwi0iCAAUFhbgAaIx4jKiNyAHIAAKDWIXIAAAFociMjJiNrAACgIylvoJYh9wD/DuUhYXIAoCcpUxJqFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAVCMAAF4jaSN/I4IjjSOeI8AUAAAAAKYjwCMAANoj3yMAAO8jHiQvJD8kRCQAAWNzVyNsFHUAdABlADuA8wDzQAABaXlhI2cjcgBjoJoiO4D0APRAPmSAAmFiaW9zAHEjdCN3I3EBeiNzAOgAdhTsIWFjUWF2AACgOCrvIWxkAKC8KewhaWdTYQABY3KFI4kjaQByAACgvykA4DXYLN1vA5QjAAAAAJYjAACcI24A22JhAHYAZQA7gPIA8kAAoMEpAAFibaEjjAphAHIAAKC1KQACYWNpdKwjryO6I70jcgDyAFkUAAFpcrMjtiNyAACgvinvIXNzAKC7KW4A5QDZCgCgwCmAAWFlaQDFI8gjyyNjAHIATWFnAGEAyWOAAWNkbgDRI9Qj1iPyIW9uv2MAoLYpdQDzAHgBcABmAADgNdhg3YABYWVsAOQj5yPrI3IAAKC3KXIAcAAAoLkpdQDzAHwBAKMoImFkaW9zdvkj/CMPJBMkFiQbJHIA8gBeFIChXSplZm0AAyQJJAwkcgBvoDQhZgAAoDQhO4CqAKpAO4C6ALpA5yFvZgCgtiJyAACgVipsIm9wZQAAoFcqAKBbKoABY2xvACMkJSQrJPIACCRhAHMAaAA7gPgA+EBsAACgmCJpAGwBMyQ4JGQAZQA7gPUA9UBlAHMAYaCXInMAAKA2Km0AbAA7gPYA9kDiIWFyAKA9I+EKXiQAAHokAAB8JJQkAACYJKkkAAAAALUkEQsAAPAkAAAAAAQleiUAAIMlcgCAoSUiYXN0AGUkbyQBCwCBtgA7bGokayS2QGwAZQDsABgDaQJ1JAAAAAB4JG0AAKDzKgCg/Sp5AD9kcgCAAmNpbXB0AIUkiCSLJJkSjyRuAHQAJWBvAGQALmBpAGwAAKAwIOUhbmsAoDEgcgAA4DXYLd2AAWltbwCdJKAkpCR2oMYD1WNtAGEA9AD+B24AZQAAoA4m9KHAA64kAAC0JGMjaGZvcmsAAKDUItZjAAFhdbgkxCRuAAABY2u9JMIkawBooA8hAKAOIfYAaRpzAACkKwBhYmNkZW1zdNMkIRPXJNsk4STjJOck6yTjIWlyAKAjKmkAcgAAoCIqAAFvdYsW3yQAoCUqAKByKm4AO4CxALFAaQBtAACgJip3AG8AAKAnKoABaXB1APUk+iT+JO4idGludACgFSpmAADgNdhh3W4AZAA7gKMAo0CApHoiRWFjZWlub3N1ABMlFSUYJRslTCVRJVklSSV1JQCgsypwAACgtyp1AOUAPwtjoK8qgKJ6ImFjZW5zACclLSU0JTYlSSVwAHAAcgBvAPgAFyV1AHIAbAB5AGUA8QA/C/EAOAuAAWFlcwA8JUElRSXwInByb3gAoLkqcQBxAACgtSppAG0AAKDoImkA7QBEC20AZQDzoDIgIguAAUVhcwBDJVclRSXwAEAlgAFkZnAATwtfJXElgAFhbHMAZSVpJW0l7CFhcgCgLiPpIW5lAKASI/UhcmYAoBMjdKAdIu8AWQvyIWVsAKCwIgABY2l9JYElcgAA4DXYxdzIY24iY3NwAACgCCAAA2Zpb3BzdZElKxuVJZolnyWkJXIAAOA12C7dcABmAADgNdhi3XIiaW1lAACgVyBjAHIAAOA12MbcgAFhZW8AqiW6JcAldAAAAWVpryW2JXIAbgBpAG8AbgDzABkFbgB0AACgFipzAHQAZaA/APEACRj0AG0LgApBQkhhYmNkZWZoaWxtbm9wcnN0dXgA4yXyJfYl+iVpJpAmpia9JtUm5ib4JlonaCdxJ3UnnietJ7EnyCfiJ+cngAFhcnQA6SXsJe4lcgDyAJkM8gD6AuEhaWwAoBwpYQByAPIA3BVhAHIAAKBkKYADY2RlbnFydAAGJhAmEyYYJiYmKyZaJgABZXUKJg0mAOA9IjEDdABlAFVhaQDjACAN7SJwdHl2AKCzKWcAgKHpJ2RlbAAgJiImJCYAoJIpAKClKeUA9wt1AG8AO4C7ALtAcgAApZIhYWJjZmhscHN0dz0mQCZFJkcmSiZMJk4mUSZVJlgmcAAAoHUpZqDlIXMAAKAgKQCgMylzAACgHinrALka8ACVHmwAAKBFKWkAbQAAoHQpbAAAoKMhAKCdIQABYWleJmImaQBsAACgGilvAG6gNiJhAGwA8wB2C4ABYWJyAG8mciZ2JnIA8gAvEnIAawAAoHMnAAFha3omgSZjAAABZWt/JoAmfWBdYAABZXOFJocmAKCMKWwAAAFkdYwmjiYAoI4pAKCQKQACYWV1eZcmmiajJqUm8iFvbllhAAFkaZ4moSZpAGwAV2HsAA8M4gCAJkBkAAJjbHFzrSawJrUmuiZhAACgNylkImhhcgAAoGkpdQBvAPKgHSCjAWgAAKCzIYABYWNnAMMm0iaUC2wAgKEcIWlwcwDLJs4migxuAOUAoAxhAHIA9ADaC3QAAKCtJYABaWxyANsm3ybjJvMhaHQAoH0pbwBvAPIANgwA4DXYL90AAWFv6ib1JnIAAAFkde8m8SYAoMEhbKDAIQCgbCl2oMED8WOAAWducwD+Jk4nUCdoAHQAAANhaGxyc3QKJxInISc1Jz0nRydyInJvdwB0oJIhYQDpAFYmYSNycG9vbgAAAWR1GiceJ28AdwDuAPAmcAAAoMAh5SFmdAABYWgnJy0ncgByAG8AdwDzAAkMYQByAHAAbwBvAG4A8wATBGklZ2h0YXJyb3dzAACgySFxAHUAaQBnAGEAcgByAG8A9wBZJugkcmVldGltZXMAoMwiZwDaYmkAbgBnAGQAbwB0AHMAZQDxABwYgAFhaG0AYCdjJ2YncgDyAAkMYQDyABMEAKAPIG8idXN0AGGgsSPjIWhlAKCxI+0haWQAoO4qAAJhYnB0fCeGJ4knmScAAW5ygCeDJ2cAAKDtJ3IAAKD+IXIA6wAcDIABYWZsAI8nkieVJ3IAAKCGKQDgNdhj3XUAcwAAoC4qaSJtZXMAAKA1KgABYXCiJ6gncgBnoCkAdAAAoJQp7yJsaW50AKASKmEAcgDyADwnAAJhY2hxuCe8J6EMwCfxIXVvAKA6IHIAAOA12MfcAAFidYAmxCdvAPKgGSCoAYABaGlyAM4n0ifWJ3IAZQDlAE0n7SFlcwCgyiJpAIChuSVlZmwAXAxjEt4n9CFyaQCgzinsInVoYXIAoGgpAKAeIWENBSgJKA0oSyhVKIYoAACLKLAoAAAAAOMo5ygAABApJCkxKW0pcSmHKaYpAACYKgAAAACxKmMidXRlAFthcQB1AO8ABR+ApHsiRWFjZWlucHN5ABwoHignKCooLygyKEEoRihJKACgtCrwASMoAAAlKACguCpvAG4AYWF1AOUAgw1koLAqaQBsAF9hcgBjAF1hgAFFYXMAOCg6KD0oAKC2KnAAAKC6KmkAbQAAoOki7yJsaW50AKATKmkA7QCIDUFkbwB0AGKixSKRFgAAAABTKACgZiqAA0FhY21zdHgAYChkKG8ocyh1KHkogihyAHIAAKDYIXIAAAFocmkoayjrAJAab6CYIfcAzAd0ADuApwCnQGkAO2D3IWFyAKApKW0AAAFpbn4ozQBuAHUA8wDOAHQAAKA2J3IA7+A12DDdIxkAAmFjb3mRKJUonSisKHIAcAAAoG8mAAFoeZkonChjAHkASWRIZHIAdABtAqUoAAAAAKgoaQDkAFsPYQByAGEA7ABsJDuArQCtQAABZ22zKLsobQBhAAChwwNmdroouijCY4CjPCJkZWdsbnByAMgozCjPKNMo1yjaKN4obwB0AACgairxoEMiCw5FoJ4qAKCgKkWgnSoAoJ8qZQAAoEYi7CF1cwCgJCrhIXJyAKByKWEAcgDyAPwMAAJhZWl07Sj8KAEpCCkAAWxz8Sj4KGwAcwBlAHQAbQDpAH8oaABwAACgMyrwImFyc2wAoOQpAAFkbFoPBSllAACgIyNloKoqc6CsKgDgrCoA/oABZmxwABUpGCkfKfQhY3lMZGKgLwBhoMQpcgAAoD8jZgAA4DXYZN1hAAABZHIoKRcDZQBzAHWgYCZpAHQAAKBgJoABY3N1ADYpRilhKQABYXU6KUApcABzoJMiAOCTIgD+cABzoJQiAOCUIgD+dQAAAWJwSylWKQChjyJlcz4NUCllAHQAZaCPIvEAPw0AoZAiZXNIDVspZQB0AGWgkCLxAEkNAKGhJWFmZilbBHIAZQFrKVwEAKChJWEAcgDyAAMNAAJjZW10dyl7KX8pgilyAADgNdjI3HQAbQDuAM4AaQDsAAYpYQByAOYAVw0AAWFyiimOKXIA5qAGJhESAAFhbpIpoylpImdodAAAAWVwmSmgKXAAcwBpAGwAbwDuANkXaADpAKAkcwCvYIACYmNtbnAArin8KY4NJSooKgCkgiJFZGVtbnByc7wpvinCKcgpzCnUKdgp3CkAoMUqbwB0AACgvSpkoIYibwB0AACgwyr1IWx0AKDBKgABRWXQKdIpAKDLKgCgiiLsIXVzAKC/KuEhcnIAoHkpgAFlaXUA4inxKfQpdAAAoYIiZW7oKewpcQDxoIYivSllAHEA8aCKItEpbQAAoMcqAAFicPgp+ikAoNUqAKDTKmMAgKJ7ImFjZW5zAAcqDSoUKhYqRihwAHAAcgBvAPgAIyh1AHIAbAB5AGUA8QCDDfEAfA2AAWFlcwAcKiIqPShwAHAAcgBvAPgAPChxAPEAOShnAACgaiYApoMiMTIzRWRlaGxtbnBzPCo/KkIqRSpHKlIqWCpjKmcqaypzKncqO4C5ALlAO4CyALJAO4CzALNAAKDGKgABb3NLKk4qdAAAoL4qdQBiAACg2CpkoIcibwB0AACgxCpzAAABb3VdKmAqbAAAoMknYgAAoNcq4SFycgCgeyn1IWx0AKDCKgABRWVvKnEqAKDMKgCgiyLsIXVzAKDAKoABZWl1AH0qjCqPKnQAAKGDImVugyqHKnEA8aCHIkYqZQBxAPGgiyJwKm0AAKDIKgABYnCTKpUqAKDUKgCg1iqAAUFhbgCdKqEqrCpyAHIAAKDZIXIAAAFocqYqqCrrAJUab6CZIfcAxQf3IWFyAKAqKWwAaQBnADuA3wDfQOELzyrZKtwq6SrsKvEqAAD1KjQrAAAAAAAAAAAAAEwrbCsAAHErvSsAAAAAAADRK3IC1CoAAAAA2CrnIWV0AKAWI8RjcgDrAOUKgAFhZXkA4SrkKucq8iFvbmVh5CFpbGNhQmRvAPQAIg5sInJlYwAAoBUjcgAA4DXYMd0AAmVpa2/7KhIrKCsuK/IBACsAAAkrZQAAATRm6g0EK28AcgDlAOsNYQBzorgDECsAAAAAEit5AG0A0WMAAWNuFislK2sAAAFhcxsrIStwAHAAcgBvAPgAFw5pAG0AAKA8InMA8AD9DQABYXMsKyEr8AAXDnIAbgA7gP4A/kDsATgrOyswG2QA5QBnAmUAcwCAgdcAO2JkAEMrRCtJK9dAYaCgInIAAKAxKgCgMCqAAWVwcwBRK1MraSvhAAkh4qKkIlsrXysAAAAAYytvAHQAAKA2I2kAcgAAoPEqb+A12GXdcgBrAACg2irhAHgociJpbWUAAKA0IIABYWlwAHYreSu3K2QA5QC+DYADYWRlbXBzdACFK6MrmiunK6wrsCuzK24iZ2xlAACitSVkbHFykCuUK5ornCvvIXduAKC/JeUhZnRloMMl8QACBwCgXCJpImdodABloLkl8QBdDG8AdAAAoOwlaSJudXMAAKA6KuwhdXMAoDkqYgAAoM0p6SFtZQCgOyrlInppdW0AoOIjgAFjaHQAwivKK80rAAFyecYrySsA4DXYydxGZGMAeQBbZPIhb2tnYQABaW/UK9creAD0ANERaCJlYWQAAAFsct4r5ytlAGYAdABhAHIAcgBvAPcAXQbpJGdodGFycm93AKCgIQAJQUhhYmNkZmdobG1vcHJzdHV3CiwNLBEsHSwnLDEsQCxLLFIsYix6LIQsjyzLLOgs7Sz/LAotcgDyAAkDYQByAACgYykAAWNyFSwbLHUAdABlADuA+gD6QPIACQ1yAOMBIywAACUseQBeZHYAZQBtYQABaXkrLDAscgBjADuA+wD7QENkgAFhYmgANyw6LD0scgDyANEO7CFhY3FhYQDyAOAOAAFpckQsSCzzIWh0AKB+KQDgNdgy3XIAYQB2AGUAO4D5APlAYQFWLF8scgAAAWxyWixcLACgvyEAoL4hbABrAACggCUAAWN0Zix2LG8CbCwAAAAAcyxyAG4AZaAcI3IAAKAcI28AcAAAoA8jcgBpAACg+CUAAWFsfiyBLGMAcgBrYTuAqACoQAABZ3CILIssbwBuAHNhZgAA4DXYZt0AA2FkaGxzdZksniynLLgsuyzFLHIAcgBvAPcACQ1vAHcAbgBhAHIAcgBvAPcA2A5hI3Jwb29uAAABbHKvLLMsZQBmAPQAWyxpAGcAaAD0AF0sdQDzAKYOaQAAocUDaGzBLMIs0mNvAG4AxWPwI2Fycm93cwCgyCGAAWNpdADRLOEs5CxvAtcsAAAAAN4scgBuAGWgHSNyAACgHSNvAHAAAKAOI24AZwBvYXIAaQAAoPklYwByAADgNdjK3IABZGlyAPMs9yz6LG8AdAAAoPAi7CFkZWlhaQBmoLUlAKC0JQABYW0DLQYtcgDyAMosbAA7gPwA/EDhIm5nbGUAoKcpgAdBQkRhY2RlZmxub3Byc3oAJy0qLTAtNC2bLZ0toS2/LcMtxy3TLdgt3C3gLfwtcgDyABADYQByAHag6CoAoOkqYQBzAOgA/gIAAW5yOC08LechcnQAoJwpgANla25wcnN0AJkpSC1NLVQtXi1iLYItYQBwAHAA4QAaHG8AdABoAGkAbgDnAKEXgAFoaXIAoSmzJFotbwBwAPQAdCVooJUh7wD4JgABaXVmLWotZwBtAOEAuygAAWJwbi14LXMjZXRuZXEAceCKIgD+AODLKgD+cyNldG5lcQBx4IsiAP4A4MwqAP4AAWhyhi2KLWUAdADhABIraSNhbmdsZQAAAWxyki2WLeUhZnQAoLIiaSJnaHQAAKCzInkAMmThIXNoAKCiIoABZWxyAKcttC24LWKiKCKuLQAAAACyLWEAcgAAoLsicQAAoFoi7CFpcACg7iIAAWJ0vC1eD2EA8gBfD3IAAOA12DPddAByAOkAlS1zAHUAAAFicM0t0C0A4IIi0iAA4IMi0iBwAGYAAOA12GfdcgBvAPAAWQt0AHIA6QCaLQABY3XkLegtcgAA4DXYy9wAAWJw7C30LW4AAAFFZXUt8S0A4IoiAP5uAAABRWV/LfktAOCLIgD+6SJnemFnAKCaKYADY2Vmb3BycwANLhAuJS4pLiMuLi40LukhcmN1YQABZGkULiEuAAFiZxguHC5hAHIAAKBfKmUAcaAnIgCgWSLlIXJwAKAYIXIAAOA12DTdcABmAADgNdho3WWgQCJhAHQA6ABqD2MAcgAA4DXYzNzjCuQRUC4AAFQuAABYLmIuAAAAAGMubS5wLnQuAAAAAIguki4AAJouJxIqEnQAcgDpAB0ScgAA4DXYNd0AAUFhWy5eLnIA8gDnAnIA8gCTB75jAAFBYWYuaS5yAPIA4AJyAPIAjAdhAPAAeh5pAHMAAKD7IoABZHB0APgReS6DLgABZmx9LoAuAOA12GnddQDzAP8RaQBtAOUABBIAAUFhiy6OLnIA8gDuAnIA8gCaBwABY3GVLgoScgAA4DXYzdwAAXB0nS6hLmwAdQDzACUScgDpACASAARhY2VmaW9zdbEuvC7ELsguzC7PLtQu2S5jAAABdXm2LrsudABlADuA/QD9QE9kAAFpecAuwy5yAGMAd2FLZG4AO4ClAKVAcgAA4DXYNt1jAHkAV2RwAGYAAOA12GrdYwByAADgNdjO3AABY23dLt8ueQBOZGwAO4D/AP9AAAVhY2RlZmhpb3N38y73Lv8uAi8MLxAvEy8YLx0vIi9jInV0ZQB6YQABYXn7Lv4u8iFvbn5hN2RvAHQAfGEAAWV0Bi8KL3QAcgDmAB8QYQC2Y3IAAOA12DfdYwB5ADZk5yJyYXJyAKDdIXAAZgAA4DXYa91jAHIAAOA12M/cAAFqbiYvKC8AoA0gagAAoAwg");

	// Generated using scripts/write-decode-map.ts
	/** Packed XML decode trie data. */
	const xmlDecodeTree = /* #__PURE__ */ decodeBase64("AAJhZ2xxBwARABMAFQBtAg0AAAAAAA8AcAAmYG8AcwAnYHQAPmB0ADxg9SFvdCJg");

	/**
	 * Bit flags & masks for the binary trie encoding used for entity decoding.
	 *
	 * Bit layout (16 bits total):
	 * 15..14 VALUE_LENGTH   (+1 encoding; 0 => no value)
	 * 13     FLAG13.        If valueLength>0: semicolon required flag (implicit ';').
	 *                       If valueLength==0: compact run flag.
	 * 12..7  BRANCH_LENGTH  Branch length (0 => single branch in 6..0 if jumpOffset==char) OR run length (when compact run)
	 * 6..0   JUMP_TABLE     Jump offset (jump table) OR single-branch char code OR first run char
	 */
	var BinTrieFlags;
	(function (BinTrieFlags) {
	    BinTrieFlags[BinTrieFlags["VALUE_LENGTH"] = 49152] = "VALUE_LENGTH";
	    BinTrieFlags[BinTrieFlags["FLAG13"] = 8192] = "FLAG13";
	    BinTrieFlags[BinTrieFlags["BRANCH_LENGTH"] = 8064] = "BRANCH_LENGTH";
	    BinTrieFlags[BinTrieFlags["JUMP_TABLE"] = 127] = "JUMP_TABLE";
	})(BinTrieFlags || (BinTrieFlags = {}));

	var CharCodes$1;
	(function (CharCodes) {
	    CharCodes[CharCodes["NUM"] = 35] = "NUM";
	    CharCodes[CharCodes["SEMI"] = 59] = "SEMI";
	    CharCodes[CharCodes["EQUALS"] = 61] = "EQUALS";
	    CharCodes[CharCodes["ZERO"] = 48] = "ZERO";
	    CharCodes[CharCodes["NINE"] = 57] = "NINE";
	    CharCodes[CharCodes["LOWER_A"] = 97] = "LOWER_A";
	    CharCodes[CharCodes["LOWER_F"] = 102] = "LOWER_F";
	    CharCodes[CharCodes["LOWER_X"] = 120] = "LOWER_X";
	    CharCodes[CharCodes["LOWER_Z"] = 122] = "LOWER_Z";
	    CharCodes[CharCodes["UPPER_A"] = 65] = "UPPER_A";
	    CharCodes[CharCodes["UPPER_F"] = 70] = "UPPER_F";
	    CharCodes[CharCodes["UPPER_Z"] = 90] = "UPPER_Z";
	})(CharCodes$1 || (CharCodes$1 = {}));
	/** Bit that needs to be set to convert an upper case ASCII character to lower case */
	const TO_LOWER_BIT = 0b10_0000;
	function isNumber(code) {
	    return code >= CharCodes$1.ZERO && code <= CharCodes$1.NINE;
	}
	function isHexadecimalCharacter(code) {
	    return ((code >= CharCodes$1.UPPER_A && code <= CharCodes$1.UPPER_F) ||
	        (code >= CharCodes$1.LOWER_A && code <= CharCodes$1.LOWER_F));
	}
	function isAsciiAlphaNumeric(code) {
	    return ((code >= CharCodes$1.UPPER_A && code <= CharCodes$1.UPPER_Z) ||
	        (code >= CharCodes$1.LOWER_A && code <= CharCodes$1.LOWER_Z) ||
	        isNumber(code));
	}
	/**
	 * Checks if the given character is a valid end character for an entity in an attribute.
	 *
	 * Attribute values that aren't terminated properly aren't parsed, and shouldn't lead to a parser error.
	 * See the example in https://html.spec.whatwg.org/multipage/parsing.html#named-character-reference-state
	 * @param code Code point to decode.
	 */
	function isEntityInAttributeInvalidEnd(code) {
	    return code === CharCodes$1.EQUALS || isAsciiAlphaNumeric(code);
	}
	var EntityDecoderState;
	(function (EntityDecoderState) {
	    EntityDecoderState[EntityDecoderState["EntityStart"] = 0] = "EntityStart";
	    EntityDecoderState[EntityDecoderState["NumericStart"] = 1] = "NumericStart";
	    EntityDecoderState[EntityDecoderState["NumericDecimal"] = 2] = "NumericDecimal";
	    EntityDecoderState[EntityDecoderState["NumericHex"] = 3] = "NumericHex";
	    EntityDecoderState[EntityDecoderState["NamedEntity"] = 4] = "NamedEntity";
	})(EntityDecoderState || (EntityDecoderState = {}));
	/**
	 * Decoding mode for named entities.
	 */
	var DecodingMode;
	(function (DecodingMode) {
	    /** Entities in text nodes that can end with any character. */
	    DecodingMode[DecodingMode["Legacy"] = 0] = "Legacy";
	    /** Only allow entities terminated with a semicolon. */
	    DecodingMode[DecodingMode["Strict"] = 1] = "Strict";
	    /** Entities in attributes have limitations on ending characters. */
	    DecodingMode[DecodingMode["Attribute"] = 2] = "Attribute";
	})(DecodingMode || (DecodingMode = {}));
	/**
	 * Token decoder with support of writing partial entities.
	 */
	class EntityDecoder {
	    decodeTree;
	    emitCodePoint;
	    errors;
	    constructor(
	    /** The tree used to decode entities. */
	    // biome-ignore lint/correctness/noUnusedPrivateClassMembers: False positive
	    decodeTree, 
	    /**
	     * The function that is called when a codepoint is decoded.
	     *
	     * For multi-byte named entities, this will be called multiple times,
	     * with the second codepoint, and the same `consumed` value.
	     * @param codepoint The decoded codepoint.
	     * @param consumed The number of bytes consumed by the decoder.
	     */
	    emitCodePoint, 
	    /** An object that is used to produce errors. */
	    errors) {
	        this.decodeTree = decodeTree;
	        this.emitCodePoint = emitCodePoint;
	        this.errors = errors;
	    }
	    /** The current state of the decoder. */
	    state = EntityDecoderState.EntityStart;
	    /** Characters that were consumed while parsing an entity. */
	    consumed = 1;
	    /**
	     * The result of the entity.
	     *
	     * Either the result index of a numeric entity, or the codepoint of a
	     * numeric entity.
	     */
	    result = 0;
	    /** The current index in the decode tree. */
	    treeIndex = 0;
	    /** The number of characters that were consumed in excess. */
	    excess = 1;
	    /** The mode in which the decoder is operating. */
	    decodeMode = DecodingMode.Strict;
	    /** The number of characters that have been consumed in the current run. */
	    runConsumed = 0;
	    /**
	     * Resets the instance to make it reusable.
	     * @param decodeMode Entity decoding mode to use.
	     */
	    startEntity(decodeMode) {
	        this.decodeMode = decodeMode;
	        this.state = EntityDecoderState.EntityStart;
	        this.result = 0;
	        this.treeIndex = 0;
	        this.excess = 1;
	        this.consumed = 1;
	        this.runConsumed = 0;
	    }
	    /**
	     * Write an entity to the decoder. This can be called multiple times with partial entities.
	     * If the entity is incomplete, the decoder will return -1.
	     *
	     * Mirrors the implementation of `getDecoder`, but with the ability to stop decoding if the
	     * entity is incomplete, and resume when the next string is written.
	     * @param input The string containing the entity (or a continuation of the entity).
	     * @param offset The offset at which the entity begins. Should be 0 if this is not the first call.
	     * @returns The number of characters that were consumed, or -1 if the entity is incomplete.
	     */
	    write(input, offset) {
	        switch (this.state) {
	            case EntityDecoderState.EntityStart: {
	                if (input.charCodeAt(offset) === CharCodes$1.NUM) {
	                    this.state = EntityDecoderState.NumericStart;
	                    this.consumed += 1;
	                    return this.stateNumericStart(input, offset + 1);
	                }
	                this.state = EntityDecoderState.NamedEntity;
	                return this.stateNamedEntity(input, offset);
	            }
	            case EntityDecoderState.NumericStart: {
	                return this.stateNumericStart(input, offset);
	            }
	            case EntityDecoderState.NumericDecimal: {
	                return this.stateNumericDecimal(input, offset);
	            }
	            case EntityDecoderState.NumericHex: {
	                return this.stateNumericHex(input, offset);
	            }
	            case EntityDecoderState.NamedEntity: {
	                return this.stateNamedEntity(input, offset);
	            }
	        }
	    }
	    /**
	     * Switches between the numeric decimal and hexadecimal states.
	     *
	     * Equivalent to the `Numeric character reference state` in the HTML spec.
	     * @param input The string containing the entity (or a continuation of the entity).
	     * @param offset The current offset.
	     * @returns The number of characters that were consumed, or -1 if the entity is incomplete.
	     */
	    stateNumericStart(input, offset) {
	        if (offset >= input.length) {
	            return -1;
	        }
	        if ((input.charCodeAt(offset) | TO_LOWER_BIT) === CharCodes$1.LOWER_X) {
	            this.state = EntityDecoderState.NumericHex;
	            this.consumed += 1;
	            return this.stateNumericHex(input, offset + 1);
	        }
	        this.state = EntityDecoderState.NumericDecimal;
	        return this.stateNumericDecimal(input, offset);
	    }
	    /**
	     * Parses a hexadecimal numeric entity.
	     *
	     * Equivalent to the `Hexademical character reference state` in the HTML spec.
	     * @param input The string containing the entity (or a continuation of the entity).
	     * @param offset The current offset.
	     * @returns The number of characters that were consumed, or -1 if the entity is incomplete.
	     */
	    stateNumericHex(input, offset) {
	        while (offset < input.length) {
	            const char = input.charCodeAt(offset);
	            if (isNumber(char) || isHexadecimalCharacter(char)) {
	                // Convert hex digit to value (0-15); 'a'/'A' -> 10.
	                const digit = char <= CharCodes$1.NINE
	                    ? char - CharCodes$1.ZERO
	                    : (char | TO_LOWER_BIT) - CharCodes$1.LOWER_A + 10;
	                this.result = this.result * 16 + digit;
	                this.consumed++;
	                offset++;
	            }
	            else {
	                return this.emitNumericEntity(char, 3);
	            }
	        }
	        return -1; // Incomplete entity
	    }
	    /**
	     * Parses a decimal numeric entity.
	     *
	     * Equivalent to the `Decimal character reference state` in the HTML spec.
	     * @param input The string containing the entity (or a continuation of the entity).
	     * @param offset The current offset.
	     * @returns The number of characters that were consumed, or -1 if the entity is incomplete.
	     */
	    stateNumericDecimal(input, offset) {
	        while (offset < input.length) {
	            const char = input.charCodeAt(offset);
	            if (isNumber(char)) {
	                this.result = this.result * 10 + (char - CharCodes$1.ZERO);
	                this.consumed++;
	                offset++;
	            }
	            else {
	                return this.emitNumericEntity(char, 2);
	            }
	        }
	        return -1; // Incomplete entity
	    }
	    /**
	     * Validate and emit a numeric entity.
	     *
	     * Implements the logic from the `Hexademical character reference start
	     * state` and `Numeric character reference end state` in the HTML spec.
	     * @param lastCp The last code point of the entity. Used to see if the
	     *               entity was terminated with a semicolon.
	     * @param expectedLength The minimum number of characters that should be
	     *                       consumed. Used to validate that at least one digit
	     *                       was consumed.
	     * @returns The number of characters that were consumed.
	     */
	    emitNumericEntity(lastCp, expectedLength) {
	        // Ensure we consumed at least one digit.
	        if (this.consumed <= expectedLength) {
	            this.errors?.absenceOfDigitsInNumericCharacterReference(this.consumed);
	            return 0;
	        }
	        // Figure out if this is a legit end of the entity
	        if (lastCp === CharCodes$1.SEMI) {
	            this.consumed += 1;
	        }
	        else if (this.decodeMode === DecodingMode.Strict) {
	            return 0;
	        }
	        this.emitCodePoint(replaceCodePoint(this.result), this.consumed);
	        if (this.errors) {
	            if (lastCp !== CharCodes$1.SEMI) {
	                this.errors.missingSemicolonAfterCharacterReference();
	            }
	            this.errors.validateNumericCharacterReference(this.result);
	        }
	        return this.consumed;
	    }
	    /**
	     * Parses a named entity.
	     *
	     * Equivalent to the `Named character reference state` in the HTML spec.
	     * @param input The string containing the entity (or a continuation of the entity).
	     * @param offset The current offset.
	     * @returns The number of characters that were consumed, or -1 if the entity is incomplete.
	     */
	    stateNamedEntity(input, offset) {
	        const { decodeTree } = this;
	        let current = decodeTree[this.treeIndex];
	        // The length is the number of bytes of the value, including the current byte.
	        let valueLength = (current & BinTrieFlags.VALUE_LENGTH) >> 14;
	        while (offset < input.length) {
	            // Handle compact runs (possibly inline): valueLength == 0 and SEMI_REQUIRED bit set.
	            if (valueLength === 0 && (current & BinTrieFlags.FLAG13) !== 0) {
	                const runLength = (current & BinTrieFlags.BRANCH_LENGTH) >> 7; /* 2..63 */
	                // If we are starting a run, check the first char.
	                if (this.runConsumed === 0) {
	                    const firstChar = current & BinTrieFlags.JUMP_TABLE;
	                    if (input.charCodeAt(offset) !== firstChar) {
	                        return this.result === 0
	                            ? 0
	                            : this.emitNotTerminatedNamedEntity();
	                    }
	                    offset++;
	                    this.excess++;
	                    this.runConsumed++;
	                }
	                // Check remaining characters in the run.
	                while (this.runConsumed < runLength) {
	                    if (offset >= input.length) {
	                        return -1;
	                    }
	                    const charIndexInPacked = this.runConsumed - 1;
	                    const packedWord = decodeTree[this.treeIndex + 1 + (charIndexInPacked >> 1)];
	                    const expectedChar = charIndexInPacked % 2 === 0
	                        ? packedWord & 0xff
	                        : (packedWord >> 8) & 0xff;
	                    if (input.charCodeAt(offset) !== expectedChar) {
	                        this.runConsumed = 0;
	                        return this.result === 0
	                            ? 0
	                            : this.emitNotTerminatedNamedEntity();
	                    }
	                    offset++;
	                    this.excess++;
	                    this.runConsumed++;
	                }
	                this.runConsumed = 0;
	                this.treeIndex += 1 + (runLength >> 1);
	                current = decodeTree[this.treeIndex];
	                valueLength = (current & BinTrieFlags.VALUE_LENGTH) >> 14;
	            }
	            if (offset >= input.length)
	                break;
	            const char = input.charCodeAt(offset);
	            /*
	             * Implicit semicolon handling for nodes that require a semicolon but
	             * don't have an explicit ';' branch stored in the trie. If we have
	             * a value on the current node, it requires a semicolon, and the
	             * current input character is a semicolon, emit the entity using the
	             * current node (without descending further).
	             */
	            if (char === CharCodes$1.SEMI &&
	                valueLength !== 0 &&
	                (current & BinTrieFlags.FLAG13) !== 0) {
	                return this.emitNamedEntityData(this.treeIndex, valueLength, this.consumed + this.excess);
	            }
	            this.treeIndex = determineBranch(decodeTree, current, this.treeIndex + Math.max(1, valueLength), char);
	            if (this.treeIndex < 0) {
	                return this.result === 0 ||
	                    // If we are parsing an attribute
	                    (this.decodeMode === DecodingMode.Attribute &&
	                        // We shouldn't have consumed any characters after the entity,
	                        (valueLength === 0 ||
	                            // And there should be no invalid characters.
	                            isEntityInAttributeInvalidEnd(char)))
	                    ? 0
	                    : this.emitNotTerminatedNamedEntity();
	            }
	            current = decodeTree[this.treeIndex];
	            valueLength = (current & BinTrieFlags.VALUE_LENGTH) >> 14;
	            // If the branch is a value, store it and continue
	            if (valueLength !== 0) {
	                // If the entity is terminated by a semicolon, we are done.
	                if (char === CharCodes$1.SEMI) {
	                    return this.emitNamedEntityData(this.treeIndex, valueLength, this.consumed + this.excess);
	                }
	                // If we encounter a non-terminated (legacy) entity while parsing strictly, then ignore it.
	                if (this.decodeMode !== DecodingMode.Strict &&
	                    (current & BinTrieFlags.FLAG13) === 0) {
	                    this.result = this.treeIndex;
	                    this.consumed += this.excess;
	                    this.excess = 0;
	                }
	            }
	            // Increment offset & excess for next iteration
	            offset++;
	            this.excess++;
	        }
	        return -1;
	    }
	    /**
	     * Emit a named entity that was not terminated with a semicolon.
	     * @returns The number of characters consumed.
	     */
	    emitNotTerminatedNamedEntity() {
	        const { result, decodeTree } = this;
	        const valueLength = (decodeTree[result] & BinTrieFlags.VALUE_LENGTH) >> 14;
	        this.emitNamedEntityData(result, valueLength, this.consumed);
	        this.errors?.missingSemicolonAfterCharacterReference();
	        return this.consumed;
	    }
	    /**
	     * Emit a named entity.
	     * @param result The index of the entity in the decode tree.
	     * @param valueLength The number of bytes in the entity.
	     * @param consumed The number of characters consumed.
	     * @returns The number of characters consumed.
	     */
	    emitNamedEntityData(result, valueLength, consumed) {
	        const { decodeTree } = this;
	        this.emitCodePoint(valueLength === 1
	            ? decodeTree[result] &
	                ~(BinTrieFlags.VALUE_LENGTH | BinTrieFlags.FLAG13)
	            : decodeTree[result + 1], consumed);
	        if (valueLength === 3) {
	            // For multi-byte values, we need to emit the second byte.
	            this.emitCodePoint(decodeTree[result + 2], consumed);
	        }
	        return consumed;
	    }
	    /**
	     * Signal to the parser that the end of the input was reached.
	     *
	     * Remaining data will be emitted and relevant errors will be produced.
	     * @returns The number of characters consumed.
	     */
	    end() {
	        switch (this.state) {
	            case EntityDecoderState.NamedEntity: {
	                // Emit a named entity if we have one.
	                return this.result !== 0 &&
	                    (this.decodeMode !== DecodingMode.Attribute ||
	                        this.result === this.treeIndex)
	                    ? this.emitNotTerminatedNamedEntity()
	                    : 0;
	            }
	            // Otherwise, emit a numeric entity if we have one.
	            case EntityDecoderState.NumericDecimal: {
	                return this.emitNumericEntity(0, 2);
	            }
	            case EntityDecoderState.NumericHex: {
	                return this.emitNumericEntity(0, 3);
	            }
	            case EntityDecoderState.NumericStart: {
	                this.errors?.absenceOfDigitsInNumericCharacterReference(this.consumed);
	                return 0;
	            }
	            case EntityDecoderState.EntityStart: {
	                // Return 0 if we have no entity.
	                return 0;
	            }
	        }
	    }
	}
	/**
	 * Determines the branch of the current node that is taken given the current
	 * character. This function is used to traverse the trie.
	 * @param decodeTree The trie.
	 * @param current The current node.
	 * @param nodeIndex Index immediately after the current node header.
	 * @param char The current character.
	 * @returns The index of the next node, or -1 if no branch is taken.
	 */
	function determineBranch(decodeTree, current, nodeIndex, char) {
	    const branchCount = (current & BinTrieFlags.BRANCH_LENGTH) >> 7;
	    const jumpOffset = current & BinTrieFlags.JUMP_TABLE;
	    // Case 1: Single branch encoded in jump offset
	    if (branchCount === 0) {
	        return jumpOffset !== 0 && char === jumpOffset ? nodeIndex : -1;
	    }
	    // Case 2: Multiple branches encoded in jump table
	    if (jumpOffset) {
	        const value = char - jumpOffset;
	        return value < 0 || value >= branchCount
	            ? -1
	            : decodeTree[nodeIndex + value] - 1;
	    }
	    // Case 3: Multiple branches encoded in packed dictionary (two keys per uint16)
	    const packedKeySlots = (branchCount + 1) >> 1;
	    /*
	     * Treat packed keys as a virtual sorted array of length `branchCount`.
	     * Key(i) = low byte for even i, high byte for odd i in slot i>>1.
	     */
	    let lo = 0;
	    let hi = branchCount - 1;
	    while (lo <= hi) {
	        const mid = (lo + hi) >>> 1;
	        const slot = mid >> 1;
	        const packed = decodeTree[nodeIndex + slot];
	        const midKey = (packed >> ((mid & 1) * 8)) & 0xff;
	        if (midKey < char) {
	            lo = mid + 1;
	        }
	        else if (midKey > char) {
	            hi = mid - 1;
	        }
	        else {
	            return decodeTree[nodeIndex + packedKeySlots + mid];
	        }
	    }
	    return -1;
	}

	var CharCodes;
	(function (CharCodes) {
	    CharCodes[CharCodes["Tab"] = 9] = "Tab";
	    CharCodes[CharCodes["NewLine"] = 10] = "NewLine";
	    CharCodes[CharCodes["FormFeed"] = 12] = "FormFeed";
	    CharCodes[CharCodes["CarriageReturn"] = 13] = "CarriageReturn";
	    CharCodes[CharCodes["Space"] = 32] = "Space";
	    CharCodes[CharCodes["ExclamationMark"] = 33] = "ExclamationMark";
	    CharCodes[CharCodes["Number"] = 35] = "Number";
	    CharCodes[CharCodes["Amp"] = 38] = "Amp";
	    CharCodes[CharCodes["SingleQuote"] = 39] = "SingleQuote";
	    CharCodes[CharCodes["DoubleQuote"] = 34] = "DoubleQuote";
	    CharCodes[CharCodes["Dash"] = 45] = "Dash";
	    CharCodes[CharCodes["Slash"] = 47] = "Slash";
	    CharCodes[CharCodes["Zero"] = 48] = "Zero";
	    CharCodes[CharCodes["Nine"] = 57] = "Nine";
	    CharCodes[CharCodes["Semi"] = 59] = "Semi";
	    CharCodes[CharCodes["Lt"] = 60] = "Lt";
	    CharCodes[CharCodes["Eq"] = 61] = "Eq";
	    CharCodes[CharCodes["Gt"] = 62] = "Gt";
	    CharCodes[CharCodes["Questionmark"] = 63] = "Questionmark";
	    CharCodes[CharCodes["UpperA"] = 65] = "UpperA";
	    CharCodes[CharCodes["LowerA"] = 97] = "LowerA";
	    CharCodes[CharCodes["UpperF"] = 70] = "UpperF";
	    CharCodes[CharCodes["LowerF"] = 102] = "LowerF";
	    CharCodes[CharCodes["UpperZ"] = 90] = "UpperZ";
	    CharCodes[CharCodes["LowerZ"] = 122] = "LowerZ";
	    CharCodes[CharCodes["LowerX"] = 120] = "LowerX";
	    CharCodes[CharCodes["OpeningSquareBracket"] = 91] = "OpeningSquareBracket";
	})(CharCodes || (CharCodes = {}));
	/** All the states the tokenizer can be in. */
	var State;
	(function (State) {
	    State[State["Text"] = 1] = "Text";
	    State[State["BeforeTagName"] = 2] = "BeforeTagName";
	    State[State["InTagName"] = 3] = "InTagName";
	    State[State["InSelfClosingTag"] = 4] = "InSelfClosingTag";
	    State[State["BeforeClosingTagName"] = 5] = "BeforeClosingTagName";
	    State[State["InClosingTagName"] = 6] = "InClosingTagName";
	    State[State["AfterClosingTagName"] = 7] = "AfterClosingTagName";
	    // Attributes
	    State[State["BeforeAttributeName"] = 8] = "BeforeAttributeName";
	    State[State["InAttributeName"] = 9] = "InAttributeName";
	    State[State["AfterAttributeName"] = 10] = "AfterAttributeName";
	    State[State["BeforeAttributeValue"] = 11] = "BeforeAttributeValue";
	    State[State["InAttributeValueDq"] = 12] = "InAttributeValueDq";
	    State[State["InAttributeValueSq"] = 13] = "InAttributeValueSq";
	    State[State["InAttributeValueNq"] = 14] = "InAttributeValueNq";
	    // Declarations
	    State[State["BeforeDeclaration"] = 15] = "BeforeDeclaration";
	    State[State["InDeclaration"] = 16] = "InDeclaration";
	    // Processing instructions
	    State[State["InProcessingInstruction"] = 17] = "InProcessingInstruction";
	    // Comments & CDATA
	    State[State["BeforeComment"] = 18] = "BeforeComment";
	    State[State["CDATASequence"] = 19] = "CDATASequence";
	    State[State["DeclarationSequence"] = 20] = "DeclarationSequence";
	    State[State["InSpecialComment"] = 21] = "InSpecialComment";
	    State[State["InCommentLike"] = 22] = "InCommentLike";
	    // Special tags
	    State[State["SpecialStartSequence"] = 23] = "SpecialStartSequence";
	    State[State["InSpecialTag"] = 24] = "InSpecialTag";
	    State[State["InPlainText"] = 25] = "InPlainText";
	    State[State["InEntity"] = 26] = "InEntity";
	})(State || (State = {}));
	function isWhitespace(c) {
	    return (c === CharCodes.Space ||
	        c === CharCodes.NewLine ||
	        c === CharCodes.Tab ||
	        c === CharCodes.FormFeed ||
	        c === CharCodes.CarriageReturn);
	}
	function isEndOfTagSection(c) {
	    return c === CharCodes.Slash || c === CharCodes.Gt || isWhitespace(c);
	}
	function isASCIIAlpha(c) {
	    return ((c >= CharCodes.LowerA && c <= CharCodes.LowerZ) ||
	        (c >= CharCodes.UpperA && c <= CharCodes.UpperZ));
	}
	/**
	 * Quote style used for parsed attributes.
	 */
	var QuoteType;
	(function (QuoteType) {
	    QuoteType[QuoteType["NoValue"] = 0] = "NoValue";
	    QuoteType[QuoteType["Unquoted"] = 1] = "Unquoted";
	    QuoteType[QuoteType["Single"] = 2] = "Single";
	    QuoteType[QuoteType["Double"] = 3] = "Double";
	})(QuoteType || (QuoteType = {}));
	/**
	 * Sequences used to match longer strings.
	 *
	 * We don't have `Script`, `Style`, or `Title` here. Instead, we re-use the *End
	 * sequences with an increased offset.
	 */
	const Sequences = {
	    Empty: new Uint8Array(0),
	    Cdata: new Uint8Array([0x43, 0x44, 0x41, 0x54, 0x41, 0x5b]), // CDATA[
	    CdataEnd: new Uint8Array([0x5d, 0x5d, 0x3e]), // ]]>
	    CommentEnd: new Uint8Array([0x2d, 0x2d, 0x21, 0x3e]), // `--!>`
	    Doctype: new Uint8Array([0x64, 0x6f, 0x63, 0x74, 0x79, 0x70, 0x65]), // `doctype`
	    IframeEnd: new Uint8Array([0x3c, 0x2f, 0x69, 0x66, 0x72, 0x61, 0x6d, 0x65]), // `</iframe`
	    NoembedEnd: new Uint8Array([
	        0x3c, 0x2f, 0x6e, 0x6f, 0x65, 0x6d, 0x62, 0x65, 0x64,
	    ]), // `</noembed`
	    NoframesEnd: new Uint8Array([
	        0x3c, 0x2f, 0x6e, 0x6f, 0x66, 0x72, 0x61, 0x6d, 0x65, 0x73,
	    ]), // `</noframes`
	    Plaintext: new Uint8Array([
	        0x3c, 0x2f, 0x70, 0x6c, 0x61, 0x69, 0x6e, 0x74, 0x65, 0x78, 0x74,
	    ]), // `</plaintext`
	    ScriptEnd: new Uint8Array([0x3c, 0x2f, 0x73, 0x63, 0x72, 0x69, 0x70, 0x74]), // `</script`
	    StyleEnd: new Uint8Array([0x3c, 0x2f, 0x73, 0x74, 0x79, 0x6c, 0x65]), // `</style`
	    TitleEnd: new Uint8Array([0x3c, 0x2f, 0x74, 0x69, 0x74, 0x6c, 0x65]), // `</title`
	    TextareaEnd: new Uint8Array([
	        0x3c, 0x2f, 0x74, 0x65, 0x78, 0x74, 0x61, 0x72, 0x65, 0x61,
	    ]), // `</textarea`
	    XmpEnd: new Uint8Array([0x3c, 0x2f, 0x78, 0x6d, 0x70]), // `</xmp`
	};
	/**
	 * Maps the first lowercase character of an HTML tag name to the sequence
	 * used for special-tag detection.  All sequences share a common layout
	 * where index 2 is the first tag-name character, so matching always
	 * continues from offset 3.
	 */
	const specialStartSequences = new Map([
	    [Sequences.IframeEnd[2], Sequences.IframeEnd],
	    [Sequences.NoembedEnd[2], Sequences.NoembedEnd],
	    [Sequences.Plaintext[2], Sequences.Plaintext],
	    [Sequences.ScriptEnd[2], Sequences.ScriptEnd],
	    [Sequences.TitleEnd[2], Sequences.TitleEnd],
	    [Sequences.XmpEnd[2], Sequences.XmpEnd],
	]);
	/**
	 * Tokenizer implementation used by `Parser`.
	 */
	class Tokenizer {
	    cbs;
	    /** The current state the tokenizer is in. */
	    state = State.Text;
	    /** The read buffer. */
	    buffer = "";
	    /** The beginning of the section that is currently being read. */
	    sectionStart = 0;
	    /** The index within the buffer that we are currently looking at. */
	    index = 0;
	    /** The start of the last entity. */
	    entityStart = 0;
	    /** Some behavior, eg. when decoding entities, is done while we are in another state. This keeps track of the other state type. */
	    baseState = State.Text;
	    /** For special parsing behavior inside of script and style tags. */
	    isSpecial = false;
	    /** Indicates whether the tokenizer has been paused. */
	    running = true;
	    /** The offset of the current buffer. */
	    offset = 0;
	    xmlMode;
	    decodeEntities;
	    recognizeSelfClosing;
	    entityDecoder;
	    constructor({ xmlMode = false, decodeEntities = true, recognizeSelfClosing = xmlMode, }, cbs) {
	        this.cbs = cbs;
	        this.xmlMode = xmlMode;
	        this.decodeEntities = decodeEntities;
	        this.recognizeSelfClosing = recognizeSelfClosing;
	        this.entityDecoder = new EntityDecoder(xmlMode ? xmlDecodeTree : htmlDecodeTree, (cp, consumed) => this.emitCodePoint(cp, consumed));
	    }
	    reset() {
	        this.state = State.Text;
	        this.buffer = "";
	        this.sectionStart = 0;
	        this.index = 0;
	        this.baseState = State.Text;
	        this.isSpecial = false;
	        this.currentSequence = Sequences.Empty;
	        this.sequenceIndex = 0;
	        this.running = true;
	        this.offset = 0;
	    }
	    write(chunk) {
	        this.offset += this.buffer.length;
	        this.buffer = chunk;
	        this.parse();
	    }
	    end() {
	        if (this.running)
	            this.finish();
	    }
	    pause() {
	        this.running = false;
	    }
	    resume() {
	        this.running = true;
	        if (this.index < this.buffer.length + this.offset) {
	            this.parse();
	        }
	    }
	    stateText(c) {
	        if (c === CharCodes.Lt ||
	            (!this.decodeEntities && this.fastForwardTo(CharCodes.Lt))) {
	            if (this.index > this.sectionStart) {
	                this.cbs.ontext(this.sectionStart, this.index);
	            }
	            this.state = State.BeforeTagName;
	            this.sectionStart = this.index;
	        }
	        else if (this.decodeEntities && c === CharCodes.Amp) {
	            this.startEntity();
	        }
	    }
	    currentSequence = Sequences.Empty;
	    sequenceIndex = 0;
	    enterTagBody() {
	        if (this.currentSequence === Sequences.Plaintext) {
	            this.currentSequence = Sequences.Empty;
	            this.state = State.InPlainText;
	        }
	        else if (this.isSpecial) {
	            this.state = State.InSpecialTag;
	            this.sequenceIndex = 0;
	        }
	        else {
	            this.state = State.Text;
	        }
	    }
	    /**
	     * Match the opening tag name against an HTML text-only tag sequence.
	     *
	     * Some tags share an initial prefix (`script`/`style`, `title`/`textarea`,
	     * `noembed`/`noframes`), so we may switch to an alternate sequence at the
	     * first distinguishing byte.  On a successful full match we fall back to
	     * the normal tag-name state; a later `>` will enter raw-text, RCDATA, or
	     * plaintext mode based on `currentSequence` / `isSpecial`.
	     * @param c Current character code point.
	     */
	    stateSpecialStartSequence(c) {
	        const lower = c | 0x20;
	        // Still matching — check for an alternate sequence at branch points.
	        if (this.sequenceIndex < this.currentSequence.length) {
	            if (lower === this.currentSequence[this.sequenceIndex]) {
	                this.sequenceIndex++;
	                return;
	            }
	            if (this.sequenceIndex === 3) {
	                if (this.currentSequence === Sequences.ScriptEnd &&
	                    lower === Sequences.StyleEnd[3]) {
	                    this.currentSequence = Sequences.StyleEnd;
	                    this.sequenceIndex = 4;
	                    return;
	                }
	                if (this.currentSequence === Sequences.TitleEnd &&
	                    lower === Sequences.TextareaEnd[3]) {
	                    this.currentSequence = Sequences.TextareaEnd;
	                    this.sequenceIndex = 4;
	                    return;
	                }
	            }
	            else if (this.sequenceIndex === 4 &&
	                this.currentSequence === Sequences.NoembedEnd &&
	                lower === Sequences.NoframesEnd[4]) {
	                this.currentSequence = Sequences.NoframesEnd;
	                this.sequenceIndex = 5;
	                return;
	            }
	        }
	        else if (isEndOfTagSection(c)) {
	            // Full match on a valid tag boundary — keep the sequence.
	            this.sequenceIndex = 0;
	            this.state = State.InTagName;
	            this.stateInTagName(c);
	            return;
	        }
	        // No match — abandon special-tag detection.
	        this.isSpecial = false;
	        this.currentSequence = Sequences.Empty;
	        this.sequenceIndex = 0;
	        this.state = State.InTagName;
	        this.stateInTagName(c);
	    }
	    stateCDATASequence(c) {
	        if (c === Sequences.Cdata[this.sequenceIndex]) {
	            if (++this.sequenceIndex === Sequences.Cdata.length) {
	                this.state = State.InCommentLike;
	                this.currentSequence = Sequences.CdataEnd;
	                this.sequenceIndex = 0;
	                this.sectionStart = this.index + 1;
	            }
	        }
	        else {
	            this.sequenceIndex = 0;
	            if (this.xmlMode) {
	                this.state = State.InDeclaration;
	                this.stateInDeclaration(c); // Reconsume the character
	            }
	            else {
	                this.state = State.InSpecialComment;
	                this.stateInSpecialComment(c); // Reconsume the character
	            }
	        }
	    }
	    /**
	     * When we wait for one specific character, we can speed things up
	     * by skipping through the buffer until we find it.
	     * @param c Current character code point.
	     * @returns Whether the character was found.
	     */
	    fastForwardTo(c) {
	        while (++this.index < this.buffer.length + this.offset) {
	            if (this.buffer.charCodeAt(this.index - this.offset) === c) {
	                return true;
	            }
	        }
	        /*
	         * We increment the index at the end of the `parse` loop,
	         * so set it to `buffer.length - 1` here.
	         *
	         * TODO: Refactor `parse` to increment index before calling states.
	         */
	        this.index = this.buffer.length + this.offset - 1;
	        return false;
	    }
	    /**
	     * Emit a comment token and return to the text state.
	     * @param offset Number of characters in the end sequence that have already been matched.
	     */
	    emitComment(offset) {
	        this.cbs.oncomment(this.sectionStart, this.index, offset);
	        this.sequenceIndex = 0;
	        this.sectionStart = this.index + 1;
	        this.state = State.Text;
	    }
	    /**
	     * Comments and CDATA end with `-->` and `]]>`.
	     *
	     * Their common qualities are:
	     * - Their end sequences have a distinct character they start with.
	     * - That character is then repeated, so we have to check multiple repeats.
	     * - All characters but the start character of the sequence can be skipped.
	     * @param c Current character code point.
	     */
	    stateInCommentLike(c) {
	        if (!this.xmlMode &&
	            this.currentSequence === Sequences.CommentEnd &&
	            this.sequenceIndex <= 1 &&
	            /*
	             * We're still at the very start of the comment: the only
	             * characters consumed since `<!--` are the dashes that
	             * advanced sequenceIndex (0 for `<!-->`, 1 for `<!--->`).
	             */
	            this.index === this.sectionStart + this.sequenceIndex &&
	            c === CharCodes.Gt) {
	            // Abruptly closed empty HTML comment.
	            this.emitComment(this.sequenceIndex);
	        }
	        else if (this.currentSequence === Sequences.CommentEnd &&
	            this.sequenceIndex === 2 &&
	            c === CharCodes.Gt) {
	            // `!` is optional here, so the same sequence also accepts `-->`.
	            this.emitComment(2);
	        }
	        else if (this.currentSequence === Sequences.CommentEnd &&
	            this.sequenceIndex === this.currentSequence.length - 1 &&
	            c !== CharCodes.Gt) {
	            this.sequenceIndex = Number(c === CharCodes.Dash);
	        }
	        else if (c === this.currentSequence[this.sequenceIndex]) {
	            if (++this.sequenceIndex === this.currentSequence.length) {
	                if (this.currentSequence === Sequences.CdataEnd) {
	                    this.cbs.oncdata(this.sectionStart, this.index, 2);
	                }
	                else {
	                    this.cbs.oncomment(this.sectionStart, this.index, 3);
	                }
	                this.sequenceIndex = 0;
	                this.sectionStart = this.index + 1;
	                this.state = State.Text;
	            }
	        }
	        else if (this.sequenceIndex === 0) {
	            // Fast-forward to the first character of the sequence
	            if (this.fastForwardTo(this.currentSequence[0])) {
	                this.sequenceIndex = 1;
	            }
	        }
	        else if (c !== this.currentSequence[this.sequenceIndex - 1]) {
	            // Allow long sequences, eg. --->, ]]]>
	            this.sequenceIndex = 0;
	        }
	    }
	    /**
	     * HTML only allows ASCII alpha characters (a-z and A-Z) at the beginning of a tag name.
	     *
	     * XML allows a lot more characters here (@see https://www.w3.org/TR/REC-xml/#NT-NameStartChar).
	     * We allow anything that wouldn't end the tag.
	     * @param c Current character code point.
	     */
	    isTagStartChar(c) {
	        return this.xmlMode ? !isEndOfTagSection(c) : isASCIIAlpha(c);
	    }
	    /**
	     * Scan raw-text / RCDATA content for the matching end tag.
	     *
	     * For RCDATA tags (`<title>`, `<textarea>`) entities are decoded inline.
	     * For raw-text tags (`<script>`, `<style>`, etc.) we fast-forward to `<`.
	     * @param c Current character code point.
	     */
	    stateInSpecialTag(c) {
	        if (this.sequenceIndex === this.currentSequence.length) {
	            if (isEndOfTagSection(c)) {
	                const endOfText = this.index - this.currentSequence.length;
	                if (this.sectionStart < endOfText) {
	                    // Spoof the index so that reported locations match up.
	                    const actualIndex = this.index;
	                    this.index = endOfText;
	                    this.cbs.ontext(this.sectionStart, endOfText);
	                    this.index = actualIndex;
	                }
	                this.isSpecial = false;
	                this.sectionStart = endOfText + 2; // Skip over the `</`
	                this.stateInClosingTagName(c);
	                return; // We are done; skip the rest of the function.
	            }
	            this.sequenceIndex = 0;
	        }
	        if ((c | 0x20) === this.currentSequence[this.sequenceIndex]) {
	            this.sequenceIndex += 1;
	        }
	        else if (this.sequenceIndex === 0) {
	            if (this.currentSequence === Sequences.TitleEnd ||
	                this.currentSequence === Sequences.TextareaEnd) {
	                // RCDATA tags have to parse entities while still looking for their end tag.
	                if (this.decodeEntities && c === CharCodes.Amp) {
	                    this.startEntity();
	                }
	            }
	            else if (this.fastForwardTo(CharCodes.Lt)) {
	                // Outside of RCDATA tags, we can fast-forward.
	                this.sequenceIndex = 1;
	            }
	        }
	        else {
	            // If we see a `<`, set the sequence index to 1; useful for eg. `<</script>`.
	            this.sequenceIndex = Number(c === CharCodes.Lt);
	        }
	    }
	    stateBeforeTagName(c) {
	        if (c === CharCodes.ExclamationMark) {
	            this.state = State.BeforeDeclaration;
	            this.sectionStart = this.index + 1;
	        }
	        else if (c === CharCodes.Questionmark) {
	            if (this.xmlMode) {
	                this.state = State.InProcessingInstruction;
	                this.sequenceIndex = 0;
	                this.sectionStart = this.index + 1;
	            }
	            else {
	                this.state = State.InSpecialComment;
	                this.sectionStart = this.index;
	            }
	        }
	        else if (this.isTagStartChar(c)) {
	            this.sectionStart = this.index;
	            const special = this.xmlMode || this.cbs.isInForeignContext?.()
	                ? undefined
	                : specialStartSequences.get(c | 0x20);
	            if (special === undefined) {
	                this.state = State.InTagName;
	            }
	            else {
	                this.isSpecial = true;
	                this.currentSequence = special;
	                this.sequenceIndex = 3;
	                this.state = State.SpecialStartSequence;
	            }
	        }
	        else if (c === CharCodes.Slash) {
	            this.state = State.BeforeClosingTagName;
	        }
	        else {
	            this.state = State.Text;
	            this.stateText(c);
	        }
	    }
	    stateInTagName(c) {
	        if (isEndOfTagSection(c)) {
	            this.cbs.onopentagname(this.sectionStart, this.index);
	            this.sectionStart = -1;
	            this.state = State.BeforeAttributeName;
	            this.stateBeforeAttributeName(c);
	        }
	    }
	    stateBeforeClosingTagName(c) {
	        if (isWhitespace(c)) {
	            if (this.xmlMode) ;
	            else {
	                this.state = State.InSpecialComment;
	                this.sectionStart = this.index;
	            }
	        }
	        else if (c === CharCodes.Gt) {
	            this.state = State.Text;
	            if (!this.xmlMode) {
	                this.sectionStart = this.index + 1;
	            }
	        }
	        else {
	            this.state = this.isTagStartChar(c)
	                ? State.InClosingTagName
	                : State.InSpecialComment;
	            this.sectionStart = this.index;
	        }
	    }
	    stateInClosingTagName(c) {
	        if (isEndOfTagSection(c)) {
	            this.cbs.onclosetag(this.sectionStart, this.index);
	            this.sectionStart = -1;
	            this.state = State.AfterClosingTagName;
	            this.stateAfterClosingTagName(c);
	        }
	    }
	    stateAfterClosingTagName(c) {
	        // Skip everything until ">"
	        if (c === CharCodes.Gt || this.fastForwardTo(CharCodes.Gt)) {
	            this.state = State.Text;
	            this.sectionStart = this.index + 1;
	        }
	    }
	    stateBeforeAttributeName(c) {
	        if (c === CharCodes.Gt) {
	            this.cbs.onopentagend(this.index);
	            this.enterTagBody();
	            this.sectionStart = this.index + 1;
	        }
	        else if (c === CharCodes.Slash) {
	            this.state = State.InSelfClosingTag;
	        }
	        else if (!isWhitespace(c)) {
	            this.state = State.InAttributeName;
	            this.sectionStart = this.index;
	        }
	    }
	    /**
	     * Handle `/` before `>` in an opening tag.
	     *
	     * In HTML mode, text-only tags ignore the self-closing flag and still enter
	     * their raw-text/RCDATA/plaintext state unless self-closing tags are being
	     * recognized. In XML mode, or for ordinary tags, the tokenizer returns to
	     * regular text parsing after emitting the self-closing callback.
	     * @param c Current character code point.
	     */
	    stateInSelfClosingTag(c) {
	        if (c === CharCodes.Gt) {
	            this.cbs.onselfclosingtag(this.index);
	            this.sectionStart = this.index + 1;
	            if (!this.recognizeSelfClosing) {
	                this.enterTagBody();
	                return;
	            }
	            this.state = State.Text;
	            this.isSpecial = false; // Reset special state, in case of self-closing special tags
	            this.currentSequence = Sequences.Empty;
	        }
	        else if (!isWhitespace(c)) {
	            this.state = State.BeforeAttributeName;
	            this.stateBeforeAttributeName(c);
	        }
	    }
	    stateInAttributeName(c) {
	        if (c === CharCodes.Eq || isEndOfTagSection(c)) {
	            this.cbs.onattribname(this.sectionStart, this.index);
	            this.sectionStart = this.index;
	            this.state = State.AfterAttributeName;
	            this.stateAfterAttributeName(c);
	        }
	    }
	    stateAfterAttributeName(c) {
	        if (c === CharCodes.Eq) {
	            this.state = State.BeforeAttributeValue;
	        }
	        else if (c === CharCodes.Slash || c === CharCodes.Gt) {
	            this.cbs.onattribend(QuoteType.NoValue, this.sectionStart);
	            this.sectionStart = -1;
	            this.state = State.BeforeAttributeName;
	            this.stateBeforeAttributeName(c);
	        }
	        else if (!isWhitespace(c)) {
	            this.cbs.onattribend(QuoteType.NoValue, this.sectionStart);
	            this.state = State.InAttributeName;
	            this.sectionStart = this.index;
	        }
	    }
	    stateBeforeAttributeValue(c) {
	        if (c === CharCodes.DoubleQuote) {
	            this.state = State.InAttributeValueDq;
	            this.sectionStart = this.index + 1;
	        }
	        else if (c === CharCodes.SingleQuote) {
	            this.state = State.InAttributeValueSq;
	            this.sectionStart = this.index + 1;
	        }
	        else if (!isWhitespace(c)) {
	            this.sectionStart = this.index;
	            this.state = State.InAttributeValueNq;
	            this.stateInAttributeValueNoQuotes(c); // Reconsume token
	        }
	    }
	    handleInAttributeValue(c, quote) {
	        if (c === quote ||
	            (!this.decodeEntities && this.fastForwardTo(quote))) {
	            this.cbs.onattribdata(this.sectionStart, this.index);
	            this.sectionStart = -1;
	            this.cbs.onattribend(quote === CharCodes.DoubleQuote
	                ? QuoteType.Double
	                : QuoteType.Single, this.index + 1);
	            this.state = State.BeforeAttributeName;
	        }
	        else if (this.decodeEntities && c === CharCodes.Amp) {
	            this.startEntity();
	        }
	    }
	    stateInAttributeValueDoubleQuotes(c) {
	        this.handleInAttributeValue(c, CharCodes.DoubleQuote);
	    }
	    stateInAttributeValueSingleQuotes(c) {
	        this.handleInAttributeValue(c, CharCodes.SingleQuote);
	    }
	    stateInAttributeValueNoQuotes(c) {
	        if (isWhitespace(c) || c === CharCodes.Gt) {
	            this.cbs.onattribdata(this.sectionStart, this.index);
	            this.sectionStart = -1;
	            this.cbs.onattribend(QuoteType.Unquoted, this.index);
	            this.state = State.BeforeAttributeName;
	            this.stateBeforeAttributeName(c);
	        }
	        else if (this.decodeEntities && c === CharCodes.Amp) {
	            this.startEntity();
	        }
	    }
	    /**
	     * Distinguish between CDATA, declarations, HTML comments, and HTML bogus
	     * comments after `<!`.
	     *
	     * In HTML mode, only real comments and doctypes stay on declaration paths;
	     * everything else becomes a bogus comment terminated by the next `>`.
	     * @param c Current character code point.
	     */
	    stateBeforeDeclaration(c) {
	        if (c === CharCodes.OpeningSquareBracket) {
	            this.state = State.CDATASequence;
	            this.sequenceIndex = 0;
	        }
	        else if (this.xmlMode) {
	            this.state =
	                c === CharCodes.Dash
	                    ? State.BeforeComment
	                    : State.InDeclaration;
	        }
	        else if ((c | 0x20) === Sequences.Doctype[0]) {
	            this.state = State.DeclarationSequence;
	            this.currentSequence = Sequences.Doctype;
	            this.sequenceIndex = 1;
	        }
	        else if (c === CharCodes.Gt) {
	            this.cbs.oncomment(this.sectionStart, this.index, 0);
	            this.state = State.Text;
	            this.sectionStart = this.index + 1;
	        }
	        else if (c === CharCodes.Dash) {
	            this.state = State.BeforeComment;
	        }
	        else {
	            this.state = State.InSpecialComment;
	        }
	    }
	    /**
	     * Continue matching `doctype` after `<!d`.
	     *
	     * A full `doctype` match stays on the declaration path; any other name falls
	     * back to an HTML bogus comment, which matches browser behavior for
	     * non-doctype `<!...>` constructs.
	     * @param c Current character code point.
	     */
	    stateDeclarationSequence(c) {
	        if (this.sequenceIndex === this.currentSequence.length) {
	            this.state = State.InDeclaration;
	            this.stateInDeclaration(c);
	        }
	        else if ((c | 0x20) === this.currentSequence[this.sequenceIndex]) {
	            this.sequenceIndex += 1;
	        }
	        else if (c === CharCodes.Gt) {
	            this.cbs.oncomment(this.sectionStart, this.index, 0);
	            this.state = State.Text;
	            this.sectionStart = this.index + 1;
	        }
	        else {
	            this.state = State.InSpecialComment;
	        }
	    }
	    stateInDeclaration(c) {
	        if (c === CharCodes.Gt || this.fastForwardTo(CharCodes.Gt)) {
	            this.cbs.ondeclaration(this.sectionStart, this.index);
	            this.state = State.Text;
	            this.sectionStart = this.index + 1;
	        }
	    }
	    /**
	     * XML processing instructions (`<?...?>`).
	     *
	     * In HTML mode `<?` is routed to `InSpecialComment` instead, so this
	     * state is only reachable in XML mode.
	     * @param c Current character code point.
	     */
	    stateInProcessingInstruction(c) {
	        if (c === CharCodes.Questionmark) {
	            // Remember that we just consumed `?`, so the next `>` closes the PI.
	            this.sequenceIndex = 1;
	        }
	        else if (c === CharCodes.Gt && this.sequenceIndex === 1) {
	            this.cbs.onprocessinginstruction(this.sectionStart, this.index - 1);
	            this.sequenceIndex = 0;
	            this.state = State.Text;
	            this.sectionStart = this.index + 1;
	        }
	        else {
	            // Keep scanning for the next `?`, which can start a closing `?>`.
	            this.sequenceIndex = Number(this.fastForwardTo(CharCodes.Questionmark));
	        }
	    }
	    stateBeforeComment(c) {
	        if (c === CharCodes.Dash) {
	            this.state = State.InCommentLike;
	            this.currentSequence = Sequences.CommentEnd;
	            this.sequenceIndex = 0;
	            this.sectionStart = this.index + 1;
	        }
	        else if (this.xmlMode) {
	            this.state = State.InDeclaration;
	        }
	        else if (c === CharCodes.Gt) {
	            this.cbs.oncomment(this.sectionStart, this.index, 0);
	            this.state = State.Text;
	            this.sectionStart = this.index + 1;
	        }
	        else {
	            this.state = State.InSpecialComment;
	        }
	    }
	    stateInSpecialComment(c) {
	        if (c === CharCodes.Gt || this.fastForwardTo(CharCodes.Gt)) {
	            this.cbs.oncomment(this.sectionStart, this.index, 0);
	            this.state = State.Text;
	            this.sectionStart = this.index + 1;
	        }
	    }
	    startEntity() {
	        this.baseState = this.state;
	        this.state = State.InEntity;
	        this.entityStart = this.index;
	        this.entityDecoder.startEntity(this.xmlMode
	            ? DecodingMode.Strict
	            : this.baseState === State.Text ||
	                this.baseState === State.InSpecialTag
	                ? DecodingMode.Legacy
	                : DecodingMode.Attribute);
	    }
	    stateInEntity() {
	        const indexInBuffer = this.index - this.offset;
	        const length = this.entityDecoder.write(this.buffer, indexInBuffer);
	        // If `length` is positive, we are done with the entity.
	        if (length >= 0) {
	            this.state = this.baseState;
	            if (length === 0) {
	                this.index -= 1;
	            }
	        }
	        else {
	            if (indexInBuffer < this.buffer.length &&
	                this.buffer.charCodeAt(indexInBuffer) === CharCodes.Amp) {
	                this.state = this.baseState;
	                this.index -= 1;
	                return;
	            }
	            // Mark buffer as consumed.
	            this.index = this.offset + this.buffer.length - 1;
	        }
	    }
	    /**
	     * Remove data that has already been consumed from the buffer.
	     */
	    cleanup() {
	        // If we are inside of text or attributes, emit what we already have.
	        if (this.running && this.sectionStart !== this.index) {
	            if (this.state === State.Text ||
	                this.state === State.InPlainText ||
	                (this.state === State.InSpecialTag && this.sequenceIndex === 0)) {
	                this.cbs.ontext(this.sectionStart, this.index);
	                this.sectionStart = this.index;
	            }
	            else if (this.state === State.InAttributeValueDq ||
	                this.state === State.InAttributeValueSq ||
	                this.state === State.InAttributeValueNq) {
	                this.cbs.onattribdata(this.sectionStart, this.index);
	                this.sectionStart = this.index;
	            }
	        }
	    }
	    shouldContinue() {
	        return this.index < this.buffer.length + this.offset && this.running;
	    }
	    /**
	     * Iterates through the buffer, calling the function corresponding to the current state.
	     *
	     * States that are more likely to be hit are higher up, as a performance improvement.
	     */
	    parse() {
	        while (this.shouldContinue()) {
	            const c = this.buffer.charCodeAt(this.index - this.offset);
	            switch (this.state) {
	                case State.Text: {
	                    this.stateText(c);
	                    break;
	                }
	                case State.InPlainText: {
	                    // Skip to end of buffer; cleanup() emits the text.
	                    this.index = this.buffer.length + this.offset - 1;
	                    break;
	                }
	                case State.SpecialStartSequence: {
	                    this.stateSpecialStartSequence(c);
	                    break;
	                }
	                case State.InSpecialTag: {
	                    this.stateInSpecialTag(c);
	                    break;
	                }
	                case State.CDATASequence: {
	                    this.stateCDATASequence(c);
	                    break;
	                }
	                case State.DeclarationSequence: {
	                    this.stateDeclarationSequence(c);
	                    break;
	                }
	                case State.InAttributeValueDq: {
	                    this.stateInAttributeValueDoubleQuotes(c);
	                    break;
	                }
	                case State.InAttributeName: {
	                    this.stateInAttributeName(c);
	                    break;
	                }
	                case State.InCommentLike: {
	                    this.stateInCommentLike(c);
	                    break;
	                }
	                case State.InSpecialComment: {
	                    this.stateInSpecialComment(c);
	                    break;
	                }
	                case State.BeforeAttributeName: {
	                    this.stateBeforeAttributeName(c);
	                    break;
	                }
	                case State.InTagName: {
	                    this.stateInTagName(c);
	                    break;
	                }
	                case State.InClosingTagName: {
	                    this.stateInClosingTagName(c);
	                    break;
	                }
	                case State.BeforeTagName: {
	                    this.stateBeforeTagName(c);
	                    break;
	                }
	                case State.AfterAttributeName: {
	                    this.stateAfterAttributeName(c);
	                    break;
	                }
	                case State.InAttributeValueSq: {
	                    this.stateInAttributeValueSingleQuotes(c);
	                    break;
	                }
	                case State.BeforeAttributeValue: {
	                    this.stateBeforeAttributeValue(c);
	                    break;
	                }
	                case State.BeforeClosingTagName: {
	                    this.stateBeforeClosingTagName(c);
	                    break;
	                }
	                case State.AfterClosingTagName: {
	                    this.stateAfterClosingTagName(c);
	                    break;
	                }
	                case State.InAttributeValueNq: {
	                    this.stateInAttributeValueNoQuotes(c);
	                    break;
	                }
	                case State.InSelfClosingTag: {
	                    this.stateInSelfClosingTag(c);
	                    break;
	                }
	                case State.InDeclaration: {
	                    this.stateInDeclaration(c);
	                    break;
	                }
	                case State.BeforeDeclaration: {
	                    this.stateBeforeDeclaration(c);
	                    break;
	                }
	                case State.BeforeComment: {
	                    this.stateBeforeComment(c);
	                    break;
	                }
	                case State.InProcessingInstruction: {
	                    this.stateInProcessingInstruction(c);
	                    break;
	                }
	                case State.InEntity: {
	                    this.stateInEntity();
	                    break;
	                }
	            }
	            this.index++;
	        }
	        this.cleanup();
	    }
	    finish() {
	        if (this.state === State.InEntity) {
	            this.entityDecoder.end();
	            this.state = this.baseState;
	        }
	        this.handleTrailingData();
	        this.cbs.onend();
	    }
	    handleTrailingCommentLikeData(endIndex) {
	        if (this.state !== State.InCommentLike) {
	            return false;
	        }
	        if (this.currentSequence === Sequences.CdataEnd) {
	            if (this.xmlMode) {
	                if (this.sectionStart < endIndex) {
	                    this.cbs.oncdata(this.sectionStart, endIndex, 0);
	                }
	            }
	            else {
	                /* In HTML mode, unclosed CDATA is a bogus comment. */
	                const cdataStart = this.sectionStart - Sequences.Cdata.length - 1;
	                this.cbs.oncomment(cdataStart, endIndex, 0);
	            }
	        }
	        else {
	            const offset = this.xmlMode
	                ? 0
	                : Math.min(this.sequenceIndex, Sequences.CommentEnd.length - 1);
	            this.cbs.oncomment(this.sectionStart, endIndex, offset);
	        }
	        return true;
	    }
	    handleTrailingMarkupDeclaration(endIndex) {
	        if (this.xmlMode) {
	            switch (this.state) {
	                case State.InSpecialComment:
	                case State.BeforeComment:
	                case State.CDATASequence:
	                case State.DeclarationSequence:
	                case State.InDeclaration: {
	                    this.cbs.ontext(this.sectionStart, endIndex);
	                    return true;
	                }
	                default: {
	                    return false;
	                }
	            }
	        }
	        switch (this.state) {
	            case State.BeforeDeclaration:
	            case State.InSpecialComment:
	            case State.BeforeComment:
	            case State.CDATASequence: {
	                this.cbs.oncomment(this.sectionStart, endIndex, 0);
	                return true;
	            }
	            case State.DeclarationSequence: {
	                if (this.sequenceIndex !== Sequences.Doctype.length) {
	                    this.cbs.oncomment(this.sectionStart, endIndex, 0);
	                }
	                return true;
	            }
	            case State.InDeclaration: {
	                return true;
	            }
	            default: {
	                return false;
	            }
	        }
	    }
	    /** Handle any trailing data. */
	    handleTrailingData() {
	        const endIndex = this.buffer.length + this.offset;
	        if (this.handleTrailingCommentLikeData(endIndex) ||
	            this.handleTrailingMarkupDeclaration(endIndex)) {
	            return;
	        }
	        // If there is no remaining data, we are done.
	        if (this.sectionStart >= endIndex) {
	            return;
	        }
	        switch (this.state) {
	            case State.InTagName:
	            case State.BeforeAttributeName:
	            case State.BeforeAttributeValue:
	            case State.AfterAttributeName:
	            case State.InAttributeName:
	            case State.InAttributeValueSq:
	            case State.InAttributeValueDq:
	            case State.InAttributeValueNq:
	            case State.InClosingTagName: {
	                /*
	                 * If we are currently in an opening or closing tag, us not calling the
	                 * respective callback signals that the tag should be ignored.
	                 */
	                break;
	            }
	            default: {
	                this.cbs.ontext(this.sectionStart, endIndex);
	            }
	        }
	    }
	    emitCodePoint(cp, consumed) {
	        if (this.baseState !== State.Text &&
	            this.baseState !== State.InSpecialTag) {
	            if (this.sectionStart < this.entityStart) {
	                this.cbs.onattribdata(this.sectionStart, this.entityStart);
	            }
	            this.sectionStart = this.entityStart + consumed;
	            this.index = this.sectionStart - 1;
	            this.cbs.onattribentity(cp);
	        }
	        else {
	            if (this.sectionStart < this.entityStart) {
	                this.cbs.ontext(this.sectionStart, this.entityStart);
	            }
	            this.sectionStart = this.entityStart + consumed;
	            this.index = this.sectionStart - 1;
	            this.cbs.ontextentity(cp, this.sectionStart);
	        }
	    }
	}

	const { fromCodePoint } = String;
	const formTags = new Set([
	    "input",
	    "option",
	    "optgroup",
	    "select",
	    "button",
	    "datalist",
	    "textarea",
	]);
	const pTag = new Set(["p"]);
	const headingTags = new Set(["h1", "h2", "h3", "h4", "h5", "h6", "p"]);
	const tableSectionTags = new Set(["thead", "tbody"]);
	const ddtTags = new Set(["dd", "dt"]);
	const rtpTags = new Set(["rt", "rp"]);
	const openImpliesClose = new Map([
	    ["tr", new Set(["tr", "th", "td"])],
	    ["th", new Set(["th"])],
	    ["td", new Set(["thead", "th", "td"])],
	    ["body", new Set(["head", "link", "script"])],
	    ["a", new Set(["a"])],
	    ["li", new Set(["li"])],
	    ["p", pTag],
	    ["h1", headingTags],
	    ["h2", headingTags],
	    ["h3", headingTags],
	    ["h4", headingTags],
	    ["h5", headingTags],
	    ["h6", headingTags],
	    ["select", formTags],
	    ["input", formTags],
	    ["output", formTags],
	    ["button", formTags],
	    ["datalist", formTags],
	    ["textarea", formTags],
	    ["option", new Set(["option"])],
	    ["optgroup", new Set(["optgroup", "option"])],
	    ["dd", ddtTags],
	    ["dt", ddtTags],
	    ["address", pTag],
	    ["article", pTag],
	    ["aside", pTag],
	    ["blockquote", pTag],
	    ["details", pTag],
	    ["div", pTag],
	    ["dl", pTag],
	    ["fieldset", pTag],
	    ["figcaption", pTag],
	    ["figure", pTag],
	    ["footer", pTag],
	    ["form", pTag],
	    ["header", pTag],
	    ["hr", pTag],
	    ["main", pTag],
	    ["nav", pTag],
	    ["ol", pTag],
	    ["pre", pTag],
	    ["section", pTag],
	    ["table", pTag],
	    ["ul", pTag],
	    ["rt", rtpTags],
	    ["rp", rtpTags],
	    ["tbody", tableSectionTags],
	    ["tfoot", tableSectionTags],
	]);
	const DOCUMENT_TYPE = "doctype";
	const voidElements$1 = new Set([
	    "area",
	    "base",
	    "basefont",
	    "br",
	    "col",
	    "command",
	    "embed",
	    "frame",
	    "hr",
	    "img",
	    "input",
	    "isindex",
	    "keygen",
	    "link",
	    "meta",
	    "param",
	    "source",
	    "track",
	    "wbr",
	]);
	const foreignContextElements = new Set(["math", "svg"]);
	/**
	 * Elements that can be used to integrate HTML content within foreign namespaces (e.g., SVG or MathML).
	 *
	 * Entries must use the SVG-adjusted casing (e.g. "foreignObject" not
	 * "foreignobject") since they are compared against adjusted tag names.
	 */
	const htmlIntegrationElements = new Set([
	    "mi",
	    "mo",
	    "mn",
	    "ms",
	    "mtext",
	    "annotation-xml",
	    "foreignObject",
	    "desc",
	    "title",
	]);
	const svgTagNameAdjustments = new Map([
	    ["altglyph", "altGlyph"],
	    ["altglyphdef", "altGlyphDef"],
	    ["altglyphitem", "altGlyphItem"],
	    ["animatecolor", "animateColor"],
	    ["animatemotion", "animateMotion"],
	    ["animatetransform", "animateTransform"],
	    ["clippath", "clipPath"],
	    ["feblend", "feBlend"],
	    ["fecolormatrix", "feColorMatrix"],
	    ["fecomponenttransfer", "feComponentTransfer"],
	    ["fecomposite", "feComposite"],
	    ["feconvolvematrix", "feConvolveMatrix"],
	    ["fediffuselighting", "feDiffuseLighting"],
	    ["fedisplacementmap", "feDisplacementMap"],
	    ["fedistantlight", "feDistantLight"],
	    ["fedropshadow", "feDropShadow"],
	    ["feflood", "feFlood"],
	    ["fefunca", "feFuncA"],
	    ["fefuncb", "feFuncB"],
	    ["fefuncg", "feFuncG"],
	    ["fefuncr", "feFuncR"],
	    ["fegaussianblur", "feGaussianBlur"],
	    ["feimage", "feImage"],
	    ["femerge", "feMerge"],
	    ["femergenode", "feMergeNode"],
	    ["femorphology", "feMorphology"],
	    ["feoffset", "feOffset"],
	    ["fepointlight", "fePointLight"],
	    ["fespecularlighting", "feSpecularLighting"],
	    ["fespotlight", "feSpotLight"],
	    ["fetile", "feTile"],
	    ["feturbulence", "feTurbulence"],
	    ["foreignobject", "foreignObject"],
	    ["glyphref", "glyphRef"],
	    ["lineargradient", "linearGradient"],
	    ["radialgradient", "radialGradient"],
	    ["textpath", "textPath"],
	]);
	var ForeignContext;
	(function (ForeignContext) {
	    ForeignContext[ForeignContext["None"] = 0] = "None";
	    ForeignContext[ForeignContext["Svg"] = 1] = "Svg";
	    ForeignContext[ForeignContext["MathML"] = 2] = "MathML";
	})(ForeignContext || (ForeignContext = {}));
	const reNameEnd = /\s|\//;
	/**
	 * Incremental parser implementation.
	 */
	class Parser {
	    options;
	    /** The start index of the last event. */
	    startIndex = 0;
	    /** The end index of the last event. */
	    endIndex = 0;
	    /**
	     * Store the start index of the current open tag,
	     * so we can update the start index for attributes.
	     */
	    openTagStart = 0;
	    tagname = "";
	    attribname = "";
	    attribvalue = "";
	    attribs = null;
	    stack = [];
	    foreignContext;
	    cbs;
	    lowerCaseTagNames;
	    lowerCaseAttributeNames;
	    recognizeSelfClosing;
	    /** We are parsing HTML. Inverse of the `xmlMode` option. */
	    htmlMode;
	    tokenizer;
	    buffers = [];
	    bufferOffset = 0;
	    /** The index of the last written buffer. Used when resuming after a `pause()`. */
	    writeIndex = 0;
	    /** Indicates whether the parser has finished running / `.end` has been called. */
	    ended = false;
	    constructor(cbs, options = {}) {
	        this.options = options;
	        this.cbs = cbs ?? {};
	        this.htmlMode = !this.options.xmlMode;
	        this.lowerCaseTagNames = options.lowerCaseTags ?? this.htmlMode;
	        this.lowerCaseAttributeNames =
	            options.lowerCaseAttributeNames ?? this.htmlMode;
	        this.recognizeSelfClosing =
	            options.recognizeSelfClosing ?? !this.htmlMode;
	        this.tokenizer = new (options.Tokenizer ?? Tokenizer)(this.options, this);
	        this.foreignContext = [ForeignContext.None];
	        this.cbs.onparserinit?.(this);
	    }
	    // Tokenizer event handlers
	    /**
	     * @param start Start index for the current parser event.
	     * @param endIndex End index for the current parser event.
	     * @internal
	     */
	    ontext(start, endIndex) {
	        const data = this.getSlice(start, endIndex);
	        this.endIndex = endIndex - 1;
	        this.cbs.ontext?.(data);
	        this.startIndex = endIndex;
	    }
	    /**
	     * @param cp Current Unicode code point.
	     * @param endIndex End index for the current parser event.
	     * @internal
	     */
	    ontextentity(cp, endIndex) {
	        this.endIndex = endIndex - 1;
	        this.cbs.ontext?.(fromCodePoint(cp));
	        this.startIndex = endIndex;
	    }
	    /** @internal */
	    isInForeignContext() {
	        return this.foreignContext[0] !== ForeignContext.None;
	    }
	    /**
	     * Checks if the current tag is a void element. Override this if you want
	     * to specify your own additional void elements.
	     * @param name Name of the pseudo selector.
	     */
	    isVoidElement(name) {
	        return this.htmlMode && voidElements$1.has(name);
	    }
	    /**
	     * Read a tag name from the buffer.
	     *
	     * When `lowerCaseTagNames` is enabled (the default in HTML mode), the name
	     * is lowercased and may be adjusted for SVG casing or the `image` → `img`
	     * alias.
	     * @param start Start index of the tag name in the buffer.
	     * @param endIndex End index of the tag name in the buffer.
	     */
	    readTagName(start, endIndex) {
	        const name = this.lowerCaseTagNames
	            ? this.getSlice(start, endIndex).toLowerCase()
	            : this.getSlice(start, endIndex);
	        if (!(this.lowerCaseTagNames && this.htmlMode)) {
	            return name;
	        }
	        if (this.foreignContext[0] === ForeignContext.Svg) {
	            return svgTagNameAdjustments.get(name) ?? name;
	        }
	        /*
	         * Closing tags for SVG elements inside HTML integration points
	         * (e.g. </foreignObject> while inside its own content) need case
	         * adjustment so the name matches what was pushed to the stack.
	         * `foreignContext.length > 1` means a foreign ancestor exists —
	         * the base [None] entry plus at least one pushed context.
	         */
	        if (this.foreignContext.length > 1) {
	            const adjusted = svgTagNameAdjustments.get(name);
	            if (adjusted !== undefined && this.stack.includes(adjusted)) {
	                return adjusted;
	            }
	        }
	        if (!this.isInForeignContext()) {
	            return name === "image" ? "img" : name;
	        }
	        return name;
	    }
	    /**
	     * @param start Start index for the current parser event.
	     * @param endIndex End index for the current parser event.
	     * @internal
	     */
	    onopentagname(start, endIndex) {
	        this.endIndex = endIndex;
	        this.emitOpenTag(this.readTagName(start, endIndex));
	    }
	    emitOpenTag(name) {
	        this.openTagStart = this.startIndex;
	        this.tagname = name;
	        /*
	         * The spec ignores a second <form> when one is already open.
	         * Setting tagname to "" suppresses all downstream effects: attribs
	         * stays null so endOpenTag is a no-op, and closeCurrentTag can't
	         * match "" on the stack.
	         */
	        if (this.htmlMode && name === "form" && this.stack.includes("form")) {
	            this.tagname = "";
	            return;
	        }
	        const impliesClose = this.htmlMode && openImpliesClose.get(name);
	        if (impliesClose) {
	            while (this.stack.length > 0 && impliesClose.has(this.stack[0])) {
	                this.popElement(true);
	            }
	        }
	        if (!this.isVoidElement(name)) {
	            this.stack.unshift(name);
	            if (this.htmlMode) {
	                if (name === "svg") {
	                    this.foreignContext.unshift(ForeignContext.Svg);
	                }
	                else if (name === "math") {
	                    this.foreignContext.unshift(ForeignContext.MathML);
	                }
	                else if (htmlIntegrationElements.has(name)) {
	                    this.foreignContext.unshift(ForeignContext.None);
	                }
	            }
	        }
	        this.cbs.onopentagname?.(name);
	        if (this.cbs.onopentag)
	            this.attribs = {};
	    }
	    endOpenTag(isImplied) {
	        this.startIndex = this.openTagStart;
	        if (this.attribs) {
	            this.cbs.onopentag?.(this.tagname, this.attribs, isImplied);
	            this.attribs = null;
	        }
	        if (this.cbs.onclosetag && this.isVoidElement(this.tagname)) {
	            this.cbs.onclosetag(this.tagname, true);
	        }
	        this.tagname = "";
	    }
	    /**
	     * @param endIndex End index for the current parser event.
	     * @internal
	     */
	    onopentagend(endIndex) {
	        this.endIndex = endIndex;
	        this.endOpenTag(false);
	        // Set `startIndex` for next node
	        this.startIndex = endIndex + 1;
	    }
	    /**
	     * @param start Start index for the current parser event.
	     * @param endIndex End index for the current parser event.
	     * @internal
	     */
	    onclosetag(start, endIndex) {
	        this.endIndex = endIndex;
	        const name = this.readTagName(start, endIndex);
	        if (!this.isVoidElement(name)) {
	            const pos = this.stack.indexOf(name);
	            if (pos !== -1) {
	                for (let index = 0; index < pos; index++) {
	                    this.popElement(true);
	                }
	                this.popElement(false);
	            }
	            else if (this.htmlMode && name === "p") {
	                // Implicit open before close
	                this.emitOpenTag("p");
	                this.closeCurrentTag(true);
	            }
	        }
	        else if (this.htmlMode && name === "br") {
	            // We can't use `emitOpenTag` for implicit open, as `br` would be implicitly closed.
	            this.cbs.onopentagname?.("br");
	            this.cbs.onopentag?.("br", {}, true);
	            this.cbs.onclosetag?.("br", false);
	        }
	        // Set `startIndex` for next node
	        this.startIndex = endIndex + 1;
	    }
	    /**
	     * @param endIndex End index for the current parser event.
	     * @internal
	     */
	    onselfclosingtag(endIndex) {
	        this.endIndex = endIndex;
	        if (this.recognizeSelfClosing || this.isInForeignContext()) {
	            this.closeCurrentTag(false);
	            // Set `startIndex` for next node
	            this.startIndex = endIndex + 1;
	        }
	        else {
	            // Ignore the fact that the tag is self-closing.
	            this.onopentagend(endIndex);
	        }
	    }
	    /**
	     * Pop the top element off the stack, emit a close event, and maintain
	     * the foreign context stack.
	     * @param implied Whether this close is implied (not from an explicit end tag).
	     */
	    popElement(implied) {
	        // biome-ignore lint/style/noNonNullAssertion: The element is guaranteed to exist.
	        const element = this.stack.shift();
	        if (this.htmlMode &&
	            (foreignContextElements.has(element) ||
	                htmlIntegrationElements.has(element))) {
	            this.foreignContext.shift();
	        }
	        this.cbs.onclosetag?.(element, implied);
	    }
	    closeCurrentTag(isOpenImplied) {
	        const name = this.tagname;
	        this.endOpenTag(isOpenImplied);
	        // Self-closing tags will be on the top of the stack
	        if (this.stack[0] === name) {
	            this.popElement(!isOpenImplied);
	        }
	    }
	    /**
	     * @param start Start index for the current parser event.
	     * @param endIndex End index for the current parser event.
	     * @internal
	     */
	    onattribname(start, endIndex) {
	        this.startIndex = start;
	        const name = this.getSlice(start, endIndex);
	        this.attribname = this.lowerCaseAttributeNames
	            ? name.toLowerCase()
	            : name;
	    }
	    /**
	     * @param start Start index for the current parser event.
	     * @param endIndex End index for the current parser event.
	     * @internal
	     */
	    onattribdata(start, endIndex) {
	        this.attribvalue += this.getSlice(start, endIndex);
	    }
	    /**
	     * @param cp Current Unicode code point.
	     * @internal
	     */
	    onattribentity(cp) {
	        this.attribvalue += fromCodePoint(cp);
	    }
	    /**
	     * @param quote Quote type used for the current attribute.
	     * @param endIndex End index for the current parser event.
	     * @internal
	     */
	    onattribend(quote, endIndex) {
	        this.endIndex = endIndex;
	        this.cbs.onattribute?.(this.attribname, this.attribvalue, quote === QuoteType.Double
	            ? '"'
	            : quote === QuoteType.Single
	                ? "'"
	                : quote === QuoteType.NoValue
	                    ? undefined
	                    : null);
	        if (this.attribs && !Object.hasOwn(this.attribs, this.attribname)) {
	            this.attribs[this.attribname] = this.attribvalue;
	        }
	        this.attribvalue = "";
	    }
	    getInstructionName(value) {
	        const index = value.search(reNameEnd);
	        let name = index < 0 ? value : value.substr(0, index);
	        if (this.lowerCaseTagNames) {
	            name = name.toLowerCase();
	        }
	        return name;
	    }
	    /**
	     * @param start Start index for the current parser event.
	     * @param endIndex End index for the current parser event.
	     * @internal
	     */
	    ondeclaration(start, endIndex) {
	        this.endIndex = endIndex;
	        const value = this.getSlice(start, endIndex);
	        if (this.cbs.onprocessinginstruction) {
	            /*
	             * In HTML mode, ondeclaration is only reached for DOCTYPE
	             * (the tokenizer routes everything else to bogus comments).
	             */
	            const name = this.htmlMode
	                ? this.lowerCaseTagNames
	                    ? DOCUMENT_TYPE
	                    : value.slice(0, DOCUMENT_TYPE.length)
	                : this.getInstructionName(value);
	            this.cbs.onprocessinginstruction(`!${name}`, `!${value}`);
	        }
	        // Set `startIndex` for next node
	        this.startIndex = endIndex + 1;
	    }
	    /**
	     * @param start Start index for the current parser event.
	     * @param endIndex End index for the current parser event.
	     * @internal
	     */
	    onprocessinginstruction(start, endIndex) {
	        this.endIndex = endIndex;
	        const value = this.getSlice(start, endIndex);
	        if (this.cbs.onprocessinginstruction) {
	            const name = this.getInstructionName(value);
	            this.cbs.onprocessinginstruction(`?${name}`, `?${value}`);
	        }
	        // Set `startIndex` for next node
	        this.startIndex = endIndex + 1;
	    }
	    /**
	     * @param start Start index for the current parser event.
	     * @param endIndex End index for the current parser event.
	     * @param offset Offset applied when computing parser indices.
	     * @internal
	     */
	    oncomment(start, endIndex, offset) {
	        this.endIndex = endIndex;
	        this.cbs.oncomment?.(this.getSlice(start, endIndex - offset));
	        this.cbs.oncommentend?.();
	        // Set `startIndex` for next node
	        this.startIndex = endIndex + 1;
	    }
	    /**
	     * @param start Start index for the current parser event.
	     * @param endIndex End index for the current parser event.
	     * @param offset Offset applied when computing parser indices.
	     * @internal
	     */
	    oncdata(start, endIndex, offset) {
	        this.endIndex = endIndex;
	        const value = this.getSlice(start, endIndex - offset);
	        if (!this.htmlMode || this.options.recognizeCDATA) {
	            this.cbs.oncdatastart?.();
	            this.cbs.ontext?.(value);
	            this.cbs.oncdataend?.();
	        }
	        else if (this.isInForeignContext()) {
	            this.cbs.ontext?.(value);
	        }
	        else {
	            this.cbs.oncomment?.(`[CDATA[${value}]]`);
	            this.cbs.oncommentend?.();
	        }
	        // Set `startIndex` for next node
	        this.startIndex = endIndex + 1;
	    }
	    /** @internal */
	    onend() {
	        if (this.cbs.onclosetag) {
	            // Set the end index for all remaining tags
	            this.endIndex = this.startIndex;
	            for (let index = 0; index < this.stack.length; index++) {
	                this.cbs.onclosetag(this.stack[index], true);
	            }
	        }
	        this.cbs.onend?.();
	    }
	    /**
	     * Resets the parser to a blank state, ready to parse a new HTML document
	     */
	    reset() {
	        this.cbs.onreset?.();
	        this.tokenizer.reset();
	        this.tagname = "";
	        this.attribname = "";
	        this.attribvalue = "";
	        this.attribs = null;
	        this.stack.length = 0;
	        this.startIndex = 0;
	        this.endIndex = 0;
	        this.cbs.onparserinit?.(this);
	        this.buffers.length = 0;
	        this.foreignContext.length = 0;
	        this.foreignContext.unshift(ForeignContext.None);
	        this.bufferOffset = 0;
	        this.writeIndex = 0;
	        this.ended = false;
	    }
	    /**
	     * Resets the parser, then parses a complete document and
	     * pushes it to the handler.
	     * @param data Document to parse.
	     */
	    parseComplete(data) {
	        this.reset();
	        this.end(data);
	    }
	    getSlice(start, end) {
	        if (start === end) {
	            return "";
	        }
	        while (start - this.bufferOffset >= this.buffers[0].length) {
	            this.shiftBuffer();
	        }
	        let slice = this.buffers[0].slice(start - this.bufferOffset, end - this.bufferOffset);
	        while (end - this.bufferOffset > this.buffers[0].length) {
	            this.shiftBuffer();
	            slice += this.buffers[0].slice(0, end - this.bufferOffset);
	        }
	        return slice;
	    }
	    shiftBuffer() {
	        this.bufferOffset += this.buffers[0].length;
	        this.writeIndex--;
	        this.buffers.shift();
	    }
	    /**
	     * Parses a chunk of data and calls the corresponding callbacks.
	     * @param chunk Chunk to parse.
	     */
	    write(chunk) {
	        if (this.ended) {
	            this.cbs.onerror?.(new Error(".write() after done!"));
	            return;
	        }
	        this.buffers.push(chunk);
	        if (this.tokenizer.running) {
	            this.tokenizer.write(chunk);
	            this.writeIndex++;
	        }
	    }
	    /**
	     * Parses the end of the buffer and clears the stack, calls onend.
	     * @param chunk Optional final chunk to parse.
	     */
	    end(chunk) {
	        if (this.ended) {
	            this.cbs.onerror?.(new Error(".end() after done!"));
	            return;
	        }
	        if (chunk)
	            this.write(chunk);
	        this.ended = true;
	        this.tokenizer.end();
	    }
	    /**
	     * Pauses parsing. The parser won't emit events until `resume` is called.
	     */
	    pause() {
	        this.tokenizer.pause();
	    }
	    /**
	     * Resumes parsing after `pause` was called.
	     */
	    resume() {
	        this.tokenizer.resume();
	        while (this.tokenizer.running &&
	            this.writeIndex < this.buffers.length) {
	            this.tokenizer.write(this.buffers[this.writeIndex++]);
	        }
	        if (this.ended)
	            this.tokenizer.end();
	    }
	}

	/** Types of elements found in htmlparser2's DOM */
	var ElementType;
	(function (ElementType) {
	    /** Type for the root element of a document */
	    ElementType["Root"] = "root";
	    /** Type for Text */
	    ElementType["Text"] = "text";
	    /** Type for <? ... ?> */
	    ElementType["Directive"] = "directive";
	    /** Type for <!-- ... --> */
	    ElementType["Comment"] = "comment";
	    /** Type for <script> tags */
	    ElementType["Script"] = "script";
	    /** Type for <style> tags */
	    ElementType["Style"] = "style";
	    /** Type for Any tag */
	    ElementType["Tag"] = "tag";
	    /** Type for <![CDATA[ ... ]]> */
	    ElementType["CDATA"] = "cdata";
	    /** Type for <!doctype ...> */
	    ElementType["Doctype"] = "doctype";
	})(ElementType || (ElementType = {}));
	/**
	 * Tests whether an element is a tag or not.
	 * @param element Element to test
	 * @param element.type Node type discriminator to check.
	 */
	function isTag$1(element) {
	    return (element.type === ElementType.Tag ||
	        element.type === ElementType.Script ||
	        element.type === ElementType.Style);
	}
	// Exports for backwards compatibility
	/** Type for the root element of a document */
	// eslint-disable-next-line prefer-destructuring
	const Root = ElementType.Root;
	/** Type for Text */
	// eslint-disable-next-line prefer-destructuring
	const Text$1 = ElementType.Text;
	/** Type for <? ... ?> */
	// eslint-disable-next-line prefer-destructuring
	const Directive = ElementType.Directive;
	/** Type for <!-- ... --> */
	// eslint-disable-next-line prefer-destructuring
	const Comment$1 = ElementType.Comment;
	/** Type for <script> tags */
	// eslint-disable-next-line prefer-destructuring
	const Script = ElementType.Script;
	/** Type for <style> tags */
	// eslint-disable-next-line prefer-destructuring
	const Style = ElementType.Style;
	/** Type for Any tag */
	// eslint-disable-next-line prefer-destructuring
	const Tag = ElementType.Tag;
	/** Type for <![CDATA[ ... ]]> */
	// eslint-disable-next-line prefer-destructuring
	const CDATA$1 = ElementType.CDATA;
	/** Type for <!doctype ...> */
	// eslint-disable-next-line prefer-destructuring
	const Doctype = ElementType.Doctype;

	var index$1 = /*#__PURE__*/Object.freeze({
		__proto__: null,
		CDATA: CDATA$1,
		Comment: Comment$1,
		Directive: Directive,
		Doctype: Doctype,
		get ElementType () { return ElementType; },
		Root: Root,
		Script: Script,
		Style: Style,
		Tag: Tag,
		Text: Text$1,
		isTag: isTag$1
	});

	/**
	 * This object will be used as the prototype for Nodes when creating a
	 * DOM-Level-1-compliant structure.
	 */
	class Node {
	    /** Parent of the node */
	    parent = null;
	    /** Previous sibling */
	    prev = null;
	    /** Next sibling */
	    next = null;
	    /** The start index of the node. Requires `withStartIndices` on the handler to be `true. */
	    startIndex = null;
	    /** The end index of the node. Requires `withEndIndices` on the handler to be `true. */
	    endIndex = null;
	    // Read-write aliases for properties
	    /**
	     * Same as {@link parent}.
	     * [DOM spec](https://dom.spec.whatwg.org)-compatible alias.
	     */
	    get parentNode() {
	        return this.parent;
	    }
	    set parentNode(parent) {
	        this.parent = parent;
	    }
	    /**
	     * Same as {@link prev}.
	     * [DOM spec](https://dom.spec.whatwg.org)-compatible alias.
	     */
	    get previousSibling() {
	        return this.prev;
	    }
	    set previousSibling(previous) {
	        this.prev = previous;
	    }
	    /**
	     * Same as {@link next}.
	     * [DOM spec](https://dom.spec.whatwg.org)-compatible alias.
	     */
	    get nextSibling() {
	        return this.next;
	    }
	    set nextSibling(next) {
	        this.next = next;
	    }
	    /**
	     * Clone this node, and optionally its children.
	     * @param recursive Clone child nodes as well.
	     * @returns A clone of the node.
	     */
	    cloneNode(recursive = false) {
	        return cloneNode(this, recursive);
	    }
	}
	/**
	 * A node that contains some data.
	 */
	class DataNode extends Node {
	    data;
	    /**
	     * @param data The content of the data node
	     */
	    constructor(data) {
	        super();
	        this.data = data;
	    }
	    /**
	     * Same as {@link data}.
	     * [DOM spec](https://dom.spec.whatwg.org)-compatible alias.
	     */
	    get nodeValue() {
	        return this.data;
	    }
	    set nodeValue(data) {
	        this.data = data;
	    }
	}
	/**
	 * Text within the document.
	 */
	class Text extends DataNode {
	    type = ElementType.Text;
	    get nodeType() {
	        return 3;
	    }
	}
	/**
	 * Comments within the document.
	 */
	class Comment extends DataNode {
	    type = ElementType.Comment;
	    get nodeType() {
	        return 8;
	    }
	}
	/**
	 * Processing instructions, including doc types.
	 */
	class ProcessingInstruction extends DataNode {
	    type = ElementType.Directive;
	    name;
	    constructor(name, data) {
	        super(data);
	        this.name = name;
	    }
	    get nodeType() {
	        return 1;
	    }
	    /** If this is a doctype, the document type name (parse5 only). */
	    "x-name";
	    /** If this is a doctype, the document type public identifier (parse5 only). */
	    "x-publicId";
	    /** If this is a doctype, the document type system identifier (parse5 only). */
	    "x-systemId";
	}
	/**
	 * A node that can have children.
	 */
	class NodeWithChildren extends Node {
	    children;
	    /**
	     * @param children Children of the node. Only certain node types can have children.
	     */
	    constructor(children) {
	        super();
	        this.children = children;
	    }
	    // Aliases
	    /** First child of the node. */
	    get firstChild() {
	        return this.children[0] ?? null;
	    }
	    /** Last child of the node. */
	    get lastChild() {
	        return this.children.length > 0
	            ? this.children[this.children.length - 1]
	            : null;
	    }
	    /**
	     * Same as {@link children}.
	     * [DOM spec](https://dom.spec.whatwg.org)-compatible alias.
	     */
	    get childNodes() {
	        return this.children;
	    }
	    set childNodes(children) {
	        this.children = children;
	    }
	}
	/**
	 * CDATA nodes.
	 */
	class CDATA extends NodeWithChildren {
	    type = ElementType.CDATA;
	    get nodeType() {
	        return 4;
	    }
	}
	/**
	 * The root node of the document.
	 */
	class Document extends NodeWithChildren {
	    type = ElementType.Root;
	    get nodeType() {
	        return 9;
	    }
	}
	/**
	 * An element within the DOM.
	 */
	class Element extends NodeWithChildren {
	    name;
	    attribs;
	    type;
	    /**
	     * @param name Name of the tag, eg. `div`, `span`.
	     * @param attribs Object mapping attribute names to attribute values.
	     * @param children Children of the node.
	     * @param type Node type used for the new node instance.
	     */
	    constructor(name, attribs, children = [], type = name === "script"
	        ? ElementType.Script
	        : name === "style"
	            ? ElementType.Style
	            : ElementType.Tag) {
	        super(children);
	        this.name = name;
	        this.attribs = attribs;
	        this.type = type;
	    }
	    get nodeType() {
	        return 1;
	    }
	    // DOM Level 1 aliases
	    /**
	     * Same as {@link name}.
	     * [DOM spec](https://dom.spec.whatwg.org)-compatible alias.
	     */
	    get tagName() {
	        return this.name;
	    }
	    set tagName(name) {
	        this.name = name;
	    }
	    get attributes() {
	        return Object.keys(this.attribs).map((name) => ({
	            name,
	            value: this.attribs[name],
	            namespace: this["x-attribsNamespace"]?.[name],
	            prefix: this["x-attribsPrefix"]?.[name],
	        }));
	    }
	    /** Element namespace (parse5 only). */
	    namespace;
	    /** Element attribute namespaces (parse5 only). */
	    "x-attribsNamespace";
	    /** Element attribute namespace-related prefixes (parse5 only). */
	    "x-attribsPrefix";
	}
	/**
	 * Checks if `node` is an element node.
	 * @param node Node to check.
	 * @returns `true` if the node is an element node.
	 */
	function isTag(node) {
	    return isTag$1(node);
	}
	/**
	 * Checks if `node` is a CDATA node.
	 * @param node Node to check.
	 * @returns `true` if the node is a CDATA node.
	 */
	function isCDATA(node) {
	    return node.type === ElementType.CDATA;
	}
	/**
	 * Checks if `node` is a text node.
	 * @param node Node to check.
	 * @returns `true` if the node is a text node.
	 */
	function isText(node) {
	    return node.type === ElementType.Text;
	}
	/**
	 * Checks if `node` is a comment node.
	 * @param node Node to check.
	 * @returns `true` if the node is a comment node.
	 */
	function isComment(node) {
	    return node.type === ElementType.Comment;
	}
	/**
	 * Checks if `node` is a directive node.
	 * @param node Node to check.
	 * @returns `true` if the node is a directive node.
	 */
	function isDirective(node) {
	    return node.type === ElementType.Directive;
	}
	/**
	 * Checks if `node` is a document node.
	 * @param node Node to check.
	 * @returns `true` if the node is a document node.
	 */
	function isDocument(node) {
	    return node.type === ElementType.Root;
	}
	/**
	 * Checks if `node` has children.
	 * @param node Node to check.
	 * @returns `true` if the node has children.
	 */
	function hasChildren(node) {
	    return Object.hasOwn(node, "children");
	}
	/**
	 * Clone a node, and optionally its children.
	 * @param node Node to clone.
	 * @param recursive Clone child nodes as well.
	 * @returns A clone of the node.
	 */
	function cloneNode(node, recursive = false) {
	    let result;
	    if (isText(node)) {
	        result = new Text(node.data);
	    }
	    else if (isComment(node)) {
	        result = new Comment(node.data);
	    }
	    else if (isTag(node)) {
	        const children = recursive ? cloneChildren(node.children) : [];
	        const clone = new Element(node.name, { ...node.attribs }, children);
	        for (const child of children) {
	            child.parent = clone;
	        }
	        if (node.namespace != null) {
	            clone.namespace = node.namespace;
	        }
	        if (node["x-attribsNamespace"]) {
	            clone["x-attribsNamespace"] = { ...node["x-attribsNamespace"] };
	        }
	        if (node["x-attribsPrefix"]) {
	            clone["x-attribsPrefix"] = { ...node["x-attribsPrefix"] };
	        }
	        result = clone;
	    }
	    else if (isCDATA(node)) {
	        const children = recursive ? cloneChildren(node.children) : [];
	        const clone = new CDATA(children);
	        for (const child of children) {
	            child.parent = clone;
	        }
	        result = clone;
	    }
	    else if (isDocument(node)) {
	        const children = recursive ? cloneChildren(node.children) : [];
	        const clone = new Document(children);
	        for (const child of children) {
	            child.parent = clone;
	        }
	        if (node["x-mode"]) {
	            clone["x-mode"] = node["x-mode"];
	        }
	        result = clone;
	    }
	    else if (isDirective(node)) {
	        const instruction = new ProcessingInstruction(node.name, node.data);
	        if (node["x-name"] != null) {
	            instruction["x-name"] = node["x-name"];
	            instruction["x-publicId"] = node["x-publicId"];
	            instruction["x-systemId"] = node["x-systemId"];
	        }
	        result = instruction;
	    }
	    else {
	        throw new Error(`Not implemented yet: ${node.type}`);
	    }
	    result.startIndex = node.startIndex;
	    result.endIndex = node.endIndex;
	    if (node.sourceCodeLocation != null) {
	        result.sourceCodeLocation = node.sourceCodeLocation;
	    }
	    return result;
	}
	/**
	 * Clone a list of child nodes.
	 * @param childs The child nodes to clone.
	 * @returns A list of cloned child nodes.
	 */
	function cloneChildren(childs) {
	    const children = childs.map((child) => cloneNode(child, true));
	    for (let index = 1; index < children.length; index++) {
	        children[index].prev = children[index - 1];
	        children[index - 1].next = children[index];
	    }
	    return children;
	}

	// Default options
	const defaultOptions = {
	    withStartIndices: false,
	    withEndIndices: false,
	    xmlMode: false,
	};
	/**
	 * Event-based handler that builds a DOM tree from parser callbacks.
	 */
	class DomHandler {
	    /** The elements of the DOM */
	    dom = [];
	    /** The root element for the DOM */
	    root = new Document(this.dom);
	    /** Called once parsing has completed. */
	    callback;
	    /** Settings for the handler. */
	    options;
	    /** Callback whenever a tag is closed. */
	    elementCB;
	    /** Indicated whether parsing has been completed. */
	    done = false;
	    /** Stack of open tags. */
	    tagStack = [this.root];
	    /** A data node that is still being written to. */
	    lastNode = null;
	    /** Reference to the parser instance. Used for location information. */
	    parser = null;
	    /**
	     * @param callback Called once parsing has completed.
	     * @param options Settings for the handler.
	     * @param elementCB Callback whenever a tag is closed.
	     */
	    constructor(callback, options, elementCB) {
	        // Make it possible to skip arguments, for backwards-compatibility
	        if (typeof options === "function") {
	            elementCB = options;
	            options = defaultOptions;
	        }
	        if (typeof callback === "object") {
	            options = callback;
	            callback = undefined;
	        }
	        this.callback = callback ?? null;
	        this.options = options ?? defaultOptions;
	        this.elementCB = elementCB ?? null;
	    }
	    onparserinit(parser) {
	        this.parser = parser;
	    }
	    // Resets the handler back to starting state
	    onreset() {
	        this.dom = [];
	        this.root = new Document(this.dom);
	        this.done = false;
	        this.tagStack = [this.root];
	        this.lastNode = null;
	        this.parser = null;
	    }
	    // Signals the handler that parsing is done
	    onend() {
	        if (this.done)
	            return;
	        this.done = true;
	        this.parser = null;
	        this.handleCallback(null);
	    }
	    onerror(error) {
	        this.handleCallback(error);
	    }
	    onclosetag() {
	        this.lastNode = null;
	        const element = this.tagStack.pop();
	        if (this.options.withEndIndices && this.parser) {
	            element.endIndex = this.parser.endIndex;
	        }
	        if (this.elementCB)
	            this.elementCB(element);
	    }
	    onopentag(name, attribs) {
	        const type = this.options.xmlMode ? ElementType.Tag : undefined;
	        const element = new Element(name, attribs, undefined, type);
	        this.addNode(element);
	        this.tagStack.push(element);
	    }
	    ontext(data) {
	        const { lastNode } = this;
	        if (lastNode && lastNode.type === ElementType.Text) {
	            lastNode.data += data;
	            if (this.options.withEndIndices && this.parser) {
	                lastNode.endIndex = this.parser.endIndex;
	            }
	        }
	        else {
	            const node = new Text(data);
	            this.addNode(node);
	            this.lastNode = node;
	        }
	    }
	    oncomment(data) {
	        if (this.lastNode && this.lastNode.type === ElementType.Comment) {
	            this.lastNode.data += data;
	            return;
	        }
	        const node = new Comment(data);
	        this.addNode(node);
	        this.lastNode = node;
	    }
	    oncommentend() {
	        this.lastNode = null;
	    }
	    oncdatastart() {
	        const text = new Text("");
	        const node = new CDATA([text]);
	        this.addNode(node);
	        text.parent = node;
	        this.lastNode = text;
	    }
	    oncdataend() {
	        this.lastNode = null;
	    }
	    onprocessinginstruction(name, data) {
	        const node = new ProcessingInstruction(name, data);
	        this.addNode(node);
	    }
	    handleCallback(error) {
	        if (typeof this.callback === "function") {
	            this.callback(error, this.dom);
	        }
	        else if (error) {
	            throw error;
	        }
	    }
	    addNode(node) {
	        const parent = this.tagStack[this.tagStack.length - 1];
	        const previousSibling = parent.children[parent.children.length - 1];
	        if (this.options.withStartIndices && this.parser) {
	            node.startIndex = this.parser.startIndex;
	        }
	        if (this.options.withEndIndices && this.parser) {
	            node.endIndex = this.parser.endIndex;
	        }
	        parent.children.push(node);
	        if (previousSibling) {
	            node.prev = previousSibling;
	            previousSibling.next = node;
	        }
	        node.parent = parent;
	        this.lastNode = null;
	    }
	}

	function filter$1(isMatch, node, shouldRecurse = true, limit = Number.POSITIVE_INFINITY) {
	    return find(isMatch, Array.isArray(node) ? node : [node], shouldRecurse, limit);
	}
	function find(isMatch, nodes, shouldRecurse, limit) {
	    const result = [];
	    if (limit <= 0)
	        return result;
	    if (!shouldRecurse) {
	        const searchedNodes = Array.isArray(nodes) ? nodes : [nodes];
	        // eslint-disable-next-line unicorn/no-for-loop -- indices and the live length, as the stack below reads them
	        for (let index = 0; index < searchedNodes.length; index++) {
	            const node = searchedNodes[index];
	            if (!isMatch(node))
	                continue;
	            result.push(node);
	            if (--limit <= 0)
	                break;
	        }
	        return result;
	    }
	    /** Stack of the arrays we are looking at. */
	    const nodeStack = [Array.isArray(nodes) ? nodes : [nodes]];
	    /** Stack of the indices within the arrays. */
	    const indexStack = [0];
	    while (true) {
	        const top = nodeStack.length - 1;
	        // First, check if the current array has any more elements to look at.
	        if (indexStack[top] >= nodeStack[top].length) {
	            // If we have no more arrays to look at, we are done.
	            if (indexStack.length === 1) {
	                return result;
	            }
	            // Otherwise, remove the current array from the stack.
	            nodeStack.pop();
	            indexStack.pop();
	            // Loop back to the start to continue with the next array.
	            continue;
	        }
	        const element = nodeStack[top][indexStack[top]++];
	        if (isMatch(element)) {
	            result.push(element);
	            if (--limit <= 0)
	                return result;
	        }
	        if (hasChildren(element) && element.children.length > 0) {
	            /*
	             * Add the children to the stack. We are depth-first, so this is
	             * the next array we look at.
	             */
	            indexStack.push(0);
	            nodeStack.push(element.children);
	        }
	    }
	}
	function findOne(isMatch, nodes, shouldRecurse = true) {
	    const searchedNodes = Array.isArray(nodes) ? nodes : [nodes];
	    for (const node of searchedNodes) {
	        if (isTag(node) && isMatch(node))
	            return node;
	        if (!(shouldRecurse && hasChildren(node)))
	            continue;
	        const { children } = node;
	        if (children.length > 0) {
	            const found = findOneNested(isMatch, children, 1);
	            if (found)
	                return found;
	        }
	    }
	    return null;
	}
	/**
	 * `findOne` that recurses for the first levels of nesting only.
	 *
	 * @param isMatch Function to test nodes on.
	 * @param nodes Array of nodes to search.
	 * @param depth Number of levels above `nodes` that were searched recursively.
	 * @returns The first node that passes `isMatch`.
	 */
	function findOneNested(isMatch, nodes, depth) {
	    if (depth > 256) {
	        // One iterator and its `next` per open child list, innermost last, as `for...of` reads them.
	        const root = nodes[Symbol.iterator]();
	        const stack = [{ iterator: root, next: root.next }];
	        let found = null;
	        let failure;
	        try {
	            while (stack.length > 0) {
	                // Off the stack while read: `for...of` does not close an iterator whose `next` or result throws.
	                const list = stack.pop();
	                const next = Reflect.apply(list.next, list.iterator, []);
	                if (next.done)
	                    continue;
	                const node = next.value;
	                stack.push(list);
	                if (isTag(node) && isMatch(node)) {
	                    found = node;
	                    break;
	                }
	                if (!hasChildren(node))
	                    continue;
	                const { children } = node;
	                if (children.length > 0) {
	                    const iterator = children[Symbol.iterator]();
	                    stack.push({ iterator, next: iterator.next });
	                }
	            }
	        }
	        catch (error) {
	            failure = { error };
	        }
	        // Close the open lists innermost first; as with nested `for...of`, the first error wins.
	        while (stack.length > 0) {
	            try {
	                stack.pop()?.iterator.return?.();
	            }
	            catch (error) {
	                failure ??= { error };
	            }
	        }
	        if (failure)
	            throw failure.error;
	        return found;
	    }
	    for (const node of nodes) {
	        if (isTag(node) && isMatch(node)) {
	            return node;
	        }
	        if (!hasChildren(node))
	            continue;
	        const { children } = node;
	        if (children.length > 0) {
	            const found = findOneNested(isMatch, children, depth + 1);
	            if (found)
	                return found;
	        }
	    }
	    return null;
	}
	/**
	 * Checks if a tree of nodes contains at least one node passing a test.
	 *
	 * @category Querying
	 * @param isMatch Function to test nodes on.
	 * @param nodes Array of nodes to search.
	 * @returns Whether a tree of nodes contains at least one node passing the test.
	 */
	// eslint-disable-next-line unicorn/consistent-boolean-name -- Preserve the existing exported function name.
	function existsOne(isMatch, nodes) {
	    return findOne(isMatch, nodes) !== null;
	}
	function findAll(isMatch, nodes) {
	    const result = [];
	    const nodeStack = [Array.isArray(nodes) ? nodes : [nodes]];
	    const indexStack = [0];
	    while (true) {
	        const top = nodeStack.length - 1;
	        if (indexStack[top] >= nodeStack[top].length) {
	            if (nodeStack.length === 1) {
	                return result;
	            }
	            // Otherwise, remove the current array from the stack.
	            nodeStack.pop();
	            indexStack.pop();
	            // Loop back to the start to continue with the next array.
	            continue;
	        }
	        const element = nodeStack[top][indexStack[top]++];
	        if (isTag(element) && isMatch(element))
	            result.push(element);
	        if (hasChildren(element) && element.children.length > 0) {
	            indexStack.push(0);
	            nodeStack.push(element.children);
	        }
	    }
	}

	/**
	 * Get a node's children.
	 *
	 * @category Traversal
	 * @param element Node to get the children of.
	 * @returns `element`'s children, or an empty array.
	 */
	function getChildren(element) {
	    return hasChildren(element) ? element.children : [];
	}
	function getParent(element) {
	    return element.parent || null;
	}
	/**
	 * Gets an elements siblings, including the element itself.
	 *
	 * Attempts to get the children through the element's parent first. If we don't
	 * have a parent (the element is a root node), we walk the element's `prev` &
	 * `next` to get all remaining nodes.
	 *
	 * @category Traversal
	 * @param element Element to get the siblings of.
	 * @returns `element`'s siblings, including `element`.
	 */
	function getSiblings(element) {
	    const parent = getParent(element);
	    if (parent != null)
	        return getChildren(parent);
	    const siblings = [element];
	    let { prev, next } = element;
	    while (prev != null) {
	        siblings.push(prev);
	        ({ prev } = prev);
	    }
	    if (siblings.length > 1)
	        siblings.reverse();
	    while (next != null) {
	        siblings.push(next);
	        ({ next } = next);
	    }
	    return siblings;
	}
	/**
	 * Gets an attribute from an element.
	 *
	 * @category Traversal
	 * @param element Element to check.
	 * @param name Attribute name to retrieve.
	 * @returns The element's attribute value, or `undefined`.
	 */
	function getAttributeValue(element, name) {
	    const { attribs } = element;
	    return attribs != null && Object.hasOwn(attribs, name)
	        ? attribs[name]
	        : undefined;
	}
	/**
	 * Checks whether an element has an attribute.
	 *
	 * @category Traversal
	 * @param element Element to check.
	 * @param name Attribute name to look for.
	 * @returns Returns whether `element` has the attribute `name`.
	 */
	function hasAttrib(element, name) {
	    const { attribs } = element;
	    return (attribs != null && Object.hasOwn(attribs, name) && attribs[name] != null);
	}
	/**
	 * Get the tag name of an element.
	 *
	 * @category Traversal
	 * @param element The element to get the name for.
	 * @returns The tag name of `element`.
	 */
	function getName(element) {
	    return element.name;
	}
	/**
	 * Returns the next element sibling of a node.
	 *
	 * @category Traversal
	 * @param element The element to get the next sibling of.
	 * @returns `element`'s next sibling that is a tag, or `null` if there is no next
	 * sibling.
	 */
	function nextElementSibling(element) {
	    let { next } = element;
	    while (next !== null && !isTag(next))
	        ({ next } = next);
	    return next;
	}
	/**
	 * Returns the previous element sibling of a node.
	 *
	 * @category Traversal
	 * @param element The element to get the previous sibling of.
	 * @returns `element`'s previous sibling that is a tag, or `null` if there is no
	 * previous sibling.
	 */
	function prevElementSibling(element) {
	    let { prev } = element;
	    while (prev !== null && !isTag(prev))
	        ({ prev } = prev);
	    return prev;
	}

	/**
	 * A map of functions to check nodes against.
	 */
	const Checks = {
	    tag_name(name) {
	        if (typeof name === "function") {
	            return (element) => isTag(element) && name(element.name);
	        }
	        if (name === "*") {
	            return isTag;
	        }
	        return (element) => isTag(element) && element.name === name;
	    },
	    tag_type(type) {
	        if (typeof type === "function") {
	            return (element) => type(element.type);
	        }
	        return (element) => element.type === type;
	    },
	    tag_contains(data) {
	        if (typeof data === "function") {
	            return (element) => isText(element) && data(element.data);
	        }
	        return (element) => isText(element) && element.data === data;
	    },
	};
	/**
	 * Returns a function to check whether a node has an attribute with a particular
	 * value.
	 *
	 * @param attrib Attribute to check.
	 * @param value Attribute value to look for.
	 * @returns A function to check whether the a node has an attribute with a
	 *   particular value.
	 */
	function getAttribCheck(attrib, value) {
	    if (typeof value === "function") {
	        return (element) => isTag(element) &&
	            /*
	             * Absent attributes are passed as `undefined`, although the declared parameter type is `string`.
	             * TODO(next major): Type the parameter of attribute predicates in `TestElementOpts` as `string | undefined`.
	             */
	            value(getAttributeValue(element, attrib));
	    }
	    return (element) => isTag(element) && getAttributeValue(element, attrib) === value;
	}
	/**
	 * Returns a function that returns `true` if either of the input functions
	 * returns `true` for a node.
	 *
	 * @param isFirstMatch First function to combine.
	 * @param isSecondMatch Second function to combine.
	 * @returns A function taking a node and returning `true` if either of the input
	 *   functions returns `true` for the node.
	 */
	function combineFuncs(isFirstMatch, isSecondMatch) {
	    return (element) => isFirstMatch(element) || isSecondMatch(element);
	}
	/**
	 * Returns a function that executes all checks in `options` and returns `true`
	 * if any of them match a node.
	 *
	 * @param options An object describing nodes to look for.
	 * @returns A function that executes all checks in `options` and returns `true`
	 *   if any of them match a node.
	 */
	function compileTest(options) {
	    const funcs = Object.entries(options).map(([key, value]) => Object.hasOwn(Checks, key)
	        ? Checks[key](value)
	        : getAttribCheck(key, value));
	    return funcs.length === 0 ? null : funcs.reduce(combineFuncs);
	}
	/**
	 * Checks whether a node matches the description in `options`.
	 *
	 * @category Legacy Query Functions
	 * @param options An object describing nodes to look for.
	 * @param node The element to test.
	 * @returns Whether the element matches the description in `options`.
	 */
	// eslint-disable-next-line unicorn/consistent-boolean-name -- Preserve the existing exported function name.
	function testElement(options, node) {
	    const test = compileTest(options);
	    return test ? test(node) : true;
	}
	/**
	 * Returns all nodes that match `options`.
	 *
	 * @category Legacy Query Functions
	 * @param options An object describing nodes to look for.
	 * @param nodes Nodes to search through.
	 * @param shouldRecurse Also consider child nodes.
	 * @param limit Maximum number of nodes to return.
	 * @returns All nodes that match `options`.
	 */
	function getElements(options, nodes, shouldRecurse, limit = Number.POSITIVE_INFINITY) {
	    const test = compileTest(options);
	    return test ? filter$1(test, nodes, shouldRecurse, limit) : [];
	}
	/**
	 * Returns the node with the supplied ID.
	 *
	 * @category Legacy Query Functions
	 * @param id The unique ID attribute value to look for.
	 * @param nodes Nodes to search through.
	 * @param shouldRecurse Also consider child nodes.
	 * @returns The node with the supplied ID.
	 */
	function getElementById(id, nodes, shouldRecurse = true) {
	    if (!Array.isArray(nodes))
	        nodes = [nodes];
	    return findOne(getAttribCheck("id", id), nodes, shouldRecurse);
	}
	/**
	 * Returns all nodes with the supplied `tagName`.
	 *
	 * @category Legacy Query Functions
	 * @param tagName Tag name to search for.
	 * @param nodes Nodes to search through.
	 * @param shouldRecurse Also consider child nodes.
	 * @param limit Maximum number of nodes to return.
	 * @returns All nodes with the supplied `tagName`.
	 */
	function getElementsByTagName(tagName, nodes, shouldRecurse = true, limit = Number.POSITIVE_INFINITY) {
	    return filter$1(Checks["tag_name"](tagName), nodes, shouldRecurse, limit);
	}
	/**
	 * Returns all nodes with the supplied `className`.
	 *
	 * @category Legacy Query Functions
	 * @param className Class name to search for.
	 * @param nodes Nodes to search through.
	 * @param shouldRecurse Also consider child nodes.
	 * @param limit Maximum number of nodes to return.
	 * @returns All nodes with the supplied `className`.
	 */
	function getElementsByClassName(className, nodes, shouldRecurse = true, limit = Number.POSITIVE_INFINITY) {
	    return filter$1(getAttribCheck("class", className), nodes, shouldRecurse, limit);
	}
	/**
	 * Returns all nodes with the supplied `type`.
	 *
	 * @category Legacy Query Functions
	 * @param type Element type to look for.
	 * @param nodes Nodes to search through.
	 * @param shouldRecurse Also consider child nodes.
	 * @param limit Maximum number of nodes to return.
	 * @returns All nodes with the supplied `type`.
	 */
	function getElementsByTagType(type, nodes, shouldRecurse = true, limit = Number.POSITIVE_INFINITY) {
	    return filter$1(Checks["tag_type"](type), nodes, shouldRecurse, limit);
	}

	const xmlCodeMap = new Map([
	    [34, "&quot;"],
	    [38, "&amp;"],
	    [39, "&apos;"],
	    [60, "&lt;"],
	    [62, "&gt;"],
	]);
	// For compatibility with node < 4, we wrap `codePointAt`
	/**
	 * Read a code point at a given index.
	 * @param input Input string to encode or decode.
	 * @param index Current read position in the input string.
	 */
	const getCodePoint = typeof String.prototype.codePointAt === "function"
	    ? (input, index) => input.codePointAt(index)
	    : // http://mathiasbynens.be/notes/javascript-encoding#surrogate-formulae
	        (c, index) => (c.charCodeAt(index) & 0xfc_00) === 0xd8_00
	            ? (c.charCodeAt(index) - 0xd8_00) * 0x4_00 +
	                c.charCodeAt(index + 1) -
	                0xdc_00 +
	                0x1_00_00
	            : c.charCodeAt(index);
	/**
	 * Bitset for ASCII characters that need to be escaped in XML.
	 */
	const XML_BITSET_VALUE = 0x50_00_00_c4; // 32..63 -> 34 ("),38 (&),39 ('),60 (<),62 (>)
	/**
	 * Encodes all non-ASCII characters, as well as characters not valid in XML
	 * documents using XML entities. Uses a fast bitset scan instead of RegExp.
	 *
	 * If a character has no equivalent entity, a numeric hexadecimal reference
	 * (eg. `&#xfc;`) will be used.
	 * @param input Input string to encode or decode.
	 */
	function encodeXML(input) {
	    let out;
	    let last = 0;
	    const { length } = input;
	    for (let index = 0; index < length; index++) {
	        const char = input.charCodeAt(index);
	        // Check for ASCII chars that don't need escaping
	        if (char < 0x80 &&
	            (((XML_BITSET_VALUE >>> char) & 1) === 0 || char >= 64 || char < 32)) {
	            continue;
	        }
	        if (out === undefined)
	            out = input.substring(0, index);
	        else if (last !== index)
	            out += input.substring(last, index);
	        if (char < 64) {
	            // Known replacement
	            out += xmlCodeMap.get(char);
	            last = index + 1;
	            continue;
	        }
	        // Non-ASCII: encode as numeric entity (handle surrogate pair)
	        const cp = getCodePoint(input, index);
	        out += `&#x${cp.toString(16)};`;
	        if (cp !== char)
	            index++; // Skip trailing surrogate
	        last = index + 1;
	    }
	    if (out === undefined)
	        return input;
	    if (last < length)
	        out += input.substr(last);
	    return out;
	}
	/**
	 * Creates a function that escapes all characters matched by the given regular
	 * expression using the given map of characters to escape to their entities.
	 * @param regex Regular expression to match characters to escape.
	 * @param map Map of characters to escape to their entities.
	 * @returns Function that escapes all characters matched by the given regular
	 * expression using the given map of characters to escape to their entities.
	 */
	function getEscaper(regex, map) {
	    return function escape(data) {
	        let match;
	        let lastIndex = 0;
	        let result = "";
	        while ((match = regex.exec(data))) {
	            if (lastIndex !== match.index) {
	                result += data.substring(lastIndex, match.index);
	            }
	            // We know that this character will be in the map.
	            result += map.get(match[0].charCodeAt(0));
	            // Every match will be of length 1
	            lastIndex = match.index + 1;
	        }
	        return result + data.substring(lastIndex);
	    };
	}
	/**
	 * Encodes all characters that have to be escaped in HTML attributes,
	 * following {@link https://html.spec.whatwg.org/multipage/parsing.html#escapingString}.
	 * @param data String to escape.
	 */
	const escapeAttribute = 
	/* #__PURE__ */ getEscaper(/["&\u00A0]/g, new Map([
	    [34, "&quot;"],
	    [38, "&amp;"],
	    [160, "&nbsp;"],
	]));
	/**
	 * Encodes all characters that have to be escaped in HTML text,
	 * following {@link https://html.spec.whatwg.org/multipage/parsing.html#escapingString}.
	 * @param data String to escape.
	 */
	const escapeText = /* #__PURE__ */ getEscaper(/[&<>\u00A0]/g, new Map([
	    [38, "&amp;"],
	    [60, "&lt;"],
	    [62, "&gt;"],
	    [160, "&nbsp;"],
	]));

	/**
	 * Mixed-case SVG and MathML element names recognized in foreign content.
	 * @see https://html.spec.whatwg.org/multipage/parsing.html#parsing-main-inforeign
	 */
	const elementNames = new Map("altGlyph altGlyphDef altGlyphItem animateColor animateMotion animateTransform clipPath feBlend feColorMatrix feComponentTransfer feComposite feConvolveMatrix feDiffuseLighting feDisplacementMap feDistantLight feDropShadow feFlood feFuncA feFuncB feFuncG feFuncR feGaussianBlur feImage feMerge feMergeNode feMorphology feOffset fePointLight feSpecularLighting feSpotLight feTile feTurbulence foreignObject glyphRef linearGradient radialGradient textPath"
	    .split(" ")
	    .map((name) => [name.toLowerCase(), name]));
	/**
	 * Mixed-case SVG and MathML attribute names recognized in foreign content.
	 * @see https://html.spec.whatwg.org/multipage/parsing.html#parsing-main-inforeign
	 */
	const attributeNames = new Map("definitionURL attributeName attributeType baseFrequency baseProfile calcMode clipPathUnits diffuseConstant edgeMode filterUnits glyphRef gradientTransform gradientUnits kernelMatrix kernelUnitLength keyPoints keySplines keyTimes lengthAdjust limitingConeAngle markerHeight markerUnits markerWidth maskContentUnits maskUnits numOctaves pathLength patternContentUnits patternTransform patternUnits pointsAtX pointsAtY pointsAtZ preserveAlpha preserveAspectRatio primitiveUnits refX refY repeatCount repeatDur requiredExtensions requiredFeatures specularConstant specularExponent spreadMethod startOffset stdDeviation stitchTiles surfaceScale systemLanguage tableValues targetX targetY textLength viewBox viewTarget xChannelSelector yChannelSelector zoomAndPan"
	    .split(" ")
	    .map((name) => [name.toLowerCase(), name]));

	// ── Constants ────────────────────────────────────────────────────────
	/** Elements whose text content is never entity-encoded. */
	const unencodedElements = new Set("style script xmp iframe noembed noframes plaintext noscript".split(" "));
	/** HTML void elements — they cannot have children. */
	const voidElements = new Set("area base basefont br col command embed frame hr img input isindex keygen link meta param source track wbr".split(" "));
	/** Elements that switch the parser into foreign (XML-like) mode. */
	const foreignElements = new Set(["svg", "math"]);
	/**
	 * Foreign-mode integration points: children of these elements are parsed
	 * as HTML again, not as foreign content.
	 */
	const foreignModeIntegrationPoints = new Set("mi mo mn ms mtext annotation-xml foreignObject desc title".split(" "));
	// ── Public API ───────────────────────────────────────────────────────
	/**
	 * Renders a DOM node or an array of DOM nodes to a string.
	 *
	 * Can be thought of as the equivalent of the `outerHTML` of the passed
	 * node(s).
	 * @param node Node to be rendered.
	 * @param options Changes serialization behavior
	 */
	function render(node, options = {}) {
	    const nodes = "length" in node ? node : [node];
	    /*
	     * `xmlMode` is threaded as a separate argument through the internal
	     * functions so that foreign-mode transitions (svg/mathml ↔ html) can
	     * adjust it without copying the options object on every element.
	     */
	    const xmlMode = options.xmlMode ?? false;
	    let output = "";
	    // eslint-disable-next-line unicorn/no-for-loop
	    for (let index = 0; index < nodes.length; index++) {
	        output += renderNode(nodes[index], options, xmlMode);
	    }
	    return output;
	}
	// ── Internal rendering ───────────────────────────────────────────────
	/**
	 * Render an array of child nodes (skips the single-node wrapping in `render`).
	 * @param children The child nodes to render.
	 * @param options The serialization options.
	 * @param xmlMode The XML mode to use.
	 */
	function renderChildren(children, options, xmlMode) {
	    let output = "";
	    // eslint-disable-next-line unicorn/no-for-loop
	    for (let index = 0; index < children.length; index++) {
	        output += renderNode(children[index], options, xmlMode);
	    }
	    return output;
	}
	function renderNode(node, options, xmlMode) {
	    switch (node.type) {
	        case Root: {
	            return renderChildren(node.children, options, xmlMode);
	        }
	        case Directive: {
	            return `<${node.data}>`;
	        }
	        case Comment$1: {
	            return `<!--${node.data}-->`;
	        }
	        case CDATA$1: {
	            return `<![CDATA[${node.children[0].data}]]>`;
	        }
	        case Script:
	        case Style:
	        case Tag: {
	            return renderTag(node, options, xmlMode);
	        }
	        case Text$1: {
	            const element = node;
	            const data = element.data || "";
	            /*
	             * Skip encoding when entities weren't decoded on input, or when
	             * inside a raw-text element (script, style, etc.) in HTML mode.
	             */
	            if ((options.encodeEntities ?? options.decodeEntities) !== false &&
	                !(!xmlMode &&
	                    element.parent &&
	                    unencodedElements.has(element.parent.name))) {
	                // `xmlMode: "foreign"` is truthy
	                return xmlMode || options.encodeEntities !== "utf8"
	                    ? encodeXML(data)
	                    : escapeText(data);
	            }
	            return data;
	        }
	    }
	}
	function renderTag(element, options, xmlMode) {
	    if (xmlMode === "foreign") {
	        // Correct lowercase element names back to their canonical mixed-case form
	        element.name = elementNames.get(element.name) ?? element.name;
	        // Integration points exit foreign mode: their children are HTML
	        if (element.parent &&
	            foreignModeIntegrationPoints.has(element.parent.name)) {
	            xmlMode = false;
	        }
	    }
	    if (!xmlMode && foreignElements.has(element.name)) {
	        xmlMode = "foreign";
	    }
	    const { name, children } = element;
	    // Cache the void-element check — used for both self-closing and closing-tag logic
	    const isVoid = !xmlMode && voidElements.has(name);
	    let tag = `<${name}${formatAttributes(element.attribs, options, xmlMode)}`;
	    if (children.length === 0 &&
	        (xmlMode
	            ? options.selfClosingTags !== false
	            : options.selfClosingTags && isVoid)) {
	        // XML: `<br/>`, HTML: `<br />`
	        tag += xmlMode ? "/>" : " />";
	    }
	    else {
	        tag += ">";
	        if (children.length > 0) {
	            tag += renderChildren(children, options, xmlMode);
	        }
	        if (!isVoid) {
	            tag += `</${name}>`;
	        }
	    }
	    return tag;
	}
	// ── Attribute formatting ─────────────────────────────────────────────
	function replaceQuotes(value) {
	    return value.replaceAll('"', "&quot;");
	}
	/**
	 * Serialize an element's attribute map to a string.
	 *
	 * Returns a string with a leading space before each attribute, or an
	 * empty string if there are no attributes. This convention lets the
	 * caller unconditionally concatenate the result onto the tag name.
	 * @param attributes
	 * @param options
	 * @param xmlMode
	 */
	function formatAttributes(attributes, options, xmlMode) {
	    if (!attributes)
	        return "";
	    /*
	     * Pick the right encoder:
	     *  - Encoding disabled → only escape double-quotes (for valid attributes)
	     *  - XML / non-utf8    → full numeric entity encoding (encodeXML)
	     *  - HTML + utf8       → minimal escaping (escapeAttribute)
	     */
	    const encode = (options.encodeEntities ?? options.decodeEntities) === false
	        ? replaceQuotes
	        : xmlMode || options.encodeEntities !== "utf8"
	            ? encodeXML
	            : escapeAttribute;
	    const isForeign = xmlMode === "foreign";
	    const showEmpty = !!(options.emptyAttrs ?? xmlMode);
	    let result = "";
	    for (const key in attributes) {
	        if (!Object.hasOwn(attributes, key))
	            continue;
	        const value = attributes[key];
	        const k = isForeign ? (attributeNames.get(key) ?? key) : key;
	        result +=
	            !showEmpty && (value == null || value === "")
	                ? ` ${k}`
	                : ` ${k}="${encode(value == null ? "" : String(value))}"`;
	    }
	    return result;
	}

	/**
	 * @category Stringify
	 * @deprecated Use the `dom-serializer` module directly.
	 * @param node Node to get the outer HTML of.
	 * @param options Options for serialization.
	 * @returns `node`'s outer HTML.
	 */
	function getOuterHTML(node, options) {
	    return render(node, options);
	}
	/**
	 * @category Stringify
	 * @deprecated Use the `dom-serializer` module directly.
	 * @param node Node to get the inner HTML of.
	 * @param options Options for serialization.
	 * @returns `node`'s inner HTML.
	 */
	function getInnerHTML(node, options) {
	    return hasChildren(node)
	        ? node.children.map((node) => getOuterHTML(node, options)).join("")
	        : "";
	}
	/**
	 * Get a node's inner text. Same as `textContent`, but inserts newlines for `<br>` tags. Ignores comments.
	 *
	 * @category Stringify
	 * @deprecated Use `textContent` instead.
	 * @param node Node to get the inner text of.
	 * @returns `node`'s inner text.
	 */
	function getText(node) {
	    return collectText(node, "getText");
	}
	/**
	 * Get a node's text content. Ignores comments.
	 *
	 * @category Stringify
	 * @param node Node to get the text content of.
	 * @returns `node`'s text content.
	 * @see {@link https://developer.mozilla.org/en-US/docs/Web/API/Node/textContent}
	 */
	function textContent(node) {
	    return collectText(node, "textContent");
	}
	/**
	 * Get a node's inner text, ignoring `<script>` and `<style>` tags. Ignores comments.
	 *
	 * @category Stringify
	 * @param node Node to get the inner text of.
	 * @returns `node`'s inner text.
	 * @see {@link https://developer.mozilla.org/en-US/docs/Web/API/Node/innerText}
	 */
	function innerText(node) {
	    if (Array.isArray(node))
	        return node.map(innerText).join("");
	    // Only expand a top-level document; nested ones hold `<template>` content.
	    return collectText(node.type === ElementType.Root ? node.children : node, "innerText");
	}
	/**
	 * Concatenates the text of `node` and its descendants.
	 *
	 * @param node Node or nodes to read; holes in sparse arrays are skipped.
	 * @param rule The text function whose rules apply to each node.
	 * @returns The text of `node`.
	 */
	function collectText(node, rule) {
	    let nodes = Array.isArray(node) ? node : readNode(node, rule);
	    if (typeof nodes === "string")
	        return nodes;
	    let end = nodes.length;
	    if (end === 0)
	        return "";
	    let text = "";
	    // Joining pieces once is faster than `+=` on wide child lists.
	    let parts = end > 1024 ? [] : undefined;
	    const parents = [];
	    const indices = [];
	    // Each list is read up to the length it had when the walk entered it.
	    const ends = [];
	    let depth = 0;
	    let index = 0;
	    while (true) {
	        if (index >= end) {
	            if (depth === 0)
	                return parts ? parts.join("") : text;
	            nodes = parents[--depth];
	            index = indices[depth];
	            end = ends[depth];
	            continue;
	        }
	        const current = nodes[index++];
	        if (current === undefined)
	            continue;
	        const result = readNode(current, rule);
	        if (typeof result === "string") {
	            if (parts) {
	                if (result.length > 0)
	                    parts.push(result);
	            }
	            else
	                text += result;
	        }
	        else if (result.length > 0) {
	            if (index < end) {
	                parents[depth] = nodes;
	                indices[depth] = index;
	                ends[depth++] = end;
	            }
	            nodes = result;
	            end = nodes.length;
	            index = 0;
	            if (!parts && end > 1024)
	                parts = [text];
	        }
	    }
	}
	/**
	 * @param node Node to read.
	 * @param rule The text function whose rules apply.
	 * @returns The text of `node` itself, or the children its text is made of.
	 */
	function readNode(node, rule) {
	    if (isText(node))
	        return node.data;
	    if (rule === "getText") {
	        if (isTag(node))
	            return node.name === "br" ? "\n" : node.children;
	        return isCDATA(node) ? node.children : "";
	    }
	    if (rule === "textContent") {
	        return !isComment(node) && hasChildren(node) ? node.children : "";
	    }
	    return (node.type === ElementType.Tag || isCDATA(node)) && hasChildren(node)
	        ? node.children
	        : "";
	}

	/**
	 * Get the feed object from the root of a DOM tree.
	 *
	 * @category Feeds
	 * @param document The DOM to extract the feed from.
	 * @returns The feed.
	 */
	function getFeed(document) {
	    const feedRoot = getOneElement(isValidFeed, document);
	    if (!feedRoot)
	        return null;
	    const isAtom = feedRoot.name === "feed";
	    const itemName = isAtom ? "entry" : "item";
	    // Items are the outermost item elements below the root, in document order.
	    const items = [];
	    // One child list and position per open level, searched depth-first.
	    const lists = [feedRoot.children];
	    const indices = [0];
	    while (lists.length > 0) {
	        const top = lists.length - 1;
	        if (indices[top] >= lists[top].length) {
	            lists.pop();
	            indices.pop();
	            continue;
	        }
	        const node = lists[top][indices[top]++];
	        if (isTag(node) && node.name === itemName) {
	            items.push(node);
	        }
	        else if (hasChildren(node)) {
	            lists.push(node.children);
	            indices.push(0);
	        }
	    }
	    if (isAtom)
	        return getAtomFeed(feedRoot, items);
	    return getRssFeed(feedRoot, items);
	}
	/**
	 * Parse an Atom feed.
	 *
	 * @param feedRoot The root of the feed.
	 * @param items The entries of the feed.
	 * @returns The parsed feed.
	 */
	function getAtomFeed(feedRoot, items) {
	    const childs = feedRoot.children;
	    const feed = {
	        type: "atom",
	        items: items.map((item) => {
	            const { children } = item;
	            const entry = { media: getMediaElements(children) };
	            addConditionally(entry, "id", "id", children);
	            addConditionally(entry, "title", "title", children);
	            const href = getAtomLink(children);
	            if (href) {
	                entry.link = href;
	            }
	            const description = fetch("summary", children) || fetch("content", children);
	            if (description) {
	                entry.description = description;
	            }
	            const pubDate = fetch("published", children) || fetch("updated", children);
	            if (pubDate) {
	                entry.pubDate = new Date(pubDate);
	            }
	            return entry;
	        }),
	    };
	    addConditionally(feed, "id", "id", childs);
	    addConditionally(feed, "title", "title", childs);
	    const href = getAtomLink(childs);
	    if (href) {
	        feed.link = href;
	    }
	    addConditionally(feed, "description", "subtitle", childs);
	    const updated = fetch("updated", childs);
	    if (updated) {
	        feed.updated = new Date(updated);
	    }
	    addConditionally(feed, "author", "email", childs, true);
	    return feed;
	}
	/**
	 * Parse a RSS feed.
	 *
	 * @param feedRoot The root of the feed.
	 * @param items The items of the feed.
	 * @returns The parsed feed.
	 */
	function getRssFeed(feedRoot, items) {
	    const childs = getOneElement("channel", feedRoot.children)?.children ?? [];
	    const feed = {
	        type: feedRoot.name.substr(0, 3),
	        id: "",
	        items: items.map((item) => {
	            const { children } = item;
	            const entry = { media: getMediaElements(children) };
	            addConditionally(entry, "id", "guid", children);
	            addConditionally(entry, "title", "title", children);
	            addConditionally(entry, "link", "link", children);
	            addConditionally(entry, "description", "description", children);
	            const pubDate = fetch("pubDate", children) || fetch("dc:date", children);
	            if (pubDate)
	                entry.pubDate = new Date(pubDate);
	            return entry;
	        }),
	    };
	    addConditionally(feed, "title", "title", childs);
	    addConditionally(feed, "link", "link", childs);
	    addConditionally(feed, "description", "description", childs);
	    const updated = fetch("lastBuildDate", childs);
	    if (updated) {
	        feed.updated = new Date(updated);
	    }
	    addConditionally(feed, "author", "managingEditor", childs, true);
	    return feed;
	}
	const MEDIA_KEYS_STRING = ["url", "type", "lang"];
	const MEDIA_NUMBERS = [
	    ["fileSize", Number.parseInt],
	    ["bitrate", Number.parseFloat],
	    ["framerate", Number.parseFloat],
	    ["samplingrate", Number.parseFloat],
	    ["channels", Number.parseInt],
	    ["duration", Number.parseFloat],
	    ["height", Number.parseInt],
	    ["width", Number.parseInt],
	];
	/**
	 * Get all media elements of a feed item.
	 *
	 * @param where Nodes to search in.
	 * @returns Media elements.
	 */
	function getMediaElements(where) {
	    return getElementsByTagName("media:content", where).map((element) => {
	        const { attribs } = element;
	        const media = {
	            medium: attribs["medium"],
	            isDefault: !!attribs["isDefault"],
	        };
	        for (const attrib of MEDIA_KEYS_STRING) {
	            const value = attribs[attrib];
	            if (value)
	                media[attrib] = value;
	        }
	        for (const [attrib, parse] of MEDIA_NUMBERS) {
	            const value = attribs[attrib];
	            if (value)
	                media[attrib] = parse(value, 10);
	        }
	        if (attribs["expression"]) {
	            media.expression = attribs["expression"];
	        }
	        return media;
	    });
	}
	/**
	 * Get one element by tag name.
	 *
	 * @param tagName Tag name to look for
	 * @param node Node to search in
	 * @returns The element or null
	 */
	function getOneElement(tagName, node) {
	    return getElementsByTagName(tagName, node, true, 1)[0];
	}
	// eslint-disable-next-line unicorn/prefer-https -- RFC 4287 spells this relation with HTTP.
	const ATOM_ALTERNATE = "http://www.iana.org/assignments/relation/alternate";
	/**
	 * Get the page an Atom feed or entry points to: the first `alternate` link
	 * (a link without `rel` is `alternate`, and RFC 4287 also writes it as an
	 * IANA URI), else the first link.
	 *
	 * @param nodes Children of the feed or entry.
	 * @returns The link's `href`, if any.
	 */
	function getAtomLink(nodes) {
	    let first;
	    for (const node of nodes) {
	        if (!isTag(node) || node.name !== "link")
	            continue;
	        const { rel: relation } = node.attribs;
	        if (!relation ||
	            relation === "alternate" ||
	            relation === ATOM_ALTERNATE) {
	            return node.attribs["href"];
	        }
	        first ??= node;
	    }
	    return first?.attribs["href"];
	}
	/**
	 * Get the text content of an element with a certain tag name.
	 *
	 * @param tagName Tag name to look for.
	 * @param where Node to search in.
	 * @param shouldRecurse Whether to recurse into child nodes.
	 * @returns The text content of the element.
	 */
	function fetch(tagName, where, shouldRecurse = false) {
	    const text = textContent(getElementsByTagName(tagName, where, shouldRecurse, 1));
	    const trimmed = text.trim();
	    // A trimmed string can share the memory of the whole text; copy it.
	    return trimmed.length === text.length ? trimmed : ` ${trimmed}`.slice(1);
	}
	/**
	 * Adds a property to an object if it has a value.
	 *
	 * @param object Object to be extended.
	 * @param property Property name.
	 * @param tagName Tag name that contains the conditionally added property.
	 * @param where Element to search for the property.
	 * @param shouldRecurse Whether to recurse into child nodes.
	 */
	function addConditionally(object, property, tagName, where, shouldRecurse = false) {
	    const value = fetch(tagName, where, shouldRecurse);
	    if (value)
	        object[property] = value;
	}
	/**
	 * Checks if an element is a feed root node.
	 *
	 * @param value The name of the element to check.
	 * @returns Whether an element is a feed root node.
	 */
	function isValidFeed(value) {
	    return ["rss", "feed", "rdf:RDF"].includes(value);
	}

	/**
	 * Given an array of nodes, remove any member that is contained by another
	 * member.
	 *
	 * @category Helpers
	 * @param nodes Nodes to filter.
	 * @returns Remaining nodes that aren't contained by other nodes.
	 */
	function removeSubsets(nodes) {
	    // A single node cannot be inside another member.
	    if (nodes.length < 2)
	        return nodes;
	    // Iterating the set also drops repeats, keeping the first occurrence.
	    const members = new Set(nodes);
	    // Ancestors already walked, and whether they are inside a member.
	    const known = new Map();
	    let kept = 0;
	    for (const node of members) {
	        let ancestor = node.parent;
	        while (ancestor && !members.has(ancestor) && !known.has(ancestor)) {
	            ancestor = ancestor.parent;
	        }
	        const isContained = ancestor !== null &&
	            (members.has(ancestor) || known.get(ancestor) === true);
	        for (let walked = node.parent; walked && walked !== ancestor; walked = walked.parent) {
	            known.set(walked, isContained);
	        }
	        if (!isContained) {
	            // Only write when the slot changes, so an unchanged input is never written to.
	            if (nodes[kept] !== node)
	                nodes[kept] = node;
	            kept++;
	        }
	    }
	    if (kept !== nodes.length)
	        nodes.length = kept;
	    return nodes;
	}
	/**
	 * @category Helpers
	 * @see {@link https://dom.spec.whatwg.org/#dom-node-comparedocumentposition}
	 */
	var DocumentPosition;
	(function (DocumentPosition) {
	    DocumentPosition[DocumentPosition["DISCONNECTED"] = 1] = "DISCONNECTED";
	    DocumentPosition[DocumentPosition["PRECEDING"] = 2] = "PRECEDING";
	    DocumentPosition[DocumentPosition["FOLLOWING"] = 4] = "FOLLOWING";
	    DocumentPosition[DocumentPosition["CONTAINS"] = 8] = "CONTAINS";
	    DocumentPosition[DocumentPosition["CONTAINED_BY"] = 16] = "CONTAINED_BY";
	})(DocumentPosition || (DocumentPosition = {}));
	/**
	 * Compare the position of one node against another node in any other document,
	 * returning a bitmask with the values from {@link DocumentPosition}.
	 *
	 * Document order:
	 * > There is an ordering, document order, defined on all the nodes in the
	 * > document corresponding to the order in which the first character of the
	 * > XML representation of each node occurs in the XML representation of the
	 * > document after expansion of general entities. Thus, the document element
	 * > node will be the first node. Element nodes occur before their children.
	 * > Thus, document order orders element nodes in order of the occurrence of
	 * > their start-tag in the XML (after expansion of entities). The attribute
	 * > nodes of an element occur after the element and before its children. The
	 * > relative order of attribute nodes is implementation-dependent.
	 *
	 * Source:
	 * https://www.w3.org/TR/DOM-Level-3-Core/glossary.html#dt-document-order
	 *
	 * @category Helpers
	 * @param nodeA The first node to use in the comparison
	 * @param nodeB The second node to use in the comparison
	 * @returns A bitmask describing the input nodes' relative position.
	 *
	 * See https://dom.spec.whatwg.org/#dom-node-comparedocumentposition for
	 * a description of these values.
	 */
	function compareDocumentPosition(nodeA, nodeB) {
	    if (nodeA === nodeB) {
	        return 0;
	    }
	    const aParents = [];
	    const bParents = [];
	    let current = hasChildren(nodeA) ? nodeA : nodeA.parent;
	    while (current) {
	        aParents.push(current);
	        current = current.parent;
	    }
	    current = hasChildren(nodeB) ? nodeB : nodeB.parent;
	    while (current) {
	        bParents.push(current);
	        current = current.parent;
	    }
	    // The chains run leaf to root; compare them from the root end.
	    let a = aParents.length - 1;
	    let b = bParents.length - 1;
	    while (a >= 0 && b >= 0 && aParents[a] === bParents[b]) {
	        a--;
	        b--;
	    }
	    if (a === aParents.length - 1) {
	        return DocumentPosition.DISCONNECTED;
	    }
	    const sharedParent = aParents[a + 1];
	    const siblings = sharedParent.children;
	    const aSibling = a >= 0 ? aParents[a] : nodeA;
	    const bSibling = b >= 0 ? bParents[b] : nodeB;
	    if (siblings.indexOf(aSibling) > siblings.indexOf(bSibling)) {
	        if (sharedParent === nodeB) {
	            return DocumentPosition.FOLLOWING | DocumentPosition.CONTAINED_BY;
	        }
	        return DocumentPosition.FOLLOWING;
	    }
	    if (sharedParent === nodeA) {
	        return DocumentPosition.PRECEDING | DocumentPosition.CONTAINS;
	    }
	    return DocumentPosition.PRECEDING;
	}
	/**
	 * Sort an array of nodes based on their relative position in the document,
	 * removing any duplicate nodes. If the array contains nodes that do not belong
	 * to the same document, sort order is unspecified.
	 *
	 * @category Helpers
	 * @param nodes Array of DOM nodes.
	 * @returns Collection of unique nodes, sorted in document order.
	 */
	function uniqueSort(nodes) {
	    // Keep the last occurrence of each node, as `includes(node, index + 1)` did; `filter` skips holes.
	    const lastIndex = new Map();
	    for (let index = 0; index < nodes.length; index++) {
	        // eslint-disable-next-line unicorn/no-computed-property-existence-check -- `Reflect.has` makes uniqueSort up to 2.9 times slower.
	        if (index in nodes)
	            lastIndex.set(nodes[index], index);
	    }
	    nodes = nodes.filter((node, index) => lastIndex.get(node) === index);
	    // From 32 nodes on, they are found in one walk over their ancestors' children instead of being compared.
	    if (nodes.length >= 32) {
	        // Ancestors join `lastIndex`, mapped to their only child among them, then to minus the number of those children.
	        const roots = [];
	        climb: for (const node of nodes) {
	            let child = node;
	            while (true) {
	                const { parent } = child;
	                if (parent === null) {
	                    roots.push(child);
	                    continue climb;
	                }
	                const known = lastIndex.get(parent);
	                if (known !== undefined) {
	                    // One of the nodes maps to itself once it has a child among them.
	                    if (typeof known === "number") {
	                        lastIndex.set(parent, known < 0 ? known - 1 : parent);
	                    }
	                    else if (known !== parent)
	                        lastIndex.set(parent, -2);
	                    continue climb;
	                }
	                lastIndex.set(parent, child);
	                child = parent;
	            }
	        }
	        // Collect the nodes in document order, one tree after the other.
	        const sorted = [];
	        const rootOf = new Map();
	        // Children still to walk, with what `lastIndex` held for them when they were found.
	        const stack = [];
	        const links = [];
	        walk: for (const root of roots) {
	            let node = root;
	            let next = lastIndex.get(root);
	            while (true) {
	                // An ancestor with one child among them leads straight to it.
	                while (typeof next === "object" &&
	                    next !== null &&
	                    next !== node) {
	                    node = next;
	                    next = lastIndex.get(node);
	                }
	                if (next === undefined || next === null)
	                    break walk;
	                // The nodes are compared with their descendants through their own children, so they read all of them.
	                let count = Number.POSITIVE_INFINITY;
	                if (typeof next === "number" && next < 0) {
	                    count = -next;
	                }
	                else {
	                    // With several trees, the sort below compares tree and position in this walk.
	                    if (roots.length > 1) {
	                        rootOf.set(node, root);
	                        lastIndex.set(node, sorted.length);
	                    }
	                    sorted.push(node);
	                    if (next !== node)
	                        count = 0;
	                }
	                // Other ancestors read their children only up to the last one among the nodes and their ancestors.
	                if (count > 0 && hasChildren(node)) {
	                    const { children } = node;
	                    const start = stack.length;
	                    for (let index = 0; count > 0 && index < children.length; index++) {
	                        const child = children[index];
	                        const link = lastIndex.get(child);
	                        if (link !== undefined) {
	                            // A child found twice, or listed by a parent it does not name, ends the walk with a node missing.
	                            if (link === null || child.parent !== node) {
	                                break walk;
	                            }
	                            lastIndex.set(child, null);
	                            stack.push(child);
	                            links.push(link);
	                            count--;
	                        }
	                    }
	                    // The first child found is walked first.
	                    for (let a = start, b = stack.length - 1; a < b; a++, b--) {
	                        const child = stack[a];
	                        stack[a] = stack[b];
	                        stack[b] = child;
	                        const link = links[a];
	                        links[a] = links[b];
	                        links[b] = link;
	                    }
	                }
	                const found = stack.pop();
	                if (found === undefined)
	                    continue walk;
	                node = found;
	                next = links.pop();
	            }
	        }
	        // The walk misses a node that its parent's children leave out, or stops short; then all nodes are compared.
	        if (sorted.length === nodes.length) {
	            if (roots.length === 1)
	                return sorted;
	            // Nodes in separate trees are disconnected and compare as equal.
	            nodes.sort((a, b) => rootOf.get(a) === rootOf.get(b)
	                ? lastIndex.get(a) -
	                    lastIndex.get(b)
	                : 0);
	            return nodes;
	        }
	    }
	    nodes.sort((a, b) => {
	        const relative = compareDocumentPosition(a, b);
	        if (relative & DocumentPosition.PRECEDING) {
	            return -1;
	        }
	        if (relative & DocumentPosition.FOLLOWING) {
	            return 1;
	        }
	        return 0;
	    });
	    return nodes;
	}

	/**
	 * Remove an element from the dom
	 *
	 * @category Manipulation
	 * @param element The element to be removed.
	 */
	function removeElement(element) {
	    if (element.prev)
	        element.prev.next = element.next;
	    if (element.next)
	        element.next.prev = element.prev;
	    if (element.parent) {
	        const childs = element.parent.children;
	        const childsIndex = childs.lastIndexOf(element);
	        if (childsIndex !== -1) {
	            childs.splice(childsIndex, 1);
	        }
	    }
	    element.next = null;
	    element.prev = null;
	    element.parent = null;
	}
	/**
	 * Check whether `node` is `target` itself or one of its ancestors.
	 *
	 * The walk up from `target` stops at `node`'s parent, and after as many steps
	 * as `node` has descendants, so it is bounded by the smaller of the two.
	 * Ancestors are read from the `parent` links, so the check covers linked
	 * trees: a cycle through a child passed to a domhandler constructor, which
	 * has no `parent` link, is not detected.
	 *
	 * @param node The potential ancestor.
	 * @param target The node to start from.
	 * @returns Whether `node` is `target` or one of its ancestors.
	 */
	function isInclusiveAncestor(node, target) {
	    if (!("children" in node))
	        return node === target;
	    /*
	     * Takes one of `node`'s descendants per step up, in any order. They are
	     * read from the `children` arrays, as children passed to domhandler's
	     * constructors have no sibling links.
	     */
	    let list = node.children;
	    let index = 0;
	    let pending;
	    for (let current = target; current !== null && current !== node.parent; current = current.parent) {
	        if (current === node)
	            return true;
	        if (index === list.length) {
	            const next = pending?.pop();
	            if (next === undefined)
	                return false;
	            list = next;
	            index = 0;
	        }
	        const descendant = list[index++];
	        if ("children" in descendant && descendant.children.length > 0) {
	            if (index === list.length) {
	                list = descendant.children;
	                index = 0;
	            }
	            else {
	                pending ??= [];
	                pending.push(descendant.children);
	            }
	        }
	    }
	    return false;
	}
	/**
	 * Replace an element in the dom
	 *
	 * @category Manipulation
	 * @param element The element to be replaced.
	 * @param replacement The element to be added
	 */
	function replaceElement(element, replacement) {
	    if (isInclusiveAncestor(replacement, element))
	        return;
	    removeElement(replacement);
	    replacement.prev = element.prev;
	    if (replacement.prev) {
	        replacement.prev.next = replacement;
	    }
	    replacement.next = element.next;
	    if (replacement.next) {
	        replacement.next.prev = replacement;
	    }
	    replacement.parent = element.parent;
	    if (replacement.parent) {
	        const { children } = replacement.parent;
	        const elementIndex = children.lastIndexOf(element);
	        if (elementIndex === -1) {
	            return;
	        }
	        children[elementIndex] = replacement;
	        element.parent = null;
	    }
	    element.prev = null;
	    element.next = null;
	}
	/**
	 * Append a child to an element.
	 *
	 * @category Manipulation
	 * @param parent The element to append to.
	 * @param child The element to be added as a child.
	 */
	function appendChild(parent, child) {
	    if (isInclusiveAncestor(child, parent))
	        return;
	    removeElement(child);
	    child.next = null;
	    child.parent = parent;
	    parent.children.push(child);
	    if (parent.children.length > 1) {
	        const sibling = parent.children[parent.children.length - 2];
	        sibling.next = child;
	        child.prev = sibling;
	    }
	    else {
	        child.prev = null;
	    }
	}
	/**
	 * Append an element after another.
	 *
	 * @category Manipulation
	 * @param element The element to append after.
	 * @param next The element be added.
	 */
	function append(element, next) {
	    if (isInclusiveAncestor(next, element))
	        return;
	    removeElement(next);
	    const { parent } = element;
	    const currentNext = element.next;
	    next.next = currentNext;
	    next.prev = element;
	    element.next = next;
	    next.parent = parent;
	    if (currentNext) {
	        currentNext.prev = next;
	        if (parent) {
	            const childs = parent.children;
	            childs.splice(childs.lastIndexOf(currentNext), 0, next);
	        }
	    }
	    else if (parent) {
	        parent.children.push(next);
	    }
	}
	/**
	 * Prepend a child to an element.
	 *
	 * @category Manipulation
	 * @param parent The element to prepend before.
	 * @param child The element to be added as a child.
	 */
	function prependChild(parent, child) {
	    if (isInclusiveAncestor(child, parent))
	        return;
	    removeElement(child);
	    child.parent = parent;
	    child.prev = null;
	    parent.children.unshift(child);
	    if (parent.children.length === 1) {
	        child.next = null;
	    }
	    else {
	        const [, sibling] = parent.children;
	        sibling.prev = child;
	        child.next = sibling;
	    }
	}
	/**
	 * Prepend an element before another.
	 *
	 * @category Manipulation
	 * @param element The element to prepend before.
	 * @param previous The element to be added.
	 */
	function prepend(element, previous) {
	    if (isInclusiveAncestor(previous, element))
	        return;
	    removeElement(previous);
	    const { parent } = element;
	    if (parent) {
	        const childs = parent.children;
	        childs.splice(childs.indexOf(element), 0, previous);
	    }
	    if (element.prev) {
	        element.prev.next = previous;
	    }
	    previous.parent = parent;
	    previous.prev = element.prev;
	    previous.next = element;
	    element.prev = previous;
	}

	var index = /*#__PURE__*/Object.freeze({
		__proto__: null,
		get DocumentPosition () { return DocumentPosition; },
		append: append,
		appendChild: appendChild,
		compareDocumentPosition: compareDocumentPosition,
		existsOne: existsOne,
		filter: filter$1,
		find: find,
		findAll: findAll,
		findOne: findOne,
		getAttributeValue: getAttributeValue,
		getChildren: getChildren,
		getElementById: getElementById,
		getElements: getElements,
		getElementsByClassName: getElementsByClassName,
		getElementsByTagName: getElementsByTagName,
		getElementsByTagType: getElementsByTagType,
		getFeed: getFeed,
		getInnerHTML: getInnerHTML,
		getName: getName,
		getOuterHTML: getOuterHTML,
		getParent: getParent,
		getSiblings: getSiblings,
		getText: getText,
		hasAttrib: hasAttrib,
		innerText: innerText,
		nextElementSibling: nextElementSibling,
		prepend: prepend,
		prependChild: prependChild,
		prevElementSibling: prevElementSibling,
		removeElement: removeElement,
		removeSubsets: removeSubsets,
		replaceElement: replaceElement,
		testElement: testElement,
		textContent: textContent,
		uniqueSort: uniqueSort
	});

	// Helper methods
	/**
	 * Parses the data, returns the resulting document.
	 * @param data The data that should be parsed.
	 * @param options Optional options for the parser and DOM handler.
	 */
	function parseDocument(data, options) {
	    const handler = new DomHandler(undefined, options);
	    new Parser(handler, options).end(data);
	    return handler.root;
	}
	/**
	 * Creates a parser instance, with an attached DOM handler.
	 * @param callback A callback that will be called once parsing has been completed, with the resulting document.
	 * @param options Optional options for the parser and DOM handler.
	 * @param elementCallback An optional callback that will be called every time a tag has been completed inside of the DOM.
	 */
	function createDocumentStream(callback, options, elementCallback) {
	    const handler = new DomHandler((error) => callback(error, handler.root), options, elementCallback);
	    return new Parser(handler, options);
	}
	const parseFeedDefaultOptions = { xmlMode: true };
	/**
	 * Parse a feed.
	 * @param feed The feed that should be parsed, as a string.
	 * @param options Optionally, options for parsing. When using this, you should set `xmlMode` to `true`.
	 */
	function parseFeed(feed, options = parseFeedDefaultOptions) {
	    return getFeed(parseDocument(feed, options).children);
	}

	var dist = /*#__PURE__*/Object.freeze({
		__proto__: null,
		DefaultHandler: DomHandler,
		DomHandler: DomHandler,
		DomUtils: index,
		ElementType: index$1,
		Parser: Parser,
		get QuoteType () { return QuoteType; },
		Tokenizer: Tokenizer,
		createDocumentStream: createDocumentStream,
		getFeed: getFeed,
		parseDocument: parseDocument,
		parseFeed: parseFeed
	});

	var require$$0$2 = /*@__PURE__*/getAugmentedNamespace(dist);

	var escapeStringRegexp;
	var hasRequiredEscapeStringRegexp;

	function requireEscapeStringRegexp () {
		if (hasRequiredEscapeStringRegexp) return escapeStringRegexp;
		hasRequiredEscapeStringRegexp = 1;

		escapeStringRegexp = string => {
			if (typeof string !== 'string') {
				throw new TypeError('Expected a string');
			}

			// Escape characters with special meaning either inside or outside character sets.
			// Use a simple backslash escape when it’s always valid, and a \unnnn escape when the simpler form would be disallowed by Unicode patterns’ stricter grammar.
			return string
				.replace(/[|\\{}()[\]^$+*?.]/g, '\\$&')
				.replace(/-/g, '\\x2d');
		};
		return escapeStringRegexp;
	}

	var isPlainObject = {};

	var hasRequiredIsPlainObject;

	function requireIsPlainObject () {
		if (hasRequiredIsPlainObject) return isPlainObject;
		hasRequiredIsPlainObject = 1;

		/*!
		 * is-plain-object <https://github.com/jonschlinkert/is-plain-object>
		 *
		 * Copyright (c) 2014-2017, Jon Schlinkert.
		 * Released under the MIT License.
		 */

		function isObject(o) {
		  return Object.prototype.toString.call(o) === '[object Object]';
		}

		function isPlainObject$1(o) {
		  var ctor,prot;

		  if (isObject(o) === false) return false;

		  // If has modified constructor
		  ctor = o.constructor;
		  if (ctor === undefined) return true;

		  // If has modified prototype
		  prot = ctor.prototype;
		  if (isObject(prot) === false) return false;

		  // If constructor does not have an Object-specific method
		  if (prot.hasOwnProperty('isPrototypeOf') === false) {
		    return false;
		  }

		  // Most likely a plain Object
		  return true;
		}

		isPlainObject.isPlainObject = isPlainObject$1;
		return isPlainObject;
	}

	var parseSrcset$1 = {exports: {}};

	/**
	 * Srcset Parser
	 *
	 * By Alex Bell |  MIT License
	 *
	 * JS Parser for the string value that appears in markup <img srcset="here">
	 *
	 * @returns Array [{url: _, d: _, w: _, h:_}, ...]
	 *
	 * Based super duper closely on the reference algorithm at:
	 * https://html.spec.whatwg.org/multipage/embedded-content.html#parse-a-srcset-attribute
	 *
	 * Most comments are copied in directly from the spec
	 * (except for comments in parens).
	 */
	var parseSrcset = parseSrcset$1.exports;

	var hasRequiredParseSrcset;

	function requireParseSrcset () {
		if (hasRequiredParseSrcset) return parseSrcset$1.exports;
		hasRequiredParseSrcset = 1;
		(function (module) {
			(function (root, factory) {
				if (module.exports) {
					// Node. Does not work with strict CommonJS, but
					// only CommonJS-like environments that support module.exports,
					// like Node.
					module.exports = factory();
				} else {
					// Browser globals (root is window)
					root.parseSrcset = factory();
				}
			}(parseSrcset, function () {

				// 1. Let input be the value passed to this algorithm.
				return function (input) {

					// UTILITY FUNCTIONS

					// Manual is faster than RegEx
					// http://bjorn.tipling.com/state-and-regular-expressions-in-javascript
					// http://jsperf.com/whitespace-character/5
					function isSpace(c) {
						return (c === "\u0020" || // space
						c === "\u0009" || // horizontal tab
						c === "\u000A" || // new line
						c === "\u000C" || // form feed
						c === "\u000D");  // carriage return
					}

					function collectCharacters(regEx) {
						var chars,
							match = regEx.exec(input.substring(pos));
						if (match) {
							chars = match[ 0 ];
							pos += chars.length;
							return chars;
						}
					}

					var inputLength = input.length,

						// (Don't use \s, to avoid matching non-breaking space)
						regexLeadingSpaces = /^[ \t\n\r\u000c]+/,
						regexLeadingCommasOrSpaces = /^[, \t\n\r\u000c]+/,
						regexLeadingNotSpaces = /^[^ \t\n\r\u000c]+/,
						regexTrailingCommas = /[,]+$/,
						regexNonNegativeInteger = /^\d+$/,

						// ( Positive or negative or unsigned integers or decimals, without or without exponents.
						// Must include at least one digit.
						// According to spec tests any decimal point must be followed by a digit.
						// No leading plus sign is allowed.)
						// https://html.spec.whatwg.org/multipage/infrastructure.html#valid-floating-point-number
						regexFloatingPoint = /^-?(?:[0-9]+|[0-9]*\.[0-9]+)(?:[eE][+-]?[0-9]+)?$/,

						url,
						descriptors,
						currentDescriptor,
						state,
						c,

						// 2. Let position be a pointer into input, initially pointing at the start
						//    of the string.
						pos = 0,

						// 3. Let candidates be an initially empty source set.
						candidates = [];

					// 4. Splitting loop: Collect a sequence of characters that are space
					//    characters or U+002C COMMA characters. If any U+002C COMMA characters
					//    were collected, that is a parse error.
					while (true) {
						collectCharacters(regexLeadingCommasOrSpaces);

						// 5. If position is past the end of input, return candidates and abort these steps.
						if (pos >= inputLength) {
							return candidates; // (we're done, this is the sole return path)
						}

						// 6. Collect a sequence of characters that are not space characters,
						//    and let that be url.
						url = collectCharacters(regexLeadingNotSpaces);

						// 7. Let descriptors be a new empty list.
						descriptors = [];

						// 8. If url ends with a U+002C COMMA character (,), follow these substeps:
						//		(1). Remove all trailing U+002C COMMA characters from url. If this removed
						//         more than one character, that is a parse error.
						if (url.slice(-1) === ",") {
							url = url.replace(regexTrailingCommas, "");
							// (Jump ahead to step 9 to skip tokenization and just push the candidate).
							parseDescriptors();

							//	Otherwise, follow these substeps:
						} else {
							tokenize();
						} // (close else of step 8)

						// 16. Return to the step labeled splitting loop.
					} // (Close of big while loop.)

					/**
					 * Tokenizes descriptor properties prior to parsing
					 * Returns undefined.
					 */
					function tokenize() {

						// 8.1. Descriptor tokeniser: Skip whitespace
						collectCharacters(regexLeadingSpaces);

						// 8.2. Let current descriptor be the empty string.
						currentDescriptor = "";

						// 8.3. Let state be in descriptor.
						state = "in descriptor";

						while (true) {

							// 8.4. Let c be the character at position.
							c = input.charAt(pos);

							//  Do the following depending on the value of state.
							//  For the purpose of this step, "EOF" is a special character representing
							//  that position is past the end of input.

							// In descriptor
							if (state === "in descriptor") {
								// Do the following, depending on the value of c:

								// Space character
								// If current descriptor is not empty, append current descriptor to
								// descriptors and let current descriptor be the empty string.
								// Set state to after descriptor.
								if (isSpace(c)) {
									if (currentDescriptor) {
										descriptors.push(currentDescriptor);
										currentDescriptor = "";
										state = "after descriptor";
									}

									// U+002C COMMA (,)
									// Advance position to the next character in input. If current descriptor
									// is not empty, append current descriptor to descriptors. Jump to the step
									// labeled descriptor parser.
								} else if (c === ",") {
									pos += 1;
									if (currentDescriptor) {
										descriptors.push(currentDescriptor);
									}
									parseDescriptors();
									return;

									// U+0028 LEFT PARENTHESIS (()
									// Append c to current descriptor. Set state to in parens.
								} else if (c === "\u0028") {
									currentDescriptor = currentDescriptor + c;
									state = "in parens";

									// EOF
									// If current descriptor is not empty, append current descriptor to
									// descriptors. Jump to the step labeled descriptor parser.
								} else if (c === "") {
									if (currentDescriptor) {
										descriptors.push(currentDescriptor);
									}
									parseDescriptors();
									return;

									// Anything else
									// Append c to current descriptor.
								} else {
									currentDescriptor = currentDescriptor + c;
								}
								// (end "in descriptor"

								// In parens
							} else if (state === "in parens") {

								// U+0029 RIGHT PARENTHESIS ())
								// Append c to current descriptor. Set state to in descriptor.
								if (c === ")") {
									currentDescriptor = currentDescriptor + c;
									state = "in descriptor";

									// EOF
									// Append current descriptor to descriptors. Jump to the step labeled
									// descriptor parser.
								} else if (c === "") {
									descriptors.push(currentDescriptor);
									parseDescriptors();
									return;

									// Anything else
									// Append c to current descriptor.
								} else {
									currentDescriptor = currentDescriptor + c;
								}

								// After descriptor
							} else if (state === "after descriptor") {

								// Do the following, depending on the value of c:
								// Space character: Stay in this state.
								if (isSpace(c)) ; else if (c === "") {
									parseDescriptors();
									return;

									// Anything else
									// Set state to in descriptor. Set position to the previous character in input.
								} else {
									state = "in descriptor";
									pos -= 1;

								}
							}

							// Advance position to the next character in input.
							pos += 1;

							// Repeat this step.
						} // (close while true loop)
					}

					/**
					 * Adds descriptor properties to a candidate, pushes to the candidates array
					 * @return undefined
					 */
					// Declared outside of the while loop so that it's only created once.
					function parseDescriptors() {

						// 9. Descriptor parser: Let error be no.
						var pError = false,

							// 10. Let width be absent.
							// 11. Let density be absent.
							// 12. Let future-compat-h be absent. (We're implementing it now as h)
							w, d, h, i,
							candidate = {},
							desc, lastChar, value, intVal, floatVal;

						// 13. For each descriptor in descriptors, run the appropriate set of steps
						// from the following list:
						for (i = 0 ; i < descriptors.length; i++) {
							desc = descriptors[ i ];

							lastChar = desc[ desc.length - 1 ];
							value = desc.substring(0, desc.length - 1);
							intVal = parseInt(value, 10);
							floatVal = parseFloat(value);

							// If the descriptor consists of a valid non-negative integer followed by
							// a U+0077 LATIN SMALL LETTER W character
							if (regexNonNegativeInteger.test(value) && (lastChar === "w")) {

								// If width and density are not both absent, then let error be yes.
								if (w || d) {pError = true;}

								// Apply the rules for parsing non-negative integers to the descriptor.
								// If the result is zero, let error be yes.
								// Otherwise, let width be the result.
								if (intVal === 0) {pError = true;} else {w = intVal;}

								// If the descriptor consists of a valid floating-point number followed by
								// a U+0078 LATIN SMALL LETTER X character
							} else if (regexFloatingPoint.test(value) && (lastChar === "x")) {

								// If width, density and future-compat-h are not all absent, then let error
								// be yes.
								if (w || d || h) {pError = true;}

								// Apply the rules for parsing floating-point number values to the descriptor.
								// If the result is less than zero, let error be yes. Otherwise, let density
								// be the result.
								if (floatVal < 0) {pError = true;} else {d = floatVal;}

								// If the descriptor consists of a valid non-negative integer followed by
								// a U+0068 LATIN SMALL LETTER H character
							} else if (regexNonNegativeInteger.test(value) && (lastChar === "h")) {

								// If height and density are not both absent, then let error be yes.
								if (h || d) {pError = true;}

								// Apply the rules for parsing non-negative integers to the descriptor.
								// If the result is zero, let error be yes. Otherwise, let future-compat-h
								// be the result.
								if (intVal === 0) {pError = true;} else {h = intVal;}

								// Anything else, Let error be yes.
							} else {pError = true;}
						} // (close step 13 for loop)

						// 15. If error is still no, then append a new image source to candidates whose
						// URL is url, associated with a width width if not absent and a pixel
						// density density if not absent. Otherwise, there is a parse error.
						if (!pError) {
							candidate.url = url;
							if (w) { candidate.w = w;}
							if (d) { candidate.d = d;}
							if (h) { candidate.h = h;}
							candidates.push(candidate);
						} else if (console && console.log) {
							console.log("Invalid srcset descriptor found in '" +
								input + "' at '" + desc + "'.");
						}
					} // (close parseDescriptors fn)

				}
			})); 
		} (parseSrcset$1));
		return parseSrcset$1.exports;
	}

	var global$1 = (typeof global !== "undefined" ? global :
	  typeof self !== "undefined" ? self :
	  typeof window !== "undefined" ? window : {});

	// shim for using process in browser
	// based off https://github.com/defunctzombie/node-process/blob/master/browser.js

	function defaultSetTimout() {
	    throw new Error('setTimeout has not been defined');
	}
	function defaultClearTimeout () {
	    throw new Error('clearTimeout has not been defined');
	}
	var cachedSetTimeout = defaultSetTimout;
	var cachedClearTimeout = defaultClearTimeout;
	if (typeof global$1.setTimeout === 'function') {
	    cachedSetTimeout = setTimeout;
	}
	if (typeof global$1.clearTimeout === 'function') {
	    cachedClearTimeout = clearTimeout;
	}

	function runTimeout(fun) {
	    if (cachedSetTimeout === setTimeout) {
	        //normal enviroments in sane situations
	        return setTimeout(fun, 0);
	    }
	    // if setTimeout wasn't available but was latter defined
	    if ((cachedSetTimeout === defaultSetTimout || !cachedSetTimeout) && setTimeout) {
	        cachedSetTimeout = setTimeout;
	        return setTimeout(fun, 0);
	    }
	    try {
	        // when when somebody has screwed with setTimeout but no I.E. maddness
	        return cachedSetTimeout(fun, 0);
	    } catch(e){
	        try {
	            // When we are in I.E. but the script has been evaled so I.E. doesn't trust the global object when called normally
	            return cachedSetTimeout.call(null, fun, 0);
	        } catch(e){
	            // same as above but when it's a version of I.E. that must have the global object for 'this', hopfully our context correct otherwise it will throw a global error
	            return cachedSetTimeout.call(this, fun, 0);
	        }
	    }


	}
	function runClearTimeout(marker) {
	    if (cachedClearTimeout === clearTimeout) {
	        //normal enviroments in sane situations
	        return clearTimeout(marker);
	    }
	    // if clearTimeout wasn't available but was latter defined
	    if ((cachedClearTimeout === defaultClearTimeout || !cachedClearTimeout) && clearTimeout) {
	        cachedClearTimeout = clearTimeout;
	        return clearTimeout(marker);
	    }
	    try {
	        // when when somebody has screwed with setTimeout but no I.E. maddness
	        return cachedClearTimeout(marker);
	    } catch (e){
	        try {
	            // When we are in I.E. but the script has been evaled so I.E. doesn't  trust the global object when called normally
	            return cachedClearTimeout.call(null, marker);
	        } catch (e){
	            // same as above but when it's a version of I.E. that must have the global object for 'this', hopfully our context correct otherwise it will throw a global error.
	            // Some versions of I.E. have different rules for clearTimeout vs setTimeout
	            return cachedClearTimeout.call(this, marker);
	        }
	    }



	}
	var queue = [];
	var draining = false;
	var currentQueue;
	var queueIndex = -1;

	function cleanUpNextTick() {
	    if (!draining || !currentQueue) {
	        return;
	    }
	    draining = false;
	    if (currentQueue.length) {
	        queue = currentQueue.concat(queue);
	    } else {
	        queueIndex = -1;
	    }
	    if (queue.length) {
	        drainQueue();
	    }
	}

	function drainQueue() {
	    if (draining) {
	        return;
	    }
	    var timeout = runTimeout(cleanUpNextTick);
	    draining = true;

	    var len = queue.length;
	    while(len) {
	        currentQueue = queue;
	        queue = [];
	        while (++queueIndex < len) {
	            if (currentQueue) {
	                currentQueue[queueIndex].run();
	            }
	        }
	        queueIndex = -1;
	        len = queue.length;
	    }
	    currentQueue = null;
	    draining = false;
	    runClearTimeout(timeout);
	}
	function nextTick(fun) {
	    var args = new Array(arguments.length - 1);
	    if (arguments.length > 1) {
	        for (var i = 1; i < arguments.length; i++) {
	            args[i - 1] = arguments[i];
	        }
	    }
	    queue.push(new Item(fun, args));
	    if (queue.length === 1 && !draining) {
	        runTimeout(drainQueue);
	    }
	}
	// v8 likes predictible objects
	function Item(fun, array) {
	    this.fun = fun;
	    this.array = array;
	}
	Item.prototype.run = function () {
	    this.fun.apply(null, this.array);
	};
	var title = 'browser';
	var platform = 'browser';
	var browser = true;
	var env = {};
	var argv = [];
	var version = ''; // empty string to avoid regexp issues
	var versions = {};
	var release = {};
	var config = {};

	function noop() {}

	var on = noop;
	var addListener = noop;
	var once = noop;
	var off = noop;
	var removeListener = noop;
	var removeAllListeners = noop;
	var emit = noop;

	function binding(name) {
	    throw new Error('process.binding is not supported');
	}

	function cwd () { return '/' }
	function chdir (dir) {
	    throw new Error('process.chdir is not supported');
	}function umask() { return 0; }

	// from https://github.com/kumavis/browser-process-hrtime/blob/master/index.js
	var performance = global$1.performance || {};
	var performanceNow =
	  performance.now        ||
	  performance.mozNow     ||
	  performance.msNow      ||
	  performance.oNow       ||
	  performance.webkitNow  ||
	  function(){ return (new Date()).getTime() };

	// generate timestamp or delta
	// see http://nodejs.org/api/process.html#process_process_hrtime
	function hrtime(previousTimestamp){
	  var clocktime = performanceNow.call(performance)*1e-3;
	  var seconds = Math.floor(clocktime);
	  var nanoseconds = Math.floor((clocktime%1)*1e9);
	  if (previousTimestamp) {
	    seconds = seconds - previousTimestamp[0];
	    nanoseconds = nanoseconds - previousTimestamp[1];
	    if (nanoseconds<0) {
	      seconds--;
	      nanoseconds += 1e9;
	    }
	  }
	  return [seconds,nanoseconds]
	}

	var startTime = new Date();
	function uptime() {
	  var currentTime = new Date();
	  var dif = currentTime - startTime;
	  return dif / 1000;
	}

	var browser$1 = {
	  nextTick: nextTick,
	  title: title,
	  browser: browser,
	  env: env,
	  argv: argv,
	  version: version,
	  versions: versions,
	  on: on,
	  addListener: addListener,
	  once: once,
	  off: off,
	  removeListener: removeListener,
	  removeAllListeners: removeAllListeners,
	  emit: emit,
	  binding: binding,
	  cwd: cwd,
	  chdir: chdir,
	  umask: umask,
	  hrtime: hrtime,
	  platform: platform,
	  release: release,
	  config: config,
	  uptime: uptime
	};

	var picocolors_browser = {exports: {}};

	var hasRequiredPicocolors_browser;

	function requirePicocolors_browser () {
		if (hasRequiredPicocolors_browser) return picocolors_browser.exports;
		hasRequiredPicocolors_browser = 1;
		var x=String;
		var create=function() {return {isColorSupported:false,reset:x,bold:x,dim:x,italic:x,underline:x,inverse:x,hidden:x,strikethrough:x,black:x,red:x,green:x,yellow:x,blue:x,magenta:x,cyan:x,white:x,gray:x,bgBlack:x,bgRed:x,bgGreen:x,bgYellow:x,bgBlue:x,bgMagenta:x,bgCyan:x,bgWhite:x,blackBright:x,redBright:x,greenBright:x,yellowBright:x,blueBright:x,magentaBright:x,cyanBright:x,whiteBright:x,bgBlackBright:x,bgRedBright:x,bgGreenBright:x,bgYellowBright:x,bgBlueBright:x,bgMagentaBright:x,bgCyanBright:x,bgWhiteBright:x}};
		picocolors_browser.exports=create();
		picocolors_browser.exports.createColors = create;
		return picocolors_browser.exports;
	}

	var _nodeResolve_empty = {};

	var _nodeResolve_empty$1 = /*#__PURE__*/Object.freeze({
		__proto__: null,
		default: _nodeResolve_empty
	});

	var require$$1 = /*@__PURE__*/getAugmentedNamespace(_nodeResolve_empty$1);

	var cssSyntaxError;
	var hasRequiredCssSyntaxError;

	function requireCssSyntaxError () {
		if (hasRequiredCssSyntaxError) return cssSyntaxError;
		hasRequiredCssSyntaxError = 1;

		let pico = /*@__PURE__*/ requirePicocolors_browser();

		let terminalHighlight = require$$1;

		class CssSyntaxError extends Error {
		  constructor(message, line, column, source, file, plugin) {
		    super(message);
		    this.name = 'CssSyntaxError';
		    this.reason = message;

		    if (file) {
		      this.file = file;
		    }
		    if (source) {
		      this.source = source;
		    }
		    if (plugin) {
		      this.plugin = plugin;
		    }
		    if (typeof line !== 'undefined' && typeof column !== 'undefined') {
		      if (typeof line === 'number') {
		        this.line = line;
		        this.column = column;
		      } else {
		        this.line = line.line;
		        this.column = line.column;
		        this.endLine = column.line;
		        this.endColumn = column.column;
		      }
		    }

		    this.setMessage();

		    if (Error.captureStackTrace) {
		      Error.captureStackTrace(this, CssSyntaxError);
		    }
		  }

		  setMessage() {
		    this.message = this.plugin ? this.plugin + ': ' : '';
		    this.message += this.file ? this.file : '<css input>';
		    if (typeof this.line !== 'undefined') {
		      this.message += ':' + this.line + ':' + this.column;
		    }
		    this.message += ': ' + this.reason;
		  }

		  showSourceCode(color) {
		    if (!this.source) return ''

		    let css = this.source;
		    if (color == null) color = pico.isColorSupported;

		    let aside = text => text;
		    let mark = text => text;
		    let highlight = text => text;
		    if (color) {
		      let { bold, gray, red } = pico.createColors(true);
		      mark = text => bold(red(text));
		      aside = text => gray(text);
		      if (terminalHighlight) {
		        highlight = text => terminalHighlight(text);
		      }
		    }

		    let lines = css.split(/\r?\n/);
		    let start = Math.max(this.line - 3, 0);
		    let end = Math.min(this.line + 2, lines.length);
		    let maxWidth = String(end).length;

		    return lines
		      .slice(start, end)
		      .map((line, index) => {
		        let number = start + 1 + index;
		        let gutter = ' ' + (' ' + number).slice(-maxWidth) + ' | ';
		        if (number === this.line) {
		          if (line.length > 160) {
		            let padding = 20;
		            let subLineStart = Math.max(0, this.column - padding);
		            let subLineEnd = Math.max(
		              this.column + padding,
		              this.endColumn + padding
		            );
		            let subLine = line.slice(subLineStart, subLineEnd);

		            let spacing =
		              aside(gutter.replace(/\d/g, ' ')) +
		              line
		                .slice(0, Math.min(this.column - 1, padding - 1))
		                .replace(/[^\t]/g, ' ');

		            return (
		              mark('>') +
		              aside(gutter) +
		              highlight(subLine) +
		              '\n ' +
		              spacing +
		              mark('^')
		            )
		          }

		          let spacing =
		            aside(gutter.replace(/\d/g, ' ')) +
		            line.slice(0, this.column - 1).replace(/[^\t]/g, ' ');

		          return (
		            mark('>') +
		            aside(gutter) +
		            highlight(line) +
		            '\n ' +
		            spacing +
		            mark('^')
		          )
		        }

		        return ' ' + aside(gutter) + highlight(line)
		      })
		      .join('\n')
		  }

		  toString() {
		    let code = this.showSourceCode();
		    if (code) {
		      code = '\n\n' + code + '\n';
		    }
		    return this.name + ': ' + this.message + code
		  }
		}

		cssSyntaxError = CssSyntaxError;
		CssSyntaxError.default = CssSyntaxError;
		return cssSyntaxError;
	}

	var stringifier;
	var hasRequiredStringifier;

	function requireStringifier () {
		if (hasRequiredStringifier) return stringifier;
		hasRequiredStringifier = 1;

		// Escapes sequences that could break out of an HTML <style> context.
		// Uses CSS unicode escaping (\3c = '<') which is valid CSS and parsed
		// correctly by all compliant CSS consumers.
		const STYLE_TAG = /(<)(\/?style\b)/gi;
		const COMMENT_OPEN = /(<)(!--)/g;

		// Characters that end an at-rule name, mirroring RE_AT_END in the tokenizer.
		// Params starting with anything else need a space to stay separate tokens.
		const AT_NAME_END = /[\t\n\f\r "#'()/;[\\\]{}]/;

		function escapeHTMLInCSS(str) {
		  if (typeof str !== 'string') return str
		  if (!str.includes('<')) return str
		  return str.replace(STYLE_TAG, '\\3c $2').replace(COMMENT_OPEN, '\\3c $2')
		}

		const DEFAULT_RAW = {
		  after: '\n',
		  beforeClose: '\n',
		  beforeComment: '\n',
		  beforeDecl: '\n',
		  beforeOpen: ' ',
		  beforeRule: '\n',
		  colon: ': ',
		  commentLeft: ' ',
		  commentRight: ' ',
		  emptyBody: '',
		  indent: '    ',
		  semicolon: false
		};

		function capitalize(str) {
		  return str[0].toUpperCase() + str.slice(1)
		}

		function atruleStart(str, node) {
		  let name = '@' + node.name;
		  let params = node.params ? str.rawValue(node, 'params') : '';
		  let afterName = node.raws.afterName;

		  if (typeof afterName === 'undefined') {
		    afterName = params ? ' ' : '';
		  } else if (afterName === '' && params && !AT_NAME_END.test(params[0])) {
		    afterName = ' ';
		  }

		  return name + afterName + params
		}

		// `*--x` is not a custom property: the parser checks the first token, and the
		// `*`/`_` hack prefix moves from `prop` into `before` only after that.
		function isCustomProperty(node) {
		  if (!node.prop.startsWith('--')) return false
		  let before = node.raws.before;
		  return typeof before === 'undefined' || !/\S$/.test(before)
		}

		function pushBody(str, stack, node) {
		  let nodes = node.nodes;
		  let last = nodes.length - 1;
		  while (last > 0) {
		    if (nodes[last].type !== 'comment') break
		    last -= 1;
		  }

		  let semicolon = str.raw(node, 'semicolon');
		  let isDocument = node.type === 'document';
		  for (let i = nodes.length - 1; i >= 0; i--) {
		    let child = nodes[i];
		    let childSemicolon = last !== i || semicolon;
		    // A childless at-rule or a custom property declaration that still has
		    // following siblings must be terminated. Without the semicolon those
		    // trailing comments are folded into the at-rule's prelude or the custom
		    // property's value and disappear when the output is re-parsed.
		    if (
		      !childSemicolon &&
		      i < nodes.length - 1 &&
		      ((child.type === 'atrule' && !child.nodes) ||
		        (child.type === 'decl' && isCustomProperty(child)))
		    ) {
		      childSemicolon = true;
		    }
		    stack.push({
		      document: isDocument,
		      node: child,
		      semicolon: childSemicolon
		    });
		  }
		}

		function pushBlock(str, stack, node, start) {
		  let between = str.raw(node, 'between', 'beforeOpen');
		  str.builder(escapeHTMLInCSS(start + between) + '{', node, 'start');

		  let hasNodes = node.nodes && node.nodes.length;
		  let close = () => {
		    let after = hasNodes
		      ? str.raw(node, 'after')
		      : str.raw(node, 'after', 'emptyBody');
		    if (after) str.builder(escapeHTMLInCSS(after));
		    str.builder('}', node, 'end');
		    if (node.type === 'rule' && node.raws.ownSemicolon) {
		      str.builder(escapeHTMLInCSS(node.raws.ownSemicolon), node, 'end');
		    }
		  };

		  if (hasNodes) {
		    stack.push(close);
		    pushBody(str, stack, node);
		  } else {
		    close();
		  }
		}

		class Stringifier {
		  constructor(builder) {
		    this.builder = builder;
		  }

		  atrule(node, semicolon) {
		    let start = atruleStart(this, node);
		    if (node.nodes) {
		      this.block(node, start);
		    } else {
		      let end = (node.raws.between || '') + (semicolon ? ';' : '');
		      this.builder(escapeHTMLInCSS(start + end), node);
		    }
		  }

		  beforeAfter(node, detect) {
		    let value;
		    if (node.type === 'decl') {
		      value = this.raw(node, null, 'beforeDecl');
		    } else if (node.type === 'comment') {
		      value = this.raw(node, null, 'beforeComment');
		    } else if (detect === 'before') {
		      value = this.raw(node, null, 'beforeRule');
		    } else {
		      value = this.raw(node, null, 'beforeClose');
		    }

		    let buf = node.parent;
		    let depth = 0;
		    while (buf && buf.type !== 'root') {
		      depth += 1;
		      buf = buf.parent;
		    }

		    if (value.includes('\n')) {
		      let indent = this.raw(node, null, 'indent');
		      if (indent.length) {
		        for (let step = 0; step < depth; step++) value += indent;
		      }
		    }

		    return value
		  }

		  block(node, start) {
		    let between = this.raw(node, 'between', 'beforeOpen');
		    this.builder(escapeHTMLInCSS(start + between) + '{', node, 'start');

		    let after;
		    if (node.nodes && node.nodes.length) {
		      this.body(node);
		      after = this.raw(node, 'after');
		    } else {
		      after = this.raw(node, 'after', 'emptyBody');
		    }

		    if (after) this.builder(escapeHTMLInCSS(after));
		    this.builder('}', node, 'end');
		  }

		  body(node) {
		    // Rules and at-rules are expanded into an explicit stack instead of
		    // recursive `stringify()` calls to survive deeply nested trees.
		    // If a subclass changes the traversal methods, its children go
		    // through `stringify()` to keep the override in charge.
		    let proto = Stringifier.prototype;
		    let expandable = ['atrule', 'block', 'body', 'rule', 'stringify'].every(
		      method => this[method] === proto[method]
		    );

		    let stack = [];
		    pushBody(this, stack, node);

		    while (stack.length > 0) {
		      let entry = stack.pop();
		      if (typeof entry === 'function') {
		        entry();
		        continue
		      }

		      let child = entry.node;
		      let before = this.raw(child, 'before');
		      if (before) {
		        this.builder(entry.document ? before : escapeHTMLInCSS(before));
		      }

		      if (expandable && child.type === 'rule') {
		        pushBlock(this, stack, child, this.rawValue(child, 'selector'));
		      } else if (expandable && child.type === 'atrule' && child.nodes) {
		        pushBlock(this, stack, child, atruleStart(this, child));
		      } else {
		        this.stringify(child, entry.semicolon);
		      }
		    }
		  }

		  comment(node) {
		    let left = this.raw(node, 'left', 'commentLeft');
		    let right = this.raw(node, 'right', 'commentRight');
		    this.builder(escapeHTMLInCSS('/*' + left + node.text + right + '*/'), node);
		  }

		  decl(node, semicolon) {
		    let raws = node.raws;
		    let between = this.raw(node, 'between', 'colon');

		    let string = node.prop + between + this.rawValue(node, 'value');

		    if (node.important) {
		      string += raws.important || ' !important';
		    }

		    if (semicolon) string += ';';
		    this.builder(escapeHTMLInCSS(string), node);
		  }

		  document(node) {
		    this.body(node);
		  }

		  raw(node, own, detect) {
		    let value;
		    if (!detect) detect = own;

		    // Already had
		    if (own) {
		      value = node.raws[own];
		      if (typeof value !== 'undefined') return value
		    }

		    let parent = node.parent;

		    if (detect === 'before') {
		      // Hack for first rule in CSS
		      if (!parent || (parent.type === 'root' && parent.first === node)) {
		        return ''
		      }

		      // `root` nodes in `document` should use only their own raws
		      if (parent && parent.type === 'document') {
		        return ''
		      }
		    }

		    // Floating child without parent
		    if (!parent) return DEFAULT_RAW[detect]

		    // Detect style by other nodes
		    let root = node.root();
		    let cache = root.rawCache || (root.rawCache = {});
		    if (typeof cache[detect] !== 'undefined') {
		      return cache[detect]
		    }

		    if (detect === 'before' || detect === 'after') {
		      return this.beforeAfter(node, detect)
		    } else {
		      let method = 'raw' + capitalize(detect);
		      if (this[method]) {
		        value = this[method](root, node);
		      } else {
		        root.walk(i => {
		          value = i.raws[own];
		          if (typeof value !== 'undefined') return false
		        });
		      }
		    }

		    if (typeof value === 'undefined') value = DEFAULT_RAW[detect];

		    cache[detect] = value;
		    return value
		  }

		  rawBeforeClose(root) {
		    let value;
		    root.walk(i => {
		      if (i.nodes && i.nodes.length > 0) {
		        if (typeof i.raws.after !== 'undefined') {
		          value = i.raws.after;
		          if (value.includes('\n')) {
		            value = value.replace(/[^\n]+$/, '');
		          }
		          return false
		        }
		      }
		    });
		    if (value) value = value.replace(/\S/g, '');
		    return value
		  }

		  rawBeforeComment(root, node) {
		    let value;
		    root.walkComments(i => {
		      if (typeof i.raws.before !== 'undefined') {
		        value = i.raws.before;
		        if (value.includes('\n')) {
		          value = value.replace(/[^\n]+$/, '');
		        }
		        return false
		      }
		    });
		    if (typeof value === 'undefined') {
		      value = this.raw(node, null, 'beforeDecl');
		    } else if (value) {
		      value = value.replace(/\S/g, '');
		    }
		    return value
		  }

		  rawBeforeDecl(root, node) {
		    let value;
		    root.walkDecls(i => {
		      if (typeof i.raws.before !== 'undefined') {
		        value = i.raws.before;
		        if (value.includes('\n')) {
		          value = value.replace(/[^\n]+$/, '');
		        }
		        return false
		      }
		    });
		    if (typeof value === 'undefined') {
		      value = this.raw(node, null, 'beforeRule');
		    } else if (value) {
		      value = value.replace(/\S/g, '');
		    }
		    return value
		  }

		  rawBeforeOpen(root) {
		    let value;
		    root.walk(i => {
		      if (i.type !== 'decl') {
		        value = i.raws.between;
		        if (typeof value !== 'undefined') return false
		      }
		    });
		    return value
		  }

		  rawBeforeRule(root) {
		    let value;
		    root.walk(i => {
		      if (i.nodes && (i.parent !== root || root.first !== i)) {
		        if (typeof i.raws.before !== 'undefined') {
		          value = i.raws.before;
		          if (value.includes('\n')) {
		            value = value.replace(/[^\n]+$/, '');
		          }
		          return false
		        }
		      }
		    });
		    if (value) value = value.replace(/\S/g, '');
		    return value
		  }

		  rawColon(root) {
		    let value;
		    root.walkDecls(i => {
		      if (typeof i.raws.between !== 'undefined') {
		        value = i.raws.between.replace(/[^\s:]/g, '');
		        return false
		      }
		    });
		    return value
		  }

		  rawEmptyBody(root) {
		    let value;
		    root.walk(i => {
		      if (i.nodes && i.nodes.length === 0) {
		        value = i.raws.after;
		        if (typeof value !== 'undefined') return false
		      }
		    });
		    return value
		  }

		  rawIndent(root) {
		    if (root.raws.indent) return root.raws.indent
		    let value;
		    root.walk(i => {
		      let p = i.parent;
		      if (p && p !== root && p.parent && p.parent === root) {
		        if (typeof i.raws.before !== 'undefined') {
		          let parts = i.raws.before.split('\n');
		          value = parts[parts.length - 1];
		          value = value.replace(/\S/g, '');
		          return false
		        }
		      }
		    });
		    return value
		  }

		  rawSemicolon(root) {
		    let value;
		    root.walk(i => {
		      if (i.nodes && i.nodes.length && i.last.type === 'decl') {
		        value = i.raws.semicolon;
		        if (typeof value !== 'undefined') return false
		      }
		    });
		    return value
		  }

		  rawValue(node, prop) {
		    let value = node[prop];
		    let raw = node.raws[prop];
		    if (raw && raw.value === value) {
		      return raw.raw
		    }

		    return value
		  }

		  root(node) {
		    if (node.source && node.source.input.hasBOM) {
		      this.builder('\uFEFF', node, 'start');
		    }
		    this.body(node);
		    if (node.raws.after) {
		      let after = node.raws.after;
		      let isDocument = node.parent && node.parent.type === 'document';
		      this.builder(isDocument ? after : escapeHTMLInCSS(after));
		    }
		  }

		  rule(node) {
		    this.block(node, this.rawValue(node, 'selector'));
		    if (node.raws.ownSemicolon) {
		      this.builder(escapeHTMLInCSS(node.raws.ownSemicolon), node, 'end');
		    }
		  }

		  stringify(node, semicolon) {
		    /* c8 ignore start */
		    if (!this[node.type]) {
		      throw new Error(
		        'Unknown AST node type ' +
		          node.type +
		          '. ' +
		          'Maybe you need to change PostCSS stringifier.'
		      )
		    }
		    /* c8 ignore stop */
		    this[node.type](node, semicolon);
		  }
		}

		stringifier = Stringifier;
		Stringifier.default = Stringifier;
		return stringifier;
	}

	var stringify_1;
	var hasRequiredStringify;

	function requireStringify () {
		if (hasRequiredStringify) return stringify_1;
		hasRequiredStringify = 1;

		let Stringifier = requireStringifier();

		function stringify(node, builder) {
		  let str = new Stringifier(builder);
		  str.stringify(node);
		}

		stringify_1 = stringify;
		stringify.default = stringify;
		return stringify_1;
	}

	var symbols = {};

	var hasRequiredSymbols;

	function requireSymbols () {
		if (hasRequiredSymbols) return symbols;
		hasRequiredSymbols = 1;

		symbols.isClean = Symbol('isClean');

		symbols.my = Symbol('my');
		return symbols;
	}

	var node;
	var hasRequiredNode;

	function requireNode () {
		if (hasRequiredNode) return node;
		hasRequiredNode = 1;

		let CssSyntaxError = requireCssSyntaxError();
		let Stringifier = requireStringifier();
		let stringify = requireStringify();
		let { isClean, my } = requireSymbols();

		function cloneNode(obj, parent) {
		  let cloned = new obj.constructor();
		  // An explicit stack instead of recursive calls to survive deeply
		  // nested trees. Each entry is [source, its clone, clone's parent].
		  let stack = [[obj, cloned, parent]];

		  while (stack.length > 0) {
		    let [source, target, targetParent] = stack.pop();
		    for (let i in source) {
		      if (!Object.prototype.hasOwnProperty.call(source, i)) {
		        /* c8 ignore next 2 */
		        continue
		      }
		      if (i === 'proxyCache') continue
		      let value = source[i];
		      let type = typeof value;

		      if (i === 'parent' && type === 'object') {
		        if (targetParent) target[i] = targetParent;
		      } else if (i === 'source') {
		        target[i] = value;
		      } else if (Array.isArray(value)) {
		        let children = [];
		        target[i] = children;
		        for (let j of value) {
		          let childClone = new j.constructor();
		          children.push(childClone);
		          stack.push([j, childClone, target]);
		        }
		      } else {
		        if (type === 'object' && value !== null) {
		          let valueClone = new value.constructor();
		          stack.push([value, valueClone, undefined]);
		          value = valueClone;
		        }
		        target[i] = value;
		      }
		    }
		  }

		  return cloned
		}

		function sourceOffset(inputCSS, position) {
		  // Not all custom syntaxes support `offset` in `source.start` and `source.end`
		  if (position && typeof position.offset !== 'undefined') {
		    return position.offset
		  }

		  let column = 1;
		  let line = 1;
		  let offset = 0;

		  for (let i = 0; i < inputCSS.length; i++) {
		    if (line === position.line && column === position.column) {
		      offset = i;
		      break
		    }

		    if (inputCSS[i] === '\n') {
		      column = 1;
		      line += 1;
		    } else {
		      column += 1;
		    }
		  }

		  return offset
		}

		class Node {
		  get proxyOf() {
		    return this
		  }

		  constructor(defaults = {}) {
		    this.raws = {};
		    this[isClean] = false;
		    this[my] = true;

		    for (let name of Object.keys(defaults)) {
		      if (name === '__proto__') continue
		      if (name === 'nodes') {
		        this.nodes = [];
		        for (let node of defaults[name]) {
		          // Clone only nodes that already belong to another tree, so passing a
		          // freshly created (parent-less) node adopts that instance instead of
		          // a copy and keeps the caller's reference usable. See #1987.
		          if (typeof node.clone === 'function' && node.parent) {
		            this.append(node.clone());
		          } else {
		            this.append(node);
		          }
		        }
		      } else {
		        this[name] = defaults[name];
		      }
		    }
		  }

		  addToError(error) {
		    error.postcssNode = this;
		    if (error.stack && this.source && /\n\s{4}at /.test(error.stack)) {
		      let s = this.source;
		      error.stack = error.stack.replace(
		        /\n\s{4}at /,
		        `$&${s.input.from}:${s.start.line}:${s.start.column}$&`
		      );
		    }
		    return error
		  }

		  after(add) {
		    this.parent.insertAfter(this, add);
		    return this
		  }

		  assign(overrides = {}) {
		    for (let name in overrides) {
		      this[name] = overrides[name];
		    }
		    return this
		  }

		  before(add) {
		    this.parent.insertBefore(this, add);
		    return this
		  }

		  cleanRaws(keepBetween) {
		    delete this.raws.before;
		    delete this.raws.after;
		    if (!keepBetween) delete this.raws.between;
		  }

		  clone(overrides = {}) {
		    let cloned = cloneNode(this);
		    for (let name in overrides) {
		      cloned[name] = overrides[name];
		    }
		    return cloned
		  }

		  cloneAfter(overrides = {}) {
		    let cloned = this.clone(overrides);
		    this.parent.insertAfter(this, cloned);
		    return cloned
		  }

		  cloneBefore(overrides = {}) {
		    let cloned = this.clone(overrides);
		    this.parent.insertBefore(this, cloned);
		    return cloned
		  }

		  error(message, opts = {}) {
		    if (this.source) {
		      let { end, start } = this.rangeBy(opts);
		      return this.source.input.error(
		        message,
		        { column: start.column, line: start.line },
		        { column: end.column, line: end.line },
		        opts
		      )
		    }
		    return new CssSyntaxError(message)
		  }

		  getProxyProcessor() {
		    return {
		      get(node, prop) {
		        if (prop === 'proxyOf') {
		          return node
		        } else if (prop === 'root') {
		          return () => node.root().toProxy()
		        } else {
		          return node[prop]
		        }
		      },

		      set(node, prop, value) {
		        if (node[prop] === value) return true
		        node[prop] = value;
		        if (
		          prop === 'prop' ||
		          prop === 'value' ||
		          prop === 'name' ||
		          prop === 'params' ||
		          prop === 'important' ||
		          /* c8 ignore next */
		          prop === 'text'
		        ) {
		          node.markDirty();
		        }
		        return true
		      }
		    }
		  }

		  /* c8 ignore next 3 */
		  markClean() {
		    this[isClean] = true;
		  }

		  markDirty() {
		    if (this[isClean]) {
		      this[isClean] = false;
		      let next = this;
		      while ((next = next.parent)) {
		        next[isClean] = false;
		      }
		    }
		  }

		  next() {
		    if (!this.parent) return undefined
		    let index = this.parent.index(this);
		    return this.parent.nodes[index + 1]
		  }

		  positionBy(opts = {}) {
		    let inputString =
		      'document' in this.source.input
		        ? this.source.input.document
		        : this.source.input.css;
		    let pos = {
		      column: this.source.start.column,
		      line: this.source.start.line,
		      offset: sourceOffset(inputString, this.source.start)
		    };
		    if (opts.index) {
		      pos = this.positionInside(opts.index);
		    } else if (opts.word) {
		      let stringRepresentation = inputString.slice(
		        sourceOffset(inputString, this.source.start),
		        sourceOffset(inputString, this.source.end)
		      );
		      let index = stringRepresentation.indexOf(opts.word);
		      if (index !== -1) pos = this.positionInside(index);
		    }
		    return pos
		  }

		  positionInside(index) {
		    let column = this.source.start.column;
		    let line = this.source.start.line;
		    let inputString =
		      'document' in this.source.input
		        ? this.source.input.document
		        : this.source.input.css;
		    let offset = sourceOffset(inputString, this.source.start);
		    let end = offset + index;

		    for (let i = offset; i < end; i++) {
		      if (inputString[i] === '\n') {
		        column = 1;
		        line += 1;
		      } else {
		        column += 1;
		      }
		    }

		    return { column, line, offset: end }
		  }

		  prev() {
		    if (!this.parent) return undefined
		    let index = this.parent.index(this);
		    return this.parent.nodes[index - 1]
		  }

		  rangeBy(opts = {}) {
		    let inputString =
		      'document' in this.source.input
		        ? this.source.input.document
		        : this.source.input.css;
		    let start = {
		      column: this.source.start.column,
		      line: this.source.start.line,
		      offset: sourceOffset(inputString, this.source.start)
		    };
		    let end = this.source.end
		      ? {
		          column: this.source.end.column + 1,
		          line: this.source.end.line,
		          offset:
		            typeof this.source.end.offset === 'number'
		              ? // `source.end.offset` is exclusive, so we don't need to add 1
		                this.source.end.offset
		              : // Since line/column in this.source.end is inclusive,
		                // the `sourceOffset(... , this.source.end)` returns an inclusive offset.
		                // So, we add 1 to convert it to exclusive.
		                sourceOffset(inputString, this.source.end) + 1
		        }
		      : {
		          column: start.column + 1,
		          line: start.line,
		          offset: start.offset + 1
		        };

		    if (opts.word) {
		      let stringRepresentation = inputString.slice(
		        sourceOffset(inputString, this.source.start),
		        sourceOffset(inputString, this.source.end)
		      );
		      let index = stringRepresentation.indexOf(opts.word);
		      if (index !== -1) {
		        start = this.positionInside(index);
		        end = this.positionInside(index + opts.word.length);
		      }
		    } else {
		      if (opts.start) {
		        start = {
		          column: opts.start.column,
		          line: opts.start.line,
		          offset: sourceOffset(inputString, opts.start)
		        };
		      } else if (typeof opts.index === 'number') {
		        start = this.positionInside(opts.index);
		      }

		      if (opts.end) {
		        end = {
		          column: opts.end.column,
		          line: opts.end.line,
		          offset: sourceOffset(inputString, opts.end)
		        };
		      } else if (typeof opts.endIndex === 'number') {
		        end = this.positionInside(opts.endIndex);
		      } else if (typeof opts.index === 'number') {
		        end = this.positionInside(opts.index + 1);
		      }
		    }

		    if (
		      end.line < start.line ||
		      (end.line === start.line && end.column <= start.column)
		    ) {
		      end = {
		        column: start.column + 1,
		        line: start.line,
		        offset: start.offset + 1
		      };
		    }

		    return { end, start }
		  }

		  raw(prop, defaultType) {
		    let str = new Stringifier();
		    return str.raw(this, prop, defaultType)
		  }

		  remove() {
		    if (this.parent) {
		      this.parent.removeChild(this);
		    }
		    this.parent = undefined;
		    return this
		  }

		  replaceWith(...nodes) {
		    if (this.parent) {
		      let bookmark = this;
		      let foundSelf = false;
		      for (let node of nodes) {
		        if (node === this) {
		          foundSelf = true;
		        } else if (foundSelf) {
		          this.parent.insertAfter(bookmark, node);
		          bookmark = node;
		        } else {
		          this.parent.insertBefore(bookmark, node);
		        }
		      }

		      if (!foundSelf) {
		        this.remove();
		      }
		    }

		    return this
		  }

		  root() {
		    let result = this;
		    while (result.parent && result.parent.type !== 'document') {
		      result = result.parent;
		    }
		    return result
		  }

		  toJSON(_, inputs) {
		    let emitInputs = inputs == null;
		    inputs = inputs || new Map();

		    // A worklist instead of recursive `toJSON()` calls to survive deeply
		    // nested trees. Each entry converts one node and writes the result
		    // into the already converted parent by [holder, key].
		    let holderOfRoot = [];
		    let queue = [[this, holderOfRoot, 0]];

		    for (let step = 0; step < queue.length; step++) {
		      let [node, holder, key] = queue[step];
		      let fixed = {};
		      holder[key] = fixed;

		      for (let name in node) {
		        if (!Object.prototype.hasOwnProperty.call(node, name)) {
		          /* c8 ignore next 2 */
		          continue
		        }
		        if (name === 'parent' || name === 'proxyCache') continue
		        let value = node[name];

		        if (Array.isArray(value)) {
		          let fixedArray = [];
		          fixed[name] = fixedArray;
		          for (let i = 0; i < value.length; i++) {
		            let item = value[i];
		            if (typeof item === 'object' && item.toJSON) {
		              if (item.toJSON === Node.prototype.toJSON) {
		                queue.push([item, fixedArray, i]);
		              } else {
		                fixedArray[i] = item.toJSON(null, inputs);
		              }
		            } else {
		              fixedArray[i] = item;
		            }
		          }
		        } else if (typeof value === 'object' && value.toJSON) {
		          if (value.toJSON === Node.prototype.toJSON) {
		            queue.push([value, fixed, name]);
		          } else {
		            fixed[name] = value.toJSON(null, inputs);
		          }
		        } else if (name === 'source') {
		          if (value == null) continue
		          let inputId = inputs.get(value.input);
		          if (inputId == null) {
		            inputId = inputs.size;
		            inputs.set(value.input, inputId);
		          }
		          fixed[name] = {
		            end: value.end,
		            inputId,
		            start: value.start
		          };
		        } else {
		          fixed[name] = value;
		        }
		      }
		    }

		    let fixed = holderOfRoot[0];
		    if (emitInputs) {
		      fixed.inputs = [...inputs.keys()].map(input => input.toJSON());
		    }

		    return fixed
		  }

		  toProxy() {
		    if (!this.proxyCache) {
		      this.proxyCache = new Proxy(this, this.getProxyProcessor());
		    }
		    return this.proxyCache
		  }

		  toString(stringifier = stringify) {
		    if (stringifier.stringify) stringifier = stringifier.stringify;
		    let result = '';
		    stringifier(this, i => {
		      result += i;
		    });
		    return result
		  }

		  warn(result, text, opts = {}) {
		    let data = { node: this };
		    for (let i in opts) data[i] = opts[i];
		    return result.warn(text, data)
		  }
		}

		node = Node;
		Node.default = Node;
		return node;
	}

	var comment;
	var hasRequiredComment;

	function requireComment () {
		if (hasRequiredComment) return comment;
		hasRequiredComment = 1;

		let Node = requireNode();

		class Comment extends Node {
		  constructor(defaults) {
		    super(defaults);
		    this.type = 'comment';
		  }
		}

		comment = Comment;
		Comment.default = Comment;
		return comment;
	}

	var declaration;
	var hasRequiredDeclaration;

	function requireDeclaration () {
		if (hasRequiredDeclaration) return declaration;
		hasRequiredDeclaration = 1;

		let Node = requireNode();

		class Declaration extends Node {
		  get variable() {
		    return this.prop.startsWith('--') || this.prop[0] === '$'
		  }

		  constructor(defaults) {
		    if (
		      defaults &&
		      typeof defaults.value !== 'undefined' &&
		      typeof defaults.value !== 'string'
		    ) {
		      defaults = { ...defaults, value: String(defaults.value) };
		    }
		    super(defaults);
		    this.type = 'decl';
		  }
		}

		declaration = Declaration;
		Declaration.default = Declaration;
		return declaration;
	}

	var container;
	var hasRequiredContainer;

	function requireContainer () {
		if (hasRequiredContainer) return container;
		hasRequiredContainer = 1;

		let Comment = requireComment();
		let Declaration = requireDeclaration();
		let Node = requireNode();
		let { isClean, my } = requireSymbols();

		let AtRule, parse, Root, Rule;

		function cleanSource(nodes) {
		  let stack = nodes.slice();
		  while (stack.length > 0) {
		    let node = stack.pop();
		    delete node.source;
		    if (node.nodes) {
		      node.nodes = node.nodes.slice();
		      for (let i of node.nodes) stack.push(i);
		    }
		  }
		  return nodes.slice()
		}

		function markTreeDirty(node) {
		  let stack = [node];
		  while (stack.length > 0) {
		    let next = stack.pop();
		    next[isClean] = false;
		    if (next.proxyOf.nodes) {
		      for (let i of next.proxyOf.nodes) stack.push(i);
		    }
		  }
		}

		class Container extends Node {
		  get first() {
		    if (!this.proxyOf.nodes) return undefined
		    return this.proxyOf.nodes[0]
		  }

		  get last() {
		    if (!this.proxyOf.nodes) return undefined
		    return this.proxyOf.nodes[this.proxyOf.nodes.length - 1]
		  }

		  append(...children) {
		    for (let child of children) {
		      let nodes = this.normalize(child, this.last);
		      for (let node of nodes) this.proxyOf.nodes.push(node);
		    }

		    this.markDirty();

		    return this
		  }

		  cleanRaws(keepBetween) {
		    let stack = [this];
		    while (stack.length > 0) {
		      let node = stack.pop();
		      if (node !== this && node.cleanRaws !== Container.prototype.cleanRaws) {
		        // Subclass with own logic; let it handle its subtree
		        node.cleanRaws(keepBetween);
		        continue
		      }
		      Node.prototype.cleanRaws.call(node, keepBetween);
		      if (node.nodes) {
		        for (let child of node.nodes) stack.push(child);
		      }
		    }
		  }

		  each(callback) {
		    if (!this.proxyOf.nodes) return undefined
		    let iterator = this.getIterator();

		    let index, result;
		    while (this.indexes[iterator] < this.proxyOf.nodes.length) {
		      index = this.indexes[iterator];
		      result = callback(this.proxyOf.nodes[index], index);
		      if (result === false) break

		      this.indexes[iterator] += 1;
		    }

		    delete this.indexes[iterator];
		    return result
		  }

		  every(condition) {
		    return this.nodes.every(condition)
		  }

		  getIterator() {
		    if (!this.lastEach) this.lastEach = 0;
		    if (!this.indexes) this.indexes = {};

		    this.lastEach += 1;
		    let iterator = this.lastEach;
		    this.indexes[iterator] = 0;

		    return iterator
		  }

		  getProxyProcessor() {
		    return {
		      get(node, prop) {
		        if (prop === 'proxyOf') {
		          return node
		        } else if (!node[prop]) {
		          return node[prop]
		        } else if (
		          prop === 'each' ||
		          (typeof prop === 'string' && prop.startsWith('walk'))
		        ) {
		          return (...args) => {
		            return node[prop](
		              ...args.map(i => {
		                if (typeof i === 'function') {
		                  return (child, index) => i(child.toProxy(), index)
		                } else {
		                  return i
		                }
		              })
		            )
		          }
		        } else if (prop === 'every' || prop === 'some') {
		          return cb => {
		            return node[prop]((child, ...other) =>
		              cb(child.toProxy(), ...other)
		            )
		          }
		        } else if (prop === 'root') {
		          return () => node.root().toProxy()
		        } else if (prop === 'nodes') {
		          return node.nodes.map(i => i.toProxy())
		        } else if (prop === 'first' || prop === 'last') {
		          return node[prop].toProxy()
		        } else {
		          return node[prop]
		        }
		      },

		      set(node, prop, value) {
		        if (node[prop] === value) return true
		        node[prop] = value;
		        if (prop === 'name' || prop === 'params' || prop === 'selector') {
		          node.markDirty();
		        }
		        return true
		      }
		    }
		  }

		  index(child) {
		    if (typeof child === 'number') return child
		    if (child.proxyOf) child = child.proxyOf;
		    return this.proxyOf.nodes.indexOf(child)
		  }

		  insertAfter(exist, add) {
		    let existIndex = this.index(exist);
		    let nodes = this.normalize(add, this.proxyOf.nodes[existIndex]).reverse();
		    existIndex = this.index(exist);
		    for (let node of nodes) this.proxyOf.nodes.splice(existIndex + 1, 0, node);

		    let index;
		    for (let id in this.indexes) {
		      index = this.indexes[id];
		      if (existIndex < index) {
		        this.indexes[id] = index + nodes.length;
		      }
		    }

		    this.markDirty();

		    return this
		  }

		  insertBefore(exist, add) {
		    let existIndex = this.index(exist);
		    let type = existIndex === 0 ? 'prepend' : false;
		    let nodes = this.normalize(
		      add,
		      this.proxyOf.nodes[existIndex],
		      type
		    ).reverse();
		    existIndex = this.index(exist);
		    for (let node of nodes) this.proxyOf.nodes.splice(existIndex, 0, node);

		    let index;
		    for (let id in this.indexes) {
		      index = this.indexes[id];
		      if (existIndex <= index) {
		        this.indexes[id] = index + nodes.length;
		      }
		    }

		    this.markDirty();

		    return this
		  }

		  normalize(nodes, sample) {
		    if (typeof nodes === 'string') {
		      nodes = cleanSource(parse(nodes).nodes);
		    } else if (typeof nodes === 'undefined') {
		      nodes = [];
		    } else if (Array.isArray(nodes)) {
		      nodes = nodes.slice(0);
		      for (let i of nodes) {
		        if (i.parent) i.parent.removeChild(i, 'ignore');
		      }
		    } else if (nodes.type === 'root' && this.type !== 'document') {
		      nodes = nodes.nodes.slice(0);
		      for (let i of nodes) {
		        if (i.parent) i.parent.removeChild(i, 'ignore');
		      }
		    } else if (nodes.type) {
		      nodes = [nodes];
		    } else if (nodes.prop) {
		      if (typeof nodes.value === 'undefined') {
		        throw new Error('Value field is missed in node creation')
		      } else if (typeof nodes.value !== 'string') {
		        nodes.value = String(nodes.value);
		      }
		      nodes = [new Declaration(nodes)];
		    } else if (nodes.selector || nodes.selectors) {
		      nodes = [new Rule(nodes)];
		    } else if (nodes.name) {
		      nodes = [new AtRule(nodes)];
		    } else if (nodes.text) {
		      nodes = [new Comment(nodes)];
		    } else {
		      throw new Error('Unknown node type in node creation')
		    }

		    let processed = nodes.map(i => {
		      /* c8 ignore next */
		      if (!i[my]) Container.rebuild(i);
		      i = i.proxyOf;
		      if (i.parent) i.parent.removeChild(i);
		      if (i[isClean]) markTreeDirty(i);

		      if (!i.raws) i.raws = {};
		      if (typeof i.raws.before === 'undefined') {
		        if (sample && typeof sample.raws.before !== 'undefined') {
		          i.raws.before = sample.raws.before.replace(/\S/g, '');
		        }
		      }
		      i.parent = this.proxyOf;
		      return i
		    });

		    return processed
		  }

		  prepend(...children) {
		    children = children.reverse();
		    for (let child of children) {
		      let nodes = this.normalize(child, this.first, 'prepend').reverse();
		      for (let node of nodes) this.proxyOf.nodes.unshift(node);
		      for (let id in this.indexes) {
		        this.indexes[id] = this.indexes[id] + nodes.length;
		      }
		    }

		    this.markDirty();

		    return this
		  }

		  push(child) {
		    child.parent = this;
		    this.proxyOf.nodes.push(child);
		    return this
		  }

		  removeAll() {
		    for (let node of this.proxyOf.nodes) node.parent = undefined;
		    this.proxyOf.nodes = [];

		    this.markDirty();

		    return this
		  }

		  removeChild(child) {
		    child = this.index(child);
		    this.proxyOf.nodes[child].parent = undefined;
		    this.proxyOf.nodes.splice(child, 1);

		    let index;
		    for (let id in this.indexes) {
		      index = this.indexes[id];
		      if (index >= child) {
		        this.indexes[id] = index - 1;
		      }
		    }

		    this.markDirty();

		    return this
		  }

		  replaceValues(pattern, opts, callback) {
		    if (!callback) {
		      callback = opts;
		      opts = {};
		    }

		    this.walkDecls(decl => {
		      if (opts.props && !opts.props.includes(decl.prop)) return
		      if (opts.fast && !decl.value.includes(opts.fast)) return

		      decl.value = decl.value.replace(pattern, callback);
		    });

		    this.markDirty();

		    return this
		  }

		  some(condition) {
		    return this.nodes.some(condition)
		  }

		  walk(callback) {
		    if (!this.proxyOf.nodes) return undefined

		    // An explicit stack instead of recursive `each()` calls to survive
		    // deeply nested trees. Each frame keeps a live `indexes` slot, so
		    // insertion and removal during the walk behave like `each()`: the
		    // slot stays at the current child until its subtree is finished.
		    let stack = [{ iterator: this.getIterator(), node: this.proxyOf }];

		    while (stack.length > 0) {
		      let { iterator, node } = stack[stack.length - 1];
		      let index = node.indexes[iterator];

		      if (index >= node.proxyOf.nodes.length) {
		        delete node.indexes[iterator];
		        stack.pop();
		        let parent = stack[stack.length - 1];
		        // Finish the parent’s step for the child subtree we just left
		        if (parent) parent.node.indexes[parent.iterator] += 1;
		        continue
		      }

		      let child = node.proxyOf.nodes[index];
		      let result;
		      try {
		        result = callback(child, index);
		      } catch (e) {
		        throw child.addToError(e)
		      }
		      if (result === false) {
		        for (let opened of stack) {
		          delete opened.node.indexes[opened.iterator];
		        }
		        return false
		      }
		      if (child.walk && child.proxyOf.nodes) {
		        stack.push({ iterator: child.getIterator(), node: child });
		      } else {
		        node.indexes[iterator] += 1;
		      }
		    }

		    return undefined
		  }

		  walkAtRules(name, callback) {
		    if (!callback) {
		      callback = name;
		      return this.walk((child, i) => {
		        if (child.type === 'atrule') {
		          return callback(child, i)
		        }
		      })
		    }
		    if (name instanceof RegExp) {
		      return this.walk((child, i) => {
		        if (child.type === 'atrule' && name.test(child.name)) {
		          return callback(child, i)
		        }
		      })
		    }
		    return this.walk((child, i) => {
		      if (child.type === 'atrule' && child.name === name) {
		        return callback(child, i)
		      }
		    })
		  }

		  walkComments(callback) {
		    return this.walk((child, i) => {
		      if (child.type === 'comment') {
		        return callback(child, i)
		      }
		    })
		  }

		  walkDecls(prop, callback) {
		    if (!callback) {
		      callback = prop;
		      return this.walk((child, i) => {
		        if (child.type === 'decl') {
		          return callback(child, i)
		        }
		      })
		    }
		    if (prop instanceof RegExp) {
		      return this.walk((child, i) => {
		        if (child.type === 'decl' && prop.test(child.prop)) {
		          return callback(child, i)
		        }
		      })
		    }
		    return this.walk((child, i) => {
		      if (child.type === 'decl' && child.prop === prop) {
		        return callback(child, i)
		      }
		    })
		  }

		  walkRules(selector, callback) {
		    if (!callback) {
		      callback = selector;

		      return this.walk((child, i) => {
		        if (child.type === 'rule') {
		          return callback(child, i)
		        }
		      })
		    }
		    if (selector instanceof RegExp) {
		      return this.walk((child, i) => {
		        if (child.type === 'rule' && selector.test(child.selector)) {
		          return callback(child, i)
		        }
		      })
		    }
		    return this.walk((child, i) => {
		      if (child.type === 'rule' && child.selector === selector) {
		        return callback(child, i)
		      }
		    })
		  }
		}

		Container.registerParse = dependant => {
		  parse = dependant;
		};

		Container.registerRule = dependant => {
		  Rule = dependant;
		};

		Container.registerAtRule = dependant => {
		  AtRule = dependant;
		};

		Container.registerRoot = dependant => {
		  Root = dependant;
		};

		container = Container;
		Container.default = Container;

		/* c8 ignore start */
		Container.rebuild = node => {
		  let stack = [node];
		  while (stack.length > 0) {
		    let next = stack.pop();
		    if (next.type === 'atrule') {
		      Object.setPrototypeOf(next, AtRule.prototype);
		    } else if (next.type === 'rule') {
		      Object.setPrototypeOf(next, Rule.prototype);
		    } else if (next.type === 'decl') {
		      Object.setPrototypeOf(next, Declaration.prototype);
		    } else if (next.type === 'comment') {
		      Object.setPrototypeOf(next, Comment.prototype);
		    } else if (next.type === 'root') {
		      Object.setPrototypeOf(next, Root.prototype);
		    }

		    next[my] = true;

		    if (next.nodes) {
		      for (let child of next.nodes) stack.push(child);
		    }
		  }
		};
		/* c8 ignore stop */
		return container;
	}

	var atRule;
	var hasRequiredAtRule;

	function requireAtRule () {
		if (hasRequiredAtRule) return atRule;
		hasRequiredAtRule = 1;

		let Container = requireContainer();

		class AtRule extends Container {
		  constructor(defaults) {
		    super(defaults);
		    this.type = 'atrule';
		  }

		  append(...children) {
		    if (!this.proxyOf.nodes) this.nodes = [];
		    return super.append(...children)
		  }

		  prepend(...children) {
		    if (!this.proxyOf.nodes) this.nodes = [];
		    return super.prepend(...children)
		  }
		}

		atRule = AtRule;
		AtRule.default = AtRule;

		Container.registerAtRule(AtRule);
		return atRule;
	}

	var document;
	var hasRequiredDocument;

	function requireDocument () {
		if (hasRequiredDocument) return document;
		hasRequiredDocument = 1;

		let Container = requireContainer();

		let LazyResult, Processor;

		class Document extends Container {
		  constructor(defaults) {
		    // type needs to be passed to super, otherwise child roots won't be normalized correctly
		    super({ type: 'document', ...defaults });

		    if (!this.nodes) {
		      this.nodes = [];
		    }
		  }

		  toResult(opts = {}) {
		    let lazy = new LazyResult(new Processor(), this, opts);

		    return lazy.stringify()
		  }
		}

		Document.registerLazyResult = dependant => {
		  LazyResult = dependant;
		};

		Document.registerProcessor = dependant => {
		  Processor = dependant;
		};

		document = Document;
		Document.default = Document;
		return document;
	}

	var nonSecure;
	var hasRequiredNonSecure;

	function requireNonSecure () {
		if (hasRequiredNonSecure) return nonSecure;
		hasRequiredNonSecure = 1;
		let urlAlphabet =
		  'useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict';

		let customAlphabet = (alphabet, defaultSize = 21) => {
		  return (size = defaultSize) => {
		    let id = '';
		    let i = size | 0;
		    while (i-- > 0) {
		      id += alphabet[(Math.random() * alphabet.length) | 0];
		    }
		    return id
		  }
		};

		let nanoid = (size = 21) => {
		  let id = '';
		  let i = size | 0;
		  while (i-- > 0) {
		    id += urlAlphabet[(Math.random() * 64) | 0];
		  }
		  return id
		};

		nonSecure = { nanoid, customAlphabet };
		return nonSecure;
	}

	// Copyright Joyent, Inc. and other Node contributors.
	//
	// Permission is hereby granted, free of charge, to any person obtaining a
	// copy of this software and associated documentation files (the
	// "Software"), to deal in the Software without restriction, including
	// without limitation the rights to use, copy, modify, merge, publish,
	// distribute, sublicense, and/or sell copies of the Software, and to permit
	// persons to whom the Software is furnished to do so, subject to the
	// following conditions:
	//
	// The above copyright notice and this permission notice shall be included
	// in all copies or substantial portions of the Software.
	//
	// THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS
	// OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF
	// MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN
	// NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM,
	// DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR
	// OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE
	// USE OR OTHER DEALINGS IN THE SOFTWARE.

	// resolves . and .. elements in a path array with directory names there
	// must be no slashes, empty elements, or device names (c:\) in the array
	// (so also no leading and trailing slashes - it does not distinguish
	// relative and absolute paths)
	function normalizeArray(parts, allowAboveRoot) {
	  // if the path tries to go above the root, `up` ends up > 0
	  var up = 0;
	  for (var i = parts.length - 1; i >= 0; i--) {
	    var last = parts[i];
	    if (last === '.') {
	      parts.splice(i, 1);
	    } else if (last === '..') {
	      parts.splice(i, 1);
	      up++;
	    } else if (up) {
	      parts.splice(i, 1);
	      up--;
	    }
	  }

	  // if the path is allowed to go above the root, restore leading ..s
	  if (allowAboveRoot) {
	    for (; up--; up) {
	      parts.unshift('..');
	    }
	  }

	  return parts;
	}

	// Split a filename into [root, dir, basename, ext], unix version
	// 'root' is just a slash, or nothing.
	var splitPathRe =
	    /^(\/?|)([\s\S]*?)((?:\.{1,2}|[^\/]+?|)(\.[^.\/]*|))(?:[\/]*)$/;
	var splitPath = function(filename) {
	  return splitPathRe.exec(filename).slice(1);
	};

	// path.resolve([from ...], to)
	// posix version
	function resolve() {
	  var resolvedPath = '',
	      resolvedAbsolute = false;

	  for (var i = arguments.length - 1; i >= -1 && !resolvedAbsolute; i--) {
	    var path = (i >= 0) ? arguments[i] : '/';

	    // Skip empty and invalid entries
	    if (typeof path !== 'string') {
	      throw new TypeError('Arguments to path.resolve must be strings');
	    } else if (!path) {
	      continue;
	    }

	    resolvedPath = path + '/' + resolvedPath;
	    resolvedAbsolute = path.charAt(0) === '/';
	  }

	  // At this point the path should be resolved to a full absolute path, but
	  // handle relative paths to be safe (might happen when process.cwd() fails)

	  // Normalize the path
	  resolvedPath = normalizeArray(filter(resolvedPath.split('/'), function(p) {
	    return !!p;
	  }), !resolvedAbsolute).join('/');

	  return ((resolvedAbsolute ? '/' : '') + resolvedPath) || '.';
	}
	// path.normalize(path)
	// posix version
	function normalize(path) {
	  var isPathAbsolute = isAbsolute(path),
	      trailingSlash = substr(path, -1) === '/';

	  // Normalize the path
	  path = normalizeArray(filter(path.split('/'), function(p) {
	    return !!p;
	  }), !isPathAbsolute).join('/');

	  if (!path && !isPathAbsolute) {
	    path = '.';
	  }
	  if (path && trailingSlash) {
	    path += '/';
	  }

	  return (isPathAbsolute ? '/' : '') + path;
	}
	// posix version
	function isAbsolute(path) {
	  return path.charAt(0) === '/';
	}

	// posix version
	function join() {
	  var paths = Array.prototype.slice.call(arguments, 0);
	  return normalize(filter(paths, function(p, index) {
	    if (typeof p !== 'string') {
	      throw new TypeError('Arguments to path.join must be strings');
	    }
	    return p;
	  }).join('/'));
	}


	// path.relative(from, to)
	// posix version
	function relative(from, to) {
	  from = resolve(from).substr(1);
	  to = resolve(to).substr(1);

	  function trim(arr) {
	    var start = 0;
	    for (; start < arr.length; start++) {
	      if (arr[start] !== '') break;
	    }

	    var end = arr.length - 1;
	    for (; end >= 0; end--) {
	      if (arr[end] !== '') break;
	    }

	    if (start > end) return [];
	    return arr.slice(start, end - start + 1);
	  }

	  var fromParts = trim(from.split('/'));
	  var toParts = trim(to.split('/'));

	  var length = Math.min(fromParts.length, toParts.length);
	  var samePartsLength = length;
	  for (var i = 0; i < length; i++) {
	    if (fromParts[i] !== toParts[i]) {
	      samePartsLength = i;
	      break;
	    }
	  }

	  var outputParts = [];
	  for (var i = samePartsLength; i < fromParts.length; i++) {
	    outputParts.push('..');
	  }

	  outputParts = outputParts.concat(toParts.slice(samePartsLength));

	  return outputParts.join('/');
	}

	var sep = '/';
	var delimiter$1 = ':';

	function dirname(path) {
	  var result = splitPath(path),
	      root = result[0],
	      dir = result[1];

	  if (!root && !dir) {
	    // No dirname whatsoever
	    return '.';
	  }

	  if (dir) {
	    // It has a dirname, strip trailing slash
	    dir = dir.substr(0, dir.length - 1);
	  }

	  return root + dir;
	}

	function basename(path, ext) {
	  var f = splitPath(path)[2];
	  // TODO: make this comparison case-insensitive on windows?
	  if (ext && f.substr(-1 * ext.length) === ext) {
	    f = f.substr(0, f.length - ext.length);
	  }
	  return f;
	}


	function extname(path) {
	  return splitPath(path)[3];
	}
	var _polyfillNode_path = {
	  extname: extname,
	  basename: basename,
	  dirname: dirname,
	  sep: sep,
	  delimiter: delimiter$1,
	  relative: relative,
	  join: join,
	  isAbsolute: isAbsolute,
	  normalize: normalize,
	  resolve: resolve
	};
	function filter (xs, f) {
	    if (xs.filter) return xs.filter(f);
	    var res = [];
	    for (var i = 0; i < xs.length; i++) {
	        if (f(xs[i], i, xs)) res.push(xs[i]);
	    }
	    return res;
	}

	// String.prototype.substr - negative index don't work in IE8
	var substr = 'ab'.substr(-1) === 'b' ?
	    function (str, start, len) { return str.substr(start, len) } :
	    function (str, start, len) {
	        if (start < 0) start = str.length + start;
	        return str.substr(start, len);
	    }
	;

	var _polyfillNode_path$1 = /*#__PURE__*/Object.freeze({
		__proto__: null,
		basename: basename,
		default: _polyfillNode_path,
		delimiter: delimiter$1,
		dirname: dirname,
		extname: extname,
		isAbsolute: isAbsolute,
		join: join,
		normalize: normalize,
		relative: relative,
		resolve: resolve,
		sep: sep
	});

	var require$$0$1 = /*@__PURE__*/getAugmentedNamespace(_polyfillNode_path$1);

	/*! https://mths.be/punycode v1.4.1 by @mathias */


	/** Highest positive signed 32-bit float value */
	var maxInt = 2147483647; // aka. 0x7FFFFFFF or 2^31-1

	/** Bootstring parameters */
	var base = 36;
	var tMin = 1;
	var tMax = 26;
	var skew = 38;
	var damp = 700;
	var initialBias = 72;
	var initialN = 128; // 0x80
	var delimiter = '-'; // '\x2D'
	var regexNonASCII = /[^\x20-\x7E]/; // unprintable ASCII chars + non-ASCII chars
	var regexSeparators = /[\x2E\u3002\uFF0E\uFF61]/g; // RFC 3490 separators

	/** Error messages */
	var errors = {
	  'overflow': 'Overflow: input needs wider integers to process',
	  'not-basic': 'Illegal input >= 0x80 (not a basic code point)',
	  'invalid-input': 'Invalid input'
	};

	/** Convenience shortcuts */
	var baseMinusTMin = base - tMin;
	var floor = Math.floor;
	var stringFromCharCode = String.fromCharCode;

	/*--------------------------------------------------------------------------*/

	/**
	 * A generic error utility function.
	 * @private
	 * @param {String} type The error type.
	 * @returns {Error} Throws a `RangeError` with the applicable error message.
	 */
	function error(type) {
	  throw new RangeError(errors[type]);
	}

	/**
	 * A generic `Array#map` utility function.
	 * @private
	 * @param {Array} array The array to iterate over.
	 * @param {Function} callback The function that gets called for every array
	 * item.
	 * @returns {Array} A new array of values returned by the callback function.
	 */
	function map$1(array, fn) {
	  var length = array.length;
	  var result = [];
	  while (length--) {
	    result[length] = fn(array[length]);
	  }
	  return result;
	}

	/**
	 * A simple `Array#map`-like wrapper to work with domain name strings or email
	 * addresses.
	 * @private
	 * @param {String} domain The domain name or email address.
	 * @param {Function} callback The function that gets called for every
	 * character.
	 * @returns {Array} A new string of characters returned by the callback
	 * function.
	 */
	function mapDomain(string, fn) {
	  var parts = string.split('@');
	  var result = '';
	  if (parts.length > 1) {
	    // In email addresses, only the domain name should be punycoded. Leave
	    // the local part (i.e. everything up to `@`) intact.
	    result = parts[0] + '@';
	    string = parts[1];
	  }
	  // Avoid `split(regex)` for IE8 compatibility. See #17.
	  string = string.replace(regexSeparators, '\x2E');
	  var labels = string.split('.');
	  var encoded = map$1(labels, fn).join('.');
	  return result + encoded;
	}

	/**
	 * Creates an array containing the numeric code points of each Unicode
	 * character in the string. While JavaScript uses UCS-2 internally,
	 * this function will convert a pair of surrogate halves (each of which
	 * UCS-2 exposes as separate characters) into a single code point,
	 * matching UTF-16.
	 * @see `punycode.ucs2.encode`
	 * @see <https://mathiasbynens.be/notes/javascript-encoding>
	 * @memberOf punycode.ucs2
	 * @name decode
	 * @param {String} string The Unicode input string (UCS-2).
	 * @returns {Array} The new array of code points.
	 */
	function ucs2decode(string) {
	  var output = [],
	    counter = 0,
	    length = string.length,
	    value,
	    extra;
	  while (counter < length) {
	    value = string.charCodeAt(counter++);
	    if (value >= 0xD800 && value <= 0xDBFF && counter < length) {
	      // high surrogate, and there is a next character
	      extra = string.charCodeAt(counter++);
	      if ((extra & 0xFC00) == 0xDC00) { // low surrogate
	        output.push(((value & 0x3FF) << 10) + (extra & 0x3FF) + 0x10000);
	      } else {
	        // unmatched surrogate; only append this code unit, in case the next
	        // code unit is the high surrogate of a surrogate pair
	        output.push(value);
	        counter--;
	      }
	    } else {
	      output.push(value);
	    }
	  }
	  return output;
	}

	/**
	 * Converts a digit/integer into a basic code point.
	 * @see `basicToDigit()`
	 * @private
	 * @param {Number} digit The numeric value of a basic code point.
	 * @returns {Number} The basic code point whose value (when used for
	 * representing integers) is `digit`, which needs to be in the range
	 * `0` to `base - 1`. If `flag` is non-zero, the uppercase form is
	 * used; else, the lowercase form is used. The behavior is undefined
	 * if `flag` is non-zero and `digit` has no uppercase form.
	 */
	function digitToBasic(digit, flag) {
	  //  0..25 map to ASCII a..z or A..Z
	  // 26..35 map to ASCII 0..9
	  return digit + 22 + 75 * (digit < 26) - ((flag != 0) << 5);
	}

	/**
	 * Bias adaptation function as per section 3.4 of RFC 3492.
	 * https://tools.ietf.org/html/rfc3492#section-3.4
	 * @private
	 */
	function adapt(delta, numPoints, firstTime) {
	  var k = 0;
	  delta = firstTime ? floor(delta / damp) : delta >> 1;
	  delta += floor(delta / numPoints);
	  for ( /* no initialization */ ; delta > baseMinusTMin * tMax >> 1; k += base) {
	    delta = floor(delta / baseMinusTMin);
	  }
	  return floor(k + (baseMinusTMin + 1) * delta / (delta + skew));
	}

	/**
	 * Converts a string of Unicode symbols (e.g. a domain name label) to a
	 * Punycode string of ASCII-only symbols.
	 * @memberOf punycode
	 * @param {String} input The string of Unicode symbols.
	 * @returns {String} The resulting Punycode string of ASCII-only symbols.
	 */
	function encode(input) {
	  var n,
	    delta,
	    handledCPCount,
	    basicLength,
	    bias,
	    j,
	    m,
	    q,
	    k,
	    t,
	    currentValue,
	    output = [],
	    /** `inputLength` will hold the number of code points in `input`. */
	    inputLength,
	    /** Cached calculation results */
	    handledCPCountPlusOne,
	    baseMinusT,
	    qMinusT;

	  // Convert the input in UCS-2 to Unicode
	  input = ucs2decode(input);

	  // Cache the length
	  inputLength = input.length;

	  // Initialize the state
	  n = initialN;
	  delta = 0;
	  bias = initialBias;

	  // Handle the basic code points
	  for (j = 0; j < inputLength; ++j) {
	    currentValue = input[j];
	    if (currentValue < 0x80) {
	      output.push(stringFromCharCode(currentValue));
	    }
	  }

	  handledCPCount = basicLength = output.length;

	  // `handledCPCount` is the number of code points that have been handled;
	  // `basicLength` is the number of basic code points.

	  // Finish the basic string - if it is not empty - with a delimiter
	  if (basicLength) {
	    output.push(delimiter);
	  }

	  // Main encoding loop:
	  while (handledCPCount < inputLength) {

	    // All non-basic code points < n have been handled already. Find the next
	    // larger one:
	    for (m = maxInt, j = 0; j < inputLength; ++j) {
	      currentValue = input[j];
	      if (currentValue >= n && currentValue < m) {
	        m = currentValue;
	      }
	    }

	    // Increase `delta` enough to advance the decoder's <n,i> state to <m,0>,
	    // but guard against overflow
	    handledCPCountPlusOne = handledCPCount + 1;
	    if (m - n > floor((maxInt - delta) / handledCPCountPlusOne)) {
	      error('overflow');
	    }

	    delta += (m - n) * handledCPCountPlusOne;
	    n = m;

	    for (j = 0; j < inputLength; ++j) {
	      currentValue = input[j];

	      if (currentValue < n && ++delta > maxInt) {
	        error('overflow');
	      }

	      if (currentValue == n) {
	        // Represent delta as a generalized variable-length integer
	        for (q = delta, k = base; /* no condition */ ; k += base) {
	          t = k <= bias ? tMin : (k >= bias + tMax ? tMax : k - bias);
	          if (q < t) {
	            break;
	          }
	          qMinusT = q - t;
	          baseMinusT = base - t;
	          output.push(
	            stringFromCharCode(digitToBasic(t + qMinusT % baseMinusT, 0))
	          );
	          q = floor(qMinusT / baseMinusT);
	        }

	        output.push(stringFromCharCode(digitToBasic(q, 0)));
	        bias = adapt(delta, handledCPCountPlusOne, handledCPCount == basicLength);
	        delta = 0;
	        ++handledCPCount;
	      }
	    }

	    ++delta;
	    ++n;

	  }
	  return output.join('');
	}

	/**
	 * Converts a Unicode string representing a domain name or an email address to
	 * Punycode. Only the non-ASCII parts of the domain name will be converted,
	 * i.e. it doesn't matter if you call it with a domain that's already in
	 * ASCII.
	 * @memberOf punycode
	 * @param {String} input The domain name or email address to convert, as a
	 * Unicode string.
	 * @returns {String} The Punycode representation of the given domain name or
	 * email address.
	 */
	function toASCII(input) {
	  return mapDomain(input, function(string) {
	    return regexNonASCII.test(string) ?
	      'xn--' + encode(string) :
	      string;
	  });
	}

	var lookup = [];
	var revLookup = [];
	var Arr = typeof Uint8Array !== 'undefined' ? Uint8Array : Array;
	var inited = false;
	function init () {
	  inited = true;
	  var code = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/';
	  for (var i = 0, len = code.length; i < len; ++i) {
	    lookup[i] = code[i];
	    revLookup[code.charCodeAt(i)] = i;
	  }

	  revLookup['-'.charCodeAt(0)] = 62;
	  revLookup['_'.charCodeAt(0)] = 63;
	}

	function toByteArray (b64) {
	  if (!inited) {
	    init();
	  }
	  var i, j, l, tmp, placeHolders, arr;
	  var len = b64.length;

	  if (len % 4 > 0) {
	    throw new Error('Invalid string. Length must be a multiple of 4')
	  }

	  // the number of equal signs (place holders)
	  // if there are two placeholders, than the two characters before it
	  // represent one byte
	  // if there is only one, then the three characters before it represent 2 bytes
	  // this is just a cheap hack to not do indexOf twice
	  placeHolders = b64[len - 2] === '=' ? 2 : b64[len - 1] === '=' ? 1 : 0;

	  // base64 is 4/3 + up to two characters of the original data
	  arr = new Arr(len * 3 / 4 - placeHolders);

	  // if there are placeholders, only get up to the last complete 4 chars
	  l = placeHolders > 0 ? len - 4 : len;

	  var L = 0;

	  for (i = 0, j = 0; i < l; i += 4, j += 3) {
	    tmp = (revLookup[b64.charCodeAt(i)] << 18) | (revLookup[b64.charCodeAt(i + 1)] << 12) | (revLookup[b64.charCodeAt(i + 2)] << 6) | revLookup[b64.charCodeAt(i + 3)];
	    arr[L++] = (tmp >> 16) & 0xFF;
	    arr[L++] = (tmp >> 8) & 0xFF;
	    arr[L++] = tmp & 0xFF;
	  }

	  if (placeHolders === 2) {
	    tmp = (revLookup[b64.charCodeAt(i)] << 2) | (revLookup[b64.charCodeAt(i + 1)] >> 4);
	    arr[L++] = tmp & 0xFF;
	  } else if (placeHolders === 1) {
	    tmp = (revLookup[b64.charCodeAt(i)] << 10) | (revLookup[b64.charCodeAt(i + 1)] << 4) | (revLookup[b64.charCodeAt(i + 2)] >> 2);
	    arr[L++] = (tmp >> 8) & 0xFF;
	    arr[L++] = tmp & 0xFF;
	  }

	  return arr
	}

	function tripletToBase64 (num) {
	  return lookup[num >> 18 & 0x3F] + lookup[num >> 12 & 0x3F] + lookup[num >> 6 & 0x3F] + lookup[num & 0x3F]
	}

	function encodeChunk (uint8, start, end) {
	  var tmp;
	  var output = [];
	  for (var i = start; i < end; i += 3) {
	    tmp = (uint8[i] << 16) + (uint8[i + 1] << 8) + (uint8[i + 2]);
	    output.push(tripletToBase64(tmp));
	  }
	  return output.join('')
	}

	function fromByteArray (uint8) {
	  if (!inited) {
	    init();
	  }
	  var tmp;
	  var len = uint8.length;
	  var extraBytes = len % 3; // if we have 1 byte left, pad 2 bytes
	  var output = '';
	  var parts = [];
	  var maxChunkLength = 16383; // must be multiple of 3

	  // go through the array every three bytes, we'll deal with trailing stuff later
	  for (var i = 0, len2 = len - extraBytes; i < len2; i += maxChunkLength) {
	    parts.push(encodeChunk(uint8, i, (i + maxChunkLength) > len2 ? len2 : (i + maxChunkLength)));
	  }

	  // pad the end with zeros, but make sure to not forget the extra bytes
	  if (extraBytes === 1) {
	    tmp = uint8[len - 1];
	    output += lookup[tmp >> 2];
	    output += lookup[(tmp << 4) & 0x3F];
	    output += '==';
	  } else if (extraBytes === 2) {
	    tmp = (uint8[len - 2] << 8) + (uint8[len - 1]);
	    output += lookup[tmp >> 10];
	    output += lookup[(tmp >> 4) & 0x3F];
	    output += lookup[(tmp << 2) & 0x3F];
	    output += '=';
	  }

	  parts.push(output);

	  return parts.join('')
	}

	function read (buffer, offset, isLE, mLen, nBytes) {
	  var e, m;
	  var eLen = nBytes * 8 - mLen - 1;
	  var eMax = (1 << eLen) - 1;
	  var eBias = eMax >> 1;
	  var nBits = -7;
	  var i = isLE ? (nBytes - 1) : 0;
	  var d = isLE ? -1 : 1;
	  var s = buffer[offset + i];

	  i += d;

	  e = s & ((1 << (-nBits)) - 1);
	  s >>= (-nBits);
	  nBits += eLen;
	  for (; nBits > 0; e = e * 256 + buffer[offset + i], i += d, nBits -= 8) {}

	  m = e & ((1 << (-nBits)) - 1);
	  e >>= (-nBits);
	  nBits += mLen;
	  for (; nBits > 0; m = m * 256 + buffer[offset + i], i += d, nBits -= 8) {}

	  if (e === 0) {
	    e = 1 - eBias;
	  } else if (e === eMax) {
	    return m ? NaN : ((s ? -1 : 1) * Infinity)
	  } else {
	    m = m + Math.pow(2, mLen);
	    e = e - eBias;
	  }
	  return (s ? -1 : 1) * m * Math.pow(2, e - mLen)
	}

	function write (buffer, value, offset, isLE, mLen, nBytes) {
	  var e, m, c;
	  var eLen = nBytes * 8 - mLen - 1;
	  var eMax = (1 << eLen) - 1;
	  var eBias = eMax >> 1;
	  var rt = (mLen === 23 ? Math.pow(2, -24) - Math.pow(2, -77) : 0);
	  var i = isLE ? 0 : (nBytes - 1);
	  var d = isLE ? 1 : -1;
	  var s = value < 0 || (value === 0 && 1 / value < 0) ? 1 : 0;

	  value = Math.abs(value);

	  if (isNaN(value) || value === Infinity) {
	    m = isNaN(value) ? 1 : 0;
	    e = eMax;
	  } else {
	    e = Math.floor(Math.log(value) / Math.LN2);
	    if (value * (c = Math.pow(2, -e)) < 1) {
	      e--;
	      c *= 2;
	    }
	    if (e + eBias >= 1) {
	      value += rt / c;
	    } else {
	      value += rt * Math.pow(2, 1 - eBias);
	    }
	    if (value * c >= 2) {
	      e++;
	      c /= 2;
	    }

	    if (e + eBias >= eMax) {
	      m = 0;
	      e = eMax;
	    } else if (e + eBias >= 1) {
	      m = (value * c - 1) * Math.pow(2, mLen);
	      e = e + eBias;
	    } else {
	      m = value * Math.pow(2, eBias - 1) * Math.pow(2, mLen);
	      e = 0;
	    }
	  }

	  for (; mLen >= 8; buffer[offset + i] = m & 0xff, i += d, m /= 256, mLen -= 8) {}

	  e = (e << mLen) | m;
	  eLen += mLen;
	  for (; eLen > 0; buffer[offset + i] = e & 0xff, i += d, e /= 256, eLen -= 8) {}

	  buffer[offset + i - d] |= s * 128;
	}

	var toString = {}.toString;

	var isArray$1 = Array.isArray || function (arr) {
	  return toString.call(arr) == '[object Array]';
	};

	/*!
	 * The buffer module from node.js, for the browser.
	 *
	 * @author   Feross Aboukhadijeh <feross@feross.org> <http://feross.org>
	 * @license  MIT
	 */
	/* eslint-disable no-proto */


	var INSPECT_MAX_BYTES = 50;

	/**
	 * If `Buffer.TYPED_ARRAY_SUPPORT`:
	 *   === true    Use Uint8Array implementation (fastest)
	 *   === false   Use Object implementation (most compatible, even IE6)
	 *
	 * Browsers that support typed arrays are IE 10+, Firefox 4+, Chrome 7+, Safari 5.1+,
	 * Opera 11.6+, iOS 4.2+.
	 *
	 * Due to various browser bugs, sometimes the Object implementation will be used even
	 * when the browser supports typed arrays.
	 *
	 * Note:
	 *
	 *   - Firefox 4-29 lacks support for adding new properties to `Uint8Array` instances,
	 *     See: https://bugzilla.mozilla.org/show_bug.cgi?id=695438.
	 *
	 *   - Chrome 9-10 is missing the `TypedArray.prototype.subarray` function.
	 *
	 *   - IE10 has a broken `TypedArray.prototype.subarray` function which returns arrays of
	 *     incorrect length in some situations.

	 * We detect these buggy browsers and set `Buffer.TYPED_ARRAY_SUPPORT` to `false` so they
	 * get the Object implementation, which is slower but behaves correctly.
	 */
	Buffer.TYPED_ARRAY_SUPPORT = global$1.TYPED_ARRAY_SUPPORT !== undefined
	  ? global$1.TYPED_ARRAY_SUPPORT
	  : true;

	/*
	 * Export kMaxLength after typed array support is determined.
	 */
	kMaxLength();

	function kMaxLength () {
	  return Buffer.TYPED_ARRAY_SUPPORT
	    ? 0x7fffffff
	    : 0x3fffffff
	}

	function createBuffer (that, length) {
	  if (kMaxLength() < length) {
	    throw new RangeError('Invalid typed array length')
	  }
	  if (Buffer.TYPED_ARRAY_SUPPORT) {
	    // Return an augmented `Uint8Array` instance, for best performance
	    that = new Uint8Array(length);
	    that.__proto__ = Buffer.prototype;
	  } else {
	    // Fallback: Return an object instance of the Buffer class
	    if (that === null) {
	      that = new Buffer(length);
	    }
	    that.length = length;
	  }

	  return that
	}

	/**
	 * The Buffer constructor returns instances of `Uint8Array` that have their
	 * prototype changed to `Buffer.prototype`. Furthermore, `Buffer` is a subclass of
	 * `Uint8Array`, so the returned instances will have all the node `Buffer` methods
	 * and the `Uint8Array` methods. Square bracket notation works as expected -- it
	 * returns a single octet.
	 *
	 * The `Uint8Array` prototype remains unmodified.
	 */

	function Buffer (arg, encodingOrOffset, length) {
	  if (!Buffer.TYPED_ARRAY_SUPPORT && !(this instanceof Buffer)) {
	    return new Buffer(arg, encodingOrOffset, length)
	  }

	  // Common case.
	  if (typeof arg === 'number') {
	    if (typeof encodingOrOffset === 'string') {
	      throw new Error(
	        'If encoding is specified then the first argument must be a string'
	      )
	    }
	    return allocUnsafe(this, arg)
	  }
	  return from(this, arg, encodingOrOffset, length)
	}

	Buffer.poolSize = 8192; // not used by this implementation

	// TODO: Legacy, not needed anymore. Remove in next major version.
	Buffer._augment = function (arr) {
	  arr.__proto__ = Buffer.prototype;
	  return arr
	};

	function from (that, value, encodingOrOffset, length) {
	  if (typeof value === 'number') {
	    throw new TypeError('"value" argument must not be a number')
	  }

	  if (typeof ArrayBuffer !== 'undefined' && value instanceof ArrayBuffer) {
	    return fromArrayBuffer(that, value, encodingOrOffset, length)
	  }

	  if (typeof value === 'string') {
	    return fromString(that, value, encodingOrOffset)
	  }

	  return fromObject(that, value)
	}

	/**
	 * Functionally equivalent to Buffer(arg, encoding) but throws a TypeError
	 * if value is a number.
	 * Buffer.from(str[, encoding])
	 * Buffer.from(array)
	 * Buffer.from(buffer)
	 * Buffer.from(arrayBuffer[, byteOffset[, length]])
	 **/
	Buffer.from = function (value, encodingOrOffset, length) {
	  return from(null, value, encodingOrOffset, length)
	};

	if (Buffer.TYPED_ARRAY_SUPPORT) {
	  Buffer.prototype.__proto__ = Uint8Array.prototype;
	  Buffer.__proto__ = Uint8Array;
	  if (typeof Symbol !== 'undefined' && Symbol.species &&
	      Buffer[Symbol.species] === Buffer) ;
	}

	function assertSize (size) {
	  if (typeof size !== 'number') {
	    throw new TypeError('"size" argument must be a number')
	  } else if (size < 0) {
	    throw new RangeError('"size" argument must not be negative')
	  }
	}

	function alloc (that, size, fill, encoding) {
	  assertSize(size);
	  if (size <= 0) {
	    return createBuffer(that, size)
	  }
	  if (fill !== undefined) {
	    // Only pay attention to encoding if it's a string. This
	    // prevents accidentally sending in a number that would
	    // be interpretted as a start offset.
	    return typeof encoding === 'string'
	      ? createBuffer(that, size).fill(fill, encoding)
	      : createBuffer(that, size).fill(fill)
	  }
	  return createBuffer(that, size)
	}

	/**
	 * Creates a new filled Buffer instance.
	 * alloc(size[, fill[, encoding]])
	 **/
	Buffer.alloc = function (size, fill, encoding) {
	  return alloc(null, size, fill, encoding)
	};

	function allocUnsafe (that, size) {
	  assertSize(size);
	  that = createBuffer(that, size < 0 ? 0 : checked(size) | 0);
	  if (!Buffer.TYPED_ARRAY_SUPPORT) {
	    for (var i = 0; i < size; ++i) {
	      that[i] = 0;
	    }
	  }
	  return that
	}

	/**
	 * Equivalent to Buffer(num), by default creates a non-zero-filled Buffer instance.
	 * */
	Buffer.allocUnsafe = function (size) {
	  return allocUnsafe(null, size)
	};
	/**
	 * Equivalent to SlowBuffer(num), by default creates a non-zero-filled Buffer instance.
	 */
	Buffer.allocUnsafeSlow = function (size) {
	  return allocUnsafe(null, size)
	};

	function fromString (that, string, encoding) {
	  if (typeof encoding !== 'string' || encoding === '') {
	    encoding = 'utf8';
	  }

	  if (!Buffer.isEncoding(encoding)) {
	    throw new TypeError('"encoding" must be a valid string encoding')
	  }

	  var length = byteLength(string, encoding) | 0;
	  that = createBuffer(that, length);

	  var actual = that.write(string, encoding);

	  if (actual !== length) {
	    // Writing a hex string, for example, that contains invalid characters will
	    // cause everything after the first invalid character to be ignored. (e.g.
	    // 'abxxcd' will be treated as 'ab')
	    that = that.slice(0, actual);
	  }

	  return that
	}

	function fromArrayLike (that, array) {
	  var length = array.length < 0 ? 0 : checked(array.length) | 0;
	  that = createBuffer(that, length);
	  for (var i = 0; i < length; i += 1) {
	    that[i] = array[i] & 255;
	  }
	  return that
	}

	function fromArrayBuffer (that, array, byteOffset, length) {
	  array.byteLength; // this throws if `array` is not a valid ArrayBuffer

	  if (byteOffset < 0 || array.byteLength < byteOffset) {
	    throw new RangeError('\'offset\' is out of bounds')
	  }

	  if (array.byteLength < byteOffset + (length || 0)) {
	    throw new RangeError('\'length\' is out of bounds')
	  }

	  if (byteOffset === undefined && length === undefined) {
	    array = new Uint8Array(array);
	  } else if (length === undefined) {
	    array = new Uint8Array(array, byteOffset);
	  } else {
	    array = new Uint8Array(array, byteOffset, length);
	  }

	  if (Buffer.TYPED_ARRAY_SUPPORT) {
	    // Return an augmented `Uint8Array` instance, for best performance
	    that = array;
	    that.__proto__ = Buffer.prototype;
	  } else {
	    // Fallback: Return an object instance of the Buffer class
	    that = fromArrayLike(that, array);
	  }
	  return that
	}

	function fromObject (that, obj) {
	  if (internalIsBuffer(obj)) {
	    var len = checked(obj.length) | 0;
	    that = createBuffer(that, len);

	    if (that.length === 0) {
	      return that
	    }

	    obj.copy(that, 0, 0, len);
	    return that
	  }

	  if (obj) {
	    if ((typeof ArrayBuffer !== 'undefined' &&
	        obj.buffer instanceof ArrayBuffer) || 'length' in obj) {
	      if (typeof obj.length !== 'number' || isnan(obj.length)) {
	        return createBuffer(that, 0)
	      }
	      return fromArrayLike(that, obj)
	    }

	    if (obj.type === 'Buffer' && isArray$1(obj.data)) {
	      return fromArrayLike(that, obj.data)
	    }
	  }

	  throw new TypeError('First argument must be a string, Buffer, ArrayBuffer, Array, or array-like object.')
	}

	function checked (length) {
	  // Note: cannot use `length < kMaxLength()` here because that fails when
	  // length is NaN (which is otherwise coerced to zero.)
	  if (length >= kMaxLength()) {
	    throw new RangeError('Attempt to allocate Buffer larger than maximum ' +
	                         'size: 0x' + kMaxLength().toString(16) + ' bytes')
	  }
	  return length | 0
	}
	Buffer.isBuffer = isBuffer;
	function internalIsBuffer (b) {
	  return !!(b != null && b._isBuffer)
	}

	Buffer.compare = function compare (a, b) {
	  if (!internalIsBuffer(a) || !internalIsBuffer(b)) {
	    throw new TypeError('Arguments must be Buffers')
	  }

	  if (a === b) return 0

	  var x = a.length;
	  var y = b.length;

	  for (var i = 0, len = Math.min(x, y); i < len; ++i) {
	    if (a[i] !== b[i]) {
	      x = a[i];
	      y = b[i];
	      break
	    }
	  }

	  if (x < y) return -1
	  if (y < x) return 1
	  return 0
	};

	Buffer.isEncoding = function isEncoding (encoding) {
	  switch (String(encoding).toLowerCase()) {
	    case 'hex':
	    case 'utf8':
	    case 'utf-8':
	    case 'ascii':
	    case 'latin1':
	    case 'binary':
	    case 'base64':
	    case 'ucs2':
	    case 'ucs-2':
	    case 'utf16le':
	    case 'utf-16le':
	      return true
	    default:
	      return false
	  }
	};

	Buffer.concat = function concat (list, length) {
	  if (!isArray$1(list)) {
	    throw new TypeError('"list" argument must be an Array of Buffers')
	  }

	  if (list.length === 0) {
	    return Buffer.alloc(0)
	  }

	  var i;
	  if (length === undefined) {
	    length = 0;
	    for (i = 0; i < list.length; ++i) {
	      length += list[i].length;
	    }
	  }

	  var buffer = Buffer.allocUnsafe(length);
	  var pos = 0;
	  for (i = 0; i < list.length; ++i) {
	    var buf = list[i];
	    if (!internalIsBuffer(buf)) {
	      throw new TypeError('"list" argument must be an Array of Buffers')
	    }
	    buf.copy(buffer, pos);
	    pos += buf.length;
	  }
	  return buffer
	};

	function byteLength (string, encoding) {
	  if (internalIsBuffer(string)) {
	    return string.length
	  }
	  if (typeof ArrayBuffer !== 'undefined' && typeof ArrayBuffer.isView === 'function' &&
	      (ArrayBuffer.isView(string) || string instanceof ArrayBuffer)) {
	    return string.byteLength
	  }
	  if (typeof string !== 'string') {
	    string = '' + string;
	  }

	  var len = string.length;
	  if (len === 0) return 0

	  // Use a for loop to avoid recursion
	  var loweredCase = false;
	  for (;;) {
	    switch (encoding) {
	      case 'ascii':
	      case 'latin1':
	      case 'binary':
	        return len
	      case 'utf8':
	      case 'utf-8':
	      case undefined:
	        return utf8ToBytes(string).length
	      case 'ucs2':
	      case 'ucs-2':
	      case 'utf16le':
	      case 'utf-16le':
	        return len * 2
	      case 'hex':
	        return len >>> 1
	      case 'base64':
	        return base64ToBytes(string).length
	      default:
	        if (loweredCase) return utf8ToBytes(string).length // assume utf8
	        encoding = ('' + encoding).toLowerCase();
	        loweredCase = true;
	    }
	  }
	}
	Buffer.byteLength = byteLength;

	function slowToString (encoding, start, end) {
	  var loweredCase = false;

	  // No need to verify that "this.length <= MAX_UINT32" since it's a read-only
	  // property of a typed array.

	  // This behaves neither like String nor Uint8Array in that we set start/end
	  // to their upper/lower bounds if the value passed is out of range.
	  // undefined is handled specially as per ECMA-262 6th Edition,
	  // Section 13.3.3.7 Runtime Semantics: KeyedBindingInitialization.
	  if (start === undefined || start < 0) {
	    start = 0;
	  }
	  // Return early if start > this.length. Done here to prevent potential uint32
	  // coercion fail below.
	  if (start > this.length) {
	    return ''
	  }

	  if (end === undefined || end > this.length) {
	    end = this.length;
	  }

	  if (end <= 0) {
	    return ''
	  }

	  // Force coersion to uint32. This will also coerce falsey/NaN values to 0.
	  end >>>= 0;
	  start >>>= 0;

	  if (end <= start) {
	    return ''
	  }

	  if (!encoding) encoding = 'utf8';

	  while (true) {
	    switch (encoding) {
	      case 'hex':
	        return hexSlice(this, start, end)

	      case 'utf8':
	      case 'utf-8':
	        return utf8Slice(this, start, end)

	      case 'ascii':
	        return asciiSlice(this, start, end)

	      case 'latin1':
	      case 'binary':
	        return latin1Slice(this, start, end)

	      case 'base64':
	        return base64Slice(this, start, end)

	      case 'ucs2':
	      case 'ucs-2':
	      case 'utf16le':
	      case 'utf-16le':
	        return utf16leSlice(this, start, end)

	      default:
	        if (loweredCase) throw new TypeError('Unknown encoding: ' + encoding)
	        encoding = (encoding + '').toLowerCase();
	        loweredCase = true;
	    }
	  }
	}

	// The property is used by `Buffer.isBuffer` and `is-buffer` (in Safari 5-7) to detect
	// Buffer instances.
	Buffer.prototype._isBuffer = true;

	function swap (b, n, m) {
	  var i = b[n];
	  b[n] = b[m];
	  b[m] = i;
	}

	Buffer.prototype.swap16 = function swap16 () {
	  var len = this.length;
	  if (len % 2 !== 0) {
	    throw new RangeError('Buffer size must be a multiple of 16-bits')
	  }
	  for (var i = 0; i < len; i += 2) {
	    swap(this, i, i + 1);
	  }
	  return this
	};

	Buffer.prototype.swap32 = function swap32 () {
	  var len = this.length;
	  if (len % 4 !== 0) {
	    throw new RangeError('Buffer size must be a multiple of 32-bits')
	  }
	  for (var i = 0; i < len; i += 4) {
	    swap(this, i, i + 3);
	    swap(this, i + 1, i + 2);
	  }
	  return this
	};

	Buffer.prototype.swap64 = function swap64 () {
	  var len = this.length;
	  if (len % 8 !== 0) {
	    throw new RangeError('Buffer size must be a multiple of 64-bits')
	  }
	  for (var i = 0; i < len; i += 8) {
	    swap(this, i, i + 7);
	    swap(this, i + 1, i + 6);
	    swap(this, i + 2, i + 5);
	    swap(this, i + 3, i + 4);
	  }
	  return this
	};

	Buffer.prototype.toString = function toString () {
	  var length = this.length | 0;
	  if (length === 0) return ''
	  if (arguments.length === 0) return utf8Slice(this, 0, length)
	  return slowToString.apply(this, arguments)
	};

	Buffer.prototype.equals = function equals (b) {
	  if (!internalIsBuffer(b)) throw new TypeError('Argument must be a Buffer')
	  if (this === b) return true
	  return Buffer.compare(this, b) === 0
	};

	Buffer.prototype.inspect = function inspect () {
	  var str = '';
	  var max = INSPECT_MAX_BYTES;
	  if (this.length > 0) {
	    str = this.toString('hex', 0, max).match(/.{2}/g).join(' ');
	    if (this.length > max) str += ' ... ';
	  }
	  return '<Buffer ' + str + '>'
	};

	Buffer.prototype.compare = function compare (target, start, end, thisStart, thisEnd) {
	  if (!internalIsBuffer(target)) {
	    throw new TypeError('Argument must be a Buffer')
	  }

	  if (start === undefined) {
	    start = 0;
	  }
	  if (end === undefined) {
	    end = target ? target.length : 0;
	  }
	  if (thisStart === undefined) {
	    thisStart = 0;
	  }
	  if (thisEnd === undefined) {
	    thisEnd = this.length;
	  }

	  if (start < 0 || end > target.length || thisStart < 0 || thisEnd > this.length) {
	    throw new RangeError('out of range index')
	  }

	  if (thisStart >= thisEnd && start >= end) {
	    return 0
	  }
	  if (thisStart >= thisEnd) {
	    return -1
	  }
	  if (start >= end) {
	    return 1
	  }

	  start >>>= 0;
	  end >>>= 0;
	  thisStart >>>= 0;
	  thisEnd >>>= 0;

	  if (this === target) return 0

	  var x = thisEnd - thisStart;
	  var y = end - start;
	  var len = Math.min(x, y);

	  var thisCopy = this.slice(thisStart, thisEnd);
	  var targetCopy = target.slice(start, end);

	  for (var i = 0; i < len; ++i) {
	    if (thisCopy[i] !== targetCopy[i]) {
	      x = thisCopy[i];
	      y = targetCopy[i];
	      break
	    }
	  }

	  if (x < y) return -1
	  if (y < x) return 1
	  return 0
	};

	// Finds either the first index of `val` in `buffer` at offset >= `byteOffset`,
	// OR the last index of `val` in `buffer` at offset <= `byteOffset`.
	//
	// Arguments:
	// - buffer - a Buffer to search
	// - val - a string, Buffer, or number
	// - byteOffset - an index into `buffer`; will be clamped to an int32
	// - encoding - an optional encoding, relevant is val is a string
	// - dir - true for indexOf, false for lastIndexOf
	function bidirectionalIndexOf (buffer, val, byteOffset, encoding, dir) {
	  // Empty buffer means no match
	  if (buffer.length === 0) return -1

	  // Normalize byteOffset
	  if (typeof byteOffset === 'string') {
	    encoding = byteOffset;
	    byteOffset = 0;
	  } else if (byteOffset > 0x7fffffff) {
	    byteOffset = 0x7fffffff;
	  } else if (byteOffset < -2147483648) {
	    byteOffset = -2147483648;
	  }
	  byteOffset = +byteOffset;  // Coerce to Number.
	  if (isNaN(byteOffset)) {
	    // byteOffset: it it's undefined, null, NaN, "foo", etc, search whole buffer
	    byteOffset = dir ? 0 : (buffer.length - 1);
	  }

	  // Normalize byteOffset: negative offsets start from the end of the buffer
	  if (byteOffset < 0) byteOffset = buffer.length + byteOffset;
	  if (byteOffset >= buffer.length) {
	    if (dir) return -1
	    else byteOffset = buffer.length - 1;
	  } else if (byteOffset < 0) {
	    if (dir) byteOffset = 0;
	    else return -1
	  }

	  // Normalize val
	  if (typeof val === 'string') {
	    val = Buffer.from(val, encoding);
	  }

	  // Finally, search either indexOf (if dir is true) or lastIndexOf
	  if (internalIsBuffer(val)) {
	    // Special case: looking for empty string/buffer always fails
	    if (val.length === 0) {
	      return -1
	    }
	    return arrayIndexOf(buffer, val, byteOffset, encoding, dir)
	  } else if (typeof val === 'number') {
	    val = val & 0xFF; // Search for a byte value [0-255]
	    if (Buffer.TYPED_ARRAY_SUPPORT &&
	        typeof Uint8Array.prototype.indexOf === 'function') {
	      if (dir) {
	        return Uint8Array.prototype.indexOf.call(buffer, val, byteOffset)
	      } else {
	        return Uint8Array.prototype.lastIndexOf.call(buffer, val, byteOffset)
	      }
	    }
	    return arrayIndexOf(buffer, [ val ], byteOffset, encoding, dir)
	  }

	  throw new TypeError('val must be string, number or Buffer')
	}

	function arrayIndexOf (arr, val, byteOffset, encoding, dir) {
	  var indexSize = 1;
	  var arrLength = arr.length;
	  var valLength = val.length;

	  if (encoding !== undefined) {
	    encoding = String(encoding).toLowerCase();
	    if (encoding === 'ucs2' || encoding === 'ucs-2' ||
	        encoding === 'utf16le' || encoding === 'utf-16le') {
	      if (arr.length < 2 || val.length < 2) {
	        return -1
	      }
	      indexSize = 2;
	      arrLength /= 2;
	      valLength /= 2;
	      byteOffset /= 2;
	    }
	  }

	  function read (buf, i) {
	    if (indexSize === 1) {
	      return buf[i]
	    } else {
	      return buf.readUInt16BE(i * indexSize)
	    }
	  }

	  var i;
	  if (dir) {
	    var foundIndex = -1;
	    for (i = byteOffset; i < arrLength; i++) {
	      if (read(arr, i) === read(val, foundIndex === -1 ? 0 : i - foundIndex)) {
	        if (foundIndex === -1) foundIndex = i;
	        if (i - foundIndex + 1 === valLength) return foundIndex * indexSize
	      } else {
	        if (foundIndex !== -1) i -= i - foundIndex;
	        foundIndex = -1;
	      }
	    }
	  } else {
	    if (byteOffset + valLength > arrLength) byteOffset = arrLength - valLength;
	    for (i = byteOffset; i >= 0; i--) {
	      var found = true;
	      for (var j = 0; j < valLength; j++) {
	        if (read(arr, i + j) !== read(val, j)) {
	          found = false;
	          break
	        }
	      }
	      if (found) return i
	    }
	  }

	  return -1
	}

	Buffer.prototype.includes = function includes (val, byteOffset, encoding) {
	  return this.indexOf(val, byteOffset, encoding) !== -1
	};

	Buffer.prototype.indexOf = function indexOf (val, byteOffset, encoding) {
	  return bidirectionalIndexOf(this, val, byteOffset, encoding, true)
	};

	Buffer.prototype.lastIndexOf = function lastIndexOf (val, byteOffset, encoding) {
	  return bidirectionalIndexOf(this, val, byteOffset, encoding, false)
	};

	function hexWrite (buf, string, offset, length) {
	  offset = Number(offset) || 0;
	  var remaining = buf.length - offset;
	  if (!length) {
	    length = remaining;
	  } else {
	    length = Number(length);
	    if (length > remaining) {
	      length = remaining;
	    }
	  }

	  // must be an even number of digits
	  var strLen = string.length;
	  if (strLen % 2 !== 0) throw new TypeError('Invalid hex string')

	  if (length > strLen / 2) {
	    length = strLen / 2;
	  }
	  for (var i = 0; i < length; ++i) {
	    var parsed = parseInt(string.substr(i * 2, 2), 16);
	    if (isNaN(parsed)) return i
	    buf[offset + i] = parsed;
	  }
	  return i
	}

	function utf8Write (buf, string, offset, length) {
	  return blitBuffer(utf8ToBytes(string, buf.length - offset), buf, offset, length)
	}

	function asciiWrite (buf, string, offset, length) {
	  return blitBuffer(asciiToBytes(string), buf, offset, length)
	}

	function latin1Write (buf, string, offset, length) {
	  return asciiWrite(buf, string, offset, length)
	}

	function base64Write (buf, string, offset, length) {
	  return blitBuffer(base64ToBytes(string), buf, offset, length)
	}

	function ucs2Write (buf, string, offset, length) {
	  return blitBuffer(utf16leToBytes(string, buf.length - offset), buf, offset, length)
	}

	Buffer.prototype.write = function write (string, offset, length, encoding) {
	  // Buffer#write(string)
	  if (offset === undefined) {
	    encoding = 'utf8';
	    length = this.length;
	    offset = 0;
	  // Buffer#write(string, encoding)
	  } else if (length === undefined && typeof offset === 'string') {
	    encoding = offset;
	    length = this.length;
	    offset = 0;
	  // Buffer#write(string, offset[, length][, encoding])
	  } else if (isFinite(offset)) {
	    offset = offset | 0;
	    if (isFinite(length)) {
	      length = length | 0;
	      if (encoding === undefined) encoding = 'utf8';
	    } else {
	      encoding = length;
	      length = undefined;
	    }
	  // legacy write(string, encoding, offset, length) - remove in v0.13
	  } else {
	    throw new Error(
	      'Buffer.write(string, encoding, offset[, length]) is no longer supported'
	    )
	  }

	  var remaining = this.length - offset;
	  if (length === undefined || length > remaining) length = remaining;

	  if ((string.length > 0 && (length < 0 || offset < 0)) || offset > this.length) {
	    throw new RangeError('Attempt to write outside buffer bounds')
	  }

	  if (!encoding) encoding = 'utf8';

	  var loweredCase = false;
	  for (;;) {
	    switch (encoding) {
	      case 'hex':
	        return hexWrite(this, string, offset, length)

	      case 'utf8':
	      case 'utf-8':
	        return utf8Write(this, string, offset, length)

	      case 'ascii':
	        return asciiWrite(this, string, offset, length)

	      case 'latin1':
	      case 'binary':
	        return latin1Write(this, string, offset, length)

	      case 'base64':
	        // Warning: maxLength not taken into account in base64Write
	        return base64Write(this, string, offset, length)

	      case 'ucs2':
	      case 'ucs-2':
	      case 'utf16le':
	      case 'utf-16le':
	        return ucs2Write(this, string, offset, length)

	      default:
	        if (loweredCase) throw new TypeError('Unknown encoding: ' + encoding)
	        encoding = ('' + encoding).toLowerCase();
	        loweredCase = true;
	    }
	  }
	};

	Buffer.prototype.toJSON = function toJSON () {
	  return {
	    type: 'Buffer',
	    data: Array.prototype.slice.call(this._arr || this, 0)
	  }
	};

	function base64Slice (buf, start, end) {
	  if (start === 0 && end === buf.length) {
	    return fromByteArray(buf)
	  } else {
	    return fromByteArray(buf.slice(start, end))
	  }
	}

	function utf8Slice (buf, start, end) {
	  end = Math.min(buf.length, end);
	  var res = [];

	  var i = start;
	  while (i < end) {
	    var firstByte = buf[i];
	    var codePoint = null;
	    var bytesPerSequence = (firstByte > 0xEF) ? 4
	      : (firstByte > 0xDF) ? 3
	      : (firstByte > 0xBF) ? 2
	      : 1;

	    if (i + bytesPerSequence <= end) {
	      var secondByte, thirdByte, fourthByte, tempCodePoint;

	      switch (bytesPerSequence) {
	        case 1:
	          if (firstByte < 0x80) {
	            codePoint = firstByte;
	          }
	          break
	        case 2:
	          secondByte = buf[i + 1];
	          if ((secondByte & 0xC0) === 0x80) {
	            tempCodePoint = (firstByte & 0x1F) << 0x6 | (secondByte & 0x3F);
	            if (tempCodePoint > 0x7F) {
	              codePoint = tempCodePoint;
	            }
	          }
	          break
	        case 3:
	          secondByte = buf[i + 1];
	          thirdByte = buf[i + 2];
	          if ((secondByte & 0xC0) === 0x80 && (thirdByte & 0xC0) === 0x80) {
	            tempCodePoint = (firstByte & 0xF) << 0xC | (secondByte & 0x3F) << 0x6 | (thirdByte & 0x3F);
	            if (tempCodePoint > 0x7FF && (tempCodePoint < 0xD800 || tempCodePoint > 0xDFFF)) {
	              codePoint = tempCodePoint;
	            }
	          }
	          break
	        case 4:
	          secondByte = buf[i + 1];
	          thirdByte = buf[i + 2];
	          fourthByte = buf[i + 3];
	          if ((secondByte & 0xC0) === 0x80 && (thirdByte & 0xC0) === 0x80 && (fourthByte & 0xC0) === 0x80) {
	            tempCodePoint = (firstByte & 0xF) << 0x12 | (secondByte & 0x3F) << 0xC | (thirdByte & 0x3F) << 0x6 | (fourthByte & 0x3F);
	            if (tempCodePoint > 0xFFFF && tempCodePoint < 0x110000) {
	              codePoint = tempCodePoint;
	            }
	          }
	      }
	    }

	    if (codePoint === null) {
	      // we did not generate a valid codePoint so insert a
	      // replacement char (U+FFFD) and advance only 1 byte
	      codePoint = 0xFFFD;
	      bytesPerSequence = 1;
	    } else if (codePoint > 0xFFFF) {
	      // encode to utf16 (surrogate pair dance)
	      codePoint -= 0x10000;
	      res.push(codePoint >>> 10 & 0x3FF | 0xD800);
	      codePoint = 0xDC00 | codePoint & 0x3FF;
	    }

	    res.push(codePoint);
	    i += bytesPerSequence;
	  }

	  return decodeCodePointsArray(res)
	}

	// Based on http://stackoverflow.com/a/22747272/680742, the browser with
	// the lowest limit is Chrome, with 0x10000 args.
	// We go 1 magnitude less, for safety
	var MAX_ARGUMENTS_LENGTH = 0x1000;

	function decodeCodePointsArray (codePoints) {
	  var len = codePoints.length;
	  if (len <= MAX_ARGUMENTS_LENGTH) {
	    return String.fromCharCode.apply(String, codePoints) // avoid extra slice()
	  }

	  // Decode in chunks to avoid "call stack size exceeded".
	  var res = '';
	  var i = 0;
	  while (i < len) {
	    res += String.fromCharCode.apply(
	      String,
	      codePoints.slice(i, i += MAX_ARGUMENTS_LENGTH)
	    );
	  }
	  return res
	}

	function asciiSlice (buf, start, end) {
	  var ret = '';
	  end = Math.min(buf.length, end);

	  for (var i = start; i < end; ++i) {
	    ret += String.fromCharCode(buf[i] & 0x7F);
	  }
	  return ret
	}

	function latin1Slice (buf, start, end) {
	  var ret = '';
	  end = Math.min(buf.length, end);

	  for (var i = start; i < end; ++i) {
	    ret += String.fromCharCode(buf[i]);
	  }
	  return ret
	}

	function hexSlice (buf, start, end) {
	  var len = buf.length;

	  if (!start || start < 0) start = 0;
	  if (!end || end < 0 || end > len) end = len;

	  var out = '';
	  for (var i = start; i < end; ++i) {
	    out += toHex(buf[i]);
	  }
	  return out
	}

	function utf16leSlice (buf, start, end) {
	  var bytes = buf.slice(start, end);
	  var res = '';
	  for (var i = 0; i < bytes.length; i += 2) {
	    res += String.fromCharCode(bytes[i] + bytes[i + 1] * 256);
	  }
	  return res
	}

	Buffer.prototype.slice = function slice (start, end) {
	  var len = this.length;
	  start = ~~start;
	  end = end === undefined ? len : ~~end;

	  if (start < 0) {
	    start += len;
	    if (start < 0) start = 0;
	  } else if (start > len) {
	    start = len;
	  }

	  if (end < 0) {
	    end += len;
	    if (end < 0) end = 0;
	  } else if (end > len) {
	    end = len;
	  }

	  if (end < start) end = start;

	  var newBuf;
	  if (Buffer.TYPED_ARRAY_SUPPORT) {
	    newBuf = this.subarray(start, end);
	    newBuf.__proto__ = Buffer.prototype;
	  } else {
	    var sliceLen = end - start;
	    newBuf = new Buffer(sliceLen, undefined);
	    for (var i = 0; i < sliceLen; ++i) {
	      newBuf[i] = this[i + start];
	    }
	  }

	  return newBuf
	};

	/*
	 * Need to make sure that buffer isn't trying to write out of bounds.
	 */
	function checkOffset (offset, ext, length) {
	  if ((offset % 1) !== 0 || offset < 0) throw new RangeError('offset is not uint')
	  if (offset + ext > length) throw new RangeError('Trying to access beyond buffer length')
	}

	Buffer.prototype.readUIntLE = function readUIntLE (offset, byteLength, noAssert) {
	  offset = offset | 0;
	  byteLength = byteLength | 0;
	  if (!noAssert) checkOffset(offset, byteLength, this.length);

	  var val = this[offset];
	  var mul = 1;
	  var i = 0;
	  while (++i < byteLength && (mul *= 0x100)) {
	    val += this[offset + i] * mul;
	  }

	  return val
	};

	Buffer.prototype.readUIntBE = function readUIntBE (offset, byteLength, noAssert) {
	  offset = offset | 0;
	  byteLength = byteLength | 0;
	  if (!noAssert) {
	    checkOffset(offset, byteLength, this.length);
	  }

	  var val = this[offset + --byteLength];
	  var mul = 1;
	  while (byteLength > 0 && (mul *= 0x100)) {
	    val += this[offset + --byteLength] * mul;
	  }

	  return val
	};

	Buffer.prototype.readUInt8 = function readUInt8 (offset, noAssert) {
	  if (!noAssert) checkOffset(offset, 1, this.length);
	  return this[offset]
	};

	Buffer.prototype.readUInt16LE = function readUInt16LE (offset, noAssert) {
	  if (!noAssert) checkOffset(offset, 2, this.length);
	  return this[offset] | (this[offset + 1] << 8)
	};

	Buffer.prototype.readUInt16BE = function readUInt16BE (offset, noAssert) {
	  if (!noAssert) checkOffset(offset, 2, this.length);
	  return (this[offset] << 8) | this[offset + 1]
	};

	Buffer.prototype.readUInt32LE = function readUInt32LE (offset, noAssert) {
	  if (!noAssert) checkOffset(offset, 4, this.length);

	  return ((this[offset]) |
	      (this[offset + 1] << 8) |
	      (this[offset + 2] << 16)) +
	      (this[offset + 3] * 0x1000000)
	};

	Buffer.prototype.readUInt32BE = function readUInt32BE (offset, noAssert) {
	  if (!noAssert) checkOffset(offset, 4, this.length);

	  return (this[offset] * 0x1000000) +
	    ((this[offset + 1] << 16) |
	    (this[offset + 2] << 8) |
	    this[offset + 3])
	};

	Buffer.prototype.readIntLE = function readIntLE (offset, byteLength, noAssert) {
	  offset = offset | 0;
	  byteLength = byteLength | 0;
	  if (!noAssert) checkOffset(offset, byteLength, this.length);

	  var val = this[offset];
	  var mul = 1;
	  var i = 0;
	  while (++i < byteLength && (mul *= 0x100)) {
	    val += this[offset + i] * mul;
	  }
	  mul *= 0x80;

	  if (val >= mul) val -= Math.pow(2, 8 * byteLength);

	  return val
	};

	Buffer.prototype.readIntBE = function readIntBE (offset, byteLength, noAssert) {
	  offset = offset | 0;
	  byteLength = byteLength | 0;
	  if (!noAssert) checkOffset(offset, byteLength, this.length);

	  var i = byteLength;
	  var mul = 1;
	  var val = this[offset + --i];
	  while (i > 0 && (mul *= 0x100)) {
	    val += this[offset + --i] * mul;
	  }
	  mul *= 0x80;

	  if (val >= mul) val -= Math.pow(2, 8 * byteLength);

	  return val
	};

	Buffer.prototype.readInt8 = function readInt8 (offset, noAssert) {
	  if (!noAssert) checkOffset(offset, 1, this.length);
	  if (!(this[offset] & 0x80)) return (this[offset])
	  return ((0xff - this[offset] + 1) * -1)
	};

	Buffer.prototype.readInt16LE = function readInt16LE (offset, noAssert) {
	  if (!noAssert) checkOffset(offset, 2, this.length);
	  var val = this[offset] | (this[offset + 1] << 8);
	  return (val & 0x8000) ? val | 0xFFFF0000 : val
	};

	Buffer.prototype.readInt16BE = function readInt16BE (offset, noAssert) {
	  if (!noAssert) checkOffset(offset, 2, this.length);
	  var val = this[offset + 1] | (this[offset] << 8);
	  return (val & 0x8000) ? val | 0xFFFF0000 : val
	};

	Buffer.prototype.readInt32LE = function readInt32LE (offset, noAssert) {
	  if (!noAssert) checkOffset(offset, 4, this.length);

	  return (this[offset]) |
	    (this[offset + 1] << 8) |
	    (this[offset + 2] << 16) |
	    (this[offset + 3] << 24)
	};

	Buffer.prototype.readInt32BE = function readInt32BE (offset, noAssert) {
	  if (!noAssert) checkOffset(offset, 4, this.length);

	  return (this[offset] << 24) |
	    (this[offset + 1] << 16) |
	    (this[offset + 2] << 8) |
	    (this[offset + 3])
	};

	Buffer.prototype.readFloatLE = function readFloatLE (offset, noAssert) {
	  if (!noAssert) checkOffset(offset, 4, this.length);
	  return read(this, offset, true, 23, 4)
	};

	Buffer.prototype.readFloatBE = function readFloatBE (offset, noAssert) {
	  if (!noAssert) checkOffset(offset, 4, this.length);
	  return read(this, offset, false, 23, 4)
	};

	Buffer.prototype.readDoubleLE = function readDoubleLE (offset, noAssert) {
	  if (!noAssert) checkOffset(offset, 8, this.length);
	  return read(this, offset, true, 52, 8)
	};

	Buffer.prototype.readDoubleBE = function readDoubleBE (offset, noAssert) {
	  if (!noAssert) checkOffset(offset, 8, this.length);
	  return read(this, offset, false, 52, 8)
	};

	function checkInt (buf, value, offset, ext, max, min) {
	  if (!internalIsBuffer(buf)) throw new TypeError('"buffer" argument must be a Buffer instance')
	  if (value > max || value < min) throw new RangeError('"value" argument is out of bounds')
	  if (offset + ext > buf.length) throw new RangeError('Index out of range')
	}

	Buffer.prototype.writeUIntLE = function writeUIntLE (value, offset, byteLength, noAssert) {
	  value = +value;
	  offset = offset | 0;
	  byteLength = byteLength | 0;
	  if (!noAssert) {
	    var maxBytes = Math.pow(2, 8 * byteLength) - 1;
	    checkInt(this, value, offset, byteLength, maxBytes, 0);
	  }

	  var mul = 1;
	  var i = 0;
	  this[offset] = value & 0xFF;
	  while (++i < byteLength && (mul *= 0x100)) {
	    this[offset + i] = (value / mul) & 0xFF;
	  }

	  return offset + byteLength
	};

	Buffer.prototype.writeUIntBE = function writeUIntBE (value, offset, byteLength, noAssert) {
	  value = +value;
	  offset = offset | 0;
	  byteLength = byteLength | 0;
	  if (!noAssert) {
	    var maxBytes = Math.pow(2, 8 * byteLength) - 1;
	    checkInt(this, value, offset, byteLength, maxBytes, 0);
	  }

	  var i = byteLength - 1;
	  var mul = 1;
	  this[offset + i] = value & 0xFF;
	  while (--i >= 0 && (mul *= 0x100)) {
	    this[offset + i] = (value / mul) & 0xFF;
	  }

	  return offset + byteLength
	};

	Buffer.prototype.writeUInt8 = function writeUInt8 (value, offset, noAssert) {
	  value = +value;
	  offset = offset | 0;
	  if (!noAssert) checkInt(this, value, offset, 1, 0xff, 0);
	  if (!Buffer.TYPED_ARRAY_SUPPORT) value = Math.floor(value);
	  this[offset] = (value & 0xff);
	  return offset + 1
	};

	function objectWriteUInt16 (buf, value, offset, littleEndian) {
	  if (value < 0) value = 0xffff + value + 1;
	  for (var i = 0, j = Math.min(buf.length - offset, 2); i < j; ++i) {
	    buf[offset + i] = (value & (0xff << (8 * (littleEndian ? i : 1 - i)))) >>>
	      (littleEndian ? i : 1 - i) * 8;
	  }
	}

	Buffer.prototype.writeUInt16LE = function writeUInt16LE (value, offset, noAssert) {
	  value = +value;
	  offset = offset | 0;
	  if (!noAssert) checkInt(this, value, offset, 2, 0xffff, 0);
	  if (Buffer.TYPED_ARRAY_SUPPORT) {
	    this[offset] = (value & 0xff);
	    this[offset + 1] = (value >>> 8);
	  } else {
	    objectWriteUInt16(this, value, offset, true);
	  }
	  return offset + 2
	};

	Buffer.prototype.writeUInt16BE = function writeUInt16BE (value, offset, noAssert) {
	  value = +value;
	  offset = offset | 0;
	  if (!noAssert) checkInt(this, value, offset, 2, 0xffff, 0);
	  if (Buffer.TYPED_ARRAY_SUPPORT) {
	    this[offset] = (value >>> 8);
	    this[offset + 1] = (value & 0xff);
	  } else {
	    objectWriteUInt16(this, value, offset, false);
	  }
	  return offset + 2
	};

	function objectWriteUInt32 (buf, value, offset, littleEndian) {
	  if (value < 0) value = 0xffffffff + value + 1;
	  for (var i = 0, j = Math.min(buf.length - offset, 4); i < j; ++i) {
	    buf[offset + i] = (value >>> (littleEndian ? i : 3 - i) * 8) & 0xff;
	  }
	}

	Buffer.prototype.writeUInt32LE = function writeUInt32LE (value, offset, noAssert) {
	  value = +value;
	  offset = offset | 0;
	  if (!noAssert) checkInt(this, value, offset, 4, 0xffffffff, 0);
	  if (Buffer.TYPED_ARRAY_SUPPORT) {
	    this[offset + 3] = (value >>> 24);
	    this[offset + 2] = (value >>> 16);
	    this[offset + 1] = (value >>> 8);
	    this[offset] = (value & 0xff);
	  } else {
	    objectWriteUInt32(this, value, offset, true);
	  }
	  return offset + 4
	};

	Buffer.prototype.writeUInt32BE = function writeUInt32BE (value, offset, noAssert) {
	  value = +value;
	  offset = offset | 0;
	  if (!noAssert) checkInt(this, value, offset, 4, 0xffffffff, 0);
	  if (Buffer.TYPED_ARRAY_SUPPORT) {
	    this[offset] = (value >>> 24);
	    this[offset + 1] = (value >>> 16);
	    this[offset + 2] = (value >>> 8);
	    this[offset + 3] = (value & 0xff);
	  } else {
	    objectWriteUInt32(this, value, offset, false);
	  }
	  return offset + 4
	};

	Buffer.prototype.writeIntLE = function writeIntLE (value, offset, byteLength, noAssert) {
	  value = +value;
	  offset = offset | 0;
	  if (!noAssert) {
	    var limit = Math.pow(2, 8 * byteLength - 1);

	    checkInt(this, value, offset, byteLength, limit - 1, -limit);
	  }

	  var i = 0;
	  var mul = 1;
	  var sub = 0;
	  this[offset] = value & 0xFF;
	  while (++i < byteLength && (mul *= 0x100)) {
	    if (value < 0 && sub === 0 && this[offset + i - 1] !== 0) {
	      sub = 1;
	    }
	    this[offset + i] = ((value / mul) >> 0) - sub & 0xFF;
	  }

	  return offset + byteLength
	};

	Buffer.prototype.writeIntBE = function writeIntBE (value, offset, byteLength, noAssert) {
	  value = +value;
	  offset = offset | 0;
	  if (!noAssert) {
	    var limit = Math.pow(2, 8 * byteLength - 1);

	    checkInt(this, value, offset, byteLength, limit - 1, -limit);
	  }

	  var i = byteLength - 1;
	  var mul = 1;
	  var sub = 0;
	  this[offset + i] = value & 0xFF;
	  while (--i >= 0 && (mul *= 0x100)) {
	    if (value < 0 && sub === 0 && this[offset + i + 1] !== 0) {
	      sub = 1;
	    }
	    this[offset + i] = ((value / mul) >> 0) - sub & 0xFF;
	  }

	  return offset + byteLength
	};

	Buffer.prototype.writeInt8 = function writeInt8 (value, offset, noAssert) {
	  value = +value;
	  offset = offset | 0;
	  if (!noAssert) checkInt(this, value, offset, 1, 0x7f, -128);
	  if (!Buffer.TYPED_ARRAY_SUPPORT) value = Math.floor(value);
	  if (value < 0) value = 0xff + value + 1;
	  this[offset] = (value & 0xff);
	  return offset + 1
	};

	Buffer.prototype.writeInt16LE = function writeInt16LE (value, offset, noAssert) {
	  value = +value;
	  offset = offset | 0;
	  if (!noAssert) checkInt(this, value, offset, 2, 0x7fff, -32768);
	  if (Buffer.TYPED_ARRAY_SUPPORT) {
	    this[offset] = (value & 0xff);
	    this[offset + 1] = (value >>> 8);
	  } else {
	    objectWriteUInt16(this, value, offset, true);
	  }
	  return offset + 2
	};

	Buffer.prototype.writeInt16BE = function writeInt16BE (value, offset, noAssert) {
	  value = +value;
	  offset = offset | 0;
	  if (!noAssert) checkInt(this, value, offset, 2, 0x7fff, -32768);
	  if (Buffer.TYPED_ARRAY_SUPPORT) {
	    this[offset] = (value >>> 8);
	    this[offset + 1] = (value & 0xff);
	  } else {
	    objectWriteUInt16(this, value, offset, false);
	  }
	  return offset + 2
	};

	Buffer.prototype.writeInt32LE = function writeInt32LE (value, offset, noAssert) {
	  value = +value;
	  offset = offset | 0;
	  if (!noAssert) checkInt(this, value, offset, 4, 0x7fffffff, -2147483648);
	  if (Buffer.TYPED_ARRAY_SUPPORT) {
	    this[offset] = (value & 0xff);
	    this[offset + 1] = (value >>> 8);
	    this[offset + 2] = (value >>> 16);
	    this[offset + 3] = (value >>> 24);
	  } else {
	    objectWriteUInt32(this, value, offset, true);
	  }
	  return offset + 4
	};

	Buffer.prototype.writeInt32BE = function writeInt32BE (value, offset, noAssert) {
	  value = +value;
	  offset = offset | 0;
	  if (!noAssert) checkInt(this, value, offset, 4, 0x7fffffff, -2147483648);
	  if (value < 0) value = 0xffffffff + value + 1;
	  if (Buffer.TYPED_ARRAY_SUPPORT) {
	    this[offset] = (value >>> 24);
	    this[offset + 1] = (value >>> 16);
	    this[offset + 2] = (value >>> 8);
	    this[offset + 3] = (value & 0xff);
	  } else {
	    objectWriteUInt32(this, value, offset, false);
	  }
	  return offset + 4
	};

	function checkIEEE754 (buf, value, offset, ext, max, min) {
	  if (offset + ext > buf.length) throw new RangeError('Index out of range')
	  if (offset < 0) throw new RangeError('Index out of range')
	}

	function writeFloat (buf, value, offset, littleEndian, noAssert) {
	  if (!noAssert) {
	    checkIEEE754(buf, value, offset, 4);
	  }
	  write(buf, value, offset, littleEndian, 23, 4);
	  return offset + 4
	}

	Buffer.prototype.writeFloatLE = function writeFloatLE (value, offset, noAssert) {
	  return writeFloat(this, value, offset, true, noAssert)
	};

	Buffer.prototype.writeFloatBE = function writeFloatBE (value, offset, noAssert) {
	  return writeFloat(this, value, offset, false, noAssert)
	};

	function writeDouble (buf, value, offset, littleEndian, noAssert) {
	  if (!noAssert) {
	    checkIEEE754(buf, value, offset, 8);
	  }
	  write(buf, value, offset, littleEndian, 52, 8);
	  return offset + 8
	}

	Buffer.prototype.writeDoubleLE = function writeDoubleLE (value, offset, noAssert) {
	  return writeDouble(this, value, offset, true, noAssert)
	};

	Buffer.prototype.writeDoubleBE = function writeDoubleBE (value, offset, noAssert) {
	  return writeDouble(this, value, offset, false, noAssert)
	};

	// copy(targetBuffer, targetStart=0, sourceStart=0, sourceEnd=buffer.length)
	Buffer.prototype.copy = function copy (target, targetStart, start, end) {
	  if (!start) start = 0;
	  if (!end && end !== 0) end = this.length;
	  if (targetStart >= target.length) targetStart = target.length;
	  if (!targetStart) targetStart = 0;
	  if (end > 0 && end < start) end = start;

	  // Copy 0 bytes; we're done
	  if (end === start) return 0
	  if (target.length === 0 || this.length === 0) return 0

	  // Fatal error conditions
	  if (targetStart < 0) {
	    throw new RangeError('targetStart out of bounds')
	  }
	  if (start < 0 || start >= this.length) throw new RangeError('sourceStart out of bounds')
	  if (end < 0) throw new RangeError('sourceEnd out of bounds')

	  // Are we oob?
	  if (end > this.length) end = this.length;
	  if (target.length - targetStart < end - start) {
	    end = target.length - targetStart + start;
	  }

	  var len = end - start;
	  var i;

	  if (this === target && start < targetStart && targetStart < end) {
	    // descending copy from end
	    for (i = len - 1; i >= 0; --i) {
	      target[i + targetStart] = this[i + start];
	    }
	  } else if (len < 1000 || !Buffer.TYPED_ARRAY_SUPPORT) {
	    // ascending copy from start
	    for (i = 0; i < len; ++i) {
	      target[i + targetStart] = this[i + start];
	    }
	  } else {
	    Uint8Array.prototype.set.call(
	      target,
	      this.subarray(start, start + len),
	      targetStart
	    );
	  }

	  return len
	};

	// Usage:
	//    buffer.fill(number[, offset[, end]])
	//    buffer.fill(buffer[, offset[, end]])
	//    buffer.fill(string[, offset[, end]][, encoding])
	Buffer.prototype.fill = function fill (val, start, end, encoding) {
	  // Handle string cases:
	  if (typeof val === 'string') {
	    if (typeof start === 'string') {
	      encoding = start;
	      start = 0;
	      end = this.length;
	    } else if (typeof end === 'string') {
	      encoding = end;
	      end = this.length;
	    }
	    if (val.length === 1) {
	      var code = val.charCodeAt(0);
	      if (code < 256) {
	        val = code;
	      }
	    }
	    if (encoding !== undefined && typeof encoding !== 'string') {
	      throw new TypeError('encoding must be a string')
	    }
	    if (typeof encoding === 'string' && !Buffer.isEncoding(encoding)) {
	      throw new TypeError('Unknown encoding: ' + encoding)
	    }
	  } else if (typeof val === 'number') {
	    val = val & 255;
	  }

	  // Invalid ranges are not set to a default, so can range check early.
	  if (start < 0 || this.length < start || this.length < end) {
	    throw new RangeError('Out of range index')
	  }

	  if (end <= start) {
	    return this
	  }

	  start = start >>> 0;
	  end = end === undefined ? this.length : end >>> 0;

	  if (!val) val = 0;

	  var i;
	  if (typeof val === 'number') {
	    for (i = start; i < end; ++i) {
	      this[i] = val;
	    }
	  } else {
	    var bytes = internalIsBuffer(val)
	      ? val
	      : utf8ToBytes(new Buffer(val, encoding).toString());
	    var len = bytes.length;
	    for (i = 0; i < end - start; ++i) {
	      this[i + start] = bytes[i % len];
	    }
	  }

	  return this
	};

	// HELPER FUNCTIONS
	// ================

	var INVALID_BASE64_RE = /[^+\/0-9A-Za-z-_]/g;

	function base64clean (str) {
	  // Node strips out invalid characters like \n and \t from the string, base64-js does not
	  str = stringtrim(str).replace(INVALID_BASE64_RE, '');
	  // Node converts strings with length < 2 to ''
	  if (str.length < 2) return ''
	  // Node allows for non-padded base64 strings (missing trailing ===), base64-js does not
	  while (str.length % 4 !== 0) {
	    str = str + '=';
	  }
	  return str
	}

	function stringtrim (str) {
	  if (str.trim) return str.trim()
	  return str.replace(/^\s+|\s+$/g, '')
	}

	function toHex (n) {
	  if (n < 16) return '0' + n.toString(16)
	  return n.toString(16)
	}

	function utf8ToBytes (string, units) {
	  units = units || Infinity;
	  var codePoint;
	  var length = string.length;
	  var leadSurrogate = null;
	  var bytes = [];

	  for (var i = 0; i < length; ++i) {
	    codePoint = string.charCodeAt(i);

	    // is surrogate component
	    if (codePoint > 0xD7FF && codePoint < 0xE000) {
	      // last char was a lead
	      if (!leadSurrogate) {
	        // no lead yet
	        if (codePoint > 0xDBFF) {
	          // unexpected trail
	          if ((units -= 3) > -1) bytes.push(0xEF, 0xBF, 0xBD);
	          continue
	        } else if (i + 1 === length) {
	          // unpaired lead
	          if ((units -= 3) > -1) bytes.push(0xEF, 0xBF, 0xBD);
	          continue
	        }

	        // valid lead
	        leadSurrogate = codePoint;

	        continue
	      }

	      // 2 leads in a row
	      if (codePoint < 0xDC00) {
	        if ((units -= 3) > -1) bytes.push(0xEF, 0xBF, 0xBD);
	        leadSurrogate = codePoint;
	        continue
	      }

	      // valid surrogate pair
	      codePoint = (leadSurrogate - 0xD800 << 10 | codePoint - 0xDC00) + 0x10000;
	    } else if (leadSurrogate) {
	      // valid bmp char, but last char was a lead
	      if ((units -= 3) > -1) bytes.push(0xEF, 0xBF, 0xBD);
	    }

	    leadSurrogate = null;

	    // encode utf8
	    if (codePoint < 0x80) {
	      if ((units -= 1) < 0) break
	      bytes.push(codePoint);
	    } else if (codePoint < 0x800) {
	      if ((units -= 2) < 0) break
	      bytes.push(
	        codePoint >> 0x6 | 0xC0,
	        codePoint & 0x3F | 0x80
	      );
	    } else if (codePoint < 0x10000) {
	      if ((units -= 3) < 0) break
	      bytes.push(
	        codePoint >> 0xC | 0xE0,
	        codePoint >> 0x6 & 0x3F | 0x80,
	        codePoint & 0x3F | 0x80
	      );
	    } else if (codePoint < 0x110000) {
	      if ((units -= 4) < 0) break
	      bytes.push(
	        codePoint >> 0x12 | 0xF0,
	        codePoint >> 0xC & 0x3F | 0x80,
	        codePoint >> 0x6 & 0x3F | 0x80,
	        codePoint & 0x3F | 0x80
	      );
	    } else {
	      throw new Error('Invalid code point')
	    }
	  }

	  return bytes
	}

	function asciiToBytes (str) {
	  var byteArray = [];
	  for (var i = 0; i < str.length; ++i) {
	    // Node's code seems to be doing this and not & 0x7F..
	    byteArray.push(str.charCodeAt(i) & 0xFF);
	  }
	  return byteArray
	}

	function utf16leToBytes (str, units) {
	  var c, hi, lo;
	  var byteArray = [];
	  for (var i = 0; i < str.length; ++i) {
	    if ((units -= 2) < 0) break

	    c = str.charCodeAt(i);
	    hi = c >> 8;
	    lo = c % 256;
	    byteArray.push(lo);
	    byteArray.push(hi);
	  }

	  return byteArray
	}


	function base64ToBytes (str) {
	  return toByteArray(base64clean(str))
	}

	function blitBuffer (src, dst, offset, length) {
	  for (var i = 0; i < length; ++i) {
	    if ((i + offset >= dst.length) || (i >= src.length)) break
	    dst[i + offset] = src[i];
	  }
	  return i
	}

	function isnan (val) {
	  return val !== val // eslint-disable-line no-self-compare
	}


	// the following is from is-buffer, also by Feross Aboukhadijeh and with same lisence
	// The _isBuffer check is for Safari 5-7 support, because it's missing
	// Object.prototype.constructor. Remove this eventually
	function isBuffer(obj) {
	  return obj != null && (!!obj._isBuffer || isFastBuffer(obj) || isSlowBuffer(obj))
	}

	function isFastBuffer (obj) {
	  return !!obj.constructor && typeof obj.constructor.isBuffer === 'function' && obj.constructor.isBuffer(obj)
	}

	// For Node v0.10 support. Remove this eventually.
	function isSlowBuffer (obj) {
	  return typeof obj.readFloatLE === 'function' && typeof obj.slice === 'function' && isFastBuffer(obj.slice(0, 0))
	}

	function isNull(arg) {
	  return arg === null;
	}

	function isNullOrUndefined(arg) {
	  return arg == null;
	}

	function isString(arg) {
	  return typeof arg === 'string';
	}

	function isObject(arg) {
	  return typeof arg === 'object' && arg !== null;
	}

	// Copyright Joyent, Inc. and other Node contributors.
	//
	// Permission is hereby granted, free of charge, to any person obtaining a
	// copy of this software and associated documentation files (the
	// "Software"), to deal in the Software without restriction, including
	// without limitation the rights to use, copy, modify, merge, publish,
	// distribute, sublicense, and/or sell copies of the Software, and to permit
	// persons to whom the Software is furnished to do so, subject to the
	// following conditions:
	//
	// The above copyright notice and this permission notice shall be included
	// in all copies or substantial portions of the Software.
	//
	// THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS
	// OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF
	// MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN
	// NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM,
	// DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR
	// OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE
	// USE OR OTHER DEALINGS IN THE SOFTWARE.


	// If obj.hasOwnProperty has been overridden, then calling
	// obj.hasOwnProperty(prop) will break.
	// See: https://github.com/joyent/node/issues/1707
	function hasOwnProperty(obj, prop) {
	  return Object.prototype.hasOwnProperty.call(obj, prop);
	}
	var isArray = Array.isArray || function (xs) {
	  return Object.prototype.toString.call(xs) === '[object Array]';
	};
	function stringifyPrimitive(v) {
	  switch (typeof v) {
	    case 'string':
	      return v;

	    case 'boolean':
	      return v ? 'true' : 'false';

	    case 'number':
	      return isFinite(v) ? v : '';

	    default:
	      return '';
	  }
	}

	function stringify (obj, sep, eq, name) {
	  sep = sep || '&';
	  eq = eq || '=';
	  if (obj === null) {
	    obj = undefined;
	  }

	  if (typeof obj === 'object') {
	    return map(objectKeys(obj), function(k) {
	      var ks = encodeURIComponent(stringifyPrimitive(k)) + eq;
	      if (isArray(obj[k])) {
	        return map(obj[k], function(v) {
	          return ks + encodeURIComponent(stringifyPrimitive(v));
	        }).join(sep);
	      } else {
	        return ks + encodeURIComponent(stringifyPrimitive(obj[k]));
	      }
	    }).join(sep);

	  }

	  if (!name) return '';
	  return encodeURIComponent(stringifyPrimitive(name)) + eq +
	         encodeURIComponent(stringifyPrimitive(obj));
	}
	function map (xs, f) {
	  if (xs.map) return xs.map(f);
	  var res = [];
	  for (var i = 0; i < xs.length; i++) {
	    res.push(f(xs[i], i));
	  }
	  return res;
	}

	var objectKeys = Object.keys || function (obj) {
	  var res = [];
	  for (var key in obj) {
	    if (Object.prototype.hasOwnProperty.call(obj, key)) res.push(key);
	  }
	  return res;
	};

	function parse$1(qs, sep, eq, options) {
	  sep = sep || '&';
	  eq = eq || '=';
	  var obj = {};

	  if (typeof qs !== 'string' || qs.length === 0) {
	    return obj;
	  }

	  var regexp = /\+/g;
	  qs = qs.split(sep);

	  var maxKeys = 1000;
	  if (options && typeof options.maxKeys === 'number') {
	    maxKeys = options.maxKeys;
	  }

	  var len = qs.length;
	  // maxKeys <= 0 means that we should not limit keys count
	  if (maxKeys > 0 && len > maxKeys) {
	    len = maxKeys;
	  }

	  for (var i = 0; i < len; ++i) {
	    var x = qs[i].replace(regexp, '%20'),
	        idx = x.indexOf(eq),
	        kstr, vstr, k, v;

	    if (idx >= 0) {
	      kstr = x.substr(0, idx);
	      vstr = x.substr(idx + 1);
	    } else {
	      kstr = x;
	      vstr = '';
	    }

	    k = decodeURIComponent(kstr);
	    v = decodeURIComponent(vstr);

	    if (!hasOwnProperty(obj, k)) {
	      obj[k] = v;
	    } else if (isArray(obj[k])) {
	      obj[k].push(v);
	    } else {
	      obj[k] = [obj[k], v];
	    }
	  }

	  return obj;
	}

	// WHATWG API
	const URL$1 = global$1.URL;
	const URLSearchParams = global$1.URLSearchParams;
	var _polyfillNode_url = {
	  parse: urlParse,
	  resolve: urlResolve,
	  resolveObject: urlResolveObject,
	  fileURLToPath: urlFileURLToPath,
	  format: urlFormat,
	  Url: Url,

	  // WHATWG API
	  URL: URL$1,
	  URLSearchParams,  
	};
	function Url() {
	  this.protocol = null;
	  this.slashes = null;
	  this.auth = null;
	  this.host = null;
	  this.port = null;
	  this.hostname = null;
	  this.hash = null;
	  this.search = null;
	  this.query = null;
	  this.pathname = null;
	  this.path = null;
	  this.href = null;
	}

	// Reference: RFC 3986, RFC 1808, RFC 2396

	// define these here so at least they only have to be
	// compiled once on the first module load.
	var protocolPattern = /^([a-z0-9.+-]+:)/i,
	  portPattern = /:[0-9]*$/,

	  // Special case for a simple path URL
	  simplePathPattern = /^(\/\/?(?!\/)[^\?\s]*)(\?[^\s]*)?$/,

	  // RFC 2396: characters reserved for delimiting URLs.
	  // We actually just auto-escape these.
	  delims = ['<', '>', '"', '`', ' ', '\r', '\n', '\t'],

	  // RFC 2396: characters not allowed for various reasons.
	  unwise = ['{', '}', '|', '\\', '^', '`'].concat(delims),

	  // Allowed by RFCs, but cause of XSS attacks.  Always escape these.
	  autoEscape = ['\''].concat(unwise),
	  // Characters that are never ever allowed in a hostname.
	  // Note that any invalid chars are also handled, but these
	  // are the ones that are *expected* to be seen, so we fast-path
	  // them.
	  nonHostChars = ['%', '/', '?', ';', '#'].concat(autoEscape),
	  hostEndingChars = ['/', '?', '#'],
	  hostnameMaxLen = 255,
	  hostnamePartPattern = /^[+a-z0-9A-Z_-]{0,63}$/,
	  hostnamePartStart = /^([+a-z0-9A-Z_-]{0,63})(.*)$/,
	  // protocols that can allow "unsafe" and "unwise" chars.
	  unsafeProtocol = {
	    'javascript': true,
	    'javascript:': true
	  },
	  // protocols that never have a hostname.
	  hostlessProtocol = {
	    'javascript': true,
	    'javascript:': true
	  },
	  // protocols that always contain a // bit.
	  slashedProtocol = {
	    'http': true,
	    'https': true,
	    'ftp': true,
	    'gopher': true,
	    'file': true,
	    'http:': true,
	    'https:': true,
	    'ftp:': true,
	    'gopher:': true,
	    'file:': true
	  };

	function urlParse(url, parseQueryString, slashesDenoteHost) {
	  if (url && isObject(url) && url instanceof Url) return url;

	  var u = new Url;
	  u.parse(url, parseQueryString, slashesDenoteHost);
	  return u;
	}
	Url.prototype.parse = function(url, parseQueryString, slashesDenoteHost) {
	  return parse(this, url, parseQueryString, slashesDenoteHost);
	};

	function parse(self, url, parseQueryString, slashesDenoteHost) {
	  if (!isString(url)) {
	    throw new TypeError('Parameter \'url\' must be a string, not ' + typeof url);
	  }

	  // Copy chrome, IE, opera backslash-handling behavior.
	  // Back slashes before the query string get converted to forward slashes
	  // See: https://code.google.com/p/chromium/issues/detail?id=25916
	  var queryIndex = url.indexOf('?'),
	    splitter =
	    (queryIndex !== -1 && queryIndex < url.indexOf('#')) ? '?' : '#',
	    uSplit = url.split(splitter),
	    slashRegex = /\\/g;
	  uSplit[0] = uSplit[0].replace(slashRegex, '/');
	  url = uSplit.join(splitter);

	  var rest = url;

	  // trim before proceeding.
	  // This is to support parse stuff like "  http://foo.com  \n"
	  rest = rest.trim();

	  if (!slashesDenoteHost && url.split('#').length === 1) {
	    // Try fast path regexp
	    var simplePath = simplePathPattern.exec(rest);
	    if (simplePath) {
	      self.path = rest;
	      self.href = rest;
	      self.pathname = simplePath[1];
	      if (simplePath[2]) {
	        self.search = simplePath[2];
	        if (parseQueryString) {
	          self.query = parse$1(self.search.substr(1));
	        } else {
	          self.query = self.search.substr(1);
	        }
	      } else if (parseQueryString) {
	        self.search = '';
	        self.query = {};
	      }
	      return self;
	    }
	  }

	  var proto = protocolPattern.exec(rest);
	  if (proto) {
	    proto = proto[0];
	    var lowerProto = proto.toLowerCase();
	    self.protocol = lowerProto;
	    rest = rest.substr(proto.length);
	  }

	  // figure out if it's got a host
	  // user@server is *always* interpreted as a hostname, and url
	  // resolution will treat //foo/bar as host=foo,path=bar because that's
	  // how the browser resolves relative URLs.
	  if (slashesDenoteHost || proto || rest.match(/^\/\/[^@\/]+@[^@\/]+/)) {
	    var slashes = rest.substr(0, 2) === '//';
	    if (slashes && !(proto && hostlessProtocol[proto])) {
	      rest = rest.substr(2);
	      self.slashes = true;
	    }
	  }
	  var i, hec, l, p;
	  if (!hostlessProtocol[proto] &&
	    (slashes || (proto && !slashedProtocol[proto]))) {

	    // there's a hostname.
	    // the first instance of /, ?, ;, or # ends the host.
	    //
	    // If there is an @ in the hostname, then non-host chars *are* allowed
	    // to the left of the last @ sign, unless some host-ending character
	    // comes *before* the @-sign.
	    // URLs are obnoxious.
	    //
	    // ex:
	    // http://a@b@c/ => user:a@b host:c
	    // http://a@b?@c => user:a host:c path:/?@c

	    // v0.12 TODO(isaacs): This is not quite how Chrome does things.
	    // Review our test case against browsers more comprehensively.

	    // find the first instance of any hostEndingChars
	    var hostEnd = -1;
	    for (i = 0; i < hostEndingChars.length; i++) {
	      hec = rest.indexOf(hostEndingChars[i]);
	      if (hec !== -1 && (hostEnd === -1 || hec < hostEnd))
	        hostEnd = hec;
	    }

	    // at this point, either we have an explicit point where the
	    // auth portion cannot go past, or the last @ char is the decider.
	    var auth, atSign;
	    if (hostEnd === -1) {
	      // atSign can be anywhere.
	      atSign = rest.lastIndexOf('@');
	    } else {
	      // atSign must be in auth portion.
	      // http://a@b/c@d => host:b auth:a path:/c@d
	      atSign = rest.lastIndexOf('@', hostEnd);
	    }

	    // Now we have a portion which is definitely the auth.
	    // Pull that off.
	    if (atSign !== -1) {
	      auth = rest.slice(0, atSign);
	      rest = rest.slice(atSign + 1);
	      self.auth = decodeURIComponent(auth);
	    }

	    // the host is the remaining to the left of the first non-host char
	    hostEnd = -1;
	    for (i = 0; i < nonHostChars.length; i++) {
	      hec = rest.indexOf(nonHostChars[i]);
	      if (hec !== -1 && (hostEnd === -1 || hec < hostEnd))
	        hostEnd = hec;
	    }
	    // if we still have not hit it, then the entire thing is a host.
	    if (hostEnd === -1)
	      hostEnd = rest.length;

	    self.host = rest.slice(0, hostEnd);
	    rest = rest.slice(hostEnd);

	    // pull out port.
	    parseHost(self);

	    // we've indicated that there is a hostname,
	    // so even if it's empty, it has to be present.
	    self.hostname = self.hostname || '';

	    // if hostname begins with [ and ends with ]
	    // assume that it's an IPv6 address.
	    var ipv6Hostname = self.hostname[0] === '[' &&
	      self.hostname[self.hostname.length - 1] === ']';

	    // validate a little.
	    if (!ipv6Hostname) {
	      var hostparts = self.hostname.split(/\./);
	      for (i = 0, l = hostparts.length; i < l; i++) {
	        var part = hostparts[i];
	        if (!part) continue;
	        if (!part.match(hostnamePartPattern)) {
	          var newpart = '';
	          for (var j = 0, k = part.length; j < k; j++) {
	            if (part.charCodeAt(j) > 127) {
	              // we replace non-ASCII char with a temporary placeholder
	              // we need this to make sure size of hostname is not
	              // broken by replacing non-ASCII by nothing
	              newpart += 'x';
	            } else {
	              newpart += part[j];
	            }
	          }
	          // we test again with ASCII char only
	          if (!newpart.match(hostnamePartPattern)) {
	            var validParts = hostparts.slice(0, i);
	            var notHost = hostparts.slice(i + 1);
	            var bit = part.match(hostnamePartStart);
	            if (bit) {
	              validParts.push(bit[1]);
	              notHost.unshift(bit[2]);
	            }
	            if (notHost.length) {
	              rest = '/' + notHost.join('.') + rest;
	            }
	            self.hostname = validParts.join('.');
	            break;
	          }
	        }
	      }
	    }

	    if (self.hostname.length > hostnameMaxLen) {
	      self.hostname = '';
	    } else {
	      // hostnames are always lower case.
	      self.hostname = self.hostname.toLowerCase();
	    }

	    if (!ipv6Hostname) {
	      // IDNA Support: Returns a punycoded representation of "domain".
	      // It only converts parts of the domain name that
	      // have non-ASCII characters, i.e. it doesn't matter if
	      // you call it with a domain that already is ASCII-only.
	      self.hostname = toASCII(self.hostname);
	    }

	    p = self.port ? ':' + self.port : '';
	    var h = self.hostname || '';
	    self.host = h + p;
	    self.href += self.host;

	    // strip [ and ] from the hostname
	    // the host field still retains them, though
	    if (ipv6Hostname) {
	      self.hostname = self.hostname.substr(1, self.hostname.length - 2);
	      if (rest[0] !== '/') {
	        rest = '/' + rest;
	      }
	    }
	  }

	  // now rest is set to the post-host stuff.
	  // chop off any delim chars.
	  if (!unsafeProtocol[lowerProto]) {

	    // First, make 100% sure that any "autoEscape" chars get
	    // escaped, even if encodeURIComponent doesn't think they
	    // need to be.
	    for (i = 0, l = autoEscape.length; i < l; i++) {
	      var ae = autoEscape[i];
	      if (rest.indexOf(ae) === -1)
	        continue;
	      var esc = encodeURIComponent(ae);
	      if (esc === ae) {
	        esc = escape(ae);
	      }
	      rest = rest.split(ae).join(esc);
	    }
	  }


	  // chop off from the tail first.
	  var hash = rest.indexOf('#');
	  if (hash !== -1) {
	    // got a fragment string.
	    self.hash = rest.substr(hash);
	    rest = rest.slice(0, hash);
	  }
	  var qm = rest.indexOf('?');
	  if (qm !== -1) {
	    self.search = rest.substr(qm);
	    self.query = rest.substr(qm + 1);
	    if (parseQueryString) {
	      self.query = parse$1(self.query);
	    }
	    rest = rest.slice(0, qm);
	  } else if (parseQueryString) {
	    // no query string, but parseQueryString still requested
	    self.search = '';
	    self.query = {};
	  }
	  if (rest) self.pathname = rest;
	  if (slashedProtocol[lowerProto] &&
	    self.hostname && !self.pathname) {
	    self.pathname = '/';
	  }

	  //to support http.request
	  if (self.pathname || self.search) {
	    p = self.pathname || '';
	    var s = self.search || '';
	    self.path = p + s;
	  }

	  // finally, reconstruct the href based on what has been validated.
	  self.href = format(self);
	  return self;
	}

	function urlFileURLToPath(path) {
	  if (typeof path === 'string')
	    path = new Url().parse(path);
	  else if (!(path instanceof Url))
	    throw new TypeError('The "path" argument must be of type string or an instance of URL. Received type ' + (typeof path) + String(path));
	  if (path.protocol !== 'file:')
	    throw new TypeError('The URL must be of scheme file');
	  return getPathFromURLPosix(path);
	}

	function getPathFromURLPosix(url) {
	  const pathname = url.pathname;
	  for (let n = 0; n < pathname.length; n++) {
	    if (pathname[n] === '%') {
	      const third = pathname.codePointAt(n + 2) | 0x20;
	      if (pathname[n + 1] === '2' && third === 102) {
	        throw new TypeError(
	          'must not include encoded / characters'
	        );
	      }
	    }
	  }
	  return decodeURIComponent(pathname);
	}

	// format a parsed object into a url string
	function urlFormat(obj) {
	  // ensure it's an object, and not a string url.
	  // If it's an obj, this is a no-op.
	  // this way, you can call url_format() on strings
	  // to clean up potentially wonky urls.
	  if (isString(obj)) obj = parse({}, obj);
	  return format(obj);
	}

	function format(self) {
	  var auth = self.auth || '';
	  if (auth) {
	    auth = encodeURIComponent(auth);
	    auth = auth.replace(/%3A/i, ':');
	    auth += '@';
	  }

	  var protocol = self.protocol || '',
	    pathname = self.pathname || '',
	    hash = self.hash || '',
	    host = false,
	    query = '';

	  if (self.host) {
	    host = auth + self.host;
	  } else if (self.hostname) {
	    host = auth + (self.hostname.indexOf(':') === -1 ?
	      self.hostname :
	      '[' + this.hostname + ']');
	    if (self.port) {
	      host += ':' + self.port;
	    }
	  }

	  if (self.query &&
	    isObject(self.query) &&
	    Object.keys(self.query).length) {
	    query = stringify(self.query);
	  }

	  var search = self.search || (query && ('?' + query)) || '';

	  if (protocol && protocol.substr(-1) !== ':') protocol += ':';

	  // only the slashedProtocols get the //.  Not mailto:, xmpp:, etc.
	  // unless they had them to begin with.
	  if (self.slashes ||
	    (!protocol || slashedProtocol[protocol]) && host !== false) {
	    host = '//' + (host || '');
	    if (pathname && pathname.charAt(0) !== '/') pathname = '/' + pathname;
	  } else if (!host) {
	    host = '';
	  }

	  if (hash && hash.charAt(0) !== '#') hash = '#' + hash;
	  if (search && search.charAt(0) !== '?') search = '?' + search;

	  pathname = pathname.replace(/[?#]/g, function(match) {
	    return encodeURIComponent(match);
	  });
	  search = search.replace('#', '%23');

	  return protocol + host + pathname + search + hash;
	}

	Url.prototype.format = function() {
	  return format(this);
	};

	function urlResolve(source, relative) {
	  return urlParse(source, false, true).resolve(relative);
	}

	Url.prototype.resolve = function(relative) {
	  return this.resolveObject(urlParse(relative, false, true)).format();
	};

	function urlResolveObject(source, relative) {
	  if (!source) return relative;
	  return urlParse(source, false, true).resolveObject(relative);
	}

	Url.prototype.resolveObject = function(relative) {
	  if (isString(relative)) {
	    var rel = new Url();
	    rel.parse(relative, false, true);
	    relative = rel;
	  }

	  var result = new Url();
	  var tkeys = Object.keys(this);
	  for (var tk = 0; tk < tkeys.length; tk++) {
	    var tkey = tkeys[tk];
	    result[tkey] = this[tkey];
	  }

	  // hash is always overridden, no matter what.
	  // even href="" will remove it.
	  result.hash = relative.hash;

	  // if the relative url is empty, then there's nothing left to do here.
	  if (relative.href === '') {
	    result.href = result.format();
	    return result;
	  }

	  // hrefs like //foo/bar always cut to the protocol.
	  if (relative.slashes && !relative.protocol) {
	    // take everything except the protocol from relative
	    var rkeys = Object.keys(relative);
	    for (var rk = 0; rk < rkeys.length; rk++) {
	      var rkey = rkeys[rk];
	      if (rkey !== 'protocol')
	        result[rkey] = relative[rkey];
	    }

	    //urlParse appends trailing / to urls like http://www.example.com
	    if (slashedProtocol[result.protocol] &&
	      result.hostname && !result.pathname) {
	      result.path = result.pathname = '/';
	    }

	    result.href = result.format();
	    return result;
	  }
	  var relPath;
	  if (relative.protocol && relative.protocol !== result.protocol) {
	    // if it's a known url protocol, then changing
	    // the protocol does weird things
	    // first, if it's not file:, then we MUST have a host,
	    // and if there was a path
	    // to begin with, then we MUST have a path.
	    // if it is file:, then the host is dropped,
	    // because that's known to be hostless.
	    // anything else is assumed to be absolute.
	    if (!slashedProtocol[relative.protocol]) {
	      var keys = Object.keys(relative);
	      for (var v = 0; v < keys.length; v++) {
	        var k = keys[v];
	        result[k] = relative[k];
	      }
	      result.href = result.format();
	      return result;
	    }

	    result.protocol = relative.protocol;
	    if (!relative.host && !hostlessProtocol[relative.protocol]) {
	      relPath = (relative.pathname || '').split('/');
	      while (relPath.length && !(relative.host = relPath.shift()));
	      if (!relative.host) relative.host = '';
	      if (!relative.hostname) relative.hostname = '';
	      if (relPath[0] !== '') relPath.unshift('');
	      if (relPath.length < 2) relPath.unshift('');
	      result.pathname = relPath.join('/');
	    } else {
	      result.pathname = relative.pathname;
	    }
	    result.search = relative.search;
	    result.query = relative.query;
	    result.host = relative.host || '';
	    result.auth = relative.auth;
	    result.hostname = relative.hostname || relative.host;
	    result.port = relative.port;
	    // to support http.request
	    if (result.pathname || result.search) {
	      var p = result.pathname || '';
	      var s = result.search || '';
	      result.path = p + s;
	    }
	    result.slashes = result.slashes || relative.slashes;
	    result.href = result.format();
	    return result;
	  }

	  var isSourceAbs = (result.pathname && result.pathname.charAt(0) === '/'),
	    isRelAbs = (
	      relative.host ||
	      relative.pathname && relative.pathname.charAt(0) === '/'
	    ),
	    mustEndAbs = (isRelAbs || isSourceAbs ||
	      (result.host && relative.pathname)),
	    removeAllDots = mustEndAbs,
	    srcPath = result.pathname && result.pathname.split('/') || [],
	    psychotic = result.protocol && !slashedProtocol[result.protocol];
	  relPath = relative.pathname && relative.pathname.split('/') || [];
	  // if the url is a non-slashed url, then relative
	  // links like ../.. should be able
	  // to crawl up to the hostname, as well.  This is strange.
	  // result.protocol has already been set by now.
	  // Later on, put the first path part into the host field.
	  if (psychotic) {
	    result.hostname = '';
	    result.port = null;
	    if (result.host) {
	      if (srcPath[0] === '') srcPath[0] = result.host;
	      else srcPath.unshift(result.host);
	    }
	    result.host = '';
	    if (relative.protocol) {
	      relative.hostname = null;
	      relative.port = null;
	      if (relative.host) {
	        if (relPath[0] === '') relPath[0] = relative.host;
	        else relPath.unshift(relative.host);
	      }
	      relative.host = null;
	    }
	    mustEndAbs = mustEndAbs && (relPath[0] === '' || srcPath[0] === '');
	  }
	  var authInHost;
	  if (isRelAbs) {
	    // it's absolute.
	    result.host = (relative.host || relative.host === '') ?
	      relative.host : result.host;
	    result.hostname = (relative.hostname || relative.hostname === '') ?
	      relative.hostname : result.hostname;
	    result.search = relative.search;
	    result.query = relative.query;
	    srcPath = relPath;
	    // fall through to the dot-handling below.
	  } else if (relPath.length) {
	    // it's relative
	    // throw away the existing file, and take the new path instead.
	    if (!srcPath) srcPath = [];
	    srcPath.pop();
	    srcPath = srcPath.concat(relPath);
	    result.search = relative.search;
	    result.query = relative.query;
	  } else if (!isNullOrUndefined(relative.search)) {
	    // just pull out the search.
	    // like href='?foo'.
	    // Put this after the other two cases because it simplifies the booleans
	    if (psychotic) {
	      result.hostname = result.host = srcPath.shift();
	      //occationaly the auth can get stuck only in host
	      //this especially happens in cases like
	      //url.resolveObject('mailto:local1@domain1', 'local2@domain2')
	      authInHost = result.host && result.host.indexOf('@') > 0 ?
	        result.host.split('@') : false;
	      if (authInHost) {
	        result.auth = authInHost.shift();
	        result.host = result.hostname = authInHost.shift();
	      }
	    }
	    result.search = relative.search;
	    result.query = relative.query;
	    //to support http.request
	    if (!isNull(result.pathname) || !isNull(result.search)) {
	      result.path = (result.pathname ? result.pathname : '') +
	        (result.search ? result.search : '');
	    }
	    result.href = result.format();
	    return result;
	  }

	  if (!srcPath.length) {
	    // no path at all.  easy.
	    // we've already handled the other stuff above.
	    result.pathname = null;
	    //to support http.request
	    if (result.search) {
	      result.path = '/' + result.search;
	    } else {
	      result.path = null;
	    }
	    result.href = result.format();
	    return result;
	  }

	  // if a url ENDs in . or .., then it must get a trailing slash.
	  // however, if it ends in anything else non-slashy,
	  // then it must NOT get a trailing slash.
	  var last = srcPath.slice(-1)[0];
	  var hasTrailingSlash = (
	    (result.host || relative.host || srcPath.length > 1) &&
	    (last === '.' || last === '..') || last === '');

	  // strip single dots, resolve double dots to parent dir
	  // if the path tries to go above the root, `up` ends up > 0
	  var up = 0;
	  for (var i = srcPath.length; i >= 0; i--) {
	    last = srcPath[i];
	    if (last === '.') {
	      srcPath.splice(i, 1);
	    } else if (last === '..') {
	      srcPath.splice(i, 1);
	      up++;
	    } else if (up) {
	      srcPath.splice(i, 1);
	      up--;
	    }
	  }

	  // if the path is allowed to go above the root, restore leading ..s
	  if (!mustEndAbs && !removeAllDots) {
	    for (; up--; up) {
	      srcPath.unshift('..');
	    }
	  }

	  if (mustEndAbs && srcPath[0] !== '' &&
	    (!srcPath[0] || srcPath[0].charAt(0) !== '/')) {
	    srcPath.unshift('');
	  }

	  if (hasTrailingSlash && (srcPath.join('/').substr(-1) !== '/')) {
	    srcPath.push('');
	  }

	  var isAbsolute = srcPath[0] === '' ||
	    (srcPath[0] && srcPath[0].charAt(0) === '/');

	  // put the host back
	  if (psychotic) {
	    result.hostname = result.host = isAbsolute ? '' :
	      srcPath.length ? srcPath.shift() : '';
	    //occationaly the auth can get stuck only in host
	    //this especially happens in cases like
	    //url.resolveObject('mailto:local1@domain1', 'local2@domain2')
	    authInHost = result.host && result.host.indexOf('@') > 0 ?
	      result.host.split('@') : false;
	    if (authInHost) {
	      result.auth = authInHost.shift();
	      result.host = result.hostname = authInHost.shift();
	    }
	  }

	  mustEndAbs = mustEndAbs || (result.host && srcPath.length);

	  if (mustEndAbs && !isAbsolute) {
	    srcPath.unshift('');
	  }

	  if (!srcPath.length) {
	    result.pathname = null;
	    result.path = null;
	  } else {
	    result.pathname = srcPath.join('/');
	  }

	  //to support request.http
	  if (!isNull(result.pathname) || !isNull(result.search)) {
	    result.path = (result.pathname ? result.pathname : '') +
	      (result.search ? result.search : '');
	  }
	  result.auth = relative.auth || result.auth;
	  result.slashes = result.slashes || relative.slashes;
	  result.href = result.format();
	  return result;
	};

	Url.prototype.parseHost = function() {
	  return parseHost(this);
	};

	function parseHost(self) {
	  var host = self.host;
	  var port = portPattern.exec(host);
	  if (port) {
	    port = port[0];
	    if (port !== ':') {
	      self.port = port.substr(1);
	    }
	    host = host.substr(0, host.length - port.length);
	  }
	  if (host) self.hostname = host;
	}

	var _polyfillNode_url$1 = /*#__PURE__*/Object.freeze({
		__proto__: null,
		URL: URL$1,
		URLSearchParams: URLSearchParams,
		Url: Url,
		default: _polyfillNode_url,
		fileURLToPath: urlFileURLToPath,
		format: urlFormat,
		parse: urlParse,
		resolve: urlResolve,
		resolveObject: urlResolveObject
	});

	var require$$2 = /*@__PURE__*/getAugmentedNamespace(_polyfillNode_url$1);

	var _polyfillNode_fs = {};

	var _polyfillNode_fs$1 = /*#__PURE__*/Object.freeze({
		__proto__: null,
		default: _polyfillNode_fs
	});

	var require$$0 = /*@__PURE__*/getAugmentedNamespace(_polyfillNode_fs$1);

	var previousMap;
	var hasRequiredPreviousMap;

	function requirePreviousMap () {
		if (hasRequiredPreviousMap) return previousMap;
		hasRequiredPreviousMap = 1;

		let { existsSync, readFileSync, realpathSync } = require$$0;
		let { dirname, isAbsolute, join, relative, sep } = require$$0$1;
		let { SourceMapConsumer, SourceMapGenerator } = require$$1;

		function realPath(path) {
		  try {
		    return realpathSync(path)
		  } catch {
		    // Missing or dangling: keep the literal path. The existsSync() check below
		    // still gates the read, and a path that does not exist cannot escape.
		    return path
		  }
		}

		function fromBase64(str) {
		  if (Buffer) {
		    return Buffer.from(str, 'base64').toString()
		  } else {
		    /* c8 ignore next 2 */
		    return window.atob(str)
		  }
		}

		class PreviousMap {
		  constructor(css, opts) {
		    if (opts.map === false) return
		    if (opts.unsafeMap) this.unsafeMap = true;
		    this.loadAnnotation(css);
		    this.inline = this.startWith(this.annotation, 'data:');

		    let prev = opts.map ? opts.map.prev : undefined;
		    let text = this.loadMap(opts.from, prev);
		    if (!this.mapFile && opts.from) {
		      this.mapFile = opts.from;
		    }
		    if (this.mapFile) this.root = dirname(this.mapFile);
		    if (text) this.text = text;
		  }

		  consumer() {
		    if (!this.consumerCache) {
		      this.consumerCache = new SourceMapConsumer(this.json || this.text);
		    }
		    return this.consumerCache
		  }

		  decodeInline(text) {
		    let baseCharsetUri = /^data:application\/json;charset=utf-?8;base64,/;
		    let baseUri = /^data:application\/json;base64,/;
		    let charsetUri = /^data:application\/json;charset=utf-?8,/;
		    let uri = /^data:application\/json,/;

		    let uriMatch = text.match(charsetUri) || text.match(uri);
		    if (uriMatch) {
		      return decodeURIComponent(text.substr(uriMatch[0].length))
		    }

		    let baseUriMatch = text.match(baseCharsetUri) || text.match(baseUri);
		    if (baseUriMatch) {
		      return fromBase64(text.substr(baseUriMatch[0].length))
		    }

		    let encoding = text.slice('data:application/json;'.length);
		    encoding = encoding.slice(0, encoding.indexOf(','));
		    throw new Error('Unsupported source map encoding ' + encoding)
		  }

		  getAnnotationURL(sourceMapString) {
		    return sourceMapString.replace(/^\/\*\s*# sourceMappingURL=/, '').trim()
		  }

		  isMap(map) {
		    if (typeof map !== 'object') return false
		    return (
		      typeof map.mappings === 'string' ||
		      typeof map._mappings === 'string' ||
		      Array.isArray(map.sections)
		    )
		  }

		  loadAnnotation(css) {
		    let comments = css.match(/\/\*\s*# sourceMappingURL=/g);
		    if (!comments) return

		    // sourceMappingURLs from comments, strings, etc.
		    let start = css.lastIndexOf(comments.pop());
		    let end = css.indexOf('*/', start);

		    if (start > -1 && end > -1) {
		      // Locate the last sourceMappingURL to avoid pickin
		      this.annotation = this.getAnnotationURL(css.substring(start, end));
		    }
		  }

		  loadFile(path, cssFile, trusted) {
		    if (!trusted && !this.unsafeMap) {
		      if (!/\.map$/i.test(path)) return undefined
		      if (!cssFile) return undefined

		      // Compare *resolved* paths: relative() is textual, so without this a
		      // symlink at or below the CSS file's directory points the map outside it.
		      let rel = relative(realPath(dirname(cssFile)), realPath(path));
		      if (rel === '..' || rel.startsWith('..' + sep) || isAbsolute(rel)) {
		        return undefined
		      }
		    }
		    this.root = dirname(path);
		    if (existsSync(path)) {
		      this.mapFile = path;
		      return readFileSync(path, 'utf-8').toString().trim()
		    }
		  }

		  loadMap(file, prev) {
		    if (prev === false) return false

		    if (prev) {
		      if (typeof prev === 'string') {
		        return prev
		      } else if (typeof prev === 'function') {
		        let prevPath = prev(file);
		        if (prevPath) {
		          let map = this.loadFile(prevPath, file, true);
		          if (!map) {
		            throw new Error(
		              'Unable to load previous source map: ' + prevPath.toString()
		            )
		          }
		          return map
		        }
		      } else if (prev instanceof SourceMapConsumer) {
		        return SourceMapGenerator.fromSourceMap(prev).toString()
		      } else if (prev instanceof SourceMapGenerator) {
		        return prev.toString()
		      } else if (this.isMap(prev)) {
		        return JSON.stringify(prev)
		      } else {
		        throw new Error(
		          'Unsupported previous source map format: ' + prev.toString()
		        )
		      }
		    } else if (this.inline) {
		      return this.decodeInline(this.annotation)
		    } else if (this.annotation) {
		      let map = this.annotation;
		      if (file) map = join(dirname(file), map);
		      let unknown = this.loadFile(map, file, false);
		      if (unknown) {
		        try {
		          /* c8 ignore next 4 */
		          this.json = JSON.parse(unknown.replace(/^\)]}'[^\n]*\n/, ''));
		        } catch {
		          return undefined
		        }
		      }
		      return unknown
		    }
		  }

		  startWith(string, start) {
		    if (!string) return false
		    return string.substr(0, start.length) === start
		  }

		  withContent() {
		    return !!(
		      this.consumer().sourcesContent &&
		      this.consumer().sourcesContent.length > 0
		    )
		  }
		}

		previousMap = PreviousMap;
		PreviousMap.default = PreviousMap;
		return previousMap;
	}

	var input;
	var hasRequiredInput;

	function requireInput () {
		if (hasRequiredInput) return input;
		hasRequiredInput = 1;

		let { nanoid } = /*@__PURE__*/ requireNonSecure();
		let { isAbsolute, resolve } = require$$0$1;
		let { SourceMapConsumer, SourceMapGenerator } = require$$1;
		let { fileURLToPath, pathToFileURL } = require$$2;

		let CssSyntaxError = requireCssSyntaxError();
		let PreviousMap = requirePreviousMap();
		let terminalHighlight = require$$1;

		let lineToIndexCache = Symbol('lineToIndexCache');

		let sourceMapAvailable = Boolean(SourceMapConsumer && SourceMapGenerator);
		let pathAvailable = Boolean(resolve && isAbsolute);

		function getLineToIndex(input) {
		  if (input[lineToIndexCache]) return input[lineToIndexCache]
		  let lines = input.css.split('\n');
		  let lineToIndex = new Array(lines.length);
		  let prevIndex = 0;

		  for (let i = 0, l = lines.length; i < l; i++) {
		    lineToIndex[i] = prevIndex;
		    prevIndex += lines[i].length + 1;
		  }

		  input[lineToIndexCache] = lineToIndex;
		  return lineToIndex
		}

		class Input {
		  get from() {
		    return this.file || this.id
		  }

		  constructor(css, opts = {}) {
		    if (
		      css === null ||
		      typeof css === 'undefined' ||
		      (typeof css === 'object' && !css.toString)
		    ) {
		      throw new Error(`PostCSS received ${css} instead of CSS string`)
		    }

		    this.css = css.toString();

		    if (this.css[0] === '\uFEFF' || this.css[0] === '\uFFFE') {
		      this.hasBOM = true;
		      this.css = this.css.slice(1);
		    } else {
		      this.hasBOM = false;
		    }

		    this.document = this.css;
		    if (opts.document) this.document = opts.document.toString();

		    if (opts.from) {
		      if (
		        !pathAvailable ||
		        /^\w+:\/\//.test(opts.from) ||
		        isAbsolute(opts.from)
		      ) {
		        this.file = opts.from;
		      } else {
		        this.file = resolve(opts.from);
		      }
		    }

		    if (pathAvailable && sourceMapAvailable) {
		      let map = new PreviousMap(this.css, opts);
		      if (map.text) {
		        this.map = map;
		        let file = map.consumer().file;
		        if (!this.file && file) this.file = this.mapResolve(file);
		      }
		    }

		    if (!this.file) {
		      this.id = '<input css ' + nanoid(6) + '>';
		    }
		    if (this.map) this.map.file = this.from;
		  }

		  error(message, line, column, opts = {}) {
		    let endColumn, endLine, endOffset, offset, result;

		    if (line && typeof line === 'object') {
		      let start = line;
		      let end = column;
		      if (typeof start.offset === 'number') {
		        offset = start.offset;
		        let pos = this.fromOffset(offset);
		        line = pos.line;
		        column = pos.col;
		      } else {
		        line = start.line;
		        column = start.column;
		        offset = this.fromLineAndColumn(line, column);
		      }
		      if (typeof end.offset === 'number') {
		        endOffset = end.offset;
		        let pos = this.fromOffset(endOffset);
		        endLine = pos.line;
		        endColumn = pos.col;
		      } else {
		        endLine = end.line;
		        endColumn = end.column;
		        endOffset = this.fromLineAndColumn(end.line, end.column);
		      }
		    } else if (!column) {
		      offset = line;
		      let pos = this.fromOffset(offset);
		      line = pos.line;
		      column = pos.col;
		    } else {
		      offset = this.fromLineAndColumn(line, column);
		    }

		    let origin = this.origin(line, column, endLine, endColumn);
		    if (origin) {
		      result = new CssSyntaxError(
		        message,
		        origin.endLine === undefined
		          ? origin.line
		          : { column: origin.column, line: origin.line },
		        origin.endLine === undefined
		          ? origin.column
		          : { column: origin.endColumn, line: origin.endLine },
		        origin.source,
		        origin.file,
		        opts.plugin
		      );
		    } else {
		      result = new CssSyntaxError(
		        message,
		        endLine === undefined ? line : { column, line },
		        endLine === undefined ? column : { column: endColumn, line: endLine },
		        this.css,
		        this.file,
		        opts.plugin
		      );
		    }

		    result.input = {
		      column,
		      endColumn,
		      endLine,
		      endOffset,
		      line,
		      offset,
		      source: this.css
		    };
		    if (this.file) {
		      if (pathToFileURL) {
		        result.input.url = pathToFileURL(this.file).toString();
		      }
		      result.input.file = this.file;
		    }

		    return result
		  }

		  fromLineAndColumn(line, column) {
		    let lineToIndex = getLineToIndex(this);
		    let index = lineToIndex[line - 1];
		    return index + column - 1
		  }

		  fromOffset(offset) {
		    let lineToIndex = getLineToIndex(this);
		    let lastLine = lineToIndex[lineToIndex.length - 1];

		    let min = 0;
		    if (offset >= lastLine) {
		      min = lineToIndex.length - 1;
		    } else {
		      let max = lineToIndex.length - 2;
		      let mid;
		      while (min < max) {
		        mid = min + ((max - min) >> 1);
		        if (offset < lineToIndex[mid]) {
		          max = mid - 1;
		        } else if (offset >= lineToIndex[mid + 1]) {
		          min = mid + 1;
		        } else {
		          min = mid;
		          break
		        }
		      }
		    }
		    return {
		      col: offset - lineToIndex[min] + 1,
		      line: min + 1
		    }
		  }

		  mapResolve(file) {
		    if (/^\w+:\/\//.test(file)) {
		      return file
		    }
		    return resolve(this.map.consumer().sourceRoot || this.map.root || '.', file)
		  }

		  origin(line, column, endLine, endColumn) {
		    if (!this.map) return false
		    let consumer = this.map.consumer();

		    let from = consumer.originalPositionFor({ column: column - 1, line });
		    if (!from.source) return false

		    let to;
		    if (typeof endLine === 'number') {
		      let toPosition = consumer.originalPositionFor({
		        column: endColumn - 1,
		        line: endLine
		      });
		      // The source map may not have a mapping that covers the end position
		      // (`originalPositionFor()` then returns `null` for `line`/`column`
		      // instead of omitting them). Treat that the same as not requesting
		      // an end position at all, so `endLine`/`endColumn` stay a consistent
		      // `undefined` pair instead of a mix of `null` and a bogus number.
		      if (toPosition.source) to = toPosition;
		    }

		    let fromUrl;

		    if (isAbsolute(from.source)) {
		      fromUrl = pathToFileURL(from.source);
		    } else {
		      fromUrl = new URL(
		        from.source,
		        this.map.consumer().sourceRoot || pathToFileURL(this.map.mapFile)
		      );
		    }

		    let result = {
		      column: from.column + 1,
		      endColumn: to && to.column + 1,
		      endLine: to && to.line,
		      line: from.line,
		      url: fromUrl.toString()
		    };

		    if (fromUrl.protocol === 'file:') {
		      if (fileURLToPath) {
		        result.file = fileURLToPath(fromUrl);
		      } else {
		        /* c8 ignore next 2 */
		        throw new Error(`file: protocol is not available in this PostCSS build`)
		      }
		    }

		    let source = consumer.sourceContentFor(from.source);
		    if (source) result.source = source;

		    return result
		  }

		  toJSON() {
		    let json = {};
		    for (let name of ['hasBOM', 'css', 'file', 'id']) {
		      if (this[name] != null) {
		        json[name] = this[name];
		      }
		    }
		    if (this.map) {
		      json.map = { ...this.map };
		      if (json.map.consumerCache) {
		        json.map.consumerCache = undefined;
		      }
		    }
		    return json
		  }
		}

		input = Input;
		Input.default = Input;

		if (terminalHighlight && terminalHighlight.registerInput) {
		  terminalHighlight.registerInput(Input);
		}
		return input;
	}

	var root;
	var hasRequiredRoot;

	function requireRoot () {
		if (hasRequiredRoot) return root;
		hasRequiredRoot = 1;

		let Container = requireContainer();

		let LazyResult, Processor;

		class Root extends Container {
		  constructor(defaults) {
		    super(defaults);
		    this.type = 'root';
		    if (!this.nodes) this.nodes = [];
		  }

		  normalize(child, sample, type) {
		    let keepBefore = new Set();
		    for (let node of Array.isArray(child) ? child : [child]) {
		      if (
		        node &&
		        typeof node === 'object' &&
		        !node.parent &&
		        node.raws &&
		        typeof node.raws.before !== 'undefined'
		      ) {
		        keepBefore.add(node.raws);
		      }
		    }

		    let nodes = super.normalize(child);

		    if (sample) {
		      if (type === 'prepend') {
		        if (this.nodes.length > 1) {
		          sample.raws.before = this.nodes[1].raws.before;
		        } else {
		          delete sample.raws.before;
		        }
		      } else if (this.first !== sample) {
		        for (let node of nodes) {
		          if (!keepBefore.has(node.raws)) {
		            node.raws.before = sample.raws.before;
		          }
		        }
		      }
		    }

		    return nodes
		  }

		  removeChild(child, ignore) {
		    let index = this.index(child);

		    if (!ignore && index === 0 && this.nodes.length > 1) {
		      this.nodes[1].raws.before = this.nodes[index].raws.before;
		    }

		    return super.removeChild(child)
		  }

		  toResult(opts = {}) {
		    let lazy = new LazyResult(new Processor(), this, opts);
		    return lazy.stringify()
		  }
		}

		Root.registerLazyResult = dependant => {
		  LazyResult = dependant;
		};

		Root.registerProcessor = dependant => {
		  Processor = dependant;
		};

		root = Root;
		Root.default = Root;

		Container.registerRoot(Root);
		return root;
	}

	var list_1;
	var hasRequiredList;

	function requireList () {
		if (hasRequiredList) return list_1;
		hasRequiredList = 1;

		let list = {
		  comma(string) {
		    return list.split(string, [','], true)
		  },

		  space(string) {
		    let spaces = [' ', '\n', '\t'];
		    return list.split(string, spaces)
		  },

		  split(string, separators, last) {
		    if (typeof string !== 'string') return []
		    let array = [];
		    let current = '';
		    let split = false;

		    let func = 0;
		    let inQuote = false;
		    let prevQuote = '';
		    let escape = false;

		    for (let letter of string) {
		      if (escape) {
		        escape = false;
		      } else if (letter === '\\') {
		        escape = true;
		      } else if (inQuote) {
		        if (letter === prevQuote) {
		          inQuote = false;
		        }
		      } else if (letter === '"' || letter === "'") {
		        inQuote = true;
		        prevQuote = letter;
		      } else if (letter === '(') {
		        func += 1;
		      } else if (letter === ')') {
		        if (func > 0) func -= 1;
		      } else if (func === 0) {
		        if (separators.includes(letter)) split = true;
		      }

		      if (split) {
		        let value = current.trim();
		        if (last || value !== '') array.push(value);
		        current = '';
		        split = false;
		      } else {
		        current += letter;
		      }
		    }

		    let value = current.trim();
		    if (last || value !== '') array.push(value);
		    return array
		  }
		};

		list_1 = list;
		list.default = list;
		return list_1;
	}

	var rule;
	var hasRequiredRule;

	function requireRule () {
		if (hasRequiredRule) return rule;
		hasRequiredRule = 1;

		let Container = requireContainer();
		let list = requireList();

		class Rule extends Container {
		  get selectors() {
		    return list.comma(this.selector)
		  }

		  set selectors(values) {
		    let match = this.selector ? this.selector.match(/,\s*/) : null;
		    let sep = match ? match[0] : ',' + this.raw('between', 'beforeOpen');
		    this.selector = values.join(sep);
		  }

		  constructor(defaults) {
		    super(defaults);
		    this.type = 'rule';
		    if (!this.nodes) this.nodes = [];
		  }
		}

		rule = Rule;
		Rule.default = Rule;

		Container.registerRule(Rule);
		return rule;
	}

	var fromJSON_1;
	var hasRequiredFromJSON;

	function requireFromJSON () {
		if (hasRequiredFromJSON) return fromJSON_1;
		hasRequiredFromJSON = 1;

		let AtRule = requireAtRule();
		let Comment = requireComment();
		let Declaration = requireDeclaration();
		let Input = requireInput();
		let PreviousMap = requirePreviousMap();
		let Root = requireRoot();
		let Rule = requireRule();

		function hydrateInputs(json, inputs) {
		  if (!json.inputs) return inputs
		  return json.inputs.map(input => {
		    let inputHydrated = { ...input, __proto__: Input.prototype };
		    if (inputHydrated.map) {
		      inputHydrated.map = {
		        ...inputHydrated.map,
		        __proto__: PreviousMap.prototype
		      };
		    }
		    return inputHydrated
		  })
		}

		function constructNode(json, inputs, children) {
		  let defaults = { ...json };
		  delete defaults.inputs;
		  delete defaults.nodes;
		  if (defaults.source) {
		    let { inputId, ...source } = defaults.source;
		    defaults.source = source;
		    if (inputId != null) {
		      defaults.source.input = inputs[inputId];
		    }
		  }

		  let node;
		  if (defaults.type === 'root') {
		    node = new Root(defaults);
		  } else if (defaults.type === 'decl') {
		    node = new Declaration(defaults);
		  } else if (defaults.type === 'rule') {
		    node = new Rule(defaults);
		  } else if (defaults.type === 'comment') {
		    node = new Comment(defaults);
		  } else if (defaults.type === 'atrule') {
		    node = new AtRule(defaults);
		  } else {
		    throw new Error('Unknown node type: ' + json.type)
		  }

		  // Rehydrated children are attached after construction. Passing them
		  // through the container constructor would re-run insertion spacing
		  // normalization and overwrite each child's own `raws.before`.
		  if (children) {
		    node.nodes = children;
		    for (let child of children) child.parent = node;
		  }

		  return node
		}

		function fromJSON(json, inputs) {
		  if (Array.isArray(json)) return json.map(n => fromJSON(n))

		  // An explicit stack instead of recursive calls to survive deeply
		  // nested trees. Children are rehydrated before their parent node
		  // is constructed.
		  let result;
		  let stack = [
		    { childIndex: 0, children: [], inputs: hydrateInputs(json, inputs), json }
		  ];

		  while (stack.length > 0) {
		    let frame = stack[stack.length - 1];
		    let jsonNodes = frame.json.nodes;

		    if (jsonNodes && frame.childIndex < jsonNodes.length) {
		      let childJson = jsonNodes[frame.childIndex];
		      frame.childIndex += 1;
		      stack.push({
		        childIndex: 0,
		        children: [],
		        inputs: hydrateInputs(childJson, frame.inputs),
		        json: childJson
		      });
		      continue
		    }

		    stack.pop();
		    let node = constructNode(
		      frame.json,
		      frame.inputs,
		      jsonNodes ? frame.children : undefined
		    );
		    if (stack.length > 0) {
		      stack[stack.length - 1].children.push(node);
		    } else {
		      result = node;
		    }
		  }

		  return result
		}

		fromJSON_1 = fromJSON;
		fromJSON.default = fromJSON;
		return fromJSON_1;
	}

	var mapGenerator;
	var hasRequiredMapGenerator;

	function requireMapGenerator () {
		if (hasRequiredMapGenerator) return mapGenerator;
		hasRequiredMapGenerator = 1;

		let { dirname, relative, resolve, sep } = require$$0$1;
		let { SourceMapConsumer, SourceMapGenerator } = require$$1;
		let { pathToFileURL } = require$$2;

		let Input = requireInput();

		let sourceMapAvailable = Boolean(SourceMapConsumer && SourceMapGenerator);
		let pathAvailable = Boolean(dirname && resolve && relative && sep);

		class MapGenerator {
		  constructor(stringify, root, opts, cssString) {
		    this.stringify = stringify;
		    this.mapOpts = opts.map || {};
		    this.root = root;
		    this.opts = opts;
		    this.css = cssString;
		    this.originalCSS = cssString;
		    this.usesFileUrls = !this.mapOpts.from && this.mapOpts.absolute;

		    this.memoizedFileURLs = new Map();
		    this.memoizedPaths = new Map();
		    this.memoizedURLs = new Map();
		  }

		  addAnnotation() {
		    let content;

		    if (this.isInline()) {
		      content =
		        'data:application/json;base64,' + this.toBase64(this.map.toString());
		    } else if (typeof this.mapOpts.annotation === 'string') {
		      content = this.mapOpts.annotation;
		    } else if (typeof this.mapOpts.annotation === 'function') {
		      content = this.mapOpts.annotation(this.opts.to, this.root);
		    } else {
		      content = this.outputFile() + '.map';
		    }
		    let eol = '\n';
		    if (this.css.includes('\r\n')) eol = '\r\n';

		    this.css += eol + '/*# sourceMappingURL=' + content + ' */';
		  }

		  applyPrevMaps() {
		    for (let prev of this.previous()) {
		      let from = this.toUrl(this.path(prev.file));
		      let root = prev.root || dirname(prev.file);
		      let map;

		      if (this.mapOpts.sourcesContent === false) {
		        map = new SourceMapConsumer(prev.text);
		        if (map.sourcesContent) {
		          map.sourcesContent = null;
		        }
		      } else {
		        map = prev.consumer();
		      }

		      this.map.applySourceMap(map, from, this.toUrl(this.path(root)));
		    }
		  }

		  clearAnnotation() {
		    if (this.mapOpts.annotation === false) return

		    if (this.root) {
		      let node;
		      for (let i = this.root.nodes.length - 1; i >= 0; i--) {
		        node = this.root.nodes[i];
		        if (node.type !== 'comment') continue
		        if (node.text.startsWith('# sourceMappingURL=')) {
		          this.root.removeChild(i);
		        }
		      }
		    } else if (this.css) {
		      let annotation = '/*# sourceMappingURL=';
		      let startIndex;
		      while ((startIndex = this.css.lastIndexOf(annotation)) !== -1) {
		        let endIndex = this.css.indexOf('*/', startIndex + annotation.length);
		        if (endIndex === -1) break
		        while (startIndex > 0 && this.css[startIndex - 1] === '\n') {
		          startIndex--;
		        }
		        this.css = this.css.slice(0, startIndex) + this.css.slice(endIndex + 2);
		      }
		    }
		  }

		  generate() {
		    this.clearAnnotation();
		    if (pathAvailable && sourceMapAvailable && this.isMap()) {
		      return this.generateMap()
		    } else {
		      let result = '';
		      this.stringify(this.root, i => {
		        result += i;
		      });
		      return [result]
		    }
		  }

		  generateMap() {
		    if (this.root) {
		      this.generateString();
		    } else if (this.previous().length === 1) {
		      let prev = this.previous()[0].consumer();
		      prev.file = this.outputFile();
		      this.map = SourceMapGenerator.fromSourceMap(prev, {
		        ignoreInvalidMapping: true
		      });
		    } else {
		      this.map = new SourceMapGenerator({
		        file: this.outputFile(),
		        ignoreInvalidMapping: true
		      });
		      this.map.addMapping({
		        generated: { column: 0, line: 1 },
		        original: { column: 0, line: 1 },
		        source: this.opts.from
		          ? this.toUrl(this.path(this.opts.from))
		          : '<no source>'
		      });
		    }

		    if (this.isSourcesContent()) this.setSourcesContent();
		    if (this.root && this.previous().length > 0) this.applyPrevMaps();
		    if (this.isAnnotation()) this.addAnnotation();

		    if (this.isInline()) {
		      return [this.css]
		    } else {
		      return [this.css, this.map]
		    }
		  }

		  generateString() {
		    this.css = '';
		    this.map = new SourceMapGenerator({
		      file: this.outputFile(),
		      ignoreInvalidMapping: true
		    });

		    let line = 1;
		    let column = 1;

		    let noSource = '<no source>';
		    let mapping = {
		      generated: { column: 0, line: 0 },
		      original: { column: 0, line: 0 },
		      source: ''
		    };

		    let last, lines;
		    this.stringify(this.root, (str, node, type) => {
		      this.css += str;

		      if (node && type !== 'end') {
		        mapping.generated.line = line;
		        mapping.generated.column = column - 1;
		        if (node.source && node.source.start) {
		          mapping.source = this.sourcePath(node);
		          mapping.original.line = node.source.start.line;
		          mapping.original.column = node.source.start.column - 1;
		          this.map.addMapping(mapping);
		        } else {
		          mapping.source = noSource;
		          mapping.original.line = 1;
		          mapping.original.column = 0;
		          this.map.addMapping(mapping);
		        }
		      }

		      lines = str.match(/\n/g);
		      if (lines) {
		        line += lines.length;
		        last = str.lastIndexOf('\n');
		        column = str.length - last;
		      } else {
		        column += str.length;
		      }

		      if (node && type !== 'start') {
		        let p = node.parent || { raws: {} };
		        let childless =
		          node.type === 'decl' || (node.type === 'atrule' && !node.nodes);
		        if (!childless || node !== p.last || p.raws.semicolon) {
		          if (node.source && node.source.end) {
		            mapping.source = this.sourcePath(node);
		            mapping.original.line = node.source.end.line;
		            mapping.original.column = node.source.end.column - 1;
		            mapping.generated.line = line;
		            mapping.generated.column = column - 2;
		            this.map.addMapping(mapping);
		          } else {
		            mapping.source = noSource;
		            mapping.original.line = 1;
		            mapping.original.column = 0;
		            mapping.generated.line = line;
		            mapping.generated.column = column - 1;
		            this.map.addMapping(mapping);
		          }
		        }
		      }
		    });
		  }

		  isAnnotation() {
		    if (this.isInline()) {
		      return true
		    }
		    if (typeof this.mapOpts.annotation !== 'undefined') {
		      return this.mapOpts.annotation
		    }
		    if (this.previous().length) {
		      return this.previous().some(i => i.annotation)
		    }
		    return true
		  }

		  isInline() {
		    if (typeof this.mapOpts.inline !== 'undefined') {
		      return this.mapOpts.inline
		    }

		    let annotation = this.mapOpts.annotation;
		    if (typeof annotation !== 'undefined' && annotation !== true) {
		      return false
		    }

		    if (this.previous().length) {
		      return this.previous().some(i => i.inline)
		    }
		    return true
		  }

		  isMap() {
		    if (typeof this.opts.map !== 'undefined') {
		      return !!this.opts.map
		    }
		    return this.previous().length > 0
		  }

		  isSourcesContent() {
		    if (typeof this.mapOpts.sourcesContent !== 'undefined') {
		      return this.mapOpts.sourcesContent
		    }
		    if (this.previous().length) {
		      return this.previous().some(i => i.withContent())
		    }
		    return true
		  }

		  outputFile() {
		    if (this.opts.to) {
		      return this.path(this.opts.to)
		    } else if (this.opts.from) {
		      return this.path(this.opts.from)
		    } else {
		      return 'to.css'
		    }
		  }

		  path(file) {
		    if (this.mapOpts.absolute) return file
		    if (file.charCodeAt(0) === 60 /* `<` */) return file
		    if (/^\w+:\/\//.test(file)) return file
		    let cached = this.memoizedPaths.get(file);
		    if (cached) return cached

		    let from = this.opts.to ? dirname(this.opts.to) : '.';

		    if (typeof this.mapOpts.annotation === 'string') {
		      from = dirname(resolve(from, this.mapOpts.annotation));
		    }

		    let path = relative(from, file);
		    this.memoizedPaths.set(file, path);

		    return path
		  }

		  previous() {
		    if (!this.previousMaps) {
		      this.previousMaps = [];
		      if (this.root) {
		        this.root.walk(node => {
		          if (node.source && node.source.input.map) {
		            let map = node.source.input.map;
		            if (!this.previousMaps.includes(map)) {
		              this.previousMaps.push(map);
		            }
		          }
		        });
		      } else {
		        let input = new Input(this.originalCSS, this.opts);
		        if (input.map) this.previousMaps.push(input.map);
		      }
		    }

		    return this.previousMaps
		  }

		  setSourcesContent() {
		    let already = {};
		    if (this.root) {
		      this.root.walk(node => {
		        if (node.source) {
		          let from = node.source.input.from;
		          if (from && !already[from]) {
		            already[from] = true;
		            let fromUrl = this.usesFileUrls
		              ? this.toFileUrl(from)
		              : this.toUrl(this.path(from));
		            this.map.setSourceContent(fromUrl, node.source.input.css);
		          }
		        }
		      });
		    } else if (this.css) {
		      let from = this.opts.from
		        ? this.toUrl(this.path(this.opts.from))
		        : '<no source>';
		      this.map.setSourceContent(from, this.css);
		    }
		  }

		  sourcePath(node) {
		    if (this.mapOpts.from) {
		      return this.toUrl(this.mapOpts.from)
		    } else if (this.usesFileUrls) {
		      return this.toFileUrl(node.source.input.from)
		    } else {
		      return this.toUrl(this.path(node.source.input.from))
		    }
		  }

		  toBase64(str) {
		    if (Buffer) {
		      return Buffer.from(str).toString('base64')
		    } else {
		      return window.btoa(unescape(encodeURIComponent(str)))
		    }
		  }

		  toFileUrl(path) {
		    let cached = this.memoizedFileURLs.get(path);
		    if (cached) return cached

		    if (pathToFileURL) {
		      let fileURL = pathToFileURL(path).toString();
		      this.memoizedFileURLs.set(path, fileURL);

		      return fileURL
		    } else {
		      throw new Error(
		        '`map.absolute` option is not available in this PostCSS build'
		      )
		    }
		  }

		  toUrl(path) {
		    let cached = this.memoizedURLs.get(path);
		    if (cached) return cached

		    if (sep === '\\') {
		      path = path.replace(/\\/g, '/');
		    }

		    let url = encodeURI(path).replace(/[#?]/g, encodeURIComponent);
		    this.memoizedURLs.set(path, url);

		    return url
		  }
		}

		mapGenerator = MapGenerator;
		return mapGenerator;
	}

	var tokenize;
	var hasRequiredTokenize;

	function requireTokenize () {
		if (hasRequiredTokenize) return tokenize;
		hasRequiredTokenize = 1;

		const SINGLE_QUOTE = "'".charCodeAt(0);
		const DOUBLE_QUOTE = '"'.charCodeAt(0);
		const BACKSLASH = '\\'.charCodeAt(0);
		const SLASH = '/'.charCodeAt(0);
		const NEWLINE = '\n'.charCodeAt(0);
		const SPACE = ' '.charCodeAt(0);
		const FEED = '\f'.charCodeAt(0);
		const TAB = '\t'.charCodeAt(0);
		const CR = '\r'.charCodeAt(0);
		const OPEN_SQUARE = '['.charCodeAt(0);
		const CLOSE_SQUARE = ']'.charCodeAt(0);
		const OPEN_PARENTHESES = '('.charCodeAt(0);
		const CLOSE_PARENTHESES = ')'.charCodeAt(0);
		const OPEN_CURLY = '{'.charCodeAt(0);
		const CLOSE_CURLY = '}'.charCodeAt(0);
		const SEMICOLON = ';'.charCodeAt(0);
		const ASTERISK = '*'.charCodeAt(0);
		const COLON = ':'.charCodeAt(0);
		const AT = '@'.charCodeAt(0);

		const RE_AT_END = /[\t\n\f\r "#'()/;[\\\]{}]/g;
		const RE_WORD_END = /[\t\n\f\r !"#'():;@[\\\]{}]|\/(?=\*)/g;
		const RE_BAD_BRACKET = /.[\r\n"'(/\\]/;
		const RE_HEX_ESCAPE = /[\da-f]/i;

		tokenize = function tokenizer(input, options = {}) {
		  let css = input.css.valueOf();
		  let ignore = options.ignoreErrors;

		  let code, content, escape, next, quote;
		  let currentToken, escaped, escapePos, n, prev;

		  let length = css.length;
		  let pos = 0;
		  let buffer = [];
		  let returned = [];
		  let lastBadParen = -1;

		  function position() {
		    return pos
		  }

		  function unclosed(what) {
		    throw input.error('Unclosed ' + what, pos)
		  }

		  function endOfFile() {
		    return returned.length === 0 && pos >= length
		  }

		  function nextToken(opts) {
		    if (returned.length) return returned.pop()
		    if (pos >= length) return

		    let ignoreUnclosed = opts ? opts.ignoreUnclosed : false;

		    code = css.charCodeAt(pos);

		    switch (code) {
		      case NEWLINE:
		      case SPACE:
		      case TAB:
		      case CR:
		      case FEED: {
		        next = pos;
		        do {
		          next += 1;
		          code = css.charCodeAt(next);
		        } while (
		          code === SPACE ||
		          code === NEWLINE ||
		          code === TAB ||
		          code === CR ||
		          code === FEED
		        )

		        currentToken = ['space', css.slice(pos, next)];
		        pos = next - 1;
		        break
		      }

		      case OPEN_SQUARE:
		      case CLOSE_SQUARE:
		      case OPEN_CURLY:
		      case CLOSE_CURLY:
		      case COLON:
		      case SEMICOLON:
		      case CLOSE_PARENTHESES: {
		        let controlChar = String.fromCharCode(code);
		        currentToken = [controlChar, controlChar, pos];
		        break
		      }

		      case OPEN_PARENTHESES: {
		        prev = buffer.length ? buffer.pop()[1] : '';
		        n = css.charCodeAt(pos + 1);
		        if (
		          prev === 'url' &&
		          n !== SINGLE_QUOTE &&
		          n !== DOUBLE_QUOTE &&
		          n !== SPACE &&
		          n !== NEWLINE &&
		          n !== TAB &&
		          n !== FEED &&
		          n !== CR
		        ) {
		          next = pos;
		          do {
		            escaped = false;
		            next = css.indexOf(')', next + 1);
		            if (next === -1) {
		              if (ignore || ignoreUnclosed) {
		                next = pos;
		                break
		              } else {
		                unclosed('bracket');
		              }
		            }
		            escapePos = next;
		            while (css.charCodeAt(escapePos - 1) === BACKSLASH) {
		              escapePos -= 1;
		              escaped = !escaped;
		            }
		          } while (escaped)

		          currentToken = ['brackets', css.slice(pos, next + 1), pos, next];

		          pos = next;
		        } else if (pos <= lastBadParen) {
		          currentToken = ['(', '(', pos];
		        } else {
		          next = css.indexOf(')', pos + 1);
		          content = css.slice(pos, next + 1);

		          if (next === -1 || RE_BAD_BRACKET.test(content)) {
		            lastBadParen = next === -1 ? length : next;
		            currentToken = ['(', '(', pos];
		          } else {
		            currentToken = ['brackets', content, pos, next];
		            pos = next;
		          }
		        }

		        break
		      }

		      case SINGLE_QUOTE:
		      case DOUBLE_QUOTE: {
		        quote = code === SINGLE_QUOTE ? "'" : '"';
		        next = pos;
		        do {
		          escaped = false;
		          next = css.indexOf(quote, next + 1);
		          if (next === -1) {
		            if (ignore || ignoreUnclosed) {
		              next = pos + 1;
		              break
		            } else {
		              unclosed('string');
		            }
		          }
		          escapePos = next;
		          while (css.charCodeAt(escapePos - 1) === BACKSLASH) {
		            escapePos -= 1;
		            escaped = !escaped;
		          }
		        } while (escaped)

		        currentToken = ['string', css.slice(pos, next + 1), pos, next];
		        pos = next;
		        break
		      }

		      case AT: {
		        RE_AT_END.lastIndex = pos + 1;
		        RE_AT_END.test(css);
		        if (RE_AT_END.lastIndex === 0) {
		          next = css.length - 1;
		        } else {
		          next = RE_AT_END.lastIndex - 2;
		        }

		        currentToken = ['at-word', css.slice(pos, next + 1), pos, next];

		        pos = next;
		        break
		      }

		      case BACKSLASH: {
		        next = pos;
		        escape = true;
		        while (css.charCodeAt(next + 1) === BACKSLASH) {
		          next += 1;
		          escape = !escape;
		        }
		        code = css.charCodeAt(next + 1);
		        if (
		          escape &&
		          code !== SLASH &&
		          code !== SPACE &&
		          code !== NEWLINE &&
		          code !== TAB &&
		          code !== CR &&
		          code !== FEED
		        ) {
		          next += 1;
		          if (RE_HEX_ESCAPE.test(css.charAt(next))) {
		            while (RE_HEX_ESCAPE.test(css.charAt(next + 1))) {
		              next += 1;
		            }
		            if (css.charCodeAt(next + 1) === SPACE) {
		              next += 1;
		            }
		          }
		        }

		        currentToken = ['word', css.slice(pos, next + 1), pos, next];

		        pos = next;
		        break
		      }

		      default: {
		        if (code === SLASH && css.charCodeAt(pos + 1) === ASTERISK) {
		          next = css.indexOf('*/', pos + 2) + 1;
		          if (next === 0) {
		            if (ignore || ignoreUnclosed) {
		              next = css.length;
		            } else {
		              unclosed('comment');
		            }
		          }

		          currentToken = ['comment', css.slice(pos, next + 1), pos, next];
		          pos = next;
		        } else {
		          RE_WORD_END.lastIndex = pos + 1;
		          RE_WORD_END.test(css);
		          if (RE_WORD_END.lastIndex === 0) {
		            next = css.length - 1;
		          } else {
		            next = RE_WORD_END.lastIndex - 2;
		          }

		          currentToken = ['word', css.slice(pos, next + 1), pos, next];
		          buffer.push(currentToken);
		          pos = next;
		        }

		        break
		      }
		    }

		    pos++;
		    return currentToken
		  }

		  function back(token) {
		    returned.push(token);
		  }

		  return {
		    back,
		    endOfFile,
		    nextToken,
		    position
		  }
		};
		return tokenize;
	}

	var parser;
	var hasRequiredParser;

	function requireParser () {
		if (hasRequiredParser) return parser;
		hasRequiredParser = 1;

		let AtRule = requireAtRule();
		let Comment = requireComment();
		let Declaration = requireDeclaration();
		let Root = requireRoot();
		let Rule = requireRule();
		let tokenizer = requireTokenize();

		const SAFE_COMMENT_NEIGHBOR = {
		  empty: true,
		  space: true
		};

		function findLastWithPosition(tokens) {
		  for (let i = tokens.length - 1; i >= 0; i--) {
		    let token = tokens[i];
		    let pos = token[3] || token[2];
		    if (pos) return pos
		  }
		}

		function tokensToString(tokens, from, to) {
		  let result = '';
		  for (let i = from; i < to; i++) result += tokens[i][1];
		  return result
		}

		class Parser {
		  constructor(input) {
		    this.input = input;

		    this.root = new Root();
		    this.current = this.root;
		    this.spaces = '';
		    this.semicolon = false;

		    this.createTokenizer();
		    this.root.source = { input, start: { column: 1, line: 1, offset: 0 } };
		  }

		  atrule(token) {
		    let node = new AtRule();
		    node.name = token[1].slice(1);
		    if (node.name === '') {
		      this.unnamedAtrule(node, token);
		    }
		    this.init(node, token[2]);

		    let type;
		    let prev;
		    let shift;
		    let last = false;
		    let open = false;
		    let params = [];
		    let brackets = [];

		    while (!this.tokenizer.endOfFile()) {
		      token = this.tokenizer.nextToken();
		      type = token[0];

		      if (type === '(' || type === '[') {
		        brackets.push(type === '(' ? ')' : ']');
		      } else if (type === '{' && brackets.length > 0) {
		        brackets.push('}');
		      } else if (type === brackets[brackets.length - 1]) {
		        brackets.pop();
		      }

		      if (brackets.length === 0) {
		        if (type === ';') {
		          node.source.end = this.getPosition(token[2]);
		          node.source.end.offset++;
		          this.semicolon = true;
		          break
		        } else if (type === '{') {
		          open = true;
		          break
		        } else if (type === '}') {
		          if (params.length > 0) {
		            shift = params.length - 1;
		            prev = params[shift];
		            while (prev && prev[0] === 'space') {
		              prev = params[--shift];
		            }
		            if (prev) {
		              node.source.end = this.getPosition(prev[3] || prev[2]);
		              node.source.end.offset++;
		            }
		          }
		          this.end(token);
		          break
		        } else {
		          params.push(token);
		        }
		      } else {
		        params.push(token);
		      }

		      if (this.tokenizer.endOfFile()) {
		        last = true;
		        break
		      }
		    }

		    node.raws.between = this.spacesAndCommentsFromEnd(params);
		    if (params.length) {
		      node.raws.afterName = this.spacesAndCommentsFromStart(params);
		      this.raw(node, 'params', params);
		      if (last) {
		        token = params[params.length - 1];
		        node.source.end = this.getPosition(token[3] || token[2]);
		        node.source.end.offset++;
		        this.spaces = node.raws.between;
		        node.raws.between = '';
		      }
		    } else {
		      node.raws.afterName = '';
		      node.params = '';
		    }

		    if (open) {
		      node.nodes = [];
		      this.current = node;
		    }
		  }

		  checkMissedSemicolon(tokens) {
		    let colon = this.colon(tokens);
		    if (colon === false) return

		    let founded = 0;
		    let token;
		    for (let j = colon - 1; j >= 0; j--) {
		      token = tokens[j];
		      if (token[0] !== 'space') {
		        founded += 1;
		        if (founded === 2) break
		      }
		    }
		    // If the token is a word, e.g. `!important`, `red` or any other valid
		    // property's value. Then we need to return the colon after that word
		    // token. [3] is the "end" colon of that word. And because we need it
		    // after that one we do +1 to get the next one.
		    throw this.input.error(
		      'Missed semicolon',
		      token[0] === 'word' ? token[3] + 1 : token[2]
		    )
		  }

		  colon(tokens) {
		    let brackets = 0;
		    let prev, token, type;
		    for (let [i, element] of tokens.entries()) {
		      token = element;
		      type = token[0];

		      if (type === '(') {
		        brackets += 1;
		      }
		      if (type === ')') {
		        brackets -= 1;
		      }
		      if (brackets === 0 && type === ':') {
		        if (!prev) {
		          this.doubleColon(token);
		        } else if (prev[0] === 'word' && prev[1] === 'progid') {
		          continue
		        } else {
		          return i
		        }
		      }

		      prev = token;
		    }
		    return false
		  }

		  comment(token) {
		    let node = new Comment();
		    this.init(node, token[2]);
		    node.source.end = this.getPosition(token[3] || token[2]);
		    node.source.end.offset++;

		    let text = token[1].slice(2, -2);
		    if (!text.trim()) {
		      node.text = '';
		      node.raws.left = text;
		      node.raws.right = '';
		    } else {
		      let match = text.match(/^(\s*)([^]*\S)(\s*)$/);
		      node.text = match[2];
		      node.raws.left = match[1];
		      node.raws.right = match[3];
		    }
		  }

		  createTokenizer() {
		    this.tokenizer = tokenizer(this.input);
		  }

		  decl(tokens, customProperty) {
		    let node = new Declaration();
		    this.init(node, tokens[0][2]);

		    let last = tokens[tokens.length - 1];
		    if (last[0] === ';') {
		      this.semicolon = true;
		      tokens.pop();
		    }

		    node.source.end = this.getPosition(
		      last[3] || last[2] || findLastWithPosition(tokens)
		    );
		    node.source.end.offset++;

		    let start = 0;
		    while (tokens[start][0] !== 'word') {
		      if (start === tokens.length - 1) this.unknownWord([tokens[start]]);
		      start++;
		    }
		    node.raws.before += tokensToString(tokens, 0, start);
		    node.source.start = this.getPosition(tokens[start][2]);

		    let propStart = start;
		    while (start < tokens.length) {
		      let type = tokens[start][0];
		      if (type === ':' || type === 'space' || type === 'comment') {
		        break
		      }
		      start++;
		    }
		    node.prop = tokensToString(tokens, propStart, start);

		    let betweenStart = start;
		    let token;
		    while (start < tokens.length) {
		      token = tokens[start];
		      start++;
		      if (token[0] === ':') break
		      if (token[0] === 'word' && /\w/.test(token[1])) {
		        this.unknownWord([token]);
		      }
		    }
		    node.raws.between = tokensToString(tokens, betweenStart, start);

		    if (node.prop[0] === '_' || node.prop[0] === '*') {
		      node.raws.before += node.prop[0];
		      node.prop = node.prop.slice(1);
		    }

		    let firstSpacesStart = start;
		    while (start < tokens.length) {
		      let next = tokens[start][0];
		      if (next !== 'space' && next !== 'comment') break
		      start++;
		    }
		    let firstSpaces = tokens.slice(firstSpacesStart, start);

		    tokens = tokens.slice(start);

		    this.precheckMissedSemicolon(tokens);

		    for (let i = tokens.length - 1; i >= 0; i--) {
		      token = tokens[i];
		      if (token[1].toLowerCase() === '!important') {
		        node.important = true;
		        let string = this.stringFrom(tokens, i);
		        string = this.spacesFromEnd(tokens) + string;
		        if (string !== ' !important') node.raws.important = string;
		        break
		      } else if (token[1].toLowerCase() === 'important') {
		        let cache = tokens.slice(0);
		        let str = '';
		        for (let j = i; j > 0; j--) {
		          let type = cache[j][0];
		          if (str.trim().startsWith('!') && type !== 'space') {
		            break
		          }
		          str = cache.pop()[1] + str;
		        }
		        if (str.trim().startsWith('!')) {
		          node.important = true;
		          node.raws.important = str;
		          tokens = cache;
		        }
		      }

		      if (token[0] !== 'space' && token[0] !== 'comment') {
		        break
		      }
		    }

		    let hasWord = tokens.some(i => i[0] !== 'space' && i[0] !== 'comment');

		    if (hasWord) {
		      node.raws.between += firstSpaces.map(i => i[1]).join('');
		      firstSpaces = [];
		    }
		    this.raw(node, 'value', firstSpaces.concat(tokens), customProperty);

		    if (node.value.includes(':') && !customProperty) {
		      this.checkMissedSemicolon(tokens);
		    }
		  }

		  doubleColon(token) {
		    throw this.input.error(
		      'Double colon',
		      { offset: token[2] },
		      { offset: token[2] + token[1].length }
		    )
		  }

		  emptyRule(token) {
		    let node = new Rule();
		    this.init(node, token[2]);
		    node.selector = '';
		    node.raws.between = '';
		    this.current = node;
		  }

		  end(token) {
		    if (this.current.nodes && this.current.nodes.length) {
		      this.current.raws.semicolon = this.semicolon;
		    }
		    this.semicolon = false;

		    this.current.raws.after = (this.current.raws.after || '') + this.spaces;
		    this.spaces = '';

		    if (this.current.parent) {
		      this.current.source.end = this.getPosition(token[2]);
		      this.current.source.end.offset++;
		      this.current = this.current.parent;
		    } else {
		      this.unexpectedClose(token);
		    }
		  }

		  endFile() {
		    if (this.current.parent) this.unclosedBlock();
		    if (this.current.nodes && this.current.nodes.length) {
		      this.current.raws.semicolon = this.semicolon;
		    }
		    this.current.raws.after = (this.current.raws.after || '') + this.spaces;
		    this.root.source.end = this.getPosition(this.tokenizer.position());
		  }

		  freeSemicolon(token) {
		    this.spaces += token[1];
		    if (this.current.nodes) {
		      let prev = this.current.nodes[this.current.nodes.length - 1];
		      if (prev && prev.type === 'rule' && !prev.raws.ownSemicolon) {
		        prev.raws.ownSemicolon = this.spaces;
		        this.spaces = '';
		        // `ownSemicolon` also holds the spaces before the semicolon, but
		        // the position above is the semicolon itself, so the node ends
		        // right after it.
		        prev.source.end = this.getPosition(token[2]);
		        prev.source.end.offset++;
		      }
		    }
		  }

		  // Helpers

		  getPosition(offset) {
		    let pos = this.input.fromOffset(offset);
		    return {
		      column: pos.col,
		      line: pos.line,
		      offset
		    }
		  }

		  init(node, offset) {
		    this.current.push(node);
		    node.source = {
		      input: this.input,
		      start: this.getPosition(offset)
		    };
		    node.raws.before = this.spaces;
		    this.spaces = '';
		    if (node.type !== 'comment') this.semicolon = false;
		  }

		  other(start) {
		    let end = false;
		    let type = null;
		    let colon = false;
		    let bracket = null;
		    let brackets = [];
		    let customProperty = start[1].startsWith('--');

		    let tokens = [];
		    let token = start;
		    while (token) {
		      type = token[0];
		      tokens.push(token);

		      if (type === '(' || type === '[') {
		        if (!bracket) bracket = token;
		        brackets.push(type === '(' ? ')' : ']');
		      } else if (customProperty && colon && type === '{') {
		        if (!bracket) bracket = token;
		        brackets.push('}');
		      } else if (brackets.length === 0) {
		        if (type === ';') {
		          if (colon) {
		            this.decl(tokens, customProperty);
		            return
		          } else {
		            break
		          }
		        } else if (type === '{') {
		          this.rule(tokens);
		          return
		        } else if (type === '}') {
		          this.tokenizer.back(tokens.pop());
		          end = true;
		          break
		        } else if (type === ':') {
		          colon = true;
		        }
		      } else if (type === brackets[brackets.length - 1]) {
		        brackets.pop();
		        if (brackets.length === 0) bracket = null;
		      }

		      token = this.tokenizer.nextToken();
		    }

		    if (this.tokenizer.endOfFile()) end = true;
		    if (brackets.length > 0) this.unclosedBracket(bracket);

		    if (end && colon) {
		      if (!customProperty) {
		        while (tokens.length) {
		          token = tokens[tokens.length - 1][0];
		          if (token !== 'space' && token !== 'comment') break
		          this.tokenizer.back(tokens.pop());
		        }
		      }
		      this.decl(tokens, customProperty);
		    } else {
		      this.unknownWord(tokens);
		    }
		  }

		  parse() {
		    let token;
		    while (!this.tokenizer.endOfFile()) {
		      token = this.tokenizer.nextToken();

		      switch (token[0]) {
		        case 'space':
		          this.spaces += token[1];
		          break

		        case ';':
		          this.freeSemicolon(token);
		          break

		        case '}':
		          this.end(token);
		          break

		        case 'comment':
		          this.comment(token);
		          break

		        case 'at-word':
		          this.atrule(token);
		          break

		        case '{':
		          this.emptyRule(token);
		          break

		        default:
		          this.other(token);
		          break
		      }
		    }
		    this.endFile();
		  }

		  precheckMissedSemicolon(/* tokens */) {
		    // Hook for Safe Parser
		  }

		  raw(node, prop, tokens, customProperty) {
		    let token, type;
		    let length = tokens.length;
		    let value = '';
		    let clean = true;
		    let next, prev;

		    for (let i = 0; i < length; i += 1) {
		      token = tokens[i];
		      type = token[0];
		      if (type === 'space' && i === length - 1 && !customProperty) {
		        clean = false;
		      } else if (type === 'comment') {
		        prev = tokens[i - 1] ? tokens[i - 1][0] : 'empty';
		        next = tokens[i + 1] ? tokens[i + 1][0] : 'empty';
		        if (!SAFE_COMMENT_NEIGHBOR[prev] && !SAFE_COMMENT_NEIGHBOR[next]) {
		          if (value.slice(-1) === ',') {
		            clean = false;
		          } else {
		            value += token[1];
		          }
		        } else {
		          clean = false;
		        }
		      } else {
		        value += token[1];
		      }
		    }
		    if (!clean) {
		      let raw = tokens.reduce((all, i) => all + i[1], '');
		      node.raws[prop] = { raw, value };
		    }
		    node[prop] = value;
		  }

		  rule(tokens) {
		    tokens.pop();

		    let node = new Rule();
		    this.init(node, tokens[0][2]);

		    node.raws.between = this.spacesAndCommentsFromEnd(tokens);
		    this.raw(node, 'selector', tokens);
		    this.current = node;
		  }

		  spacesAndCommentsFromEnd(tokens) {
		    let lastTokenType;
		    let spaces = '';
		    while (tokens.length) {
		      lastTokenType = tokens[tokens.length - 1][0];
		      if (lastTokenType !== 'space' && lastTokenType !== 'comment') break
		      spaces = tokens.pop()[1] + spaces;
		    }
		    return spaces
		  }

		  // Errors

		  spacesAndCommentsFromStart(tokens) {
		    let next;
		    let spaces = '';
		    while (tokens.length) {
		      next = tokens[0][0];
		      if (next !== 'space' && next !== 'comment') break
		      spaces += tokens.shift()[1];
		    }
		    return spaces
		  }

		  spacesFromEnd(tokens) {
		    let lastTokenType;
		    let spaces = '';
		    while (tokens.length) {
		      lastTokenType = tokens[tokens.length - 1][0];
		      if (lastTokenType !== 'space') break
		      spaces = tokens.pop()[1] + spaces;
		    }
		    return spaces
		  }

		  stringFrom(tokens, from) {
		    let result = '';
		    for (let i = from; i < tokens.length; i++) {
		      result += tokens[i][1];
		    }
		    tokens.splice(from, tokens.length - from);
		    return result
		  }

		  unclosedBlock() {
		    let pos = this.current.source.start;
		    throw this.input.error('Unclosed block', pos.line, pos.column)
		  }

		  unclosedBracket(bracket) {
		    throw this.input.error(
		      'Unclosed bracket',
		      { offset: bracket[2] },
		      { offset: bracket[2] + 1 }
		    )
		  }

		  unexpectedClose(token) {
		    throw this.input.error(
		      'Unexpected }',
		      { offset: token[2] },
		      { offset: token[2] + 1 }
		    )
		  }

		  unknownWord(tokens) {
		    throw this.input.error(
		      'Unknown word ' + tokens[0][1],
		      { offset: tokens[0][2] },
		      { offset: tokens[0][2] + tokens[0][1].length }
		    )
		  }

		  unnamedAtrule(node, token) {
		    throw this.input.error(
		      'At-rule without name',
		      { offset: token[2] },
		      { offset: token[2] + token[1].length }
		    )
		  }
		}

		parser = Parser;
		return parser;
	}

	var parse_1;
	var hasRequiredParse;

	function requireParse () {
		if (hasRequiredParse) return parse_1;
		hasRequiredParse = 1;

		let Container = requireContainer();
		let Input = requireInput();
		let Parser = requireParser();

		function parse(css, opts) {
		  let input = new Input(css, opts);
		  let parser = new Parser(input);
		  try {
		    parser.parse();
		  } catch (e) {
		    if (browser$1.env.NODE_ENV !== 'production') {
		      if (e.name === 'CssSyntaxError' && opts && opts.from) {
		        if (/\.scss$/i.test(opts.from)) {
		          e.message +=
		            '\nYou tried to parse SCSS with ' +
		            'the standard CSS parser; ' +
		            'try again with the postcss-scss parser';
		        } else if (/\.sass/i.test(opts.from)) {
		          e.message +=
		            '\nYou tried to parse Sass with ' +
		            'the standard CSS parser; ' +
		            'try again with the postcss-sass parser';
		        } else if (/\.less$/i.test(opts.from)) {
		          e.message +=
		            '\nYou tried to parse Less with ' +
		            'the standard CSS parser; ' +
		            'try again with the postcss-less parser';
		        }
		      }
		    }
		    throw e
		  }

		  return parser.root
		}

		parse_1 = parse;
		parse.default = parse;

		Container.registerParse(parse);
		return parse_1;
	}

	var warning;
	var hasRequiredWarning;

	function requireWarning () {
		if (hasRequiredWarning) return warning;
		hasRequiredWarning = 1;

		let Container = requireContainer();
		let { my } = requireSymbols();

		class Warning {
		  constructor(text, opts = {}) {
		    this.type = 'warning';
		    this.text = text;

		    if (opts.node && opts.node.source) {
		      if (!opts.node[my]) {
		        // The node comes from another PostCSS copy in node_modules, so it does
		        // not have this copy’s methods. Container#normalize() rebuilds such
		        // nodes on insert, but a node passed straight to Result#warn() never
		        // goes through it.
		        Container.rebuild(opts.node);
		      }
		      let range = opts.node.rangeBy(opts);
		      this.line = range.start.line;
		      this.column = range.start.column;
		      this.endLine = range.end.line;
		      this.endColumn = range.end.column;
		    }

		    for (let opt in opts) this[opt] = opts[opt];
		  }

		  toString() {
		    if (this.node) {
		      return this.node.error(this.text, {
		        index: this.index,
		        plugin: this.plugin,
		        word: this.word
		      }).message
		    }

		    if (this.plugin) {
		      return this.plugin + ': ' + this.text
		    }

		    return this.text
		  }
		}

		warning = Warning;
		Warning.default = Warning;
		return warning;
	}

	var result;
	var hasRequiredResult;

	function requireResult () {
		if (hasRequiredResult) return result;
		hasRequiredResult = 1;

		let Warning = requireWarning();

		class Result {
		  get content() {
		    return this.css
		  }

		  constructor(processor, root, opts) {
		    this.processor = processor;
		    this.messages = [];
		    this.root = root;
		    this.opts = opts;
		    this.css = '';
		    this.map = undefined;
		  }

		  toString() {
		    return this.css
		  }

		  warn(text, opts = {}) {
		    if (!opts.plugin) {
		      if (this.lastPlugin && this.lastPlugin.postcssPlugin) {
		        opts.plugin = this.lastPlugin.postcssPlugin;
		      }
		    }

		    let warning = new Warning(text, opts);
		    this.messages.push(warning);

		    return warning
		  }

		  warnings() {
		    return this.messages.filter(i => i.type === 'warning')
		  }
		}

		result = Result;
		Result.default = Result;
		return result;
	}

	/* eslint-disable no-console */

	var warnOnce;
	var hasRequiredWarnOnce;

	function requireWarnOnce () {
		if (hasRequiredWarnOnce) return warnOnce;
		hasRequiredWarnOnce = 1;

		let printed = {};

		warnOnce = function warnOnce(message) {
		  if (printed[message]) return
		  printed[message] = true;

		  if (typeof console !== 'undefined' && console.warn) {
		    console.warn(message);
		  }
		};
		return warnOnce;
	}

	var lazyResult;
	var hasRequiredLazyResult;

	function requireLazyResult () {
		if (hasRequiredLazyResult) return lazyResult;
		hasRequiredLazyResult = 1;

		let Container = requireContainer();
		let Document = requireDocument();
		let MapGenerator = requireMapGenerator();
		let parse = requireParse();
		let Result = requireResult();
		let Root = requireRoot();
		let stringify = requireStringify();
		let { isClean, my } = requireSymbols();
		let warnOnce = requireWarnOnce();

		const TYPE_TO_CLASS_NAME = {
		  atrule: 'AtRule',
		  comment: 'Comment',
		  decl: 'Declaration',
		  document: 'Document',
		  root: 'Root',
		  rule: 'Rule'
		};

		const PLUGIN_PROPS = {
		  AtRule: true,
		  AtRuleExit: true,
		  Comment: true,
		  CommentExit: true,
		  Declaration: true,
		  DeclarationExit: true,
		  Document: true,
		  DocumentExit: true,
		  Once: true,
		  OnceExit: true,
		  postcssPlugin: true,
		  prepare: true,
		  Root: true,
		  RootExit: true,
		  Rule: true,
		  RuleExit: true
		};

		const NOT_VISITORS = {
		  Once: true,
		  postcssPlugin: true,
		  prepare: true
		};

		const CHILDREN = 0;

		function isPromise(obj) {
		  return typeof obj === 'object' && typeof obj.then === 'function'
		}

		function getEvents(node) {
		  let key = false;
		  let type = TYPE_TO_CLASS_NAME[node.type];
		  if (node.type === 'decl') {
		    key = node.prop.toLowerCase();
		  } else if (node.type === 'atrule') {
		    key = node.name.toLowerCase();
		  }

		  if (key && node.append) {
		    return [
		      type,
		      type + '-' + key,
		      CHILDREN,
		      type + 'Exit',
		      type + 'Exit-' + key
		    ]
		  } else if (key) {
		    return [type, type + '-' + key, type + 'Exit', type + 'Exit-' + key]
		  } else if (node.append) {
		    return [type, CHILDREN, type + 'Exit']
		  } else {
		    return [type, type + 'Exit']
		  }
		}

		function toStack(node) {
		  let events;
		  if (node.type === 'document') {
		    events = ['Document', CHILDREN, 'DocumentExit'];
		  } else if (node.type === 'root') {
		    events = ['Root', CHILDREN, 'RootExit'];
		  } else {
		    events = getEvents(node);
		  }

		  return {
		    eventIndex: 0,
		    events,
		    iterator: 0,
		    node,
		    visitorIndex: 0,
		    visitors: []
		  }
		}

		function cleanMarks(node) {
		  let stack = [node];
		  while (stack.length > 0) {
		    let next = stack.pop();
		    next[isClean] = false;
		    if (next.nodes) {
		      for (let i of next.nodes) stack.push(i);
		    }
		  }
		  return node
		}

		let postcss = {};

		class LazyResult {
		  get content() {
		    return this.stringify().content
		  }

		  get css() {
		    return this.stringify().css
		  }

		  get map() {
		    return this.stringify().map
		  }

		  get messages() {
		    return this.sync().messages
		  }

		  get opts() {
		    return this.result.opts
		  }

		  get processor() {
		    return this.result.processor
		  }

		  get root() {
		    return this.sync().root
		  }

		  get [Symbol.toStringTag]() {
		    return 'LazyResult'
		  }

		  constructor(processor, css, opts) {
		    this.stringified = false;
		    this.processed = false;

		    let root;
		    if (
		      typeof css === 'object' &&
		      css !== null &&
		      (css.type === 'root' || css.type === 'document')
		    ) {
		      root = cleanMarks(css);
		    } else if (css instanceof LazyResult || css instanceof Result) {
		      root = cleanMarks(css.root);
		      if (css.map) {
		        if (typeof opts.map === 'undefined') opts.map = {};
		        if (!opts.map.inline) opts.map.inline = false;
		        opts.map.prev = css.map;
		      }
		    } else {
		      let parser = parse;
		      if (opts.syntax) parser = opts.syntax.parse;
		      if (opts.parser) parser = opts.parser;
		      if (parser.parse) parser = parser.parse;

		      try {
		        root = parser(css, opts);
		      } catch (error) {
		        this.processed = true;
		        this.error = error;
		      }

		      if (root && !root[my]) {
		        /* c8 ignore next 2 */
		        Container.rebuild(root);
		      }
		    }

		    this.result = new Result(processor, root, opts);
		    this.helpers = { ...postcss, postcss, result: this.result };
		    this.plugins = this.processor.plugins.map(plugin => {
		      if (typeof plugin === 'object' && plugin.prepare) {
		        return { ...plugin, ...plugin.prepare(this.result) }
		      } else {
		        return plugin
		      }
		    });
		  }

		  async() {
		    if (this.error) return Promise.reject(this.error)
		    if (this.processed) return Promise.resolve(this.result)
		    if (!this.processing) {
		      this.processing = this.runAsync();
		    }
		    return this.processing
		  }

		  catch(onRejected) {
		    return this.async().catch(onRejected)
		  }

		  finally(onFinally) {
		    return this.async().then(onFinally, onFinally)
		  }

		  getAsyncError() {
		    throw new Error('Use process(css).then(cb) to work with async plugins')
		  }

		  handleError(error, node) {
		    let plugin = this.result.lastPlugin;
		    try {
		      if (node) node.addToError(error);
		      this.error = error;
		      if (error.name === 'CssSyntaxError' && !error.plugin) {
		        error.plugin = plugin.postcssPlugin;
		        error.setMessage();
		      } else if (plugin.postcssVersion) {
		        if (browser$1.env.NODE_ENV !== 'production') {
		          let pluginName = plugin.postcssPlugin;
		          let pluginVer = plugin.postcssVersion;
		          let runtimeVer = this.result.processor.version;
		          let a = pluginVer.split('.');
		          let b = runtimeVer.split('.');

		          if (a[0] !== b[0] || parseInt(a[1]) > parseInt(b[1])) {
		            // eslint-disable-next-line no-console
		            console.error(
		              'Unknown error from PostCSS plugin. Your current PostCSS ' +
		                'version is ' +
		                runtimeVer +
		                ', but ' +
		                pluginName +
		                ' uses ' +
		                pluginVer +
		                '. Perhaps this is the source of the error below.'
		            );
		          }
		        }
		      }
		    } catch (err) {
		      /* c8 ignore next 3 */
		      // eslint-disable-next-line no-console
		      if (console && console.error) console.error(err);
		    }
		    return error
		  }

		  prepareVisitors() {
		    this.listeners = {};
		    let add = (plugin, type, cb) => {
		      if (!this.listeners[type]) this.listeners[type] = [];
		      this.listeners[type].push([plugin, cb]);
		    };
		    for (let plugin of this.plugins) {
		      if (typeof plugin === 'object') {
		        for (let event in plugin) {
		          if (!PLUGIN_PROPS[event] && /^[A-Z]/.test(event)) {
		            throw new Error(
		              `Unknown event ${event} in ${plugin.postcssPlugin}. ` +
		                `Try to update PostCSS (${this.processor.version} now).`
		            )
		          }
		          if (!NOT_VISITORS[event]) {
		            if (typeof plugin[event] === 'object') {
		              for (let filter in plugin[event]) {
		                if (filter === '*') {
		                  add(plugin, event, plugin[event][filter]);
		                } else {
		                  add(
		                    plugin,
		                    event + '-' + filter.toLowerCase(),
		                    plugin[event][filter]
		                  );
		                }
		              }
		            } else if (typeof plugin[event] === 'function') {
		              add(plugin, event, plugin[event]);
		            }
		          }
		        }
		      }
		    }
		    this.hasListener = Object.keys(this.listeners).length > 0;
		  }

		  async runAsync() {
		    this.plugin = 0;
		    for (let i = 0; i < this.plugins.length; i++) {
		      let plugin = this.plugins[i];
		      let promise = this.runOnRoot(plugin);
		      if (isPromise(promise)) {
		        try {
		          await promise;
		        } catch (error) {
		          throw this.handleError(error)
		        }
		      }
		    }

		    this.prepareVisitors();
		    if (this.hasListener) {
		      let root = this.result.root;
		      while (!root[isClean]) {
		        root[isClean] = true;
		        let stack = [toStack(root)];
		        while (stack.length > 0) {
		          let promise = this.visitTick(stack);
		          if (isPromise(promise)) {
		            try {
		              await promise;
		            } catch (e) {
		              let node = stack[stack.length - 1].node;
		              throw this.handleError(e, node)
		            }
		          }
		        }
		      }

		      if (this.listeners.OnceExit) {
		        for (let [plugin, visitor] of this.listeners.OnceExit) {
		          this.result.lastPlugin = plugin;
		          try {
		            if (root.type === 'document') {
		              let roots = root.nodes.map(subRoot =>
		                visitor(subRoot, this.helpers)
		              );

		              await Promise.all(roots);
		            } else {
		              await visitor(root, this.helpers);
		            }
		          } catch (e) {
		            throw this.handleError(e)
		          }
		        }
		      }
		    }

		    this.processed = true;
		    return this.stringify()
		  }

		  runOnRoot(plugin) {
		    this.result.lastPlugin = plugin;
		    try {
		      if (typeof plugin === 'object' && plugin.Once) {
		        if (this.result.root.type === 'document') {
		          let roots = this.result.root.nodes.map(root =>
		            plugin.Once(root, this.helpers)
		          );

		          if (isPromise(roots[0])) {
		            return Promise.all(roots)
		          }

		          return roots
		        }

		        return plugin.Once(this.result.root, this.helpers)
		      } else if (typeof plugin === 'function') {
		        return plugin(this.result.root, this.result)
		      }
		    } catch (error) {
		      throw this.handleError(error)
		    }
		  }

		  stringify() {
		    if (this.error) throw this.error
		    if (this.stringified) return this.result
		    this.stringified = true;

		    this.sync();

		    let opts = this.result.opts;
		    let str = stringify;
		    if (opts.syntax) str = opts.syntax.stringify;
		    if (opts.stringifier) str = opts.stringifier;
		    if (str.stringify) str = str.stringify;

		    let rootSource = this.result.root.source;
		    if (
		      opts.map === undefined &&
		      !(rootSource && rootSource.input && rootSource.input.map)
		    ) {
		      let result = '';
		      str(this.result.root, i => {
		        result += i;
		      });
		      this.result.css = result;
		      return this.result
		    }

		    let map = new MapGenerator(str, this.result.root, this.result.opts);
		    let data = map.generate();
		    this.result.css = data[0];
		    this.result.map = data[1];

		    return this.result
		  }

		  sync() {
		    if (this.error) throw this.error
		    if (this.processed) return this.result
		    this.processed = true;

		    if (this.processing) {
		      throw this.getAsyncError()
		    }

		    for (let plugin of this.plugins) {
		      let promise = this.runOnRoot(plugin);
		      if (isPromise(promise)) {
		        throw this.getAsyncError()
		      }
		    }

		    this.prepareVisitors();
		    if (this.hasListener) {
		      let root = this.result.root;
		      while (!root[isClean]) {
		        root[isClean] = true;
		        this.walkSync(root);
		      }
		      if (this.listeners.OnceExit) {
		        if (root.type === 'document') {
		          for (let subRoot of root.nodes) {
		            this.visitSync(this.listeners.OnceExit, subRoot);
		          }
		        } else {
		          this.visitSync(this.listeners.OnceExit, root);
		        }
		      }
		    }

		    return this.result
		  }

		  then(onFulfilled, onRejected) {
		    if (browser$1.env.NODE_ENV !== 'production') {
		      if (!('from' in this.opts)) {
		        warnOnce(
		          'Without `from` option PostCSS could generate wrong source map ' +
		            'and will not find Browserslist config. Set it to CSS file path ' +
		            'or to `undefined` to prevent this warning.'
		        );
		      }
		    }
		    return this.async().then(onFulfilled, onRejected)
		  }

		  toString() {
		    return this.css
		  }

		  visitSync(visitors, node) {
		    for (let [plugin, visitor] of visitors) {
		      this.result.lastPlugin = plugin;
		      let promise;
		      try {
		        promise = visitor(node, this.helpers);
		      } catch (e) {
		        throw this.handleError(e, node.proxyOf)
		      }
		      if (node.type !== 'root' && node.type !== 'document' && !node.parent) {
		        return true
		      }
		      if (isPromise(promise)) {
		        throw this.getAsyncError()
		      }
		    }
		  }

		  visitTick(stack) {
		    let visit = stack[stack.length - 1];
		    let { node, visitors } = visit;

		    if (node.type !== 'root' && node.type !== 'document' && !node.parent) {
		      stack.pop();
		      return
		    }

		    if (visitors.length > 0 && visit.visitorIndex < visitors.length) {
		      let [plugin, visitor] = visitors[visit.visitorIndex];
		      visit.visitorIndex += 1;
		      if (visit.visitorIndex === visitors.length) {
		        visit.visitors = [];
		        visit.visitorIndex = 0;
		      }
		      this.result.lastPlugin = plugin;
		      try {
		        return visitor(node.toProxy(), this.helpers)
		      } catch (e) {
		        throw this.handleError(e, node)
		      }
		    }

		    if (visit.iterator !== 0) {
		      let iterator = visit.iterator;
		      // Advance past the child we just finished visiting. Like
		      // `Container#each`, the index is incremented only after a child has
		      // been fully processed, so a node inserted right after the current
		      // child is not skipped by the `existIndex < index` adjustment in
		      // `Container#insertAfter()` (which would fire exit events too early).
		      if (visit.descending) {
		        visit.descending = false;
		        node.indexes[iterator] += 1;
		      }
		      let child;
		      while ((child = node.nodes[node.indexes[iterator]])) {
		        if (!child[isClean]) {
		          child[isClean] = true;
		          visit.descending = true;
		          stack.push(toStack(child));
		          return
		        }
		        node.indexes[iterator] += 1;
		      }
		      visit.iterator = 0;
		      delete node.indexes[iterator];
		    }

		    let events = visit.events;
		    while (visit.eventIndex < events.length) {
		      let event = events[visit.eventIndex];
		      visit.eventIndex += 1;
		      if (event === CHILDREN) {
		        if (node.nodes && node.nodes.length) {
		          node[isClean] = true;
		          visit.iterator = node.getIterator();
		        }
		        return
		      } else if (this.listeners[event]) {
		        visit.visitors = this.listeners[event];
		        return
		      }
		    }
		    stack.pop();
		  }

		  walkSync(node) {
		    // An explicit stack like in async `visitTick()` to survive deeply
		    // nested trees. Unlike `visitTick()`, nodes are marked clean only
		    // on entering, so a node dirtied by its own visitors is revisited
		    // on the next pass.
		    node[isClean] = true;
		    let stack = [{ eventIndex: 0, events: getEvents(node), iterator: 0, node }];

		    while (stack.length > 0) {
		      let visit = stack[stack.length - 1];
		      let visitNode = visit.node;

		      if (visit.iterator !== 0) {
		        let iterator = visit.iterator;
		        // Advance past the child we just finished visiting. Like
		        // `Container#each`, the index is incremented only after a child has
		        // been fully processed. Incrementing before (as this loop used to)
		        // makes a node inserted right after the current child get skipped by
		        // the `existIndex < index` adjustment in `Container#insertAfter()`,
		        // which fires exit events before those new siblings are visited.
		        if (visit.descending) {
		          visit.descending = false;
		          visitNode.indexes[iterator] += 1;
		        }
		        let child;
		        let descended = false;
		        while ((child = visitNode.nodes[visitNode.indexes[iterator]])) {
		          if (!child[isClean]) {
		            child[isClean] = true;
		            visit.descending = true;
		            stack.push({
		              eventIndex: 0,
		              events: getEvents(child),
		              iterator: 0,
		              node: child
		            });
		            descended = true;
		            break
		          }
		          visitNode.indexes[iterator] += 1;
		        }
		        if (descended) continue
		        visit.iterator = 0;
		        delete visitNode.indexes[iterator];
		      }

		      if (visit.eventIndex < visit.events.length) {
		        let event = visit.events[visit.eventIndex];
		        visit.eventIndex += 1;
		        if (event === CHILDREN) {
		          if (visitNode.nodes && visitNode.nodes.length) {
		            visit.iterator = visitNode.getIterator();
		          }
		        } else {
		          let visitors = this.listeners[event];
		          if (visitors) {
		            if (this.visitSync(visitors, visitNode.toProxy())) stack.pop();
		          }
		        }
		        continue
		      }

		      stack.pop();
		    }
		  }

		  warnings() {
		    return this.sync().warnings()
		  }
		}

		LazyResult.registerPostcss = dependant => {
		  postcss = dependant;
		};

		lazyResult = LazyResult;
		LazyResult.default = LazyResult;

		Root.registerLazyResult(LazyResult);
		Document.registerLazyResult(LazyResult);
		return lazyResult;
	}

	var noWorkResult;
	var hasRequiredNoWorkResult;

	function requireNoWorkResult () {
		if (hasRequiredNoWorkResult) return noWorkResult;
		hasRequiredNoWorkResult = 1;

		let MapGenerator = requireMapGenerator();
		let parse = requireParse();
		let Result = requireResult();
		let stringify = requireStringify();
		let warnOnce = requireWarnOnce();

		class NoWorkResult {
		  get content() {
		    return this.result.css
		  }

		  get css() {
		    return this.result.css
		  }

		  get map() {
		    return this.result.map
		  }

		  get messages() {
		    return []
		  }

		  get opts() {
		    return this.result.opts
		  }

		  get processor() {
		    return this.result.processor
		  }

		  get root() {
		    if (this._root) {
		      return this._root
		    }

		    let root;
		    let parser = parse;

		    try {
		      root = parser(this._css, this._opts);
		    } catch (error) {
		      this.error = error;
		    }

		    if (this.error) {
		      throw this.error
		    } else {
		      this._root = root;
		      return root
		    }
		  }

		  get [Symbol.toStringTag]() {
		    return 'NoWorkResult'
		  }

		  constructor(processor, css, opts) {
		    css = css.toString();
		    this.stringified = false;

		    this._processor = processor;
		    this._css = css;
		    this._opts = opts;
		    this._map = undefined;

		    let str = stringify;
		    this.result = new Result(this._processor, undefined, this._opts);
		    this.result.css = css;

		    let self = this;
		    Object.defineProperty(this.result, 'root', {
		      get() {
		        return self.root
		      }
		    });

		    let map = new MapGenerator(str, undefined, this._opts, css);
		    if (map.isMap()) {
		      let [generatedCSS, generatedMap] = map.generate();
		      if (generatedCSS) {
		        this.result.css = generatedCSS;
		      }
		      if (generatedMap) {
		        this.result.map = generatedMap;
		      }
		    } else {
		      map.clearAnnotation();
		      this.result.css = map.css;
		    }
		  }

		  async() {
		    if (this.error) return Promise.reject(this.error)
		    return Promise.resolve(this.result)
		  }

		  catch(onRejected) {
		    return this.async().catch(onRejected)
		  }

		  finally(onFinally) {
		    return this.async().then(onFinally, onFinally)
		  }

		  sync() {
		    if (this.error) throw this.error
		    return this.result
		  }

		  then(onFulfilled, onRejected) {
		    if (browser$1.env.NODE_ENV !== 'production') {
		      if (!('from' in this._opts)) {
		        warnOnce(
		          'Without `from` option PostCSS could generate wrong source map ' +
		            'and will not find Browserslist config. Set it to CSS file path ' +
		            'or to `undefined` to prevent this warning.'
		        );
		      }
		    }

		    return this.async().then(onFulfilled, onRejected)
		  }

		  toString() {
		    return this._css
		  }

		  warnings() {
		    return []
		  }
		}

		noWorkResult = NoWorkResult;
		NoWorkResult.default = NoWorkResult;
		return noWorkResult;
	}

	var processor;
	var hasRequiredProcessor;

	function requireProcessor () {
		if (hasRequiredProcessor) return processor;
		hasRequiredProcessor = 1;

		let Document = requireDocument();
		let LazyResult = requireLazyResult();
		let NoWorkResult = requireNoWorkResult();
		let Root = requireRoot();

		class Processor {
		  constructor(plugins = []) {
		    this.version = '8.5.28';
		    this.plugins = this.normalize(plugins);
		  }

		  normalize(plugins) {
		    let normalized = [];
		    for (let i of plugins) {
		      if (i.postcss === true) {
		        i = i();
		      } else if (i.postcss) {
		        i = i.postcss;
		      }

		      if (typeof i === 'object' && Array.isArray(i.plugins)) {
		        normalized = normalized.concat(i.plugins);
		      } else if (typeof i === 'object' && i.postcssPlugin) {
		        normalized.push(i);
		      } else if (typeof i === 'function') {
		        normalized.push(i);
		      } else if (typeof i === 'object' && (i.parse || i.stringify)) {
		        if (browser$1.env.NODE_ENV !== 'production') {
		          throw new Error(
		            'PostCSS syntaxes cannot be used as plugins. Instead, please use ' +
		              'one of the syntax/parser/stringifier options as outlined ' +
		              'in your PostCSS runner documentation.'
		          )
		        }
		      } else {
		        throw new Error(i + ' is not a PostCSS plugin')
		      }
		    }
		    return normalized
		  }

		  process(css, opts = {}) {
		    if (
		      !this.plugins.length &&
		      !opts.parser &&
		      !opts.stringifier &&
		      !opts.syntax
		    ) {
		      return new NoWorkResult(this, css, opts)
		    } else {
		      return new LazyResult(this, css, opts)
		    }
		  }

		  use(plugin) {
		    this.plugins = this.plugins.concat(this.normalize([plugin]));
		    return this
		  }
		}

		processor = Processor;
		Processor.default = Processor;

		Root.registerProcessor(Processor);
		Document.registerProcessor(Processor);
		return processor;
	}

	var postcss_1;
	var hasRequiredPostcss;

	function requirePostcss () {
		if (hasRequiredPostcss) return postcss_1;
		hasRequiredPostcss = 1;

		let AtRule = requireAtRule();
		let Comment = requireComment();
		let Container = requireContainer();
		let CssSyntaxError = requireCssSyntaxError();
		let Declaration = requireDeclaration();
		let Document = requireDocument();
		let fromJSON = requireFromJSON();
		let Input = requireInput();
		let LazyResult = requireLazyResult();
		let list = requireList();
		let Node = requireNode();
		let parse = requireParse();
		let Processor = requireProcessor();
		let Result = requireResult();
		let Root = requireRoot();
		let Rule = requireRule();
		let stringify = requireStringify();
		let Warning = requireWarning();

		function postcss(...plugins) {
		  if (plugins.length === 1 && Array.isArray(plugins[0])) {
		    plugins = plugins[0];
		  }
		  return new Processor(plugins)
		}

		postcss.plugin = function plugin(name, initializer) {
		  let warningPrinted = false;
		  function creator(...args) {
		    // eslint-disable-next-line no-console
		    if (console && console.warn && !warningPrinted) {
		      warningPrinted = true;
		      // eslint-disable-next-line no-console
		      console.warn(
		        name +
		          ': postcss.plugin was deprecated. Migration guide:\n' +
		          'https://evilmartians.com/chronicles/postcss-8-plugin-migration'
		      );
		      if (browser$1.env.LANG && browser$1.env.LANG.startsWith('zh')) {
		        /* c8 ignore next 7 */
		        // eslint-disable-next-line no-console
		        console.warn(
		          name +
		            ': 里面 postcss.plugin 被弃用. 迁移指南:\n' +
		            'https://www.w3ctech.com/topic/2226'
		        );
		      }
		    }
		    let transformer = initializer(...args);
		    transformer.postcssPlugin = name;
		    transformer.postcssVersion = new Processor().version;
		    return transformer
		  }

		  let cache;
		  Object.defineProperty(creator, 'postcss', {
		    get() {
		      if (!cache) cache = creator();
		      return cache
		    }
		  });

		  creator.process = function (css, processOpts, pluginOpts) {
		    return postcss([creator(pluginOpts)]).process(css, processOpts)
		  };

		  return creator
		};

		postcss.stringify = stringify;
		postcss.parse = parse;
		postcss.fromJSON = fromJSON;
		postcss.list = list;

		postcss.comment = defaults => new Comment(defaults);
		postcss.atRule = defaults => new AtRule(defaults);
		postcss.decl = defaults => new Declaration(defaults);
		postcss.rule = defaults => new Rule(defaults);
		postcss.root = defaults => new Root(defaults);
		postcss.document = defaults => new Document(defaults);

		postcss.CssSyntaxError = CssSyntaxError;
		postcss.Declaration = Declaration;
		postcss.Container = Container;
		postcss.Processor = Processor;
		postcss.Document = Document;
		postcss.Comment = Comment;
		postcss.Warning = Warning;
		postcss.AtRule = AtRule;
		postcss.Result = Result;
		postcss.Input = Input;
		postcss.Rule = Rule;
		postcss.Root = Root;
		postcss.Node = Node;

		LazyResult.registerPostcss(postcss);

		postcss_1 = postcss;
		postcss.default = postcss;
		return postcss_1;
	}

	var launder = {exports: {}};

	var dayjs_min$1 = {exports: {}};

	var dayjs_min = dayjs_min$1.exports;

	var hasRequiredDayjs_min;

	function requireDayjs_min () {
		if (hasRequiredDayjs_min) return dayjs_min$1.exports;
		hasRequiredDayjs_min = 1;
		(function (module, exports) {
			!function(t,e){module.exports=e();}(dayjs_min,(function(){var t=1e3,e=6e4,n=36e5,r="millisecond",i="second",s="minute",u="hour",a="day",o="week",c="month",f="quarter",h="year",d="date",l="Invalid Date",$=/^(\d{4})[-/]?(\d{1,2})?[-/]?(\d{0,2})[Tt\s]*(\d{1,2})?:?(\d{1,2})?:?(\d{1,2})?[.:]?(\d+)?$/,y=/\[([^\]]+)]|YYYY|YY|M{1,4}|D{1,2}|d{1,4}|H{1,2}|h{1,2}|a|A|m{1,2}|s{1,2}|Z{1,2}|SSS/g,M={name:"en",weekdays:"Sunday_Monday_Tuesday_Wednesday_Thursday_Friday_Saturday".split("_"),months:"January_February_March_April_May_June_July_August_September_October_November_December".split("_"),ordinal:function(t){var e=["th","st","nd","rd"],n=t%100;return "["+t+(e[(n-20)%10]||e[n]||e[0])+"]"}},m=function(t,e,n){var r=String(t);return !r||r.length>=e?t:""+Array(e+1-r.length).join(n)+t},v={s:m,z:function(t){var e=-t.utcOffset(),n=Math.abs(e),r=Math.floor(n/60),i=n%60;return (e<=0?"+":"-")+m(r,2,"0")+":"+m(i,2,"0")},m:function t(e,n){if(e.date()<n.date())return -t(n,e);var r=12*(n.year()-e.year())+(n.month()-e.month()),i=e.clone().add(r,c),s=n-i<0,u=e.clone().add(r+(s?-1:1),c);return +(-(r+(n-i)/(s?i-u:u-i))||0)},a:function(t){return t<0?Math.ceil(t)||0:Math.floor(t)},p:function(t){return {M:c,y:h,w:o,d:a,D:d,h:u,m:s,s:i,ms:r,Q:f}[t]||String(t||"").toLowerCase().replace(/s$/,"")},u:function(t){return void 0===t}},g="en",D={};D[g]=M;var p="$isDayjsObject",S=function(t){return t instanceof _||!(!t||!t[p])},w=function t(e,n,r){var i;if(!e)return g;if("string"==typeof e){var s=e.toLowerCase();D[s]&&(i=s),n&&(D[s]=n,i=s);var u=e.split("-");if(!i&&u.length>1)return t(u[0])}else {var a=e.name;D[a]=e,i=a;}return !r&&i&&(g=i),i||!r&&g},O=function(t,e){if(S(t))return t.clone();var n="object"==typeof e?e:{};return n.date=t,n.args=arguments,new _(n)},b=v;b.l=w,b.i=S,b.w=function(t,e){return O(t,{locale:e.$L,utc:e.$u,x:e.$x,$offset:e.$offset})};var _=function(){function M(t){this.$L=w(t.locale,null,true),this.parse(t),this.$x=this.$x||t.x||{},this[p]=true;}var m=M.prototype;return m.parse=function(t){this.$d=function(t){var e=t.date,n=t.utc;if(null===e)return new Date(NaN);if(b.u(e))return new Date;if(e instanceof Date)return new Date(e);if("string"==typeof e&&!/Z$/i.test(e)){var r=e.match($);if(r){var i=r[2]-1||0,s=(r[7]||"0").substring(0,3);return n?new Date(Date.UTC(r[1],i,r[3]||1,r[4]||0,r[5]||0,r[6]||0,s)):new Date(r[1],i,r[3]||1,r[4]||0,r[5]||0,r[6]||0,s)}}return new Date(e)}(t),this.init();},m.init=function(){var t=this.$d;this.$y=t.getFullYear(),this.$M=t.getMonth(),this.$D=t.getDate(),this.$W=t.getDay(),this.$H=t.getHours(),this.$m=t.getMinutes(),this.$s=t.getSeconds(),this.$ms=t.getMilliseconds();},m.$utils=function(){return b},m.isValid=function(){return !(this.$d.toString()===l)},m.isSame=function(t,e){var n=O(t);return this.startOf(e)<=n&&n<=this.endOf(e)},m.isAfter=function(t,e){return O(t)<this.startOf(e)},m.isBefore=function(t,e){return this.endOf(e)<O(t)},m.$g=function(t,e,n){return b.u(t)?this[e]:this.set(n,t)},m.unix=function(){return Math.floor(this.valueOf()/1e3)},m.valueOf=function(){return this.$d.getTime()},m.startOf=function(t,e){var n=this,r=!!b.u(e)||e,f=b.p(t),l=function(t,e){var i=b.w(n.$u?Date.UTC(n.$y,e,t):new Date(n.$y,e,t),n);return r?i:i.endOf(a)},$=function(t,e){return b.w(n.toDate()[t].apply(n.toDate("s"),(r?[0,0,0,0]:[23,59,59,999]).slice(e)),n)},y=this.$W,M=this.$M,m=this.$D,v="set"+(this.$u?"UTC":"");switch(f){case h:return r?l(1,0):l(31,11);case c:return r?l(1,M):l(0,M+1);case o:var g=this.$locale().weekStart||0,D=(y<g?y+7:y)-g;return l(r?m-D:m+(6-D),M);case a:case d:return $(v+"Hours",0);case u:return $(v+"Minutes",1);case s:return $(v+"Seconds",2);case i:return $(v+"Milliseconds",3);default:return this.clone()}},m.endOf=function(t){return this.startOf(t,false)},m.$set=function(t,e){var n,o=b.p(t),f="set"+(this.$u?"UTC":""),l=(n={},n[a]=f+"Date",n[d]=f+"Date",n[c]=f+"Month",n[h]=f+"FullYear",n[u]=f+"Hours",n[s]=f+"Minutes",n[i]=f+"Seconds",n[r]=f+"Milliseconds",n)[o],$=o===a?this.$D+(e-this.$W):e;if(o===c||o===h){var y=this.clone().set(d,1);y.$d[l]($),y.init(),this.$d=y.set(d,Math.min(this.$D,y.daysInMonth())).$d;}else l&&this.$d[l]($);return this.init(),this},m.set=function(t,e){return this.clone().$set(t,e)},m.get=function(t){return this[b.p(t)]()},m.add=function(r,f){var d,l=this;r=Number(r);var $=b.p(f),y=function(t){var e=O(l);return b.w(e.date(e.date()+Math.round(t*r)),l)};if($===c)return this.set(c,this.$M+r);if($===h)return this.set(h,this.$y+r);if($===a)return y(1);if($===o)return y(7);var M=(d={},d[s]=e,d[u]=n,d[i]=t,d)[$]||1,m=this.$d.getTime()+r*M;return b.w(m,this)},m.subtract=function(t,e){return this.add(-1*t,e)},m.format=function(t){var e=this,n=this.$locale();if(!this.isValid())return n.invalidDate||l;var r=t||"YYYY-MM-DDTHH:mm:ssZ",i=b.z(this),s=this.$H,u=this.$m,a=this.$M,o=n.weekdays,c=n.months,f=n.meridiem,h=function(t,n,i,s){return t&&(t[n]||t(e,r))||i[n].slice(0,s)},d=function(t){return b.s(s%12||12,t,"0")},$=f||function(t,e,n){var r=t<12?"AM":"PM";return n?r.toLowerCase():r};return r.replace(y,(function(t,r){return r||function(t){switch(t){case "YY":return String(e.$y).slice(-2);case "YYYY":return b.s(e.$y,4,"0");case "M":return a+1;case "MM":return b.s(a+1,2,"0");case "MMM":return h(n.monthsShort,a,c,3);case "MMMM":return h(c,a);case "D":return e.$D;case "DD":return b.s(e.$D,2,"0");case "d":return String(e.$W);case "dd":return h(n.weekdaysMin,e.$W,o,2);case "ddd":return h(n.weekdaysShort,e.$W,o,3);case "dddd":return o[e.$W];case "H":return String(s);case "HH":return b.s(s,2,"0");case "h":return d(1);case "hh":return d(2);case "a":return $(s,u,true);case "A":return $(s,u,false);case "m":return String(u);case "mm":return b.s(u,2,"0");case "s":return String(e.$s);case "ss":return b.s(e.$s,2,"0");case "SSS":return b.s(e.$ms,3,"0");case "Z":return i}return null}(t)||i.replace(":","")}))},m.utcOffset=function(){return 15*-Math.round(this.$d.getTimezoneOffset()/15)},m.diff=function(r,d,l){var $,y=this,M=b.p(d),m=O(r),v=(m.utcOffset()-this.utcOffset())*e,g=this-m,D=function(){return b.m(y,m)};switch(M){case h:$=D()/12;break;case c:$=D();break;case f:$=D()/3;break;case o:$=(g-v)/6048e5;break;case a:$=(g-v)/864e5;break;case u:$=g/n;break;case s:$=g/e;break;case i:$=g/t;break;default:$=g;}return l?$:b.a($)},m.daysInMonth=function(){return this.endOf(c).$D},m.$locale=function(){return D[this.$L]},m.locale=function(t,e){if(!t)return this.$L;var n=this.clone(),r=w(t,e,true);return r&&(n.$L=r),n},m.clone=function(){return b.w(this.$d,this)},m.toDate=function(){return new Date(this.valueOf())},m.toJSON=function(){return this.isValid()?this.toISOString():null},m.toISOString=function(){return this.$d.toISOString()},m.toString=function(){return this.$d.toUTCString()},M}(),Y=_.prototype;return O.prototype=Y,[["$ms",r],["$s",i],["$m",s],["$H",u],["$W",a],["$M",c],["$y",h],["$D",d]].forEach((function(t){Y[t[1]]=function(e){return this.$g(e,t[0],t[1])};})),O.extend=function(t,e){return t.$i||(t(e,_,O),t.$i=true),O},O.locale=w,O.isDayjs=S,O.unix=function(t){return O(1e3*t)},O.en=D[g],O.Ls=D,O.p={},O})); 
		} (dayjs_min$1));
		return dayjs_min$1.exports;
	}

	var hasRequiredLaunder;

	function requireLaunder () {
		if (hasRequiredLaunder) return launder.exports;
		hasRequiredLaunder = 1;
		const dayjs = requireDayjs_min();

		// Strip characters browsers ignore inside URLs (control chars and
		// embedded HTML comments) that are commonly used to sneak XSS
		// payloads past simple scheme checks.
		function cleanHref(href) {
		  // Browsers ignore character codes of 32 (space) and below in a surprising
		  // number of situations. Start reading here:
		  // https://www.owasp.org/index.php/XSS_Filter_Evasion_Cheat_Sheet#Embedded_tab
		  // eslint-disable-next-line no-control-regex
		  href = href.replace(/[\x00-\x20]+/g, '');
		  // Clobber any comments in URLs, which the browser might
		  // interpret inside an XML data island, allowing
		  // a javascript: URL to be snuck through
		  while (true) {
		    const firstIndex = href.indexOf('<!--');
		    if (firstIndex === -1) {
		      break;
		    }
		    const lastIndex = href.indexOf('-->', firstIndex + 4);
		    if (lastIndex === -1) {
		      break;
		    }
		    href = href.substring(0, firstIndex) + href.substring(lastIndex + 3);
		  }
		  return href;
		}

		// Returns true if `href` should be rejected as unsafe. Used to block
		// `javascript:`, `data:` and other dangerous schemes both when
		// validating URL fields and when sanitizing HTML attribute values.
		//
		// `options.allowedSchemes` is an array of permitted URL schemes
		// (defaults to the schemes long permitted by `launder().url`).
		// `options.allowProtocolRelative` controls whether protocol-relative
		// URLs (e.g. `//example.com`) are permitted. Defaults to true.
		function naughtyHref(href, options) {
		  options = options || {};
		  const allowedSchemes = options.allowedSchemes ||
		    [ 'http', 'https', 'ftp', 'mailto', 'tel', 'sms' ];
		  const allowProtocolRelative = (options.allowProtocolRelative !== false);
		  if (typeof href !== 'string') {
		    return false;
		  }
		  href = cleanHref(href);
		  // Case insensitive so we don't get faked out by JAVASCRIPT #1
		  // Allow more characters after the first so we don't get faked
		  // out by certain schemes browsers accept
		  const matches = href.match(/^([a-zA-Z][a-zA-Z0-9.\-+]*):/);
		  if (!matches) {
		    // Protocol-relative URL starting with any combination of '/' and '\'
		    if (href.match(/^[/\\]{2}/)) {
		      return !allowProtocolRelative;
		    }
		    // No scheme
		    return false;
		  }
		  const scheme = matches[1].toLowerCase();
		  return allowedSchemes.indexOf(scheme) === -1;
		}

		launder.exports = function(options) {
		  const self = {};
		  self.options = options || {};

		  self.filterTag = self.options.filterTag || function(tag) {
		    tag = tag.trim();
		    return tag.toLowerCase();
		  };

		  self.string = function(s, def) {
		    if (typeof (s) !== 'string') {
		      if ((typeof (s) === 'number') || (typeof (s) === 'boolean')) {
		        s += '';
		      } else {
		        s = '';
		      }
		    }
		    s = s.trim();
		    if (def !== undefined) {
		      if (s === '') {
		        s = def;
		      }
		    }
		    return s;
		  };

		  self.strings = function(strings) {
		    if (!Array.isArray(strings)) {
		      return [];
		    }
		    return strings.map(function(s) {
		      return self.string(s);
		    });
		  };

		  self.integer = function(i, def, min, max) {
		    if (def === undefined) {
		      def = 0;
		    }
		    if (typeof (i) === 'number') {
		      i = Math.floor(i);
		    } else {
		      try {
		        i = parseInt(i, 10);
		        if (isNaN(i)) {
		          i = def;
		        }
		      } catch (e) {
		        i = def;
		      }
		    }
		    if ((typeof (min) === 'number') && (i < min)) {
		      i = min;
		    }
		    if ((typeof (max) === 'number') && (i > max)) {
		      i = max;
		    }
		    return i;
		  };

		  self.padInteger = function(i, places) {
		    let s = i + '';
		    while (s.length < places) {
		      s = '0' + s;
		    }
		    return s;
		  };

		  self.float = function(i, def, min, max) {
		    if (def === undefined) {
		      def = 0;
		    }
		    if (!(typeof (i) === 'number')) {
		      try {
		        i = parseFloat(i, 10);
		        if (isNaN(i)) {
		          i = def;
		        }
		      } catch (e) {
		        i = def;
		      }
		    }
		    if ((typeof (min) === 'number') && (i < min)) {
		      i = min;
		    }
		    if ((typeof (max) === 'number') && (i > max)) {
		      i = max;
		    }
		    return i;
		  };

		  self.naughtyHref = naughtyHref;

		  self.url = function(s, def, httpsFix) {
		    s = self.string(s, def);
		    // Allow the default to be undefined, null, false, etc.
		    if (s === def) {
		      return s;
		    }
		    // Strip characters browsers ignore that are commonly used to
		    // smuggle dangerous schemes past validation.
		    s = cleanHref(s);
		    // Reject naughty URLs (e.g. `javascript:`, `data:`) before fixUrl
		    // runs. Otherwise fixUrl could mask such schemes by prepending
		    // `https://` to anything containing a `.`, turning
		    // `javascript:alert(document.domain)` into a syntactically odd
		    // but accepted `https://...` URL.
		    if (naughtyHref(s)) {
		      return def;
		    }
		    s = fixUrl(s);
		    if (s === null) {
		      return def;
		    }
		    return s;

		    function fixUrl(href) {
		      if (href.match(/^(((https?|ftp):\/\/)|((mailto|tel|sms):)|#|([^/.]+)?\/|[^/.]+$)/)) {
		        // All good - no change required
		        return href;
		      } else if (href.match(/^[^/.]+\.[^/.]+/)) {
		        // Smells like a domain name. Educated guess: they left off http://
		        const protocol = httpsFix ? 'https://' : 'http://';
		        return protocol + href;
		      } else {
		        return null;
		      }
		    }	  };

		  self.select = function(s, choices, def) {
		    s = self.string(s);
		    if (!choices || !choices.length) {
		      return def;
		    }
		    let choice;
		    if (typeof (choices[0]) === 'object') {
		      choice = choices.find(function(choice) {
		        if ((choice.value === null) || (choice.value === undefined)) {
		          // Don't crash on invalid choices
		          return false;
		        }
		        return choice.value.toString() === s;
		      });
		      if (choice != null) {
		        return choice.value;
		      }
		      return def;
		    }
		    choice = choices.find(function(choice) {
		      if ((choice === null) || (choice === undefined)) {
		        // Don't crash on invalid choices
		        return false;
		      }
		      return choice.toString() === s;
		    });
		    if (choice !== undefined) {
		      return choice;
		    }
		    return def;
		  };

		  self.boolean = function(b, def) {
		    if (b === true) {
		      return true;
		    }
		    if (b === false) {
		      return false;
		    }
		    b = self.string(b, def);
		    if (b === def) {
		      if (b === undefined) {
		        return false;
		      }
		      return b;
		    }
		    b = b.toLowerCase().charAt(0);
		    if ((b === '') || (b === 'n') || (b === '0') || (b === 'f')) {
		      return false;
		    }
		    if ((b === 't') || (b === 'y') || (b === '1')) {
		      return true;
		    }
		    return false;
		  };

		  // Given an `options` object in which options[name] is a string
		  // set to '0', '1', or 'any', this method adds mongodb criteria
		  // to the `criteria` object.
		  //
		  // '0' or false means "the property must be false or absent," '1' or true
		  // means "the property must be true," and 'any' or null means "we don't care
		  // what the property is."
		  //
		  // See `booleanOrNull` for additional synonyms accepted for the
		  // three possible values.
		  //
		  // An empty string is considered equivalent to '0'.
		  //
		  // This is not the same as apos.sanitizeBoolean which is concerned only with
		  // true or false and does not address "any."
		  //
		  // `def` defaults to `any`.
		  //
		  // This method is most often used with REST API parameters and forms.

		  self.addBooleanFilterToCriteria = function(options, name, criteria, def) {
		    // if any or null, we aren't changing criteria
		    if (def === undefined) {
		      def = null;
		    }

		    // allow object or boolean
		    let value = (typeof (options) === 'object' && options !== null) ? options[name] : options;
		    value = (value === undefined) ? def : value;
		    value = self.booleanOrNull(value);

		    if (value === null) ; else if (!value) {
		      // Must be absent or false. Hooray for $ne
		      criteria[name] = { $ne: true };
		    } else {
		      // Must be true
		      criteria[name] = true;
		    }
		  };

		  // This method is used for tristate filters, i.e. "published,"
		  // "unpublished", and "show me both".
		  //
		  // Accepts `true`, `false`, or `null` and returns them exactly
		  // as such; if the parameter is none of those or their synonyms
		  // below, returns `def`.
		  //
		  // Also accepts the strings `'yes'` (or starting with y), `'no'` (or
		  // starting with n), `'true'` (or starting with t), `'false'`
		  // (or starting with f), `'1'`, `'0'` and the strings `'any'` and
		  // `'null'`. The string `'null'` must be an exact match, anything
		  // else starting with `n` is taken as `no` (false).
		  //
		  // These various synonyms are useful for string input, such as from
		  // a user friendly query string.

		  self.booleanOrNull = function(b, def) {
		    if (b === true) {
		      return b;
		    }
		    if (b === false) {
		      return b;
		    }
		    if (b === null) {
		      return b;
		    }

		    b = self.string(b, def);
		    if (b === def) {
		      if (def === undefined) {
		        return null;
		      }
		      return b;
		    }

		    // String 'null' must match as a full string to disambiguate from string 'n' for 'no'
		    if (b === 'null') {
		      return null;
		    }

		    b = b.toLowerCase().charAt(0);

		    if ((b === '') || (b === 'n') || (b === '0') || (b === 'f')) {
		      return false;
		    }

		    if ((b === 't') || (b === 'y') || (b === '1')) {
		      return true;
		    }

		    if ((b === 'a')) {
		      return null;
		    }

		    return def;
		  };

		  // Accept a user-entered string in YYYY-MM-DD, MM/DD, MM/DD/YY, or MM/DD/YYYY format
		  // (tolerates missing leading zeroes on MM and DD). Also accepts a Date object.
		  // Returns YYYY-MM-DD.
		  //
		  // The current year is assumed when MM/DD is used. If there is no explicit default
		  // any unparseable date is returned as today's date.
		  //
		  // If the default is explicitly `null` (not `undefined`) then `null` is returned for
		  // any unparseable date.
		  //
		  // The `now` argument can be passed for performance if you prefer to call
		  // `new Date()` just once before many calls to this method and pass that single
		  // value to all of them.

		  self.date = function(date, def, now) {
		    let components;

		    function returnDefault() {
		      if (def === undefined) {
		        def = dayjs().format('YYYY-MM-DD');
		      }
		      return def;
		    }

		    if (typeof (date) === 'string') {
		      if (date.match(/\//)) {
		        components = date.split('/');
		        if (components.length === 2) {
		          // Convert mm/dd to yyyy-mm-dd
		          return (now || new Date()).getFullYear() + '-' + self.padInteger(components[0], 2) + '-' + self.padInteger(components[1], 2);
		        } else if (components.length === 3) {
		          // Convert mm/dd/yy to mm/dd/yyyy
		          if (components[2] < 100) {
		            // Add the current century. If the result is more than
		            // 50 years in the future, assume they meant the
		            // previous century. Thus in 2015, we find that
		            // we get the intuitive result for both 1/1/75,
		            // 1/1/99 and 1/1/25. It's a nasty habit among
		            // us imprecise humans. -Tom
		            const d = (now || new Date());
		            const nowYear = d.getFullYear() % 100;
		            const nowCentury = d.getFullYear() - nowYear;
		            let theirYear = parseInt(components[2]) + nowCentury;
		            if (theirYear - d.getFullYear() > 50) {
		              theirYear -= 100;
		            }
		            components[2] = theirYear;
		          }
		          // Convert mm/dd/yyyy to yyyy-mm-dd
		          return self.padInteger(components[2], 4) + '-' + self.padInteger(components[0], 2) + '-' + self.padInteger(components[1], 2);
		        } else {
		          return returnDefault();
		        }
		      } else if (date.match(/-/)) {
		        components = date.split('-');
		        if (components.length === 2) {
		          // Convert mm-dd to yyyy-mm-dd
		          return (now || new Date()).getFullYear() + '-' + self.padInteger(components[0], 2) + '-' + self.padInteger(components[1], 2);
		        } else if (components.length === 3) {
		          // Convert yyyy-mm-dd (with questionable padding) to yyyy-mm-dd
		          return self.padInteger(components[0], 4) + '-' + self.padInteger(components[1], 2) + '-' + self.padInteger(components[2], 2);
		        } else {
		          return returnDefault();
		        }
		      }
		    }
		    try {
		      if (date === null) {
		        return returnDefault();
		      }
		      date = (now || new Date(date));
		      if (isNaN(date.getTime())) {
		        return returnDefault();
		      }
		      return date.getFullYear() + '-' + self.padInteger(date.getMonth() + 1, 2) + '-' + self.padInteger(date.getDate(), 2);
		    } catch (e) {
		      return returnDefault();
		    }
		  };

		  // This is likely not relevent to you unless you're using Apostrophe
		  // Given a date object, return a date string in Apostrophe's preferred sortable,
		  // comparable, JSON-able format, which is YYYY-MM-DD. If `date` is undefined
		  // the current date is used.
		  self.formatDate = function(date) {
		    return dayjs(date).format('YYYY-MM-DD');
		  };

		  // Accepts a user-entered string in 12-hour or 24-hour time and returns a string
		  // in 24-hour time. This method is tolerant of syntax such as `4pm`; minutes and
		  // seconds are optional.
		  //
		  // If `def` is not set the default is the current time.

		  self.time = function(time, def) {
		    time = self.string(time).toLowerCase();
		    time = time.trim();
		    const components = time.match(/^(\d+)([:|.](\d+))?([:|.](\d+))?\s*(am|pm|AM|PM|a|p|A|M)?$/);
		    if (components) {
		      let hours = parseInt(components[1], 10);
		      const minutes = (components[3] !== undefined) ? parseInt(components[3], 10) : 0;
		      const seconds = (components[5] !== undefined) ? parseInt(components[5], 10) : 0;
		      let ampm = (components[6]) ? components[6].toLowerCase() : components[6];
		      ampm = ampm && ampm.charAt(0);
		      if ((hours === 12) && (ampm === 'a')) {
		        hours -= 12;
		      } else if ((hours === 12) && (ampm === 'p')) ; else if (ampm === 'p') {
		        hours += 12;
		      }
		      if ((hours === 24) || (hours === '24')) {
		        hours = 0;
		      }
		      return self.padInteger(hours, 2) + ':' + self.padInteger(minutes, 2) + ':' + self.padInteger(seconds, 2);
		    } else {
		      if (def !== undefined) {
		        return def;
		      }
		      return dayjs().format('HH:mm');
		    }
		  };

		  // This is likely not relevent to you unless you're using Apostrophe
		  // Given a JavaScript Date object, return a time string in
		  // Apostrophe's preferred sortable, comparable, JSON-able format:
		  // 24-hour time, with seconds.
		  //
		  // If `date` is missing the current time is used.

		  self.formatTime = function(date) {
		    return dayjs(date).format('HH:mm:ss');
		  };

		  // Sanitize tags. Tags should be submitted as an array of strings,
		  // or a comma-separated string.
		  //
		  // This method ensures the input is an array or string and, if
		  // an array, that the elements of the array are strings.
		  //
		  // If a filterTag function is passed as an option when initializing
		  // Launder, then all tags are passed through it (as individual
		  // strings, one per call) and the return value is used instead. You
		  // may also pass a filterTag when calling this function

		  self.tags = function(tags, filter) {
		    if (typeof (tags) === 'string') {
		      tags = tags.split(/,\s*/);
		    }
		    if (!Array.isArray(tags)) {
		      return [];
		    }
		    const strings = tags.map(tag => self.string(tag));
		    const rewritten = strings.map(filter || self.filterTag);
		    const filtered = rewritten.filter(tag => tag.length > 0);
		    return filtered;
		  };

		  // Sanitize an id. IDs must consist solely of upper and lower case
		  // letters, numbers, and digits unless options.idRegExp is set.

		  self.idRegExp = self.options.idRegExp || /^[A-Za-z0-9_]+$/;

		  self.id = function(s, def) {
		    const id = self.string(s, def);
		    if (id === def) {
		      return id;
		    }
		    if (!id.match(self.idRegExp)) {
		      return def;
		    }
		    return id;
		  };

		  // Sanitize an array of IDs. IDs must consist solely of upper and lower case
		  // letters and numbers, digits, and underscores. Any elements that are not
		  // IDs are omitted from the final array.
		  self.ids = function(ids) {
		    if (!Array.isArray(ids)) {
		      return [];
		    }
		    const result = ids.filter(function(id) {
		      return (self.id(id) !== undefined);
		    });
		    return result;
		  };
		  return self;
		};

		// Expose `naughtyHref` statically so callers (notably sanitize-html)
		// can use it without instantiating a launder.
		launder.exports.naughtyHref = naughtyHref;
		return launder.exports;
	}

	var sanitizeHtml_1;
	var hasRequiredSanitizeHtml;

	function requireSanitizeHtml () {
		if (hasRequiredSanitizeHtml) return sanitizeHtml_1;
		hasRequiredSanitizeHtml = 1;
		const htmlparser = require$$0$2;
		const escapeStringRegexp = requireEscapeStringRegexp();
		const { isPlainObject } = requireIsPlainObject();
		const parseSrcset = requireParseSrcset();
		const { parse: postcssParse } = requirePostcss();
		const { naughtyHref: launderNaughtyHref } = requireLaunder();
		// Tags that can conceivably represent stand-alone media.
		const mediaTags = [
		  'img', 'audio', 'video', 'picture', 'svg',
		  'object', 'map', 'iframe', 'embed'
		];
		// Tags that are inherently vulnerable to being used in XSS attacks.
		const vulnerableTags = [ 'script', 'style' ];
		// SVG SMIL animation elements. These do not carry a URL themselves: they
		// retarget an attribute of another element, naming it with `attributeName`
		// and supplying the new value(s) in `values`, `from`, `to` and `by`.
		const svgAnimationTags = [
		  'animate', 'animatecolor', 'animatemotion', 'animatetransform', 'set'
		];
		// Attribute names that always name a URL sink, whatever
		// `allowedSchemesAppliedToAttributes` has been narrowed to. Each colon-separated
		// part of a name is matched, so `xlink:href` and any other prefixed spelling of
		// `href` are covered.
		const alwaysUrlAttributes = [ 'href' ];

		// Our own diagnostics. A console-shaped `logger` option takes them instead of
		// the console; missing methods fall back to it.
		const severities = [ 'debug', 'info', 'warn', 'error' ];

		function loggerFor(options) {
		  const source = (options && options.logger) || console;
		  const logger = {};
		  for (const severity of severities) {
		    logger[severity] = typeof source[severity] === 'function'
		      ? (...args) => source[severity](...args)
		      // eslint-disable-next-line no-console
		      : (...args) => console[severity](...args);
		  }
		  return logger;
		}

		function each(obj, cb) {
		  if (obj) {
		    Object.keys(obj).forEach(function (key) {
		      cb(obj[key], key);
		    });
		  }
		}

		// Avoid false positives with .__proto__, .hasOwnProperty, etc.
		function has(obj, key) {
		  return ({}).hasOwnProperty.call(obj, key);
		}

		// Combine the tag-specific and wildcard lists of allowed classes
		function mergeClasses(specific, wildcard) {
		  if (!Array.isArray(specific) || !Array.isArray(wildcard)) {
		    return wildcard;
		  }
		  return specific.concat(wildcard);
		}

		// Combine the tag-specific and wildcard allowed styles, concatenating the
		// lists of regular expressions for properties that appear in both. The result
		// has no prototype, so a property named `__proto__` is just another property
		function mergeStyles(specific, wildcard) {
		  const merged = Object.create(null);
		  for (const rules of [ specific, wildcard ]) {
		    for (const prop of Object.keys(rules)) {
		      merged[prop] = has(merged, prop)
		        ? merged[prop].concat(rules[prop])
		        : rules[prop];
		    }
		  }
		  return merged;
		}

		// Returns those elements of `a` for which `cb(a)` returns truthy
		function filter(a, cb) {
		  const n = [];
		  each(a, function(v) {
		    if (cb(v)) {
		      n.push(v);
		    }
		  });
		  return n;
		}

		function isEmptyObject(obj) {
		  for (const key in obj) {
		    if (has(obj, key)) {
		      return false;
		    }
		  }
		  return true;
		}

		function stringifySrcset(parsedSrcset) {
		  return parsedSrcset.map(function(part) {
		    if (!part.url) {
		      throw new Error('URL missing');
		    }

		    return (
		      part.url +
		      (part.w ? ` ${part.w}w` : '') +
		      (part.h ? ` ${part.h}h` : '') +
		      (part.d ? ` ${part.d}x` : '')
		    );
		  }).join(', ');
		}

		sanitizeHtml_1 = sanitizeHtml;

		// A valid attribute name.
		// We use a tolerant definition based on the set of strings defined by
		// html.spec.whatwg.org/multipage/parsing.html#before-attribute-name-state
		// and html.spec.whatwg.org/multipage/parsing.html#attribute-name-state .
		// The characters accepted are ones which can be appended to the attribute
		// name buffer without triggering a parse error:
		//   * unexpected-equals-sign-before-attribute-name
		//   * unexpected-null-character
		//   * unexpected-character-in-attribute-name
		// We exclude the empty string because it's impossible to get to the after
		// attribute name state with an empty attribute name buffer.
		const VALID_HTML_ATTRIBUTE_NAME = /^[^\0\t\n\f\r /<=>]+$/;

		// How many discarded <iframe> elements can be nested while their fallback
		// markup is still re-sanitized as HTML (see the `ontext` handler). Deeper
		// fallback is escaped as text, so that crafted input cannot recurse without
		// bound or re-parse the remainder of the input once per iframe
		// (GHSA-c9rx-x947-fp3h).
		const MAX_IFRAME_FALLBACK_DEPTH = 8;

		// `_fallback` is internal: it is set when re-sanitizing the fallback markup
		// of a discarded <iframe>, to carry the current nesting depth into the
		// recursive call.

		function sanitizeHtml(html, options, _fallback) {
		  if (html == null) {
		    return '';
		  }
		  const baseDepth = (_fallback && _fallback.depth) || 0;
		  const iframeFallbackDepth = (_fallback && _fallback.iframeFallbackDepth) || 0;
		  if (typeof html === 'number') {
		    html = html.toString();
		  }

		  let result = '';
		  // Used for hot swapping the result variable with an empty string
		  // in order to "capture" the text written to it.
		  let tempResult = '';

		  function Frame(tag, attribs) {
		    const that = this;
		    this.tag = tag;
		    this.attribs = attribs || {};
		    this.tagPosition = result.length;
		    this.text = ''; // Node inner text
		    this.openingTagLength = 0;
		    this.mediaChildren = [];

		    this.updateParentNodeText = function() {
		      if (stack.length) {
		        const parentFrame = stack[stack.length - 1];
		        parentFrame.text += that.text;
		      }
		    };

		    this.updateParentNodeMediaChildren = function() {
		      if (stack.length && mediaTags.includes(this.tag)) {
		        const parentFrame = stack[stack.length - 1];
		        parentFrame.mediaChildren.push(this.tag);
		      }
		    };
		  }

		  options = Object.assign({}, sanitizeHtml.defaults, options);
		  options.parser = Object.assign({}, htmlParserDefaults, options.parser);

		  // Outside SVG and MathML, browsers parse `<![CDATA[` as a bogus comment that
		  // ends at the first `>`, but htmlparser2 reads it to `]]>`, which hides any
		  // markup between those two points from us, such as a `<noscript>` start tag
		  // that makes the browser treat what follows as raw text
		  // (GHSA-2rjc-9xvg-45j7). Spelling the `[` as a character reference makes
		  // htmlparser2 read a bogus comment ending at the first `>` too. In attribute
		  // values and text the reference decodes to the same characters. A real CDATA
		  // section in SVG or MathML is read the same way, so its text is dropped or
		  // sanitized as markup rather than kept as text.
		  if (typeof html === 'string' && !options.parser.xmlMode) {
		    html = html.replaceAll('<![CDATA[', '<!&#91;CDATA[');
		  }

		  const logger = loggerFor(options);

		  const tagAllowed = function (name) {
		    return options.allowedTags === false ||
		      (options.allowedTags || []).indexOf(name) > -1;
		  };

		  // vulnerableTags
		  vulnerableTags.forEach(function (tag) {
		    if (tagAllowed(tag) && !options.allowVulnerableTags) {
		      logger.warn(
		        `Your \`allowedTags\` option includes \`${tag}\`, which is inherently ` +
		        'vulnerable to XSS attacks. Please remove it from `allowedTags`, or, ' +
		        'to disable this warning, add the `allowVulnerableTags` option and ' +
		        'ensure you are accounting for this risk.'
		      );
		    }
		  });

		  // Tags that contain something other than HTML, or where discarding
		  // the text when the tag is disallowed makes sense for other reasons.
		  // If we are not allowing these tags, we should drop their content too.
		  // For other tags you would drop the tag but keep its content.
		  // `xmp` is included because htmlparser2 treats it as a raw-text element,
		  // so markup inside is parsed as text on input but would otherwise be
		  // re-emitted unescaped via the `ontext` branch below, allowing XSS bypass
		  // when `xmp` is disallowed (which is the default).
		  const nonTextTagsArray = options.nonTextTags || [
		    'script',
		    'style',
		    'textarea',
		    'option',
		    'xmp'
		  ];
		  let allowedAttributesMap;
		  let allowedAttributesGlobMap;
		  if (options.allowedAttributes) {
		    allowedAttributesMap = {};
		    allowedAttributesGlobMap = {};
		    each(options.allowedAttributes, function(attributes, tag) {
		      allowedAttributesMap[tag] = [];
		      const globRegex = [];
		      attributes.forEach(function(obj) {
		        if (typeof obj === 'string' && obj.indexOf('*') >= 0) {
		          globRegex.push(escapeStringRegexp(obj).replace(/\\\*/g, '.*'));
		        } else {
		          allowedAttributesMap[tag].push(obj);
		        }
		      });
		      if (globRegex.length) {
		        allowedAttributesGlobMap[tag] = new RegExp('^(' + globRegex.join('|') + ')$');
		      }
		    });
		  }
		  const allowedClassesMap = {};
		  const allowedClassesGlobMap = {};
		  const allowedClassesRegexMap = {};
		  each(options.allowedClasses, function(classes, tag) {
		    // Implicitly allows the class attribute
		    if (allowedAttributesMap) {
		      if (!has(allowedAttributesMap, tag)) {
		        allowedAttributesMap[tag] = [];
		      }
		      allowedAttributesMap[tag].push('class');
		    }

		    allowedClassesMap[tag] = classes;

		    if (Array.isArray(classes)) {
		      const globRegex = [];
		      allowedClassesMap[tag] = [];
		      allowedClassesRegexMap[tag] = [];
		      classes.forEach(function(obj) {
		        if (typeof obj === 'string' && obj.indexOf('*') >= 0) {
		          globRegex.push(escapeStringRegexp(obj).replace(/\\\*/g, '.*'));
		        } else if (obj instanceof RegExp) {
		          allowedClassesRegexMap[tag].push(obj);
		        } else {
		          allowedClassesMap[tag].push(obj);
		        }
		      });
		      if (globRegex.length) {
		        allowedClassesGlobMap[tag] = new RegExp('^(' + globRegex.join('|') + ')$');
		      }
		    }
		  });

		  const transformTagsMap = {};
		  let transformTagsAll;
		  each(options.transformTags, function(transform, tag) {
		    let transFun;
		    if (typeof transform === 'function') {
		      transFun = transform;
		    } else if (typeof transform === 'string') {
		      transFun = sanitizeHtml.simpleTransform(transform);
		    }
		    if (tag === '*') {
		      transformTagsAll = transFun;
		    } else {
		      transformTagsMap[tag] = transFun;
		    }
		  });

		  let depth;
		  let stack;
		  let skipMap;
		  let transformMap;
		  let skipText;
		  let skipTextDepth;
		  // Browsers (with scripting enabled) parse <noscript> content as raw text up
		  // to the first `</noscript`, but htmlparser2 parses it as markup, so an end
		  // tag for an ancestor can make htmlparser2 close the <noscript> implicitly
		  // much earlier. `rawTextEnd` is the source offset where the browser ends the
		  // <noscript> being discarded, and `skipRawText` is set while htmlparser2 has
		  // already closed it but the browser has not, so that we keep discarding
		  // until we reach that offset (GHSA-x3q4-9hxx-gx8m).
		  let rawTextEnd;
		  let skipRawText;
		  let addedText = false;

		  initializeState();

		  const parser = new htmlparser.Parser({
		    onopentag: function(name, attribs) {
		      if (options.onOpenTag) {
		        options.onOpenTag(name, attribs);
		      }
		      updateRawTextRegion();

		      // If `enforceHtmlBoundary` is `true` and this has found the opening
		      // `html` tag, reset the state.
		      if (options.enforceHtmlBoundary && name === 'html') {
		        initializeState();
		      }

		      if (skipRawText) {
		        return;
		      }
		      if (skipText) {
		        skipTextDepth++;
		        return;
		      }
		      const frame = new Frame(name, attribs);
		      stack.push(frame);

		      let skip = false;
		      const hasText = !!frame.text;
		      let transformedTag;
		      if (has(transformTagsMap, name)) {
		        transformedTag = transformTagsMap[name](name, attribs);

		        frame.attribs = attribs = transformedTag.attribs;

		        if (transformedTag.text !== undefined) {
		          frame.innerText = transformedTag.text;
		        }

		        if (name !== transformedTag.tagName) {
		          frame.name = name = transformedTag.tagName;
		          transformMap[depth] = transformedTag.tagName;
		        }
		      }
		      if (transformTagsAll) {
		        transformedTag = transformTagsAll(name, attribs);

		        frame.attribs = attribs = transformedTag.attribs;
		        if (name !== transformedTag.tagName) {
		          frame.name = name = transformedTag.tagName;
		          transformMap[depth] = transformedTag.tagName;
		        }
		      }

		      if (!tagAllowed(name) || animatesUrlAttribute(name, attribs) || (options.disallowedTagsMode === 'recursiveEscape' && !isEmptyObject(skipMap)) || (options.nestingLimit != null && depth >= options.nestingLimit)) {
		        skip = true;
		        skipMap[depth] = true;
		        if (options.disallowedTagsMode === 'discard' || options.disallowedTagsMode === 'completelyDiscard') {
		          if (nonTextTagsArray.indexOf(name) !== -1) {
		            skipText = true;
		            skipTextDepth = 1;
		            if (frame.tag.toLowerCase() === 'noscript') {
		              rawTextEnd = findRawTextEnd('noscript', parser.endIndex + 1);
		            }
		          }
		        }
		      }
		      depth++;
		      if (skip) {
		        if (options.disallowedTagsMode === 'discard' || options.disallowedTagsMode === 'completelyDiscard') {
		          // We want the contents but not this tag
		          if (frame.innerText && !hasText) {
		            const escaped = escapeHtml(frame.innerText);
		            if (options.textFilter) {
		              result += options.textFilter(escaped, name);
		            } else {
		              result += escaped;
		            }
		            addedText = true;
		          }
		          return;
		        }
		        tempResult = result;
		        result = '';
		      }
		      result += '<' + name;

		      if (name === 'script') {
		        if (options.allowedScriptHostnames || options.allowedScriptDomains) {
		          frame.innerText = '';
		        }
		      }

		      const isBeingEscaped = skip && (options.disallowedTagsMode === 'escape' || options.disallowedTagsMode === 'recursiveEscape');
		      const shouldPreserveEscapedAttributes = isBeingEscaped &&
		        options.preserveEscapedAttributes;

		      if (shouldPreserveEscapedAttributes) {
		        each(attribs, function(value, a) {
		          result += ' ' + a + '="' + escapeHtml((value || ''), true) + '"';
		        });
		      } else if (!allowedAttributesMap || has(allowedAttributesMap, name) || allowedAttributesMap['*']) {
		        each(attribs, function(value, a) {
		          if (!VALID_HTML_ATTRIBUTE_NAME.test(a)) {
		            // This prevents part of an attribute name in the output from being
		            // interpreted as the end of an attribute, or end of a tag.
		            delete frame.attribs[a];
		            return;
		          }
		          // If the value is empty, check if the attribute is
		          // in the allowedEmptyAttributes array.
		          // If it is not in the allowedEmptyAttributes array,
		          // and it is a known non-boolean attribute, delete it
		          // List taken from https://html.spec.whatwg.org/multipage/indices.html#attributes-3
		          if (value === '' && (!options.allowedEmptyAttributes.includes(a)) &&
		            (options.nonBooleanAttributes.includes(a) || options.nonBooleanAttributes.includes('*'))) {
		            delete frame.attribs[a];
		            return;
		          }
		          // check allowedAttributesMap for the element and attribute and modify the value
		          // as necessary if there are specific values defined.
		          let passedAllowedAttributesMapCheck = false;
		          if (!allowedAttributesMap ||
		            (has(allowedAttributesMap, name) &&
		              allowedAttributesMap[name].indexOf(a) !== -1) ||
		            (allowedAttributesMap['*'] && allowedAttributesMap['*'].indexOf(a) !== -1) ||
		            (has(allowedAttributesGlobMap, name) &&
		              allowedAttributesGlobMap[name].test(a)) ||
		            (allowedAttributesGlobMap['*'] && allowedAttributesGlobMap['*'].test(a))) {
		            passedAllowedAttributesMapCheck = true;
		          } else if (allowedAttributesMap && allowedAttributesMap[name]) {
		            for (const o of allowedAttributesMap[name]) {
		              if (isPlainObject(o) && o.name && (o.name === a)) {
		                passedAllowedAttributesMapCheck = true;
		                let newValue = '';
		                if (o.multiple === true) {
		                  // verify the values that are allowed
		                  const splitStrArray = value.split(' ');
		                  for (const s of splitStrArray) {
		                    if (o.values.indexOf(s) !== -1) {
		                      if (newValue === '') {
		                        newValue = s;
		                      } else {
		                        newValue += ' ' + s;
		                      }
		                    }
		                  }
		                } else if (o.values.indexOf(value) >= 0) {
		                  // verified an allowed value matches the entire attribute value
		                  newValue = value;
		                }
		                value = newValue;
		              }
		            }
		          }
		          if (passedAllowedAttributesMapCheck) {
		            if (options.allowedSchemesAppliedToAttributes.indexOf(a) !== -1) {
		              if (naughtyHref(name, value)) {
		                delete frame.attribs[a];
		                return;
		              }
		            }

		            // `<meta http-equiv="refresh" content="0;url=...">` navigates to a
		            // URL embedded in `content`, so scheme check that URL too
		            // (GHSA-cv27-6wvh-8x7j). Other meta `content` values are left alone.
		            if (name === 'meta' && a.toLowerCase() === 'content' && isRefresh(attribs) && naughtyRefresh(value)) {
		              delete frame.attribs[a];
		              return;
		            }

		            if (name === 'script' && a === 'src') {

		              let allowed = true;

		              try {
		                const parsed = parseUrl(value);

		                if (options.allowedScriptHostnames || options.allowedScriptDomains) {
		                  const allowedHostname = (options.allowedScriptHostnames || [])
		                    .find(function (hostname) {
		                      return hostname === parsed.url.hostname;
		                    });
		                  const allowedDomain = (options.allowedScriptDomains || [])
		                    .find(function(domain) {
		                      return parsed.url.hostname === domain || parsed.url.hostname.endsWith(`.${domain}`);
		                    });
		                  allowed = allowedHostname || allowedDomain;
		                }
		              } catch (e) {
		                allowed = false;
		              }

		              if (!allowed) {
		                delete frame.attribs[a];
		                return;
		              }
		            }

		            if (name === 'iframe' && a === 'src') {
		              let allowed = true;
		              try {
		                const parsed = parseUrl(value);

		                if (parsed.isRelativeUrl) {
		                  // default value of allowIframeRelativeUrls is true
		                  // unless allowedIframeHostnames or allowedIframeDomains specified
		                  allowed = has(options, 'allowIframeRelativeUrls')
		                    ? options.allowIframeRelativeUrls
		                    : (!options.allowedIframeHostnames && !options.allowedIframeDomains);
		                } else if (
		                  options.allowedIframeHostnames ||
		                  options.allowedIframeDomains
		                ) {
		                  const allowedHostname = (options.allowedIframeHostnames || [])
		                    .find(function (hostname) {
		                      return hostname === parsed.url.hostname;
		                    });
		                  const allowedDomain = (options.allowedIframeDomains || [])
		                    .find(function(domain) {
		                      return parsed.url.hostname === domain || parsed.url.hostname.endsWith(`.${domain}`);
		                    });
		                  allowed = allowedHostname || allowedDomain;
		                }
		              } catch (e) {
		                // Unparseable iframe src
		                allowed = false;
		              }
		              if (!allowed) {
		                delete frame.attribs[a];
		                return;
		              }
		            }
		            if (a === 'srcset' || a === 'imagesrcset') {
		              try {
		                let parsed = parseSrcset(value);
		                parsed.forEach(function(value) {
		                  if (naughtyHref(name, value.url)) {
		                    value.evil = true;
		                  }
		                });
		                parsed = filter(parsed, function(v) {
		                  return !v.evil;
		                });
		                if (!parsed.length) {
		                  delete frame.attribs[a];
		                  return;
		                } else {
		                  value = stringifySrcset(filter(parsed, function(v) {
		                    return !v.evil;
		                  }));
		                  frame.attribs[a] = value;
		                }
		              } catch (e) {
		                // Unparseable srcset
		                delete frame.attribs[a];
		                return;
		              }
		            }
		            if (a === 'class') {
		              const allowedSpecificClasses = allowedClassesMap[name];
		              const allowedWildcardClasses = allowedClassesMap['*'];
		              const allowedSpecificClassesGlob = allowedClassesGlobMap[name];
		              const allowedSpecificClassesRegex = allowedClassesRegexMap[name];
		              const allowedWildcardClassesRegex = allowedClassesRegexMap['*'];
		              const allowedWildcardClassesGlob = allowedClassesGlobMap['*'];
		              const allowedClassesGlobs = [
		                allowedSpecificClassesGlob,
		                allowedWildcardClassesGlob
		              ]
		                .concat(allowedSpecificClassesRegex, allowedWildcardClassesRegex)
		                .filter(function (t) {
		                  return t;
		                });
		              if (allowedSpecificClasses && allowedWildcardClasses) {
		                value = filterClasses(
		                  value,
		                  mergeClasses(allowedSpecificClasses, allowedWildcardClasses),
		                  allowedClassesGlobs
		                );
		              } else {
		                value = filterClasses(
		                  value,
		                  allowedSpecificClasses || allowedWildcardClasses,
		                  allowedClassesGlobs
		                );
		              }
		              if (!value.length) {
		                delete frame.attribs[a];
		                return;
		              }
		            }
		            if (a === 'style') {
		              if (options.parseStyleAttributes) {
		                try {
		                  const abstractSyntaxTree = postcssParse(name + ' {' + value + '}', { map: false });
		                  const filteredAST = filterCss(
		                    abstractSyntaxTree,
		                    options.allowedStyles
		                  );

		                  value = stringifyStyleAttributes(filteredAST);

		                  if (value.length === 0) {
		                    delete frame.attribs[a];
		                    return;
		                  }
		                } catch (e) {
		                  if (typeof window !== 'undefined') {
		                    logger.warn(
		                      `Failed to parse "${name} {${value}}". If you are ` +
		                      'running this in a browser, we recommend disabling ' +
		                      'style parsing with the parseStyleAttributes option, ' +
		                      'since it only works in a node environment due to a ' +
		                      'postcss dependency. More info: ' +
		                      'https://github.com/apostrophecms/sanitize-html/issues/547'
		                    );
		                  }
		                  delete frame.attribs[a];
		                  return;
		                }
		              } else if (options.allowedStyles) {
		                throw new Error('allowedStyles option cannot be used together with parseStyleAttributes: false.');
		              }
		            }
		            result += ' ' + a;
		            if (value && value.length) {
		              result += '="' + escapeHtml(value, true) + '"';
		            } else if (options.allowedEmptyAttributes.includes(a)) {
		              result += '=""';
		            }
		          } else {
		            delete frame.attribs[a];
		          }
		        });
		      }
		      if (options.selfClosing.indexOf(name) !== -1) {
		        result += ' />';
		      } else {
		        result += '>';
		        if (frame.innerText && !hasText) {
		          const escaped = escapeHtml(frame.innerText);
		          if (options.textFilter) {
		            result += options.textFilter(escaped, name);
		          } else {
		            result += escaped;
		          }
		          addedText = true;
		        }
		      }
		      if (skip) {
		        result = tempResult + escapeHtml(result);
		        tempResult = '';
		      }
		      frame.openingTagLength = result.length - frame.tagPosition;
		    },
		    ontext: function(text) {
		      updateRawTextRegion();
		      if (skipText || skipRawText) {
		        return;
		      }
		      const lastFrame = stack[stack.length - 1];
		      let tag;

		      if (lastFrame) {
		        tag = lastFrame.tag;
		        // If inner text was set by transform function then let's use it
		        text = lastFrame.innerText !== undefined ? lastFrame.innerText : text;
		      }

		      if (options.disallowedTagsMode === 'completelyDiscard' && !tagAllowed(tag)) {
		        text = '';
		      } else if (tag && tagAllowed(tag) && (options.disallowedTagsMode === 'discard' || options.disallowedTagsMode === 'completelyDiscard') && tag === 'script') {
		        // htmlparser2 gives us this as-is. Escaping it ruins the content. Allowing
		        // script tags is, by definition, game over for XSS protection, so if that's
		        // your concern, don't allow them.
		        result += text;
		      } else if (tag && tagAllowed(tag) && (options.disallowedTagsMode === 'discard' || options.disallowedTagsMode === 'completelyDiscard') && tag === 'style') {
		        // Style tags have their own collection of XSS vectors, but their content
		        // must at least not become markup. Inside svg or math (allowed or not,
		        // as parsed or as output by `transformTags`), a browser may parse a
		        // <style> as an SVG or MathML element whose content is markup where
		        // htmlparser2 saw an HTML raw-text element (e.g. inside
		        // <annotation-xml>), or htmlparser2 may have decoded `&lt;` in its
		        // content, so a `<` could open a tag. There, write it as a CSS escape,
		        // which means the same in a stylesheet and is plain text in markup.
		        // Other stylesheets are left alone (GHSA-6wrv-5cp6-h3c5).
		        result += stack.some(frame => [ frame.tag, frame.name ].some(
		          name => name === 'svg' || name === 'math'
		        ))
		          ? text.replace(/</g, '\\3c ')
		          : text;
		      } else if (tag && tagAllowed(tag) && (options.disallowedTagsMode === 'discard' || options.disallowedTagsMode === 'completelyDiscard') && (tag === 'textarea' || tag === 'xmp')) {
		        // <textarea> and <xmp> hold text that must not be re-emitted verbatim:
		        // if a raw `<` survives into the output it can reopen a tag when the
		        // result is re-parsed by a browser, smuggling non-allowlisted markup
		        // through the allowlist (mutation-XSS, GHSA-jxwj-j7wr-gfrw — e.g. the
		        // `</textarea/>` solidus mis-close). We therefore ALWAYS escape this
		        // content rather than passing it through. Escaping unconditionally also
		        // closes the related SVG/MathML foreign-content bypass (where the HTML5
		        // parser treats <textarea>/<xmp> as ordinary foreign elements and a
		        // browser re-parses their contents as live markup, e.g.
		        // `<svg><textarea><img src=x onerror=alert(1)></textarea></svg>`): since
		        // we never re-emit raw text for these tags, no namespace check is
		        // needed. The two tags need different escaping because htmlparser2
		        // tokenizes them differently:
		        if (tag === 'xmp') {
		          // <xmp> is a raw-text (CDATA) element: entities are NOT decoded, so
		          // its content reaches us as raw source that is already entity-encoded.
		          // Escape only the angle brackets so a literal `<` cannot reopen a tag,
		          // while leaving `&` untouched to avoid double-encoding entities that
		          // are already encoded in the source.
		          result += text.replace(/</g, '&lt;').replace(/>/g, '&gt;');
		        } else {
		          // <textarea> is an RCDATA element: htmlparser2 (>= 11) decodes
		          // entities inside it, so its content reaches us as plain decoded text.
		          // It must therefore be fully escaped like any other text — escaping
		          // `&` as well as `<`/`>` — so entities round-trip faithfully (no
		          // double-encoding, see the CVE-2026-40186 regression tests) and no
		          // `<` can reopen a tag.
		          result += escapeHtml(text, false);
		        }
		        // Other "nonTextTags" like <option> are not raw text elements in
		        // htmlparser2, so their contents are decoded and must be escaped below
		        // like any other text (important to prevent XSS via entity-encoded
		        // payloads such as <option>&lt;script&gt;...&lt;/script&gt;</option>).
		      } else if (
		        // htmlparser2 treats <iframe> as a raw-text element, so markup inside
		        // (including after an unclosed <iframe>) arrives as a single text node.
		        // When the iframe is discarded, re-sanitize that fallback markup as HTML
		        // instead of escaping it as plain text (issue #5550).
		        // The nested call continues from the current depth so that
		        // `nestingLimit` applies to the whole output.
		        tag === 'iframe' &&
		        !tagAllowed(tag) &&
		        options.disallowedTagsMode === 'discard' &&
		        iframeFallbackDepth < MAX_IFRAME_FALLBACK_DEPTH
		      ) {
		        result += sanitizeHtml(text, options, {
		          depth,
		          iframeFallbackDepth: iframeFallbackDepth + 1
		        });
		      } else if (!addedText) {
		        const escaped = escapeHtml(text, false);
		        if (options.textFilter) {
		          result += options.textFilter(escaped, tag);
		        } else {
		          result += escaped;
		        }
		      }
		      if (stack.length) {
		        const frame = stack[stack.length - 1];
		        frame.text += text;
		      }
		    },
		    onclosetag: function(name, isImplied) {
		      if (options.onCloseTag) {
		        options.onCloseTag(name, isImplied);
		      }

		      updateRawTextRegion();
		      if (skipRawText) {
		        // Still inside the browser's raw text: only close elements that were
		        // opened before the discarded region, so the output stays balanced.
		        const lastFrame = stack[stack.length - 1];
		        if (!lastFrame || lastFrame.tag !== name) {
		          return;
		        }
		      } else if (skipText) {
		        skipTextDepth--;
		        if (!skipTextDepth) {
		          skipText = false;
		          if (rawTextEnd !== null) {
		            // htmlparser2 closed the element implicitly (e.g. an ancestor's
		            // end tag) before the browser would. Close its frame below, but
		            // keep discarding up to the browser's end tag.
		            skipRawText = true;
		          }
		        } else {
		          return;
		        }
		      }

		      const frame = stack.pop();
		      if (!frame) {
		        // Do not crash on bad markup
		        return;
		      }

		      if (frame.tag !== name) {
		        // Another case of bad markup.
		        // Push to stack, so that it will be used in future closing tags.
		        stack.push(frame);
		        return;
		      }

		      skipText = options.enforceHtmlBoundary ? name === 'html' : false;
		      depth--;
		      const skip = skipMap[depth];
		      if (skip) {
		        delete skipMap[depth];
		        if (options.disallowedTagsMode === 'discard' || options.disallowedTagsMode === 'completelyDiscard') {
		          frame.updateParentNodeText();
		          return;
		        }
		        tempResult = result;
		        result = '';
		      }

		      if (transformMap[depth]) {
		        name = transformMap[depth];
		        delete transformMap[depth];
		      }

		      if (options.exclusiveFilter) {
		        const filterResult = options.exclusiveFilter(frame);
		        if (filterResult === 'excludeTag') {
		          if (skip) {
		            // no longer escaping the tag since it's not added at all
		            result = tempResult;
		            tempResult = '';
		          }
		          // remove the opening tag from the result
		          result = result.substring(0, frame.tagPosition) +
		            result.substring(frame.tagPosition + frame.openingTagLength);
		          return;
		        } else if (filterResult) {
		          result = result.substring(0, frame.tagPosition);
		          return;
		        }
		      }

		      frame.updateParentNodeMediaChildren();
		      frame.updateParentNodeText();

		      if (
		        // Already output />
		        options.selfClosing.indexOf(name) !== -1 ||
		        // Escaped tag, closing tag is implied
		        (isImplied && !tagAllowed(name) && [ 'escape', 'recursiveEscape' ].indexOf(options.disallowedTagsMode) >= 0)
		      ) {
		        if (skip) {
		          result = tempResult;
		          tempResult = '';
		        }
		        return;
		      }

		      result += '</' + name + '>';
		      if (skip) {
		        result = tempResult + escapeHtml(result);
		        tempResult = '';
		      }
		      addedText = false;
		    }
		  }, options.parser);
		  parser.write(html);
		  parser.end();

		  if (options.disallowedTagsMode === 'escape' || options.disallowedTagsMode === 'recursiveEscape') {
		    const lastParsedIndex = parser.endIndex;
		    if (lastParsedIndex != null && lastParsedIndex >= 0 &&
		        lastParsedIndex < html.length) {
		      const unparsed = html.substring(lastParsedIndex);
		      result += escapeHtml(unparsed);
		    } else if ((lastParsedIndex == null || lastParsedIndex < 0) && html.length > 0 && result === '') {
		      result = escapeHtml(html);
		    }
		  }

		  return result;

		  function initializeState() {
		    result = '';
		    depth = baseDepth;
		    stack = [];
		    skipMap = {};
		    transformMap = {};
		    skipText = false;
		    skipTextDepth = 0;
		    rawTextEnd = null;
		    skipRawText = false;
		  }

		  // Leave the raw text region once the parser reaches the offset where the
		  // browser ends it.
		  function updateRawTextRegion() {
		    if (rawTextEnd !== null && parser.startIndex >= rawTextEnd) {
		      rawTextEnd = null;
		      skipRawText = false;
		    }
		  }

		  // Offset of the end tag that ends a raw text element in a browser: the
		  // first case-insensitive `</name` followed by HTML whitespace, `/` or `>`.
		  // With no such end tag the element runs to the end of the input.
		  function findRawTextEnd(tagName, from) {
		    const re = new RegExp('</' + tagName + '[\\t\\n\\f\\r />]', 'ig');
		    re.lastIndex = from;
		    const match = re.exec(html);
		    return match ? match.index : Infinity;
		  }

		  function escapeHtml(s, quote) {
		    if (typeof (s) !== 'string') {
		      s = s + '';
		    }
		    if (options.parser.decodeEntities) {
		      s = s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
		      if (quote) {
		        s = s.replace(/"/g, '&quot;');
		      }
		    }
		    // TODO: this is inadequate because it will pass `&0;`. This approach
		    // will not work, each & must be considered with regard to whether it
		    // is followed by a 100% syntactically valid entity or not, and escaped
		    // if it is not. If this bothers you, don't set parser.decodeEntities
		    // to false. (The default is true.)
		    s = s.replace(/&(?![a-zA-Z0-9#]+;)/g, '&amp;') // Match ampersands not part of existing HTML entity
		      .replace(/</g, '&lt;')
		      .replace(/>/g, '&gt;');
		    if (quote) {
		      s = s.replace(/"/g, '&quot;');
		    }
		    return s;
		  }

		  function naughtyHref(name, href) {
		    // Resolve the per-tag scheme allowlist if one is configured for
		    // this tag, otherwise fall back to the global allowedSchemes.
		    const allowedSchemes = has(options.allowedSchemesByTag, name)
		      ? options.allowedSchemesByTag[name]
		      : (options.allowedSchemes || []);
		    return launderNaughtyHref(href, {
		      allowedSchemes,
		      allowProtocolRelative: options.allowProtocolRelative
		    });
		  }

		  function isRefresh(attribs) {
		    return Object.keys(attribs).some(function(a) {
		      return a.toLowerCase() === 'http-equiv' &&
		        String(attribs[a]).trim().toLowerCase() === 'refresh';
		    });
		  }

		  // True if the `content` of a `<meta http-equiv="refresh">` must be dropped:
		  // its destination URL fails the scheme policy, or it cannot be parsed as a
		  // refresh at all (a browser would ignore it then, so nothing is lost).
		  // Extracts the URL the way the HTML standard's "shared declarative refresh
		  // steps" do, so that spelling, separator, quoting and case variations of
		  // `url=`, or no `url=` at all, all yield the URL a browser would navigate to.
		  function naughtyRefresh(content) {
		    const input = String(content);
		    const isWhitespace = function(c) {
		      return c === ' ' || c === '\t' || c === '\n' || c === '\f' || c === '\r';
		    };
		    let position = 0;
		    const skipWhitespace = function() {
		      while (position < input.length && isWhitespace(input[position])) {
		        position++;
		      }
		    };
		    const lowerAt = function(i) {
		      return (input[i] || '').toLowerCase();
		    };
		    skipWhitespace();
		    const timeStart = position;
		    while (position < input.length && /[0-9.]/.test(input[position])) {
		      position++;
		    }
		    if (position === timeStart) {
		      return true;
		    }
		    if (position < input.length) {
		      const c = input[position];
		      if (c !== ';' && c !== ',' && !isWhitespace(c)) {
		        return true;
		      }
		      skipWhitespace();
		      if (input[position] === ';' || input[position] === ',') {
		        position++;
		      }
		      skipWhitespace();
		    }
		    if (position >= input.length) {
		      // No URL: refreshes the current document
		      return false;
		    }
		    let url = input.slice(position);
		    let quoted = true;
		    if (lowerAt(position) === 'u') {
		      quoted = false;
		      if (lowerAt(position + 1) === 'r' && lowerAt(position + 2) === 'l') {
		        position += 3;
		        skipWhitespace();
		        if (input[position] === '=') {
		          position++;
		          skipWhitespace();
		          quoted = true;
		        }
		      }
		    }
		    if (quoted) {
		      const quote = input[position];
		      if (quote === '"' || quote === '\'') {
		        position++;
		      }
		      url = input.slice(position);
		      if (quote === '"' || quote === '\'') {
		        const end = url.indexOf(quote);
		        if (end !== -1) {
		          url = url.slice(0, end);
		        }
		      }
		    }
		    return naughtyHref('meta', url);
		  }

		  // True if this is an SVG SMIL animation element that animates a URL-bearing
		  // attribute, e.g. `<animate attributeName="href" values="#safe;javascript:...">`.
		  //
		  // Such an element carries no URL of its own: the browser copies the animation
		  // values into the target attribute *after* sanitization, so a `javascript:`
		  // destination reaches a live link sink without ever being scheme checked.
		  // `values` compounds this, because it is a semicolon-separated LIST of
		  // destinations: checking it as one flat URL only validates its first entry, so
		  // a leading `#safe` fragment carries the rest of the list past the policy.
		  //
		  // Re-checking each entry of each value attribute would leave the safety of the
		  // output resting on our imitation of SMIL list parsing, so we reject the
		  // animation on the strength of its target instead. Animations of attributes
		  // that are not URL sinks, such as `fill` or `opacity`, are unaffected.
		  function animatesUrlAttribute(name, attribs) {
		    // In an XML serialization a prefixed name such as `svg:animate` is the same
		    // element as `animate`, so match on the parts of the name
		    // (GHSA-374f-7chj-9948).
		    if (!nameParts(name).some(part => svgAnimationTags.includes(part))) {
		      return false;
		    }
		    const schemeCheckedAttributes = options.allowedSchemesAppliedToAttributes || [];
		    return Object.keys(attribs || {}).some(function(attributeName) {
		      if (!nameParts(attributeName).includes('attributename')) {
		        return false;
		      }
		      const target = (attribs[attributeName] || '').trim().toLowerCase();
		      // The target may be namespace prefixed (`xlink:href`), and which prefixes
		      // are in scope depends on the document. Browsers also differ in how they
		      // split a name with more than one colon: current Chrome resolves
		      // `xlink:href:x` to `xlink:href` (GHSA-8g6g-w2rq-xcmc). So consider the
		      // full name and every part of it.
		      return schemeCheckedAttributes.includes(target) ||
		        nameParts(target).some(part => alwaysUrlAttributes.includes(part) ||
		          schemeCheckedAttributes.includes(part));
		    });
		  }

		  // The lowercased parts of a name between colons, any of which a browser may
		  // take as its local name.
		  function nameParts(name) {
		    return name.toLowerCase().split(':').map(part => part.trim());
		  }

		  function parseUrl(value) {
		    value = value.replace(/^(\w+:)?\s*[\\/]\s*[\\/]/, '$1//');
		    if (value.startsWith('relative:')) {
		      // An attempt to exploit our workaround for base URLs being
		      // mandatory for relative URL validation in the WHATWG
		      // URL parser, reject it
		      throw new Error('relative: exploit attempt');
		    }
		    // naughtyHref is in charge of whether protocol relative URLs
		    // are cool. Here we are concerned just with allowed hostnames and
		    // whether to allow relative URLs.
		    //
		    // Build a placeholder "base URL" against which any reasonable
		    // relative URL may be parsed successfully
		    let base = 'relative://relative-site';
		    for (let i = 0; (i < 100); i++) {
		      base += `/${i}`;
		    }

		    const parsed = new URL(value, base);

		    const isRelativeUrl = parsed && parsed.hostname === 'relative-site' && parsed.protocol === 'relative:';
		    return {
		      isRelativeUrl,
		      url: parsed
		    };
		  }
		  /**
		   * Filters user input css properties by allowlisted regex attributes.
		   * Modifies the abstractSyntaxTree object.
		   *
		   * @param {object} abstractSyntaxTree  - Object representation of CSS attributes.
		   * @property {array[Declaration]} abstractSyntaxTree.nodes[0] -
		   * Each object contains prop and value key, i.e { prop: 'color', value: 'red' }.
		   * @param {object} allowedStyles       - Keys are properties (i.e color),
		   * value is list of permitted regex rules (i.e /green/i).
		   * @return {object}                    - The modified tree.
		   */
		  function filterCss(abstractSyntaxTree, allowedStyles) {
		    if (!allowedStyles) {
		      return abstractSyntaxTree;
		    }

		    const astRules = abstractSyntaxTree.nodes[0];
		    let selectedRule;

		    // Merge global and tag-specific styles into new AST.
		    if (allowedStyles[astRules.selector] && allowedStyles['*']) {
		      selectedRule = mergeStyles(
		        allowedStyles[astRules.selector],
		        allowedStyles['*']
		      );
		    } else {
		      selectedRule = allowedStyles[astRules.selector] || allowedStyles['*'];
		    }

		    if (selectedRule) {
		      abstractSyntaxTree.nodes[0].nodes = astRules.nodes
		        .reduce(filterDeclarations(selectedRule), []);
		    }

		    return abstractSyntaxTree;
		  }

		  /**
		   * Extracts the style attributes from an AbstractSyntaxTree and formats those
		   * values in the inline style attribute format.
		   *
		   * @param  {AbstractSyntaxTree} filteredAST
		   * @return {string}             - Example:
		   * "color:yellow;text-align:center !important;font-family:helvetica;"
		   */
		  function stringifyStyleAttributes(filteredAST) {
		    return filteredAST.nodes[0].nodes
		      .reduce(function(extractedAttributes, attrObject) {
		        extractedAttributes.push(
		          `${attrObject.prop}:${attrObject.value}${attrObject.important ? ' !important' : ''}`
		        );
		        return extractedAttributes;
		      }, [])
		      .join(';');
		  }

		  /**
		    * Filters the existing attributes for the given property. Discards any attributes
		    * which don't match the allowlist.
		    *
		    * @param  {object} selectedRule - Example: { color: red, font-family: helvetica }
		    * @param  {array} allowedDeclarationsList - List of declarations
		    * which pass the allowlist.
		    * @param  {object} attributeObject - Object representing the current css property.
		    * @property {string} attributeObject.type - Typically 'declaration'.
		    * @property {string} attributeObject.prop - The CSS property, i.e 'color'.
		    * @property {string} attributeObject.value - The corresponding value to
		    * the css property, i.e 'red'.
		    * @return {function} - When used in Array.reduce,
		    * will return an array of Declaration objects
		    */
		  function filterDeclarations(selectedRule) {
		    return function (allowedDeclarationsList, attributeObject) {
		      // If this property is allowlisted...
		      if (has(selectedRule, attributeObject.prop)) {
		        const matchesRegex = selectedRule[attributeObject.prop]
		          .some(function(regularExpression) {
		            return regularExpression.test(attributeObject.value);
		          });

		        if (matchesRegex) {
		          allowedDeclarationsList.push(attributeObject);
		        }
		      }
		      return allowedDeclarationsList;
		    };
		  }

		  function filterClasses(classes, allowed, allowedGlobs) {
		    if (!allowed) {
		      // The class attribute is allowed without filtering on this tag
		      return classes;
		    }
		    classes = classes.split(/\s+/);
		    return classes.filter(function(clss) {
		      return allowed.indexOf(clss) !== -1 || allowedGlobs.some(function(glob) {
		        return glob.test(clss);
		      });
		    }).join(' ');
		  }
		}

		// Defaults are accessible to you so that you can use them as a starting point
		// programmatically if you wish

		const htmlParserDefaults = {
		  decodeEntities: true
		};
		sanitizeHtml.defaults = {
		  allowedTags: [
		    // Sections derived from MDN element categories and limited to the more
		    // benign categories.
		    // https://developer.mozilla.org/en-US/docs/Web/HTML/Element
		    // Content sectioning
		    'address', 'article', 'aside', 'footer', 'header',
		    'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'hgroup',
		    'main', 'nav', 'section',
		    // Text content
		    'blockquote', 'dd', 'div', 'dl', 'dt', 'figcaption', 'figure',
		    'hr', 'li', 'menu', 'ol', 'p', 'pre', 'ul',
		    // Inline text semantics
		    'a', 'abbr', 'b', 'bdi', 'bdo', 'br', 'cite', 'code', 'data', 'dfn',
		    'em', 'i', 'kbd', 'mark', 'q',
		    'rb', 'rp', 'rt', 'rtc', 'ruby',
		    's', 'samp', 'small', 'span', 'strong', 'sub', 'sup', 'time', 'u', 'var', 'wbr',
		    // Table content
		    'caption', 'col', 'colgroup', 'table', 'tbody', 'td', 'tfoot', 'th',
		    'thead', 'tr'
		  ],
		  // Tags that cannot be boolean
		  nonBooleanAttributes: [
		    'abbr', 'accept', 'accept-charset', 'accesskey', 'action',
		    'allow', 'alt', 'as', 'autocapitalize', 'autocomplete',
		    'blocking', 'charset', 'cite', 'class', 'color', 'cols',
		    'colspan', 'content', 'contenteditable', 'coords', 'crossorigin',
		    'data', 'datetime', 'decoding', 'dir', 'dirname', 'download',
		    'draggable', 'enctype', 'enterkeyhint', 'fetchpriority', 'for',
		    'form', 'formaction', 'formenctype', 'formmethod', 'formtarget',
		    'headers', 'height', 'hidden', 'high', 'href', 'hreflang',
		    'http-equiv', 'id', 'imagesizes', 'imagesrcset', 'inputmode',
		    'integrity', 'is', 'itemid', 'itemprop', 'itemref', 'itemtype',
		    'kind', 'label', 'lang', 'list', 'loading', 'low', 'max',
		    'maxlength', 'media', 'method', 'min', 'minlength', 'name',
		    'nonce', 'optimum', 'pattern', 'ping', 'placeholder', 'popover',
		    'popovertarget', 'popovertargetaction', 'poster', 'preload',
		    'referrerpolicy', 'rel', 'rows', 'rowspan', 'sandbox', 'scope',
		    'shape', 'size', 'sizes', 'slot', 'span', 'spellcheck', 'src',
		    'srcdoc', 'srclang', 'srcset', 'start', 'step', 'style',
		    'tabindex', 'target', 'title', 'translate', 'type', 'usemap',
		    'value', 'width', 'wrap',
		    // Event handlers
		    'onauxclick', 'onafterprint', 'onbeforematch', 'onbeforeprint',
		    'onbeforeunload', 'onbeforetoggle', 'onblur', 'oncancel',
		    'oncanplay', 'oncanplaythrough', 'onchange', 'onclick', 'onclose',
		    'oncontextlost', 'oncontextmenu', 'oncontextrestored', 'oncopy',
		    'oncuechange', 'oncut', 'ondblclick', 'ondrag', 'ondragend',
		    'ondragenter', 'ondragleave', 'ondragover', 'ondragstart',
		    'ondrop', 'ondurationchange', 'onemptied', 'onended',
		    'onerror', 'onfocus', 'onformdata', 'onhashchange', 'oninput',
		    'oninvalid', 'onkeydown', 'onkeypress', 'onkeyup',
		    'onlanguagechange', 'onload', 'onloadeddata', 'onloadedmetadata',
		    'onloadstart', 'onmessage', 'onmessageerror', 'onmousedown',
		    'onmouseenter', 'onmouseleave', 'onmousemove', 'onmouseout',
		    'onmouseover', 'onmouseup', 'onoffline', 'ononline', 'onpagehide',
		    'onpageshow', 'onpaste', 'onpause', 'onplay', 'onplaying',
		    'onpopstate', 'onprogress', 'onratechange', 'onreset', 'onresize',
		    'onrejectionhandled', 'onscroll', 'onscrollend',
		    'onsecuritypolicyviolation', 'onseeked', 'onseeking', 'onselect',
		    'onslotchange', 'onstalled', 'onstorage', 'onsubmit', 'onsuspend',
		    'ontimeupdate', 'ontoggle', 'onunhandledrejection', 'onunload',
		    'onvolumechange', 'onwaiting', 'onwheel'
		  ],
		  disallowedTagsMode: 'discard',
		  allowedAttributes: {
		    a: [ 'href', 'name', 'target' ],
		    // We don't currently allow img itself by default, but
		    // these attributes would make sense if we did.
		    img: [ 'src', 'srcset', 'alt', 'title', 'width', 'height', 'loading' ]
		  },
		  allowedEmptyAttributes: [
		    'alt'
		  ],
		  // Lots of these won't come up by default because we don't allow them
		  selfClosing: [ 'img', 'br', 'hr', 'area', 'base', 'basefont', 'input', 'link', 'meta', 'col' ],
		  // URL schemes we permit
		  allowedSchemes: [ 'http', 'https', 'ftp', 'mailto', 'tel' ],
		  allowedSchemesByTag: {},
		  allowedSchemesAppliedToAttributes: [
		    'href', 'src', 'cite',
		    'action', 'formaction', 'data', 'xlink:href',
		    'poster', 'background', 'ping',
		    'longdesc', 'usemap', 'codebase', 'classid', 'archive',
		    'profile', 'manifest', 'itemid',
		    'dynsrc', 'lowsrc'
		  ],
		  allowProtocolRelative: true,
		  enforceHtmlBoundary: false,
		  parseStyleAttributes: true,
		  preserveEscapedAttributes: false
		};

		sanitizeHtml.simpleTransform = function(newTagName, newAttribs, merge) {
		  merge = (merge === undefined) ? true : merge;
		  newAttribs = newAttribs || {};

		  return function(tagName, attribs) {
		    let attrib;
		    if (merge) {
		      for (attrib in newAttribs) {
		        attribs[attrib] = newAttribs[attrib];
		      }
		    } else {
		      attribs = newAttribs;
		    }

		    return {
		      tagName: newTagName,
		      attribs
		    };
		  };
		};
		return sanitizeHtml_1;
	}

	var sanitizeHtmlExports = /*@__PURE__*/ requireSanitizeHtml();
	var sanitizeHtml = /*@__PURE__*/getDefaultExportFromCjs(sanitizeHtmlExports);

	// Update config not to allow table related tags
	const disallowedTags = ["table", "tbody", "td", "tfoot", "th", "thead", "tr"];
	const allowedTags = sanitizeHtml.defaults.allowedTags.filter(tag => !disallowedTags.includes(tag));

	const TYPE_AUTONUMBER = 'autonumber';
	const HEADER_AUTONUMBER = '#';

	/**
	 * Create table object from source.
	 * @param {Object} source Table source.
	 * @returns {{ columns: Column[], rows: Row[]}} Table object.
	 */
	const parseTable = (source) => {
	  const table = {
	    columns: generateHeader(source.columns),
	    rows: [],
	  };

	  table.rows.push(...generateRows(table.columns, source.rows));

	  return table
	};

	/**
	 * Generate header object.
	 * @param {Object} columns Source data to convert to table
	 * @returns {Column[]} Column object
	 */
	function generateHeader(columns) {
	  return columns.map(key => {
	    const column = {
	      label: (!!key.allowHtmlHeader ? sanitize(key.label) : escapeAll(key.label)) || '',
	      source: key.source || '',
	      allowHtmlHeader: !!key.allowHtmlHeader,
	      allowHtmlContent: !!key.allowHtmlContent,
	      type: key.type,
	      align: key.align,
	    };

	    // Special column: auto numbering
	    if (key.type === TYPE_AUTONUMBER) {
	      column.label = column.label || HEADER_AUTONUMBER;
	      column.startFrom = key.startFrom || 1;
	      column.__autonumber__ = column.startFrom;
	      // default align is right
	      column.align = column.align || 'right';
	    }

	    // Remove undefined keys
	    Object.keys(column).forEach((k) => column[k] == null && delete column[k]);
	    return column
	  })
	}

	/**
	 * 
	 * @param {Column[]} columns Column list
	 * @param {Object[]} rows Row sources
	 * @returns {Cell[]} Row objects
	 */
	function generateRows(columns, rows) {
	  return (rows || []).map(source =>
	    columns.map(head => {
	      function getContent() {
	        // Raw column: rendering as HTML (not secure)
	        if (head.allowHtmlContent) {
	          return sanitize(source[head.source]) || ''
	    
	        // Auto numbering column
	        } else if (head.type === TYPE_AUTONUMBER) {
	          return (head.__autonumber__++).toString()
	        }
	  
	        // Standard column: rendering as text
	        return escapeAll(source[head.source]) || ''
	      }
	      const cell = {
	        content: getContent(),
	        align: head.align,
	      };
	      // Remove undefined keys
	      Object.keys(cell).forEach((k) => cell[k] == null && delete cell[k]);
	      return cell
	    })
	  )
	}

	/** Sanitize with custom configuration. */
	function sanitize(dirty) {
	  return sanitizeHtml(dirty, { allowedTags })
	}
	/** Escape all tags. */
	function escapeAll(dirty) {
	  return sanitizeHtml(dirty, {
	    allowedTags: [],
	    allowedAttributes: {},
	    disallowedTagsMode: 'escape',
	  })
	}

	const convert2table = (yaml) => {
	  let data;
	  try {
	    data = load(yaml);
	  } catch (err) {
	    console.error(err);
	    return null
	  }
	  if (!data || !data.rows) {
	    return null
	  }
	  if (!data.columns) {
	    // Use the first row's property name as header
	    data.columns = Object.keys(data.rows[0]).map(key => ({
	      label: key,
	      source: key,
	    }));
	  }

	  const tableData = parseTable(data);
	  if (tableData.columns.length === 0) return null

	  // header
	  return `| ${tableData.columns.map(h => h.label).join(' | ')} |\n`
	    // separator
	    + `|${tableData.columns.map(h =>
      h.align === 'left' ? ':---'
      : h.align === 'center' ? ':--:'
      : h.align === 'right' ? '---:'
      : '----'
    ).join('|')}|\n`
	    // rows
	    + tableData.rows.map(r => 
	        `| ${r.map(cell =>
          cell.content.replaceAll('\n','<br/>').replaceAll('|', '\\|')
        ).join(' | ')} |`
	      ).join('\n')
	};

	const LANG = 'yamltable';

	const docsifyYamlTablePlugin = (hook, vm) => {
	  hook.beforeEach(function(content) {
	    // get yamltable code blocks
	    var regexp = new RegExp("^(```|~~~)(?:" + LANG + ")?\\n([\\s\\S]+?)\\1", "gm");

	    // replace matched blocks
	    return content.replace(regexp, function(matched, capture1, capture2){
	      // matched is matched string. will return this when failing to convert.
	      // capture1 is ``` or ~~~, not used.
	      // capture2 is content of the matched code block.
	      var convertedTable = convert2table(capture2);
	      return !!convertedTable ? convertedTable : matched
	    })
	  });
	};

	window.$docsify = window.$docsify || {};
	window.$docsify.plugins = (window.$docsify.plugins || []).concat([docsifyYamlTablePlugin]);

})();
