# Coordinates to Country API

This is a simple Node.js Express server to convert coordinates into ISO 3166 alpha-2 or alpha-3 country codes.

## Credits

- [country-iso](https://github.com/simonepri/country-iso)
- [country-iso-3-to-2](https://github.com/vtex/country-iso-3-to-2)

## Usage

There is only one useful endpoint:

```txt
GET /:latitude/:longitude
```

There is also a heartbeat endpoint which always returns 200:

```txt
GET /health
```

> [!Note]
> The heartbeat endpoint's response does **not** follow the structure described below. Instead, it returns a JSON object containing the server uptime in seconds.

## Response structure

Responses are formatted as JSON.

### 200 response

```jsonc
{
  "error": null,
  "iso2": "PL", // can be null
  "iso3": "POL",
}
```

### 429 response (>10 requests in 10s)

```json
{
  "error": "Rate limit exceeded",
  "iso2": null,
  "iso3": null
}
```

## Copyright

SPDX-License-Identifier: AGPL-3.0-or-later

Coordinates to Country API

Copyright © 2025-2026 Konrad Guzek

The file `iso3-to-2.ts` is an adaptation of source code released under the MIT license, available at [vtex/country-iso-3-to-2](https://github.com/vtex/country-iso-3-to-2).
This project, including that file, is released under the GNU Affero General Public License v3.
