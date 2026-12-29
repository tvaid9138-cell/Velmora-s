// SAMPLE products: replace names, prices, descriptions and photos with your own
// Footwear photos come from Unsplash; clothing photos are local files
const shoeIds = {"a-satchel": "1473188588951-666fce8e7c68", "a-wallet": "1601592996763-f05c9c80a7f1", "a-bwallet": "1599066852653-42826a50b163", "a-watch": "1628483212179-49f29440423e", "a-glasses": "1537832816519-689ad163238b", "a-belt": "1637868796504-32f45a96d5a0", "m-casual": "1771049873881-45b23a2e9847", "k-flip": "1601233216647-4fb22eb08425", "m-sneaker": "1549298916-b41d501d3772", "m-formal": "1662541089338-c7d53b88be70", "m-loafer": "1616406432452-07bc5938759d", "m-sport": "1606107557195-0e29a4b5b4aa", "m-sandal": "1585120824848-8a5cd41493d2", "m-slipper": "1603487742131-4160ec999306", "m-flip": "1639401226901-362b0438d5b6", "m-boot": "1608256246200-53e635b5b65f", "w-heel": "1574791418059-2e8d961ab4fb", "w-flat": "1618615098938-84fc29796e76", "w-sandal": "1630407332126-70ebb700976b", "w-sneaker": "1595950653106-6c9ebd614d3a", "w-wedge": "1562273138-f46be4ebdf33", "w-slipper": "1543420629-5350879dd4cd", "w-boot": "1605733160314-4fc7dac4bb16", "w-casual": "1525966222134-fcfa99b8ae77", "k-school": "1744812441699-a4bd388a77a5", "k-sneaker": "1744812441981-44d4f466361f", "k-sport": "1744812441708-674b4fe49c94", "k-sandal": "1744789759290-1ca5fc539bc0", "k-slipper": "1785357693743-383a979d1878", "k-casual": "1744812441866-80ff6acfebdf", "k-boot": "1744814917806-1d27bd3f1efa"};
const pic = (id, folder) => window.CATALOG?.find(p => p.id === id)?.image || (shoeIds[id] ? `https://images.unsplash.com/photo-${shoeIds[id]}?fm=webp&q=70&w=600&h=800&fit=crop` : `images/${folder}/${id}.jpg`);
const isShoe = p => p.tags.includes("Footwear");
const products = [
  ["men-blazer", "Houndstooth Blazer Set", 4999, ["Men"], "Light textured blazer with white shirt and trousers.", "S M L XL"],
  ["women-pink-gown", "Fuchsia Slit Gown", 3499, ["Women", "Dresses & Ethnic"], "V-neck evening gown with a high slit.", "S M L XL"],
  ["kids-denim", "Girls Denim Shirt Dress", 1299, ["Kids", "Dresses & Ethnic"], "Belted denim dress with heart buttons.", "2-3Y 4-5Y 6-7Y 8-9Y"],
  ["women-red-kurti", "Red Kurti with Printed Pants", 1799, ["Women", "Dresses & Ethnic"], "Red kurti paired with strawberry-print pants.", "S M L XL"],
  ["men-plaid", "Plaid Overshirt", 1999, ["Men", "T-Shirts & Shirts"], "Brushed check shirt in wine and beige.", "S M L XL"],
  ["women-olive-set", "Olive Coat and Trouser Set", 4499, ["Women", "Winter", "Jeans & Trousers"], "Long double-breasted coat with matching trousers.", "S M L"],
  ["kids-striped", "Boys Striped Sweatshirt and Jeans", 1099, ["Kids", "Jeans & Trousers"], "Rainbow-stripe sweatshirt with rolled-cuff jeans.", "2-3Y 4-5Y 6-7Y 8-9Y"],
  ["women-yellow-patiala", "Embroidered Kurti with Patiala", 2799, ["Women", "Dresses & Ethnic"], "Embroidered kurti with yellow patiala and dupatta.", "S M L XL"],
  ["men-linen", "Cream Linen Suit", 5499, ["Men"], "Relaxed linen blazer and trousers.", "S M L XL"],
  ["women-grey-gown", "Draped Grey Gown", 3999, ["Women", "Dresses & Ethnic"], "Long-sleeve gown with a draped waist.", "S M L XL"],
  ["women-black-coat", "Long Black Coat", 3799, ["Women", "Winter"], "Double-breasted long coat.", "S M L"],
  ["women-pink-patiala", "Pink Patiala Suit", 2299, ["Women", "Dresses & Ethnic"], "Light green kurti, pink patiala and dupatta.", "S M L XL"],
  ["kids-sharara", "Girls Sharara Set", 1999, ["Kids", "Dresses & Ethnic"], "Embroidered top with flared sharara and dupatta.", "2-3Y 4-5Y 6-7Y 8-9Y"],
  ["kids-tulle", "Girls Sequin Party Gown", 2299, ["Kids", "Dresses & Ethnic"], "Puff-sleeve gown with tulle skirt and bow.", "2-3Y 4-5Y 6-7Y 8-9Y"],
  ["m-sneaker", "Men’s Street Sneakers", 2799, ["Men", "Footwear", "Sports & Sneakers"], "Lace-style sneakers for everyday wear.", "6 7 8 9 10 11"],
  ["m-formal", "Men’s Leather Formal Shoes", 3299, ["Men", "Footwear", "Formal & Loafers"], "A smart pair for office and occasions.", "6 7 8 9 10 11"],
  ["m-loafer", "Men’s Brown Loafers", 2499, ["Men", "Footwear", "Formal & Loafers"], "Easy slip-on loafers.", "6 7 8 9 10 11"],
  ["m-sport", "Men’s Sports Shoes", 2999, ["Men", "Footwear", "Sports & Sneakers"], "For walking, play and active days.", "6 7 8 9 10 11"],
  ["m-sandal", "Men’s Leather Sandals", 1499, ["Men", "Footwear", "Sandals"], "An open style for warm days.", "6 7 8 9 10 11"],
  ["m-slipper", "Men’s Slide Slippers", 699, ["Men", "Footwear", "Slippers & Flip-Flops"], "Slip-on comfort for home.", "6 7 8 9 10 11"],
  ["m-flip", "Men’s Flip-Flops", 499, ["Men", "Footwear", "Slippers & Flip-Flops"], "Light flip-flops for casual use.", "6 7 8 9 10 11"],
  ["m-boot", "Men’s Lace-Up Boots", 3999, ["Men", "Footwear", "Boots"], "Ankle coverage for cooler days.", "6 7 8 9 10 11"],
  ["w-heel", "Women’s Silver Heels", 2599, ["Women", "Footwear", "Heels & Wedges"], "Heels for parties and occasions.", "3 4 5 6 7 8"],
  ["w-flat", "Women’s Open-Toe Flats", 1199, ["Women", "Footwear", "Flats & Casual"], "Flat style for daily wear.", "3 4 5 6 7 8"],
  ["w-sandal", "Women’s Peep-Toe Sandals", 1599, ["Women", "Footwear", "Sandals"], "An open style for warm days.", "3 4 5 6 7 8"],
  ["w-sneaker", "Women’s Pastel Sneakers", 2699, ["Women", "Footwear", "Sports & Sneakers"], "Lace-style sneakers for everyday wear.", "3 4 5 6 7 8"],
  ["w-wedge", "Women’s Maroon Wedges", 2199, ["Women", "Footwear", "Heels & Wedges"], "Raised wedge style.", "3 4 5 6 7 8"],
  ["w-slipper", "Women’s Soft Slippers", 599, ["Women", "Footwear", "Slippers & Flip-Flops"], "Slip-on comfort for home.", "3 4 5 6 7 8"],
  ["w-boot", "Women’s Brown Boots", 3499, ["Women", "Footwear", "Boots"], "Ankle coverage for cooler days.", "3 4 5 6 7 8"],
  ["w-casual", "Women’s Casual Plimsolls", 1799, ["Women", "Footwear", "Flats & Casual"], "A relaxed casual pair.", "3 4 5 6 7 8"],
  ["k-school", "Kids’ School Shoes", 1299, ["Kids", "Footwear", "Flats & Casual"], "For school days.", "8C 10C 12C 1 2 3"],
  ["k-sneaker", "Kids’ Colourful Sneakers", 1499, ["Kids", "Footwear", "Sports & Sneakers"], "Lace-style sneakers for everyday wear.", "8C 10C 12C 1 2 3"],
  ["k-sport", "Kids’ Sports Shoes", 1599, ["Kids", "Footwear", "Sports & Sneakers"], "For walking, play and active days.", "8C 10C 12C 1 2 3"],
  ["k-sandal", "Kids’ Pink Sandals", 899, ["Kids", "Footwear", "Sandals"], "An open style for warm days.", "8C 10C 12C 1 2 3"],
  ["k-slipper", "Kids’ Blue Slippers", 499, ["Kids", "Footwear", "Slippers & Flip-Flops"], "Slip-on comfort for home.", "8C 10C 12C 1 2 3"],
  ["k-casual", "Kids’ Pink Striped Sneakers", 1399, ["Kids", "Footwear", "Flats & Casual"], "Lace-style sneakers for everyday wear.", "8C 10C 12C 1 2 3"],
  ["k-boot", "Kids’ Brown Boots", 1699, ["Kids", "Footwear", "Boots"], "Ankle coverage for cooler days.", "8C 10C 12C 1 2 3"],
  ["m-casual", "Men’s Orange Casual Shoes", 1999, ["Men", "Footwear", "Flats & Casual"], "A relaxed casual pair.", "6 7 8 9 10 11"],
  ["k-flip", "Kids’ Striped Flip-Flops", 399, ["Kids", "Footwear", "Slippers & Flip-Flops"], "Light flip-flops for casual use.", "8C 10C 12C 1 2 3"],
  ["a-satchel", "Brown Satchel Bag", 2499, ["Unisex", "Accessory"], "Brown Satchel Bag to finish your look.", "One size"],
  ["a-wallet", "Black Bifold Wallet", 699, ["Unisex", "Accessory"], "Black Bifold Wallet to finish your look.", "One size"],
  ["a-bwallet", "Brown Wallet", 649, ["Unisex", "Accessory"], "Brown Wallet to finish your look.", "One size"],
  ["a-watch", "Watch and Wallet Set", 1999, ["Unisex", "Accessory"], "Watch and Wallet Set to finish your look.", "One size"],
  ["a-glasses", "Tortoiseshell Sunglasses", 899, ["Unisex", "Accessory"], "Tortoiseshell Sunglasses to finish your look.", "One size"],
  ["a-belt", "Belt and Wallet Gift Set", 1499, ["Unisex", "Accessory"], "Belt and Wallet Gift Set to finish your look.", "One size"],
  ["women-pink-rib-top", "Pink Ribbed V-Neck Top", 699, ["Women", "T-Shirts & Shirts"], "Ribbed long-sleeve top with a lace inner look.", "S M L XL"],
  ["women-black-lace-tunic", "Black Lace-Trim Long Top", 999, ["Women", "T-Shirts & Shirts"], "Asymmetric long top with lace trim.", "S M L XL"],
  ["women-blue-tie-top", "Sky Blue Tie-Front Top", 799, ["Women", "T-Shirts & Shirts"], "Ruffled tie-front top with a white layer look.", "S M L XL"],
  ["women-brown-knit-top", "Brown Fuzzy Lace Top", 899, ["Women", "T-Shirts & Shirts"], "Soft-textured top with a lace neckline.", "S M L XL"],
  ["women-olive-lace-top", "Olive Off-Shoulder Lace Top", 849, ["Women", "T-Shirts & Shirts"], "Off-shoulder lace top with flared sleeves.", "S M L XL"],
  ["women-brown-cutout-top", "Brown Cut-Out Top", 749, ["Women", "T-Shirts & Shirts"], "Fitted textured top with a ring detail.", "S M L XL"],
  ["women-striped-top", "Striped V-Neck Top", 799, ["Women", "T-Shirts & Shirts"], "Multicolour striped top with wide sleeves.", "S M L XL"],
  ["women-pink-bubble-dress", "Pink Bubble-Hem Dress", 1299, ["Women", "Dresses & Ethnic"], "Short dress with flutter sleeves.", "S M L XL"],
  ["women-print-mini-dress", "Printed One-Shoulder Dress", 1199, ["Women", "Dresses & Ethnic"], "Long-sleeve printed mini dress.", "S M L XL"],
  ["women-white-midi-dress", "Ivory Off-Shoulder Midi Dress", 1699, ["Women", "Dresses & Ethnic"], "Fitted bodice with a flared midi skirt.", "S M L XL"],
  ["women-yellow-floral-coord", "Yellow Floral Co-ord Set", 1499, ["Women", "Dresses & Ethnic"], "Printed waistcoat top with wide-leg pants.", "S M L XL"],
  ["women-purple-lehenga", "Purple Lehenga Choli", 3999, ["Women", "Dresses & Ethnic"], "Printed lehenga, choli and dupatta.", "S M L XL"],
  ["women-beige-dhoti-pants", "Beige Dhoti Pants", 899, ["Women", "Jeans & Trousers"], "Draped pants with a tapered ankle.", "S M L XL"],
  ["women-cream-drape-dress", "Cream Draped Floral Dress", 1599, ["Women", "Dresses & Ethnic"], "Sleeveless dress with a knot drape and floral hem.", "S M L XL"],
  ["women-rose-gown", "Rose Embroidered Gown", 3799, ["Women", "Dresses & Ethnic"], "Floor-length gown with an embroidered bodice.", "S M L XL"],
  ["women-champagne-sharara", "Champagne Sharara Set", 3299, ["Women", "Dresses & Ethnic"], "Embellished kurta with sharara and dupatta.", "S M L XL"],
  ["women-pink-floral-top", "Pink Floral Tie Top", 749, ["Women", "T-Shirts & Shirts"], "Sheer floral top with a front tie.", "S M L XL"],
  ["women-multi-anarkali", "Multicolour Print Anarkali", 2499, ["Women", "Dresses & Ethnic"], "Printed flared anarkali with a purple dupatta.", "S M L XL"],
  ["women-ivory-leaf-lehenga", "Ivory Leaf Work Lehenga", 4999, ["Women", "Dresses & Ethnic"], "Ivory lehenga with a striped blouse and dupatta.", "S M L XL"],
  ["women-rainbow-lehenga", "Green Multicolour Lehenga", 3499, ["Women", "Dresses & Ethnic"], "Multicolour panel lehenga with a green dupatta.", "S M L XL"],
  ["women-olive-saree", "Olive Shimmer Saree", 3999, ["Women", "Dresses & Ethnic"], "Shimmer saree with an embellished border and blouse.", "S M L XL"],
  ["women-ivory-mirror-lehenga", "Ivory Mirror Work Lehenga", 4799, ["Women", "Dresses & Ethnic"], "Flared ivory lehenga with mirror detailing.", "S M L XL"],
  ["women-bridal-lehenga", "Purple Multicolour Bridal Lehenga", 7999, ["Women", "Dresses & Ethnic"], "Heavily embroidered lehenga choli with dupatta.", "S M L XL"],
  ["women-beige-gharara", "Beige Gharara Set", 3299, ["Women", "Dresses & Ethnic"], "Kurta, gharara and dupatta in beige.", "S M L XL"],
  ["women-blush-patiala-suit", "Ivory Embroidered Patiala Suit", 2999, ["Women", "Dresses & Ethnic"], "Embroidered kurta with patiala and dupatta.", "S M L XL"],
  ["women-brown-maxi", "Brown Off-Shoulder Maxi Dress", 1499, ["Women", "Dresses & Ethnic"], "Ruched long-sleeve maxi dress.", "S M L XL"],
  ["women-maroon-gown", "Maroon Strappy Gown", 1899, ["Women", "Dresses & Ethnic"], "Fitted long gown with a slit.", "S M L XL"],
  ["women-rani-anarkali", "Rani Pink Anarkali Set", 2799, ["Women", "Dresses & Ethnic"], "Flared anarkali with dupatta.", "S M L XL"],
  ["women-red-anarkali", "Red Embroidered Anarkali Set", 3199, ["Women", "Dresses & Ethnic"], "Flared anarkali with motifs and dupatta.", "S M L XL"],
  ["women-sky-anarkali", "Sky Blue Anarkali Set", 2999, ["Women", "Dresses & Ethnic"], "Embroidered anarkali with skirt and dupatta.", "S M L XL"],
  ["women-rust-belted-dress", "Rust Belted Midi Dress", 1399, ["Women", "Dresses & Ethnic"], "Midi dress with a buckle belt and white sleeves.", "S M L XL"],
  ["women-red-sequin-saree", "Red Sequin Saree", 3499, ["Women", "Dresses & Ethnic"], "Sequin saree with a matching blouse.", "S M L XL"],
  ["women-pink-saree", "Blush Pink Saree", 2299, ["Women", "Dresses & Ethnic"], "Light saree with small embellishments.", "S M L XL"],
  ["women-orange-sharara", "Orange Sharara with Jacket", 3599, ["Women", "Dresses & Ethnic"], "Crop top, sharara and long printed jacket.", "S M L XL"],
  ["women-ivory-anarkali", "Ivory Anarkali Set", 2899, ["Women", "Dresses & Ethnic"], "Anarkali with pants and a bordered dupatta.", "S M L XL"],
  ["women-mauve-anarkali", "Mauve Tiered Anarkali", 2699, ["Women", "Dresses & Ethnic"], "Flared anarkali with tassel trim.", "S M L XL"],
  ["women-sage-polo-dress", "Sage Ribbed Collar Dress", 1199, ["Women", "Dresses & Ethnic"], "Short-sleeve ribbed dress with side lacing.", "S M L XL"],
  ["women-navy-knit-maxi", "Navy Knit Maxi Dress", 1699, ["Women", "Dresses & Ethnic"], "Long-sleeve maxi dress with a front tie.", "S M L XL"],
  ["women-rani-shirt-dress", "Rani Pink Belted Shirt Dress", 1499, ["Women", "Dresses & Ethnic"], "Button-front long dress with a belt.", "S M L XL"],
  ["women-floral-ombre-lehenga", "Cream and Wine Floral Lehenga", 5499, ["Women", "Dresses & Ethnic"], "Floral lehenga with an embellished top.", "S M L XL"],
  ["women-black-tiered-dress", "Black Tiered Dress", 1299, ["Women", "Dresses & Ethnic"], "Long-sleeve tiered dress.", "S M L XL"],
  ["women-rust-wrap-dress", "Rust Wrap Shirt Dress", 1199, ["Women", "Dresses & Ethnic"], "Collared short dress with a draped waist.", "S M L XL"],
  ["women-blue-halter-dress", "Blue Halter Dress", 999, ["Women", "Dresses & Ethnic"], "Short halter-neck dress.", "S M L XL"],
  ["women-grey-wrap-dress", "Grey Floral Wrap Dress", 1099, ["Women", "Dresses & Ethnic"], "Sleeveless wrap dress with small flowers.", "S M L XL"],
  ["women-boho-midi-dress", "Cream Boho Print Midi Dress", 1599, ["Women", "Dresses & Ethnic"], "Printed tiered midi dress with a waist tie.", "S M L XL"],
  ["women-lotus-kurti", "Lotus Print Short Kurti", 799, ["Women", "Dresses & Ethnic"], "Square-neck kurti with flared sleeves.", "S M L XL"],
  ["women-navy-kurta", "Navy Floral Kurta", 999, ["Women", "Dresses & Ethnic"], "Straight kurta with a trimmed neckline.", "S M L XL"],
  ["women-dark-print-kurti", "Dark Green Print Kurti", 849, ["Women", "Dresses & Ethnic"], "Square-neck full-sleeve kurti.", "S M L XL"],
  ["women-blue-chikankari-kurta", "Sky Blue Embroidered Kurta", 1299, ["Women", "Dresses & Ethnic"], "Long kurta with white embroidery.", "S M L XL"],
  ["women-black-floral-kurti", "Black Floral Kurti", 899, ["Women", "Dresses & Ethnic"], "Square-neck printed kurti.", "S M L XL"],
  ["women-maroon-kurta-set", "Maroon Embroidered Kurta Set", 1899, ["Women", "Dresses & Ethnic"], "Kurta with embroidered yoke and cream pants.", "S M L XL"],
  ["women-navy-floral-dress", "Floral Ruffle-Hem Dress", 999, ["Women", "Dresses & Ethnic"], "V-neck short dress with flutter sleeves.", "S M L XL"],
  ["women-taupe-drape-dress", "Taupe Pleated Drape Dress", 1799, ["Women", "Dresses & Ethnic"], "Loose pleated dress with a V-neck.", "S M L XL"],
  ["women-rust-patiala-set", "Ivory and Rust Patiala Set", 1399, ["Women", "Dresses & Ethnic"], "Block-print kurti with rust patiala.", "S M L XL"],
  ["women-brown-check-set", "Brown Kurti and Check Pants Set", 1299, ["Women", "Dresses & Ethnic"], "Solid kurti with checked wide pants.", "S M L XL"],
  ["women-navy-stripe-kurti", "Navy Stripe Kurti", 799, ["Women", "Dresses & Ethnic"], "Short kurti with vertical stripes.", "S M L XL"],
  ["women-mustard-kurti", "Mustard Side-Tie Kurti", 899, ["Women", "Dresses & Ethnic"], "Printed kurti with side lacing.", "S M L XL"],
  ["women-maroon-button-tunic", "Maroon Button Tunic", 849, ["Women", "Dresses & Ethnic"], "Tunic with a button placket.", "S M L XL"],
  ["women-red-motif-kurti", "Red Motif Scallop Kurti", 999, ["Women", "Dresses & Ethnic"], "Printed kurti with a scalloped hem.", "S M L XL"],
  ["women-rani-chikankari-kurta", "Rani Pink Embroidered Kurta", 1299, ["Women", "Dresses & Ethnic"], "Full-sleeve embroidered kurta.", "S M L XL"],
  ["women-aqua-print-set", "Aqua Print Kurta Set", 1499, ["Women", "Dresses & Ethnic"], "Printed short kurta with loose pants.", "S M L XL"],
  ["women-floral-kurta-set", "Ivory Floral Kurta Set", 1799, ["Women", "Dresses & Ethnic"], "Printed kurta and pants with a pink dupatta.", "S M L XL"],
  ["women-teal-sharara-set", "Teal Print Kurta Set", 1999, ["Women", "Dresses & Ethnic"], "Kurta, flared pants and teal dupatta.", "S M L XL"],
  ["women-pink-patiala-set", "Hot Pink Patiala Suit", 2199, ["Women", "Dresses & Ethnic"], "Kurta, patiala and net dupatta.", "S M L XL"],
  ["women-shell-trim-dress", "Floral Tassel-Trim Dress", 1299, ["Women", "Dresses & Ethnic"], "Short printed dress with trim detailing.", "S M L XL"],
  ["women-denim-blue-maxi", "Light Blue Tie-Strap Maxi Dress", 1499, ["Women", "Dresses & Ethnic"], "Long sleeveless dress with tie straps.", "S M L XL"],
  ["women-black-sparkle-dress", "Black Sparkle Mini Dress", 1399, ["Women", "Dresses & Ethnic"], "Fitted dress with sheer sleeves.", "S M L XL"],
  ["women-red-peplum-top", "Red Peplum Top", 699, ["Women", "Dresses & Ethnic"], "Ruffled peplum top.", "S M L XL"],
  ["women-purple-kurta-set", "Purple Print Kurta Set", 1699, ["Women", "Dresses & Ethnic"], "Long printed kurta with white pants.", "S M L XL"],
  ["women-white-chikankari-kurta", "White Embroidered Kurta", 1199, ["Women", "Dresses & Ethnic"], "Tone-on-tone embroidered kurta.", "S M L XL"],
  ["women-pink-print-set", "Pink Block Print Suit", 1899, ["Women", "Dresses & Ethnic"], "Kurta, pants and dupatta.", "S M L XL"],
  ["women-lime-ombre-kurta", "Lime Yellow Embroidered Kurta", 1199, ["Women", "Dresses & Ethnic"], "Full-sleeve kurta with embroidery.", "S M L XL"],
  ["women-olive-kurta", "Olive Green Embroidered Kurta", 1099, ["Women", "Dresses & Ethnic"], "V-neck kurta with white embroidery.", "S M L XL"],
  ["women-blue-strap-kurta", "Sky Blue Strappy Chikankari Kurta", 1299, ["Women", "Dresses & Ethnic"], "Sleeveless long kurta with side slits.", "S M L XL"],
  ["women-powder-blue-set", "Powder Blue Kurta Set", 1799, ["Women", "Dresses & Ethnic"], "Embroidered kurta with matching pants.", "S M L XL"],
  ["women-pista-kurta-set", "Pista Green Kurta Set", 1899, ["Women", "Dresses & Ethnic"], "Embroidered kurta with white palazzo.", "S M L XL"],
  ["kids-blue-flower-gown", "Sky Blue Flower Gown", 2999, ["Kids"], "Long tulle gown with flower details.", "S M L XL"],
  ["kids-pink-dress-shrug", "Pink Print Dress with Shrug", 1199, ["Kids"], "Printed dress with a short-sleeve shrug.", "S M L XL"],
  ["kids-black-kurti-set", "Black Embroidered Kurti Set", 1099, ["Kids"], "Kurti with matching wide pants.", "S M L XL"],
  ["kids-pink-lotus-sharara", "Pink Lotus Print Sharara Set", 1499, ["Kids"], "Kurta, sharara and dupatta.", "S M L XL"],
  ["kids-blue-dungaree", "Blue Dungaree Set", 799, ["Kids"], "Striped tee with a soft dungaree.", "S M L XL"],
  ["kids-pink-heart-set", "Pink Heart Stripe Set", 999, ["Kids"], "Printed kurti with green pants.", "S M L XL"],
  ["kids-blue-sequin-frock", "Blue Sequin Party Frock", 1699, ["Kids"], "Puff-sleeve frock with a tulle skirt.", "S M L XL"],
  ["kids-blue-shirt-cargo", "Blue Stripe Shirt and Cargo Set", 1199, ["Kids"], "Boys' striped shirt with cargo pants.", "S M L XL"],
  ["kids-rani-bow-frock", "Rani Pink Bow Frock", 1099, ["Kids"], "Satin frock with a pearl-trim bow.", "S M L XL"],
  ["kids-yellow-jamna-set", "Yellow Festive Skirt Set", 1299, ["Kids"], "Printed top and skirt with lace trim.", "S M L XL"],
  ["kids-navy-collar-dress", "Navy Collar Dress", 999, ["Kids"], "Long-sleeve dress with a lace collar.", "S M L XL"],
  ["kids-floral-skort-set", "Floral Top and Yellow Skirt Set", 899, ["Kids"], "Sleeveless top with a skirt.", "S M L XL"],
  ["kids-cream-floral-frock", "Cream Floral Tiered Frock", 899, ["Kids"], "Tiered frock with a bow.", "S M L XL"],
  ["kids-lilac-ruffle-gown", "Lilac Pink Ruffle Gown", 3299, ["Kids"], "Layered off-shoulder party gown.", "S M L XL"],
  ["kids-red-bow-frock", "Red Bow Frock", 899, ["Kids"], "Short frock with a bow.", "S M L XL"],
  ["kids-white-bloomer-set", "White Top and Mustard Bloomer Set", 699, ["Kids"], "Frill top with bloomers.", "S M L XL"],
  ["kids-pink-stripe-set", "Pink Stripe and Blue Pants Set", 999, ["Kids"], "Strappy printed top with pants.", "S M L XL"],
  ["kids-lilac-tulle-gown", "Lilac Sequin Tulle Gown", 1999, ["Kids"], "Long tulle gown with a sequin bodice.", "S M L XL"],
  ["kids-green-lace-frock", "Green Lace Party Frock", 1599, ["Kids"], "Sleeveless lace frock.", "S M L XL"],
  ["kids-ivory-sherwani", "Ivory Embroidered Sherwani Set", 2999, ["Kids"], "Boys\u2019 sherwani jacket with kurta and pants.", "S M L XL"],
  ["kids-green-kurta-boys", "Dark Green Kurta Pajama Set", 1299, ["Kids"], "Boys\u2019 printed kurta with white pajama.", "S M L XL"],
  ["kids-red-check-cargo", "Red Check Shirt and Black Cargo Set", 1199, ["Kids"], "Boys\u2019 shirt with cargo pants.", "S M L XL"],
  ["kids-navy-stripe-tee", "Navy Stripe Tee and Pants Set", 899, ["Kids"], "Striped T-shirt with navy pants.", "S M L XL"],
  ["kids-green-bear-set", "Green Bear Sweatshirt Set", 999, ["Kids"], "Colour-block sweatshirt and joggers.", "S M L XL"],
  ["kids-black-hoodie-set", "Black Hoodie Tracksuit", 1399, ["Kids"], "Zip hoodie with joggers.", "S M L XL"],
  ["kids-yellow-stripe-shorts", "Yellow Stripe Shirt and Shorts Set", 899, ["Kids"], "Shirt, tee and shorts.", "S M L XL"],
  ["kids-blue-waistcoat-set", "Blue Waistcoat Set", 1299, ["Kids"], "Shirt, waistcoat and trousers.", "S M L XL"],
  ["kids-denim-dungaree", "Denim Dungaree with White Tee", 799, ["Kids"], "Denim dungaree set.", "S M L XL"],
  ["kids-cream-lehenga-girls", "Cream Embroidered Lehenga Set", 1599, ["Kids"], "Girls\u2019 top and long skirt.", "S M L XL"],
  ["kids-floral-gharara-girls", "White Floral Sharara Suit", 1299, ["Kids"], "Printed kurta, sharara and dupatta.", "S M L XL"],
  ["kids-ivory-palazzo-girls", "Ivory Flower Palazzo Set", 1199, ["Kids"], "Crop top with wide palazzo.", "S M L XL"],
  ["kids-pink-blue-set", "Pink Kurti and Blue Pants Set", 999, ["Kids"], "Kurti with striped pants.", "S M L XL"],
  ["kids-red-gharara-girls", "Red Sharara Set", 1699, ["Kids"], "Girls\u2019 festive kurta and sharara.", "S M L XL"],
  ["kids-black-velvet-suit", "Black Velvet Tuxedo Set", 2499, ["Kids"], "Boys\u2019 party suit with bow tie.", "S M L XL"],
  ["kids-rani-rose-dress", "Rani Pink Rose Hem Dress", 1199, ["Kids"], "Sleeveless dress with large roses.", "S M L XL"],
  ["kids-peach-patiala-girls", "Peach Embroidered Kurta Set", 1199, ["Kids"], "Embroidered kurta with salwar.", "S M L XL"],
  ["kids-green-flower-tracksuit", "Green Flower Tracksuit", 1099, ["Kids"], "Sweatshirt and joggers.", "S M L XL"],
  ["kids-orange-patiala-girls", "Orange Embroidered Kurta Set", 1299, ["Kids"], "Kurta with matching salwar.", "S M L XL"],
  ["kids-multi-jumpsuit", "Multicolour Halter Jumpsuit", 999, ["Kids"], "Girls\u2019 printed halter set.", "S M L XL"],
  ["kids-green-sweatshirt-set", "Green Graphic Sweatshirt Set", 1199, ["Kids"], "Printed sweatshirt with flared pants.", "S M L XL"],
  ["kids-denim-jacket-set", "Denim Jacket and Jeans Set", 1699, ["Kids"], "Denim jacket, tee and jeans.", "S M L XL"],
  ["kids-white-check-set", "White Check Top and Pants Set", 899, ["Kids"], "Girls\u2019 checked top with tie-waist pants.", "S M L XL"],
  ["kids-navy-polka-dress", "Navy Polka Dot Dress", 899, ["Kids"], "Strappy bubble-hem dress.", "S M L XL"],
].map(([id,name,price,tags,desc,sizes]) => ({id,name,price,tags,desc,sizes:sizes.split(" ")}));

