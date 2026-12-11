/*
 * This file is part of AtomVM.
 *
 * Copyright 2026 Davide Bettio <davide@uninstall.it>
 *
 * SPDX-License-Identifier: Apache-2.0 OR LGPL-2.1-or-later
 */

/*
 * ExDoc version dropdown configuration (`versionNodes`) shared across published
 * ExDoc builds via `<version>/docs_config.js -> ../docs_config.js` symlinks.
 * Keep this list in sync with /versions.json.
 */
var versionNodes = [
  { version: "main branch (unstable)", url: "/main" },
  { version: "release-0.7 branch (unreleased)", url: "/release-0.7", latest: true },
  { version: "v0.7.0-beta.0", url: "/v0.7.0-beta.0" },
  { version: "v0.7.0-alpha.1", url: "/v0.7.0-alpha.1" },
  { version: "v0.7.0-alpha.0", url: "/v0.7.0-alpha.0" },
  { version: "release-0.6 branch (unreleased)", url: "/release-0.6" },
  { version: "v0.6.6", url: "/v0.6.6" },
  { version: "v0.6.5", url: "/v0.6.5" },
  { version: "v0.6.4", url: "/v0.6.4" },
  { version: "v0.6.3", url: "/v0.6.3" },
  { version: "v0.6.2", url: "/v0.6.2" },
  { version: "v0.6.1", url: "/v0.6.1" },
  { version: "v0.6.0", url: "/v0.6.0" },
  { version: "v0.5.0", url: "/v0.5.0" }
];
