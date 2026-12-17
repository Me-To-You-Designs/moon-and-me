
// MOON & ME - Astronomical Moon Calculator

function calculateMoon(dateString) {
  const date = new Date(dateString + "T12:00:00Z");

  if (isNaN(date.getTime())) {
    return null;
  }

  // Known astronomical reference new moon:
  // 6 January 2000, 18:14 UTC
  const reference = Date.UTC(2000, 0, 6, 18, 14);
  const elapsed = date.getTime() - reference;

  // Average synodic month in milliseconds
  const lunarMonth = 29.530588853 * 86400000;

  let age = (elapsed % lunarMonth) / 86400000;

  if (age < 0) age += 29.530588853;

  const phase = age / 29.530588853;
  const illumination =
    (1 - Math.cos(2 * Math.PI * phase)) / 2 * 100;

  let name;

  if (phase < 0.035 || phase >= 0.965) {
    name = "New Moon";
  } else if (phase < 0.215) {
    name = "Waxing Crescent";
  } else if (phase < 0.285) {
    name = "First Quarter";
  } else if (phase < 0.465) {
    name = "Waxing Gibbous";
  } else if (phase < 0.535) {
    name = "Full Moon";
  } else if (phase < 0.715) {
    name = "Waning Gibbous";
  } else if (phase < 0.785) {
    name = "Last Quarter";
  } else {
    name = "Waning Crescent";
  }

  return {
    name,
    age: Number(age.toFixed(2)),
    illumination: Number(illumination.toFixed(1))
  };
}