// SAMPLE stores: replace with real details. PINs are dummies.
const stores = [];

// SVG icons
const heartIcon = '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20S3 14.5 3 8.5A4.5 4.5 0 0 1 12 6a4.5 4.5 0 0 1 9 2.5C21 14.5 12 20 12 20Z"/></svg>';
const bagIcon = '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 8h14l-1 13H6ZM9 10V6a3 3 0 0 1 6 0v4"/></svg>';
// ADD YOUR DETAILS: WhatsApp with country code (digits only) and order email
const SHOP = { whatsapp: "919991284745", email: "velmora@gmail.com" };
// Opens WhatsApp or the email app with the message ready to send
function sendMessage(text) {
  if (SHOP.whatsapp) location.href = `https://wa.me/${SHOP.whatsapp}?text=${encodeURIComponent(text)}`;
  else if (SHOP.email) location.href = `mailto:${SHOP.email}?subject=VELMORA&body=${encodeURIComponent(text)}`;
  else return "Details look good. Sending is not set up yet, so nothing was sent.";
  return "Press send in the app that opens.";
}
// SAMPLE picks: change to your real new arrivals and best sellers
// Colour and type, worked out from each product name (edit the lists if one is wrong)
const colourWords = { Pink:/pink|rani|fuchsia|blush|mauve/, Blue:/blue|navy|denim|aqua|teal/, Green:/green|olive|sage|pista/, Yellow:/yellow|mustard|lime/, Red:/red/, Maroon:/maroon|wine|plum/, Black:/black|houndstooth/, White:/white|ivory/, Cream:/cream|beige|champagne|taupe|linen/, Brown:/brown|rust/, Purple:/purple|lilac/, Grey:/grey/, Orange:/orange/, Multicolour:/multi|striped|floral|print|plaid/ };
const colourFix = { "kids-sharara":"Cream", "kids-tulle":"Pink" };
const types = { Sarees:/saree/, "Kurtas & Kurtis":/kurt[ai](?!.*set)/, Lehengas:/lehenga/, "Suits & Sets":/ set\b|suit|sharara|gharara|patiala|co-ord|anarkali/, "Dresses & Gowns":/dress|gown/, Tops:/\btop\b|tunic/ };
products.filter(p => !isShoe(p)).forEach(p => {
  const n = p.name.toLowerCase();
  p.colour = colourFix[p.id] || Object.keys(colourWords).filter(c => colourWords[c].test(n)).slice(0, 2).join(" and ");
  if (p.tags[0] === "Women") p.tags.push(...Object.keys(types).filter(t => types[t].test(n)));
});
const picks = { new: ["women-grey-gown","men-linen","women-black-coat","men-plaid"], best: ["women-pink-gown","men-blazer","women-yellow-patiala","women-olive-set"] };
const read = (key, empty) => { try { return JSON.parse(localStorage.getItem(key)) || empty; } catch { return empty; } };
const write = (key, value) => { try { localStorage.setItem(key, JSON.stringify(value)); } catch {} };
// Clothing sizes and age groups (footwear keeps shoe sizes)
products.filter(p => !isShoe(p)).forEach(p => {
  const kid = p.tags[0] === "Kids";
  p.age = kid ? "2–11 years" : "12 years and above";
  p.sizes = kid ? ["Small (2–3 yrs)", "Medium (4–5 yrs)", "Large (6–7 yrs)", "XL (8–9 yrs)", "XXL (10–11 yrs)"]
    : ["Small (S)", "Medium (M)", "Large (L)", "XL", "XXL"];
});
products.filter(p => p.id.endsWith("saree")).forEach(p => p.sizes = ["Free size"]);
products.forEach(p => { if (p.tags.includes("Accessory")) p.sizes = ["One size"]; });
const $ = s => document.querySelector(s);
const load = key => { try { return JSON.parse(localStorage.getItem(key)) || []; } catch { return []; } };
const save = () => { try { localStorage.setItem("cart", JSON.stringify(cart)); localStorage.setItem("wish", JSON.stringify(wish)); } catch {} };
let cart = load("cart"), wish = load("wish"), panel = "";
// Products from the admin database replace the built-in list when served by server.js
if (window.CATALOG) {
  products.splice(0, products.length, ...window.CATALOG);
  for (const key in picks) picks[key] = picks[key].filter(id => products.some(p => p.id === id));
  cart = cart.filter(i => products.some(p => p.id === i.id));
  wish = wish.filter(id => products.some(p => p.id === id));
}
const find = id => products.find(p => p.id === id);

