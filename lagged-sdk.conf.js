/* eslint-disable camelcase */
(() => {
  window.LAGGED_SDK_CONFIG = {
    // The Apps Script embed has no Lagged parent ad bridge. Disabling ads keeps
    // the interstitial callback synchronous so the Continue flow cannot stall.
    SHOW_ADS     : false,
    // Lagged achievement requests are blocked by CORS in the Apps Script iframe.
    // Progress and rewards are saved locally by the game, so no remote awards are
    // configured for this standalone embed.
    API_AWARDS   : {},
  };
})();
