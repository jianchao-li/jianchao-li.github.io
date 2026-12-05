/* Copy of Blowfish v2.97.0 assets/js/chart.js, plus ET Book for chart text (see the end). */
function css(name) {
  return "rgb(" + getComputedStyle(document.documentElement).getPropertyValue(name) + ")";
}

Chart.defaults.font.size = 15;
Chart.defaults.backgroundColor = css("--color-primary-300");
Chart.defaults.elements.point.borderColor = css("--color-primary-400");
Chart.defaults.elements.bar.borderColor = css("--color-primary-500");
Chart.defaults.elements.bar.borderWidth = 1;
Chart.defaults.elements.line.borderColor = css("--color-primary-400");
Chart.defaults.elements.arc.backgroundColor = css("--color-primary-200");
Chart.defaults.elements.arc.borderColor = css("--color-primary-500");
Chart.defaults.elements.arc.borderWidth = 1;

// Chart text in the site's serif (ET Book). Canvas text does not re-render when a webfont
// arrives, so redraw the charts once ET Book has loaded. If it is already loaded, the charts
// are drawn with it from the start and the redraw finds nothing to do.
Chart.defaults.font.family = '"et-book", Palatino, "Palatino Linotype", Georgia, serif';
if (document.fonts && document.fonts.load) {
  window.addEventListener("DOMContentLoaded", function () {
    document.fonts.load('15px "et-book"').then(function () {
      Object.values(Chart.instances).forEach(function (chart) {
        chart.update();
      });
    });
  });
}