// Reusable product card
cart = cart.filter(i => find(i.id)); wish = wish.filter(find);
const card = p => `<article class="card">
  <a href="product.html?id=${p.id}"><img src="${pic(p.id, "cards")}" alt="${p.name}" loading="lazy" width="400" height="533"></a>
  <h3><a href="product.html?id=${p.id}">${p.name}</a></h3><p>${p.desc}</p>${p.age ? `<p>Age: ${p.age}</p>` : ""}<p><strong>₹${p.price}</strong></p>
  <label>Size <select id="size-${p.id}">${p.sizes.map(s => `<option>${s}</option>`).join("")}</select></label>
  <button class="btn" data-add="${p.id}">${bagIcon} Add to Cart</button>
  <button data-wish="${p.id}" aria-pressed="${wish.includes(p.id)}">${heartIcon} ${wish.includes(p.id) ? "Saved" : "Save"}</button>
</article>`;

// Every searched word must start a word in the name, description or categories
function matches(p, text) {
  const hay = [p.name, p.desc, ...p.tags].join(" ").toLowerCase();
  return text.toLowerCase().split(/\s+/).filter(Boolean).every(w => new RegExp("\\b" + w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).test(hay));
}

function showProducts() {
  if ($("#trending")) $("#trending").innerHTML = products.slice(0,8).map(card).join("");
  if (!$("#catalogue")) return;
  const text = $("#search").value.trim().toLowerCase(), cat = $("#category").value, sort = $("#sort").value;
  const view = picks[new URLSearchParams(location.search).get("view")];
  const list = products.filter(p => ($("#kind").value === "all" || isShoe(p) === ($("#kind").value === "shoes")) && (!$("#age").value || (p.tags[0] === "Kids") === ($("#age").value === "kids")) && (!view || view.includes(p.id)) && (!cat || p.tags.includes(cat)) && p.price <= (Number(new URLSearchParams(location.search).get("max")) || Infinity) && matches(p, text));
  if (sort) list.sort((a,b) => sort === "low" ? a.price - b.price : b.price - a.price);
  // One section per group, so each holds only its own clothing
  const groups = [["Men", "Men"], ["Women", "Women"], ["Kids", "Kids’ Clothing"]];
  $("#catalogue").innerHTML = groups.map(([g, title]) => {
    const items = list.filter(p => p.tags[0] === g);
    return items.length ? `<h2>${title}</h2><div class="grid">${items.map(card).join("")}</div>` : "";
  }).join("") || "<p>No products match. Try another word or category.</p>";
}

