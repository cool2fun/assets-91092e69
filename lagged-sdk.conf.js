/* eslint-disable camelcase */
(() => {
  window.LAGGED_SDK_CONFIG = {
    // The Apps Script embed has no Lagged parent ad bridge. Disabling ads keeps
    // the interstitial callback synchronous so the Continue flow cannot stall.
    SHOW_ADS     : false,
    DEV_ID       : "lagdev_2",
    PUBLISHER_ID : "ca-pub-8999528956543364",
    // For achievements
    API_AWARDS   : {
      level_2  : "going_balls_jytnc001",
      level_5  : "going_balls_jytnc002",
      level_10 : "going_balls_jytnc003",
      level_15 : "going_balls_jytnc004",
      level_20 : "going_balls_jytnc005",
    },
  };
})();
