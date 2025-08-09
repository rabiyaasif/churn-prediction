// track.js - served from /public/track.js in tool-backend

(function () {
  const clientId = document.currentScript.getAttribute("data-client-id");
  const apiKey = document.currentScript.getAttribute("data-api-key");
  const endpoint = document.currentScript.getAttribute("data-endpoint");

  if (!clientId || !apiKey || !endpoint) {
    console.error("Tracking script: Missing required data attributes.");
    return;
  }

  // Avoid sending duplicate events in same session
  const sentEvents = new Set();

  function sendEvent(eventType, eventData = {}) {
  const key = `${eventType}:${JSON.stringify(eventData)}`;
  if (sentEvents.has(key)) return;
  sentEvents.add(key);

  fetch(endpoint, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-client-id": clientId,
      "x-api-key": apiKey,
    },
    body: JSON.stringify({
      clientId,
      apiKey,
      eventType,
      timestamp: Date.now(),
      properties: eventData,
    }),
  }).catch((err) => console.error("Tracking error:", err));
}


  // Page view event
  sendEvent("page_view", {
    url: window.location.href,
    title: document.title,
    referrer: document.referrer,
  });

  // Click listener for "Add to Cart" buttons
  document.addEventListener("click", (e) => {
    const btn = e.target.closest(
      "[data-add-to-cart], .add-to-cart, button[name*='add'], a[href*='add-to-cart']"
    );

    if (btn) {
      const textMatch =
        btn.textContent?.toLowerCase().includes("add to cart") ||
        btn.textContent?.toLowerCase().includes("add product");

      if (textMatch) {
        sendEvent("add_to_cart", {
          productId: btn.dataset.productId || btn.getAttribute("data-id") || null,
          productName: btn.dataset.productName || btn.textContent.trim(),
          price: btn.dataset.productPrice || null,
        });
      }
    }
  });

  // Click listener for "Purchase" buttons
  document.addEventListener("click", (e) => {
    const btn = e.target.closest(
      "[data-purchase], .purchase, button[name*='purchase'], a[href*='checkout']"
    );

    if (btn) {
      const textMatch =
        btn.textContent?.toLowerCase().includes("purchase") ||
        btn.textContent?.toLowerCase().includes("buy now") ||
        btn.textContent?.toLowerCase().includes("checkout");

      if (textMatch) {
        sendEvent("purchase", {
          orderId: btn.dataset.orderId || null,
          totalAmount: btn.dataset.totalAmount || null,
        });
      }
    }
  });

  // Scroll tracking
  let maxScroll = 0;
  window.addEventListener("scroll", () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrollPercent = Math.round((scrollTop / docHeight) * 100);

    if (scrollPercent > maxScroll) {
      maxScroll = scrollPercent;
      if (scrollPercent % 25 === 0) {
        sendEvent("scroll_depth", { percent: scrollPercent });
      }
    }
  });
})();
