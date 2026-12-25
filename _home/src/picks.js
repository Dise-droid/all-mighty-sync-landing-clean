// The screen on the phone for each choice in the homepage's disciplines section.
// Athletics: the app gives it no development score yet and its portfolio picture is imitated, so the list of disciplines is shown.
export const pickScreen = (d) => ({ dance: "formation-editor", athletics: "disciplines-list", other: "custom-test-tennis" })[d] || `portfolio-${d}`;