function showDrawer() {
  $("#cartCount").textContent = cart.reduce((n,i) => n + i.qty, 0);
  $("#wishCount").textContent = wish.length;
  if ($("#wishPage")) $("#wishPage").innerHTML = wish.map(id => card(find(id))).join("") || "<p>Nothing saved yet.</p>";
  if (!$("#cartPage")) return;
  const total = cart.reduce((sum,i) => sum + find(i.id).price * i.qty, 0);
  $("#cartPage").innerHTML = cart.length ? cart.map((i,n) => `<p class="row"><img src="${pic(i.id, "products")}" alt="${find(i.id).name}" width="70">
    ${find(i.id).name} (${i.size}) ₹${find(i.id).price} × ${i.qty}
    <button data-qty="${n}" data-step="-1" aria-label="One less">−</button><button data-qty="${n}" data-step="1" aria-label="One more">+</button></p>`).join("")
    + `<p><strong>Total: ₹${total}</strong></p><a class="btn" href="checkout.html">Checkout</a>` : `<p>Your cart is empty. <a href="products.html">Shop now</a></p>`;
}

// One click handler for all buttons
document.addEventListener("click", e => {
  const b = e.target.closest("button");
  if (!b) return;
  const d = b.dataset;
  if (d.add) {
    const size = $("#size-" + d.add).value;
    const item = cart.find(i => i.id === d.add && i.size === size);
    item ? item.qty++ : cart.push({id:d.add, size, qty:1});
    b.textContent = "Added to Cart";
  }
  if (d.wish) { wish = wish.includes(d.wish) ? wish.filter(x => x !== d.wish) : [...wish, d.wish]; showProducts(); }
  if (d.qty !== undefined) {
    cart[d.qty].qty += Number(d.step);
    cart = cart.filter(i => i.qty > 0);
  }
  save(); showDrawer();
});

