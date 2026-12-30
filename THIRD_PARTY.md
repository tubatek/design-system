# Third-party components

The package exposes optional peers. Install the peers used by your application. These libraries are resolved from the consuming project. No vendor tarballs or framework source trees are included in the package.

| Peer | Tested | License | Use |
| --- | --- | --- | --- |
| vue | 3.5.48 | MIT | Vue controls and Vue adapter |
| react | 19.3.1 | MIT | React adapter |
| react-dom | 19.3.1 | MIT | React rendering |
| @tubatek/mfe | 1.1.2 | Apache-2.0 | Workspace runtime and adapter types |

The repository lockfile records build and test dependencies. The generated CycloneDX inventory covers the build. Review the corresponding licenses and preserve applicable notices if distributing dependencies with an application.

The repository contains a frozen @tubatek/mfe 1.0.0 build fixture under
packages/vendor, including its Apache-2.0 LICENSE and NOTICE. Historical UI
archives in packages/release retain their original metadata. These archives
are excluded from the npm and CDN distributions. The adapter smoke test also
installs the pinned MFE 1.1.2 archive from the public npm registry.
