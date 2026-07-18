// Ported from Rime's real ShoppingChatbot.java (regex-rule based, no ML),
// same patterns, same synonym map, same response text, operating on window.SHOP_DATA
// instead of a live MySQL-backed ProductService/OrderRepo.

(function () {
  const responses = {
    greeting: "Hello! Welcome to our shopping app. How can I help you today?",
    farewell: "Thank you for shopping with us! Have a great day!",
    help: "I can help you with:\n1. Order tracking\n2. Product search\n3. Price inquiries\n4. Returns\nWhat do you need?",
    default: "I'm not sure I understand. Could you rephrase?"
  };

  const patterns = {
    greeting: /(^|\b)(hello|hi|hey|good morning|good afternoon)(\b|$)/i,
    order_status: /(order.*status|track.*order|where.*my.*order|when.*arrive)/i,
    product_search: /(i.*want.*to.*buy|i.*need|looking.*for|search.*for|show.*me|find|do.*you.*have|can.*i.*get|buy|show.*products|browse|what.*you.*have)(.*)/i,
    price_query: /(how.*much|price|cost|expensive|cheap)/i,
    order_number: /order[#\s]*(\d+)/i,
    add_to_cart: /(?:add|buy)\s+(?:item\s+)?(\d+)/i
  };

  const synonyms = {
    mug: ["cup", "ceramic mug", "coffee mug"],
    wallet: ["leather wallet", "card holder"],
    macrame: ["wall hanging", "boho decor", "tapestry"],
    jewelry: ["necklace", "bracelet", "earrings"],
    pottery: ["clay pot", "vase", "planter"],
    candle: ["scented candle", "soy candle"]
  };

  let lastSearchResults = [];
  let cart = [];

  function allProducts() { return window.SHOP_DATA.products; }

  function extractOrderNumber(input) {
    const m = input.match(patterns.order_number);
    return m ? m[1] : null;
  }
  function extractSearchTerm(input) {
    const m = input.match(patterns.product_search);
    if (m) return (m[2] || "").trim().replace(/^(a|an|the|some)\s+/i, "");
    return input;
  }
  function extractCategory(input) {
    const lower = input.toLowerCase();
    for (const c of ["mug", "wallet", "macrame", "jewelry", "pottery", "candle"]) {
      if (lower.includes(c)) return c;
    }
    return "all";
  }
  function extractPriceItem(input) {
    const lower = input.toLowerCase();
    for (const c of ["mug", "wallet", "macrame", "jewelry", "pottery", "candle"]) {
      if (lower.includes(c)) return c;
    }
    const p1 = /how much is (?:a |an |the )?([\w\s-]+)\??/i;
    const p2 = /what is the price of (?:a |an |the )?([\w\s-]+)\??/i;
    const p3 = /how much does (?:a |an |the )?([\w\s-]+) cost\??/i;
    let m = input.match(p1); if (m) return m[1].trim();
    m = input.match(p2); if (m) return m[1].trim();
    m = input.match(p3); if (m) return m[1].trim();
    const words = lower.replace(/[?!.]/g, " ").trim().split(/\s+/);
    return words.length ? words[words.length - 1] : null;
  }

  function searchProductsByTerm(term) {
    if (!term) return "Please specify a product to search prices for.";
    const t = term.toLowerCase();
    const products = allProducts();
    if (!products.length) return "No products available.";

    const termsToSearch = new Set([t]);
    if (synonyms[t]) synonyms[t].forEach(s => termsToSearch.add(s.toLowerCase()));
    Object.keys(synonyms).forEach(key => {
      if (t.includes(key)) {
        termsToSearch.add(key);
        synonyms[key].forEach(s => termsToSearch.add(s.toLowerCase()));
      }
    });

    const matches = products.filter(p => {
      const name = (p.name || "").toLowerCase();
      const desc = (p.description || "").toLowerCase();
      for (const q of termsToSearch) if (name.includes(q) || desc.includes(q)) return true;
      return false;
    });

    if (!matches.length) return `No products found matching '${term}'.`;
    lastSearchResults = matches;
    let out = `Found ${matches.length} product(s) matching '${term}':\n`;
    matches.slice(0, 10).forEach((p, i) => {
      out += `${i + 1}. ${p.name}, $${p.currentPrice.toFixed(2)} [Type 'add ${i + 1}' to cart]`;
      out += ` (stock: ${p.stock})\n`;
    });
    if (matches.length > 10) out += `... and ${matches.length - 10} more\n`;
    return out;
  }

  function searchProducts(category) {
    const products = allProducts();
    let filtered;
    if (category === "all") filtered = products;
    else {
      const cat = category.toLowerCase();
      filtered = products.filter(p => (p.name || "").toLowerCase().includes(cat) || (p.description || "").toLowerCase().includes(cat));
    }
    if (!filtered.length) return `No products found in ${category} category.`;
    lastSearchResults = filtered;
    let out = `Here are some ${category} products:\n`;
    filtered.slice(0, 5).forEach((p, i) => {
      out += `${i + 1}. ${p.name} - $${p.currentPrice.toFixed(2)} [Type 'add ${i + 1}' to cart]\n`;
    });
    return out;
  }

  function checkOrderStatus(orderIdStr) {
    const orderId = parseInt(orderIdStr, 10);
    if (Number.isNaN(orderId)) return "Invalid order id format.";
    const o = window.SHOP_DATA.orders.find(o => o.id === orderId);
    if (o) return `Order #${o.id}: ${o.productName}. Status: ${o.shipmentStatus}. Purchased: ${o.purchaseDate}`;
    return `I couldn't find order #${orderId}`;
  }

  function addToCart(input) {
    const m = input.match(patterns.add_to_cart);
    if (m) {
      const index = parseInt(m[1], 10) - 1;
      if (lastSearchResults.length && index >= 0 && index < lastSearchResults.length) {
        const product = lastSearchResults[index];
        cart.push(product);
        return `Added '${product.name}' to your cart!`;
      }
      return "Invalid item number. Please search for products first.";
    }
    return "Could not understand which item to add.";
  }

  function processMessage(userInput) {
    if (userInput == null) return responses.default;
    const trimmed = userInput.trim();

    if (patterns.greeting.test(trimmed)) return responses.greeting;

    if (patterns.order_status.test(trimmed)) {
      const orderId = extractOrderNumber(trimmed);
      if (orderId) return checkOrderStatus(orderId);
      return "Please provide your order number. Example: 'Check order #1042'";
    }

    if (patterns.add_to_cart.test(trimmed)) return addToCart(trimmed);

    if (patterns.product_search.test(trimmed)) {
      const term = extractSearchTerm(trimmed);
      if (term && term.trim()) return searchProductsByTerm(term);
      return searchProducts("all");
    }

    if (patterns.price_query.test(trimmed)) {
      const term = extractPriceItem(trimmed);
      if (term && term.trim()) return searchProductsByTerm(term);
      const cat = extractCategory(trimmed);
      if (cat !== "all") return searchProducts(cat);
      return "Prices vary by product. Please specify which product you're interested in (for example: 'How much is a mug?').";
    }

    if (trimmed.toLowerCase().includes("help")) return responses.help;
    if (trimmed.toLowerCase().includes("bye") || trimmed.toLowerCase().includes("thank")) return responses.farewell;

    return responses.default;
  }

  window.ShopChatbot = { processMessage, getCart: () => cart };
})();