// Catalogue page: filters and Schema.org product data
if ($("#catalogue")) {
  $("#category").value = new URLSearchParams(location.search).get("category") || "";
  ["#search","#category","#sort","#age"].forEach(s => $(s).addEventListener("input", showProducts));
  const ld = document.createElement("script");
  ld.type = "application/ld+json";
  ld.textContent = JSON.stringify({"@context":"https://schema.org","@graph":products.map(p => ({"@type":"Product",name:p.name,brand:{"@type":"Brand",name:"VELMORA"},description:p.desc,image:pic(p.id, "products"),offers:{"@type":"Offer",price:p.price,priceCurrency:"INR"}}))});
  document.head.append(ld);
}

// Store search
if ($("#stores")) {
  const showStores = () => {
    const q = $("#storeSearch").value.trim().toLowerCase();
    const list = stores.filter(s => `${s.city} ${s.area} ${s.pin}`.toLowerCase().includes(q));
    $("#stores").innerHTML = list.map(s => `<article class="card"><h3>${s.area}, ${s.city}</h3>
      <p>PIN: ${s.pin}<br>Address: ${s.address || "[Add address]"}<br>Hours: ${s.hours}<br>Delivery: ${s.delivery}</p>
      ${s.address ? `<a href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(s.address)}" target="_blank" rel="noopener">Open in Google Maps</a>` : "Map link appears once an address is added."}</article>`).join("") || "<p>Store details are coming soon. Please call 9991284745.</p>";
    const first = list.find(s => s.address);
    $("#map").hidden = !first; $("#mapNote").hidden = !!first;
    if (first) $("#map").src = `https://maps.google.com/maps?q=${encodeURIComponent(first.address)}&output=embed`;
  };
  $("#storeSearch").addEventListener("input", showStores);
  showStores();
}

