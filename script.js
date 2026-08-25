// ==========================================
// MINI STORE CHECKOUT SYSTEM
// Laboratory Activity #3
// ==========================================


// ==========================================
// REQUIRED FUNCTION #1
// Calculate item amount
// ==========================================

function calculateItemAmount(price, quantity) {
  return price * quantity;
}


// ==========================================
// REQUIRED FUNCTION #2
// Calculate discount
// ==========================================

function calculateDiscount(subtotal) {

  let discount = 0;

  if (subtotal >= 5000) {
      discount = subtotal * 0.10;
  }
  else if (subtotal >= 3000) {
      discount = subtotal * 0.07;
  }
  else if (subtotal >= 1000) {
      discount = subtotal * 0.05;
  }
  else {
      discount = 0;
  }

  return discount;
}


// ==========================================
// REQUIRED FUNCTION #3
// Get delivery fee
// Uses switch statement
// ==========================================

function getDeliveryFee(option) {

  let fee = 0;

  switch (option) {

      case "1":
          fee = 0;
          break;

      case "2":
          fee = 80;
          break;

      case "3":
          fee = 150;
          break;

      default:
          fee = 0;
  }

  return fee;
}


// ==========================================
// GET HTML ELEMENTS
// ==========================================

const productCountInput = document.getElementById("productCount");
const productsContainer = document.getElementById("productsContainer");
const calculateBtn = document.getElementById("calculateBtn");
const validationMessage = document.getElementById("validationMessage");
const orderSummary = document.getElementById("orderSummary");


// ==========================================
// GENERATE PRODUCT INPUTS
// Uses a FOR LOOP
// ==========================================

productCountInput.addEventListener("input", function () {

  const productCount = Number(productCountInput.value);

  productsContainer.innerHTML = "";

  if (productCount <= 0 || isNaN(productCount)) {

      productsContainer.innerHTML = `
          <p style="color:#9ca3af; text-align:center;">
              Enter a valid number of products.
          </p>
      `;

      return;
  }

  if (!Number.isInteger(productCount)) {

      productsContainer.innerHTML = `
          <p style="color:#b91c1c; text-align:center;">
              Number of products must be a whole number.
          </p>
      `;

      return;
  }


  // Required FOR LOOP
  for (let i = 0; i < productCount; i++) {

      const productCard = document.createElement("div");

      productCard.className = "product-card";

      productCard.innerHTML = `

          <div class="product-header">

              <h3>Product ${i + 1}</h3>

              <span class="product-badge">
                  ITEM ${i + 1}
              </span>

          </div>

          <div class="product-grid">

              <div class="form-group">

                  <label for="productName-${i}">
                      Product Name
                  </label>

                  <input
                      type="text"
                      id="productName-${i}"
                      placeholder="Product name"
                  >

              </div>


              <div class="form-group">

                  <label for="productPrice-${i}">
                      Price
                  </label>

                  <input
                      type="number"
                      id="productPrice-${i}"
                      min="0"
                      step="0.01"
                      placeholder="₱0.00"
                  >

              </div>


              <div class="form-group">

                  <label for="productQuantity-${i}">
                      Quantity
                  </label>

                  <input
                      type="number"
                      id="productQuantity-${i}"
                      min="1"
                      placeholder="0"
                  >

              </div>

          </div>
      `;

      productsContainer.appendChild(productCard);
  }

});


// ==========================================
// VALIDATION MESSAGE
// ==========================================

function showError(message) {

  validationMessage.style.display = "block";
  validationMessage.className = "error";

  validationMessage.textContent = message;
}


function showSuccess(message) {

  validationMessage.style.display = "block";
  validationMessage.className = "success";

  validationMessage.textContent = message;
}


// ==========================================
// CALCULATE ORDER
// ==========================================

