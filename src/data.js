export const API_KEY = "AIzaSyB0Yg3NTKpBottmU44n7iucyGo7j78ASU0";

export const value_converter = (value) => {
  if (value >= 1000000) {
    return Math.floor(value / 1000000) + "M";
  } else if (value >= 1000) {
    return Math.floor(value / 1000) + "K";
  } else {
    return value;
  }
};
