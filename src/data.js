export const API_KEY = "AIzaSyDmk56-DsszBy9bDH5FggR2s2zg5SAFv5o";

export const value_converter = (value) => {
  if (value >= 1000000) {
    return Math.floor(value / 1000000) + "M";
  } else if (value >= 1000) {
    return Math.floor(value / 1000) + "k";
  } else {
    return value;
  }
};
