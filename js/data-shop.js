// Mock data modeled on the real entity schema in Rime's shopapp repo
// (Product, Order, Shipment, Ticket, Role, real Java/JavaFX + MySQL app,
// simulated here since there's no live server to hit). Products are handmade/artisan
// goods, matching the real chatbot's own synonym categories: mug, wallet, macrame, jewelry, pottery, candle.

window.SHOP_DATA = {
  products: [
    { id: "P-01", name: "Ceramic Coffee Mug", basePrice: 14, currentPrice: 12.5, stock: 34, vendorEmail: "clay.studio@shop.com", description: "Hand-thrown ceramic mug, glazed in warm burgundy.", soldCount: 58 },
    { id: "P-02", name: "Leather Card Wallet", basePrice: 28, currentPrice: 28, stock: 12, vendorEmail: "leather.co@shop.com", description: "Slim leather wallet, hand-stitched edges.", soldCount: 21 },
    { id: "P-03", name: "Macrame Wall Hanging", basePrice: 45, currentPrice: 39.99, stock: 7, vendorEmail: "boho.knots@shop.com", description: "Boho macrame wall decor, cotton cord.", soldCount: 15 },
    { id: "P-04", name: "Moonstone Necklace", basePrice: 32, currentPrice: 32, stock: 20, vendorEmail: "luna.jewelry@shop.com", description: "Delicate moonstone pendant necklace.", soldCount: 44 },
    { id: "P-05", name: "Terracotta Planter Pot", basePrice: 18, currentPrice: 18, stock: 3, vendorEmail: "clay.studio@shop.com", description: "Small terracotta pottery planter, unglazed.", soldCount: 9 },
    { id: "P-06", name: "Vanilla Soy Candle", basePrice: 16, currentPrice: 13.5, stock: 40, vendorEmail: "wick.and.wax@shop.com", description: "Hand-poured soy candle, vanilla and amber scent.", soldCount: 72 },
    { id: "P-07", name: "Beaded Bracelet Set", basePrice: 22, currentPrice: 22, stock: 18, vendorEmail: "luna.jewelry@shop.com", description: "Set of three beaded bracelets, jewelry.", soldCount: 30 },
    { id: "P-08", name: "Espresso Mug, Black Matte", basePrice: 11, currentPrice: 11, stock: 0, vendorEmail: "clay.studio@shop.com", description: "Small ceramic espresso mug, matte black glaze.", soldCount: 66 }
  ],
  orders: [
    { id: 1042, productName: "Ceramic Coffee Mug", quantity: 2, totalPrice: 25.0, purchaseDate: "2026-07-01", shipmentStatus: "DELIVERED" },
    { id: 1043, productName: "Macrame Wall Hanging", quantity: 1, totalPrice: 39.99, purchaseDate: "2026-07-10", shipmentStatus: "IN_TRANSIT" },
    { id: 1044, productName: "Vanilla Soy Candle", quantity: 3, totalPrice: 40.5, purchaseDate: "2026-07-14", shipmentStatus: "PENDING" }
  ],
  shipments: [
    { id: 1, orderId: 1043, status: "IN_TRANSIT", commission: 3.2, deliveryDate: "2026-07-19", customerName: "Nour Alaoui", customerCity: "Casablanca", productName: "Macrame Wall Hanging" },
    { id: 2, orderId: 1044, status: "PENDING", commission: 1.6, deliveryDate: "2026-07-21", customerName: "Yassine Amrani", customerCity: "Rabat", productName: "Vanilla Soy Candle" }
  ],
  tickets: [
    { id: 501, orderId: 1043, issueType: "DELIVERY_DELAY", description: "Package hasn't moved in 3 days.", status: "OPEN", customerEmail: "nour.a@mail.com" },
    { id: 502, orderId: 1042, issueType: "DAMAGED_PRODUCT", description: "Mug arrived with a small chip.", status: "RESOLVED", customerEmail: "yassine.a@mail.com" }
  ],
  vendors: [
    { email: "clay.studio@shop.com", name: "Clay Studio", productsListed: 3, totalSold: 133 },
    { email: "luna.jewelry@shop.com", name: "Luna Jewelry", productsListed: 2, totalSold: 74 },
    { email: "boho.knots@shop.com", name: "Boho Knots", productsListed: 1, totalSold: 15 },
    { email: "wick.and.wax@shop.com", name: "Wick & Wax", productsListed: 1, totalSold: 72 }
  ]
};
