
// MOON & ME
// Moon phase calculation

function calculateMoon(dateString) {

  const date = new Date(dateString + "T12:00:00Z");

  if (isNaN(date.getTime())) {
    return null;
  }

  // Known new moon reference
  const reference = Date.UTC(2000, 0, 6, 18, 14);

  // Average lunar cycle
  const lunarMonth = 29.530588853;

  const elapsed = date.getTime() - reference;

  let age = (elapsed / 86400000) % lunarMonth;

  if (age < 0) {
    age += lunarMonth;
  }

  const phase = age / lunarMonth;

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
    name: name,
    phase: phase,
    age: Number(age.toFixed(2)),
    illumination: Number(illumination.toFixed(1))
  };
}