calculateBtn.addEventListener("click", function () {

  const customerName =
      document.getElementById("customerName").value.trim();

  const productCount =
      Number(productCountInput.value);

  const deliveryOption =
      document.getElementById("deliveryOption").value;


  // ======================================
  // CUSTOMER NAME VALIDATION
  // ======================================

  if (customerName === "") {

      showError("Please enter the Customer Name.");

      document.getElementById("customerName").focus();

      return;
  }


  // ======================================
  // PRODUCT COUNT VALIDATION
  // ======================================

  if (
      productCount <= 0 ||
      isNaN(productCount) ||
      !Number.isInteger(productCount)
  ) {

      showError(
          "Please enter a valid positive whole number for Number of Products."
      );

      productCountInput.focus();

      return;
  }


  // ======================================
  // ACCUMULATOR
  // ======================================

  let subtotal = 0;

  let productDetails = "";

  let hasError = false;


  // ======================================
  // PROCESS PRODUCTS USING FOR LOOP
  // ======================================

  for (let i = 0; i < productCount; i++) {

      const productName =
          document.getElementById(`productName-${i}`).value.trim();

      const price =
          Number(document.getElementById(`productPrice-${i}`).value);

      const quantity =
          Number(document.getElementById(`productQuantity-${i}`).value);


      // ==================================
      // VALIDATE PRODUCT NAME
      // ==================================

      if (productName === "") {

          showError(
              `Please enter the Product Name for Product ${i + 1}.`
          );

          document
              .getElementById(`productName-${i}`)
              .focus();

          hasError = true;

          break;
      }


      // ==================================
      // VALIDATE PRICE
      // ==================================

      if (isNaN(price) || price <= 0) {

          showError(
              `Please enter a valid positive Price for Product ${i + 1}.`
          );

          document
              .getElementById(`productPrice-${i}`)
              .focus();

          hasError = true;

          break;
      }


      // ==================================
      // VALIDATE QUANTITY
      // ==================================

      if (
          isNaN(quantity) ||
          quantity <= 0 ||
          !Number.isInteger(quantity)
      ) {

          showError(
              `Please enter a valid positive whole Quantity for Product ${i + 1}.`
          );

          document
              .getElementById(`productQuantity-${i}`)
              .focus();

          hasError = true;

          break;
      }


      // ==================================
      // CALCULATE ITEM AMOUNT
      // ==================================

      const itemAmount =
          calculateItemAmount(price, quantity);


      // ==================================
      // ADD TO SUBTOTAL
      // ==================================

      subtotal += itemAmount;


      // ==================================
      // BUILD PRODUCT DETAILS
      // ==================================

      productDetails += `

          <div class="order-item">

              <h3>${i + 1}. ${productName}</h3>

              <div class="item-details">

                  <span>
                      <strong>Price:</strong>
                      ₱${price.toFixed(2)}
                  </span>

                  <span>
                      <strong>Quantity:</strong>
                      ${quantity}
                  </span>

                  <span>
                      <strong>Amount:</strong>
                      ₱${itemAmount.toFixed(2)}
                  </span>

              </div>

          </div>
      `;
  }


  // ======================================
  // STOP IF VALIDATION ERROR
  // ======================================

  if (hasError) {
      return;
  }


  // ======================================
  // CALCULATE DISCOUNT
  // ======================================

  const discount =
      calculateDiscount(subtotal);


  // ======================================
  // DETERMINE DISCOUNT RATE
  // ======================================

  let discountRate = 0;

  if (subtotal >= 5000) {
      discountRate = 10;
  }
  else if (subtotal >= 3000) {
      discountRate = 7;
  }
  else if (subtotal >= 1000) {
      discountRate = 5;
  }
  else {
      discountRate = 0;
  }


  // ======================================
  // GET DELIVERY FEE
  // ======================================

  const deliveryFee =
      getDeliveryFee(deliveryOption);


  // ======================================
  // DELIVERY TYPE
  // ======================================

  let deliveryType = "";

  switch (deliveryOption) {

      case "1":
          deliveryType = "Store Pickup";
          break;

      case "2":
          deliveryType = "Standard Delivery";
          break;

      case "3":
          deliveryType = "Express Delivery";
          break;

      default:
          deliveryType = "Unknown";
  }


  // ======================================
  // FINAL AMOUNT
  // ======================================

  const finalAmount =
      subtotal - discount + deliveryFee;


  // ======================================
  // DISPLAY ORDER SUMMARY
  // ======================================

  orderSummary.innerHTML = `

      <div class="customer-box">
          <strong>Customer:</strong>
          ${customerName}
      </div>

      ${productDetails}

      <div class="summary-box">

          <div class="summary-row">
              <span>Subtotal</span>
              <strong>₱${subtotal.toFixed(2)}</strong>
          </div>


          <div class="summary-row">
              <span>Discount Rate</span>
              <strong class="discount">
                  ${discountRate}%
              </strong>
          </div>


          <div class="summary-row">
              <span>Discount Amount</span>
              <strong class="discount">
                  - ₱${discount.toFixed(2)}
              </strong>
          </div>


          <div class="summary-row">
              <span>Delivery Type</span>
              <strong>${deliveryType}</strong>
          </div>


          <div class="summary-row">
              <span>Delivery Fee</span>
              <strong>
                  ₱${deliveryFee.toFixed(2)}
              </strong>
          </div>


          <div class="summary-row final-row">
              <span>Final Amount</span>
              <strong>
                  ₱${finalAmount.toFixed(2)}
              </strong>
          </div>

      </div>
  `;


  // ======================================
  // SUCCESS MESSAGE
  // ======================================

  showSuccess("Order calculated successfully!");

});