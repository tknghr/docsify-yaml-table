# Changelog

## [0.5.13] - 2026-12-28

### Security

- Fix [CVE-2026-137199](https://github.com/advisories/GHSA-ghv9-86vm-4v8m)
- Fix [CVE-2026-137198](https://github.com/advisories/GHSA-m6qr-m48x-3xhh)
- Fix [CVE-2026-137197](https://github.com/advisories/GHSA-w3gc-668g-rf8f)
- Fix [CVE-2026-145165](https://github.com/advisories/GHSA-42h4-gpjh-8xhf)
- Fix [CVE-2026-145168](https://github.com/advisories/GHSA-qx47-vpjg-465w)
- Fix [CVE-2026-145167](https://github.com/advisories/GHSA-f3vc-4w2g-4762)
- Fix [CVE-2026-145166](https://github.com/advisories/GHSA-5pwf-qwq7-cwxj)
- Fix [CVE-2026-145158](https://github.com/advisories/GHSA-pvqx-4ghw-x6gp)
- Fix [CVE-2026-145164](https://github.com/advisories/GHSA-67qx-9g9r-35qr)
- Fix [CVE-2026-141514](https://github.com/advisories/GHSA-3924-r96c-gp9w)
- Fix [CVE-2026-140012](https://github.com/advisories/GHSA-6jpm-p5cq-9q44)

### Changed

- Upgrade dependencies: `cross-spawn`, `domutils`, `minimatch`, `terser`
- Rebuild `dist` with the current dependencies

## [0.5.12] - 2026-11-14

### Security

- Fix [CVE-2026-93749](https://github.com/advisories/GHSA-68fv-2mgg-jv7q)
- Fix [CVE-2026-97711](https://github.com/advisories/GHSA-gfhx-hw2g-v5hg)
- Fix [CVE-2026-115897](https://github.com/advisories/GHSA-m5mm-p8h7-m29v)
- Fix [CVE-2026-118773](https://github.com/advisories/GHSA-3g3m-2fjr-6pw4)
- Fix [CVE-2026-118764](https://github.com/advisories/GHSA-g3hv-75wg-m249)

### Changed

- Upgrade dependencies: `sanitize-html`, `rollup`
- Override transitive deps: `source-map-js`, `serialize-javascript`, `glob`, `minimatch`

## [0.5.11] - 2026-11-03

### Security

- Fix [CVE-2026-113657](https://github.com/advisories/GHSA-374f-7chj-9948)
- Fix [CVE-2026-113661](https://github.com/advisories/GHSA-cv27-6wvh-8x7j)
- Fix [CVE-2026-113654](https://github.com/advisories/GHSA-x3q4-9hxx-gx8m)

### Changed

- Upgrade dependencies: `@rollup/plugin-terser`, `jest`, `js-yaml`, `rollup`, `sanitize-html`

## [0.5.3] - 2024-03-20

### Security

- Fix [CVE-2024-21501](https://github.com/advisories/GHSA-rm97-x556-q36h)

## [0.5.2] - 2023-12-17

### Security

- Fix [CVE-2023-45133](https://github.com/advisories/GHSA-67hx-6x53-jw92)

### Changed

- Upgrade dependencies: Rollup v4

## [0.5.1] - 2023-10-11

### Security

- Fix [CVE-2023-44270](https://github.com/advisories/GHSA-7fh5-64p2-3v2j)

## [0.5.0] - 2023-07-22

### ⚠ Breaking Changes

- Header options are now renamed to Column options. Need to change `headers` to `columns`.

## [0.4.2] - 2023-02-15

### Changed

- Upgrade dependencies: Rollup v3

### Security

- Fix [CVE-2022-25881](https://github.com/advisories/GHSA-rc47-6667-2j5j)

## [0.4.1] - 2023-01-11

### Security

- Fix [CVE-2022-46175](https://github.com/advisories/GHSA-9c47-m6qq-7p4h)

## [0.4.0] - 2022-10-01

### Added

- Allow no `headers`. The first row's properties will be headers.

## [0.3.2] - 2022-07-23

### Security

- Fix [CVE-2022-25858](https://github.com/advisories/GHSA-4wf5-vphf-c2xc)

## [0.3.1] - 2022-07-05

### Fixed

- Fixed text align for autonumber to be "right" as default.

## [0.3.0] - 2022-07-05

### Changed

- Changed hook to beforeEach from `afterEach`.
  - Now this package won't generate HTML tags directly but convert the code block to markdown table.  
    The table will be rendered by the markdown parser.


[0.5.3]: https://github.com/tknghr/docsify-yaml-table/compare/v0.5.2...v0.5.3
[0.5.2]: https://github.com/tknghr/docsify-yaml-table/compare/v0.5.1...v0.5.2
[0.5.1]: https://github.com/tknghr/docsify-yaml-table/compare/v0.5.0...v0.5.1
[0.5.0]: https://github.com/tknghr/docsify-yaml-table/compare/v0.4.2...v0.5.0
[0.4.2]: https://github.com/tknghr/docsify-yaml-table/compare/v0.4.1...v0.4.2
[0.4.1]: https://github.com/tknghr/docsify-yaml-table/compare/v0.4.0...v0.4.1
[0.4.0]: https://github.com/tknghr/docsify-yaml-table/compare/v0.3.2...v0.4.0
[0.3.2]: https://github.com/tknghr/docsify-yaml-table/compare/v0.3.1...v0.3.2
[0.3.1]: https://github.com/tknghr/docsify-yaml-table/compare/v0.3.0...v0.3.1
[0.3.0]: https://github.com/tknghr/docsify-yaml-table/compare/v0.2.0...v0.3.0