// Contact form validation
$("#contact")?.addEventListener("submit", e => {
  e.preventDefault();
  const f = e.target.elements;
  let msg = "";
  if (f.message.value.trim().length < 10) msg = "Write a message of at least 10 characters.";
  if (!/^\d{10}$/.test(f.phone.value.trim())) msg = "Enter a 10-digit phone number.";
  if (!/^\S+@\S+\.\S+$/.test(f.email.value.trim())) msg = "Enter a valid email address.";
  if (!f.name.value.trim()) msg = "Enter your name.";
  $("#formMsg").textContent = msg || sendMessage(`Name: ${f.name.value}\nEmail: ${f.email.value}\nPhone: ${f.phone.value}\n${f.message.value}`);
});

showProducts();
showDrawer();

// Checkout page: order summary and delivery details
if ($("#checkout")) {
  const lines = cart.map(i => `${find(i.id).name} (${i.size}) x ${i.qty} = ₹${find(i.id).price * i.qty}`);
  const total = cart.reduce((sum,i) => sum + find(i.id).price * i.qty, 0);
  $("#summary").innerHTML = lines.map(l => `<li>${l}</li>`).join("") || "<li>Your cart is empty.</li>";
  $("#total").textContent = `Total: ₹${total} (delivery charges not included)`;
  $("#checkout").addEventListener("submit", e => {
    e.preventDefault();
    const f = e.target.elements;
    let msg = "";
    if (!/^\d{6}$/.test(f.pin.value.trim())) msg = "Enter a 6-digit PIN code.";
    if (f.address.value.trim().length < 10) msg = "Enter your full address.";
    if (!/^\d{10}$/.test(f.phone.value.trim())) msg = "Enter a 10-digit phone number.";
    if (!f.name.value.trim()) msg = "Enter your name.";
    if (!cart.length) msg = "Add a product before placing an order.";
    if (msg) return void ($("#orderMsg").textContent = msg);
    const id = "VM" + Date.now().toString().slice(-8);
    write("orders", [...read("orders", []), {id, total, date: new Date().toLocaleDateString("en-IN"), sent: !!(SHOP.whatsapp || SHOP.email)}]);
    $("#orderMsg").textContent = `Order reference ${id}. ` + sendMessage(`Order ${id}\n${lines.join("\n")}\nTotal: ₹${total}\n${f.name.value}, ${f.phone.value}\n${f.address.value} - ${f.pin.value}`);
  });
}

