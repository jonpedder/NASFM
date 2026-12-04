# OAuth deployment

**Status:** Public client registered; application integration is planned

## Registered application

- ArcGIS public client ID: `2eURPxapfMdaZiS7`
- Portal: `https://www.arcgis.com`
- Root GitHub Pages URL: `https://jonpedder.github.io/NASFM/`
- Primary OAuth redirect URL: `https://jonpedder.github.io/NASFM/oauth-callback.html`
- Versioned public configuration: [`../config/oauth.json`](../config/oauth.json)

A browser OAuth client ID identifies the application and is intentionally public. It must not be treated as a credential. No client secret is used or stored by this static Pages application.

Register the callback URL exactly as shown in the ArcGIS application item used by the deployed client. Redirect matching is exact in practice: scheme, host, path, case, and trailing slash behavior matter. Use HTTPS; do not register or deploy an HTTP callback.

## Callback contract

`oauth-callback.html` supports the ArcGIS Maps SDK for JavaScript popup callback pattern. It requires a connected `window.opener`, asks the opener's AMD loader for `esri/identity/IdentityManager`, passes `location.hash` directly to `IdentityManager.setOAuthResponseHash`, and closes. It never logs, stores, displays, parses, or transmits the response hash.

This callback assumes popup-based authentication. A redirect-only or server-side authorization flow needs a separately reviewed callback and must not be silently pointed at this page.

## Registration checklist

1. Publish the repository root to GitHub Pages over HTTPS.
2. Create or identify the ArcGIS public client application in the target environment.
3. Register the exact callback URL above; do not use wildcards.
4. Configure the application from `config/oauth.json`; keep environment-specific service and item identifiers outside the public runtime until they are approved for publication.
5. Confirm the ArcGIS application item reports client ID `2eURPxapfMdaZiS7` and the exact callback above.
6. Test successful sign-in, popup close, cancellation, blocked popup, expired session, and opener-loss behavior.
7. Recheck the registered redirect after changing organization, hostname, repository name, or Pages configuration.

## Security constraints

This is a browser public-client flow: **no client secret belongs in HTML, JavaScript, repository settings exposed to Pages, or the callback URL**. Never commit access tokens, refresh tokens, response hashes, portal item IDs tied to protected environments, or production configuration. Limit redirect URLs and OAuth privileges to what the application actually needs.