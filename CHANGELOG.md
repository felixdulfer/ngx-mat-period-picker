## [0.22.10](https://github.com/felixdulfer/ngx-mat-period-picker/compare/v0.22.9...v0.22.10) (2026-12-30)


### Performance Improvements

* **year-month-field:** compute display value instead of template method call ([#79](https://github.com/felixdulfer/ngx-mat-period-picker/issues/79)) ([92c2f15](https://github.com/felixdulfer/ngx-mat-period-picker/commit/92c2f153d0503dcf3a427c42b593f0d4651d4270))

## [0.22.9](https://github.com/felixdulfer/ngx-mat-period-picker/compare/v0.22.8...v0.22.9) (2026-12-27)


### Bug Fixes

* **lib:** declare angular forms as a peer dependency ([#77](https://github.com/felixdulfer/ngx-mat-period-picker/issues/77)) ([146fbec](https://github.com/felixdulfer/ngx-mat-period-picker/commit/146fbec8504bdddd198dba0fdd6e8fe2cc5ab83c))

## [0.22.8](https://github.com/felixdulfer/ngx-mat-period-picker/compare/v0.22.7...v0.22.8) (2026-12-03)


### Bug Fixes

* dispose picker overlay on destroy and sync end control on present writevalue ([#69](https://github.com/felixdulfer/ngx-mat-period-picker/issues/69)) ([970edfe](https://github.com/felixdulfer/ngx-mat-period-picker/commit/970edfecd543e1384eeed4bafb3da5b373293c1a))
* enforce min/max year limits in picker and forward them from the field ([#68](https://github.com/felixdulfer/ngx-mat-period-picker/issues/68)) ([2f19106](https://github.com/felixdulfer/ngx-mat-period-picker/commit/2f191068d91cb6ff77cd8f25a7c0004da6f4cef1))

## [0.22.7](https://github.com/felixdulfer/ngx-mat-period-picker/compare/v0.22.6...v0.22.7) (2026-12-03)


### Bug Fixes

* **year-month-field:** honor disabled state from forms and align width rule ([#65](https://github.com/felixdulfer/ngx-mat-period-picker/issues/65)) ([8706b8a](https://github.com/felixdulfer/ngx-mat-period-picker/commit/8706b8ae91a083ecacf92d40949c43b510765539))

## [0.22.6](https://github.com/felixdulfer/ngx-mat-period-picker/compare/v0.22.5...v0.22.6) (2026-12-03)


### Bug Fixes

* **locale:** keep current locale on partial config updates ([#67](https://github.com/felixdulfer/ngx-mat-period-picker/issues/67)) ([f1092f6](https://github.com/felixdulfer/ngx-mat-period-picker/commit/f1092f649e01d89e79f5d599e852334cba1c3372))
* **period-picker:** emit present toggle changes and drop unused imports ([#64](https://github.com/felixdulfer/ngx-mat-period-picker/issues/64)) ([0a82504](https://github.com/felixdulfer/ngx-mat-period-picker/commit/0a82504edf3c669fb56c6543e85f3cc16b53fd53))

## [0.22.5](https://github.com/felixdulfer/ngx-mat-period-picker/compare/v0.22.4...v0.22.5) (2026-12-02)


### Bug Fixes

* **deps:** sync lockfile with @typescript-eslint/parser 8.74.0 ([cdf9d38](https://github.com/felixdulfer/ngx-mat-period-picker/commit/cdf9d386d4978089ec8d8b05b9708d15855b6f37))

## [0.22.4](https://github.com/felixdulfer/ngx-mat-period-picker/compare/v0.22.3...v0.22.4) (2026-11-27)


### Bug Fixes

* **security:** raise Angular peer floors to fully patched versions ([#61](https://github.com/felixdulfer/ngx-mat-period-picker/issues/61)) ([5173a11](https://github.com/felixdulfer/ngx-mat-period-picker/commit/5173a1126bf4c58786724cbeab05021270a6381f)), closes [hi#severity](https://github.com/hi/issues/severity)

## [0.22.3](https://github.com/felixdulfer/ngx-mat-period-picker/compare/v0.22.2...v0.22.3) (2026-11-24)


### Bug Fixes

* **security:** tighten Angular peer ranges to patched versions ([#60](https://github.com/felixdulfer/ngx-mat-period-picker/issues/60)) ([4af1e61](https://github.com/felixdulfer/ngx-mat-period-picker/commit/4af1e61f96b24d964f9ed0f05f212a18ea3f7a4e))

## [0.22.2](https://github.com/felixdulfer/ngx-mat-period-picker/compare/v0.22.1...v0.22.2) (2026-11-24)


### Bug Fixes

* **security:** raise esbuild override above patched 0.28.1 and drop inert overrides ([#58](https://github.com/felixdulfer/ngx-mat-period-picker/issues/58)) ([94b4e17](https://github.com/felixdulfer/ngx-mat-period-picker/commit/94b4e17a52813392508c99c25475a5172797d868))

## [0.22.1](https://github.com/felixdulfer/ngx-mat-period-picker/compare/v0.22.0...v0.22.1) (2026-11-24)


### Bug Fixes

* **security:** pin npm version in release workflow ([#57](https://github.com/felixdulfer/ngx-mat-period-picker/issues/57)) ([2e8f8f7](https://github.com/felixdulfer/ngx-mat-period-picker/commit/2e8f8f720f798c83554573adb39931eed0bc3661))

# [0.22.0](https://github.com/felixdulfer/ngx-mat-period-picker/compare/v0.21.0...v0.22.0) (2026-11-23)


### Features

* **skills:** add security-review skill for dependency audits ([c548bfe](https://github.com/felixdulfer/ngx-mat-period-picker/commit/c548bfe326d0f3d13c0069017622e1f3a60dc3d8))

# [0.21.0](https://github.com/felixdulfer/ngx-mat-period-picker/compare/v0.20.3...v0.21.0) (2026-11-18)


### Features

* **demo:** redesign preview page with Material 3 and dark/light/system theme toggle ([#54](https://github.com/felixdulfer/ngx-mat-period-picker/issues/54)) ([5125447](https://github.com/felixdulfer/ngx-mat-period-picker/commit/5125447a7a6af89cb10ccf59e723736c7ea6f4ba))

## [0.20.3](https://github.com/felixdulfer/ngx-mat-period-picker/compare/v0.20.2...v0.20.3) (2026-11-18)


### Bug Fixes

* **security:** update pnpm overrides to patch critical and high vulnerabilities ([#53](https://github.com/felixdulfer/ngx-mat-period-picker/issues/53)) ([1f27254](https://github.com/felixdulfer/ngx-mat-period-picker/commit/1f27254d4171c8c6dcc097e54f6cd9f066e882d6))

## [0.20.2](https://github.com/felixdulfer/ngx-mat-period-picker/compare/v0.20.1...v0.20.2) (2026-07-17)


### Bug Fixes

* **security:** patch vulnerable transitive deps and pin ci actions to commit shas ([#50](https://github.com/felixdulfer/ngx-mat-period-picker/issues/50)) ([8343c3a](https://github.com/felixdulfer/ngx-mat-period-picker/commit/8343c3a26ea1b05779e0316c3dbba94a16a687e0))

## [0.20.1](https://github.com/felixdulfer/ngx-mat-period-picker/compare/v0.20.0...v0.20.1) (2026-07-17)


### Bug Fixes

* **ci:** restore demo deploy by publishing to gh-pages branch ([#49](https://github.com/felixdulfer/ngx-mat-period-picker/issues/49)) ([b534739](https://github.com/felixdulfer/ngx-mat-period-picker/commit/b53473918a8f0b482fdc0c034400f940f8cf9fbd)), closes [#pages](https://github.com/felixdulfer/ngx-mat-period-picker/issues/pages)