// Product details page
if ($("#product")) {
  const p = find(new URLSearchParams(location.search).get("id")) || products[0];
  document.title = `${p.name} | VELMORA`;
  $('meta[name="description"]').content = p.desc;
  $('link[rel="canonical"]').href = `https://www.example.com/product.html?id=${p.id}`;
  $("#product").innerHTML = `<div class="detail">${card(p).replace("images/cards/", "images/products/")}</div>`;
  $("#related").innerHTML = products.filter(x => x.id !== p.id && x.tags[0] === p.tags[0] && isShoe(x) === isShoe(p)).slice(0,4).map(card).join("");
}
// My account: details stay in this browser
const me = read("me", {});
const fill = form => ["name","phone","address"].forEach(k => form.elements[k].value = me[k] || "");
if ($("#checkout")) fill($("#checkout"));
if ($("#account")) {
  fill($("#account"));
  $("#account").addEventListener("submit", e => {
    e.preventDefault();
    const f = e.target.elements;
    write("me", {name: f.name.value, phone: f.phone.value, address: f.address.value});
    $("#accMsg").textContent = "Saved on this device.";
  });
  $("#forget").addEventListener("click", () => { ["me","orders","cart","wish"].forEach(k => { try { localStorage.removeItem(k); } catch {} }); location.reload(); });
}
// Order tracking (orders placed on this device)
if ($("#orders")) {
  const show = () => $("#orders").innerHTML = read("orders", []).filter(o => o.id.includes($("#trackId").value.trim().toUpperCase()))
    .map(o => `<li>${o.id}, ${o.date}, ₹${o.total}: ${o.sent ? "Request opened. Awaiting our confirmation." : "Saved here only. Not sent to the store."}</li>`).join("") || "<li>No order found on this device.</li>";
  $("#trackId").addEventListener("input", show);
  show();
}

