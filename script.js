document.addEventListener("DOMContentLoaded", () => {
  // Scroll trending row
  function scrollTrending() {
    const row = document.getElementById("trendingRow");
    row.scrollLeft += 500; // scroll distance
  }

  // FAQ toggle
  const faqItems = document.querySelectorAll(".faq-item");

  faqItems.forEach(item => {
    const question = item.querySelector(".faq-question");

    question.addEventListener("click", () => {
      // Close other open FAQs
      faqItems.forEach(i => {
        if (i !== item) {
          i.classList.remove("active");
        }
      });

      // Toggle current FAQ
      item.classList.toggle("active");
    });
  });

  // Make scrollTrending function global so onclick works
  window.scrollTrending = scrollTrending;
});