// WhatsApp link: opens a chat once SHOP.whatsapp is filled in
if (SHOP.whatsapp) $("#waLink").href = `https://wa.me/${SHOP.whatsapp}`;
// Hover menus with clothing pictures
const thumb = p => `<a href="product.html?id=${p.id}"><img src="${pic(p.id, "category")}" alt="${p.name}" width="300" height="300" loading="lazy">${p.name}</a>`;
const column = (title, href, list) => `<div><h3><a href="${href}">${title}</a></h3><div class="thumbs">${list.map(thumb).join("")}</div></div>`;
const menus = {};
["Men","Women","Kids"].forEach(g => menus[g] = column(`All ${g}`, `products.html?category=${g}`, products.filter(p => p.tags[0] === g && !isShoe(p))));
menus["About Us"] = column("New Arrivals", "products.html?view=new", picks.new.map(find))
  + column("Best Sellers", "products.html?view=best", picks.best.map(find))
  + column("Collections", "collections.html", ["women-black-coat","kids-tulle","men-linen","women-pink-patiala"].map(find).filter(Boolean));
const shoesFor = g => products.filter(p => isShoe(p) && p.tags[0] === g);
menus["Footwear"] = ["Men","Women","Kids"].map(g => column(`${g}’s Footwear`, `footwear.html#${g.toLowerCase()}`, shoesFor(g))).join("");
if ($("#footwear")) {
  $("#footwear").innerHTML = ["Men","Women","Kids"].map(g => `<h2 id="${g.toLowerCase()}">${g}’s Footwear</h2><div class="grid">${shoesFor(g).map(card).join("")}</div>`).join("");
  if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();
}
document.querySelectorAll("nav > a").forEach(link => {
  const html = menus[link.textContent];
  if (!html) return;
  const item = document.createElement("div");
  item.className = "item";
  link.replaceWith(item);
  item.append(link);
  item.insertAdjacentHTML("beforeend", `<button class="drop" aria-label="Open ${link.textContent} menu">▾</button><div class="panel">${html}</div>`);
  item.querySelector(".drop").addEventListener("click", () => item.classList.toggle("open"));
});

// Fallback picture if a photo cannot load
const fallback = img => { if (!img.src.endsWith("fallback.svg")) img.src = "images/fallback.svg"; };
document.addEventListener("error", e => { if (e.target.tagName === "IMG") fallback(e.target); }, true);
document.querySelectorAll("img").forEach(img => { if (img.complete && !img.naturalWidth) fallback(img); });
