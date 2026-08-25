<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">

    <title>Mini Store Checkout System</title>

    <style>
        * {
            box-sizing: border-box;
            margin: 0;
            padding: 0;
        }

        body {
            font-family: Arial, Helvetica, sans-serif;
            background: #f4f7fb;
            color: #1f2937;
            min-height: 100vh;
        }

        /* Header */
        .header {
            background: linear-gradient(135deg, #111827, #1e3a8a);
            color: white;
            padding: 35px 20px;
            text-align: center;
        }

        .header h1 {
            font-size: 32px;
            margin-bottom: 8px;
            letter-spacing: 1px;
        }

        .header p {
            color: #dbeafe;
            font-size: 15px;
        }

        /* Main Container */
        .container {
            width: 90%;
            max-width: 1100px;
            margin: 35px auto;
        }

        .grid {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 25px;
        }

        /* Card */
        .card {
            background: white;
            border-radius: 16px;
            padding: 28px;
            box-shadow: 0 8px 25px rgba(0, 0, 0, 0.07);
            border: 1px solid #e5e7eb;
        }

        .card h2 {
            font-size: 20px;
            margin-bottom: 22px;
            color: #111827;
        }

        .section-title {
            display: flex;
            align-items: center;
            gap: 10px;
            margin-bottom: 20px;
        }

        .section-number {
            width: 32px;
            height: 32px;
            background: #2563eb;
            color: white;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            font-weight: bold;
        }

        /* Form */
        .form-group {
            margin-bottom: 18px;
        }

        label {
            display: block;
            font-weight: bold;
            margin-bottom: 8px;
            color: #374151;
            font-size: 14px;
        }

        input,
        select {
            width: 100%;
            padding: 13px 14px;
            border: 1px solid #d1d5db;
            border-radius: 9px;
            font-size: 15px;
            outline: none;
            transition: 0.2s;
            background: #fff;
        }

        input:focus,
        select:focus {
            border-color: #2563eb;
            box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.12);
        }

        /* Product */
        .product-card {
            border: 1px solid #e5e7eb;
            border-radius: 12px;
            padding: 20px;
            margin-bottom: 18px;
            background: #f9fafb;
        }

        .product-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 15px;
        }

        .product-header h3 {
            font-size: 16px;
            color: #1e3a8a;
        }

        .product-badge {
            background: #dbeafe;
            color: #1d4ed8;
            padding: 5px 10px;
            border-radius: 20px;
            font-size: 12px;
            font-weight: bold;
        }

        .product-grid {
            display: grid;
            grid-template-columns: 1.5fr 1fr 1fr;
            gap: 12px;
        }

        /* Validation */
        #validationMessage {
            margin-top: 15px;
            padding: 12px;
            border-radius: 8px;
            font-size: 14px;
            display: none;
        }

        .error {
            background: #fee2e2;
            color: #b91c1c;
            border: 1px solid #fecaca;
        }

        .success {
            background: #dcfce7;
            color: #166534;
            border: 1px solid #bbf7d0;
        }

        /* Button */
        #calculateBtn {
            width: 100%;
            margin-top: 20px;
            padding: 15px;
            background: linear-gradient(135deg, #2563eb, #1d4ed8);
            color: white;
            border: none;
            border-radius: 10px;
            font-size: 16px;
            font-weight: bold;
            cursor: pointer;
            transition: 0.2s;
        }

        #calculateBtn:hover {
            transform: translateY(-2px);
            box-shadow: 0 8px 18px rgba(37, 99, 235, 0.25);
        }

        /* Order Summary */
        #orderSummary {
            min-height: 200px;
        }

        .empty-summary {
            text-align: center;
            padding: 50px 20px;
            color: #9ca3af;
        }

        .empty-summary .icon {
            font-size: 40px;
            margin-bottom: 10px;
        }

        .customer-box {
            background: #eff6ff;
            border-left: 4px solid #2563eb;
            padding: 15px;
            border-radius: 8px;
            margin-bottom: 20px;
        }

        .customer-box strong {
            color: #1d4ed8;
        }

        .order-item {
            padding: 16px 0;
            border-bottom: 1px solid #e5e7eb;
        }

        .order-item:last-of-type {
            border-bottom: none;
        }

        .order-item h3 {
            font-size: 16px;
            margin-bottom: 10px;
            color: #111827;
        }

        .item-details {
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            gap: 10px;
            font-size: 14px;
            color: #6b7280;
        }

        .item-amount {
            margin-top: 10px;
            font-weight: bold;
            color: #2563eb;
        }

        .summary-box {
            margin-top: 25px;
            background: #f9fafb;
            border-radius: 12px;
            padding: 20px;
        }

        .summary-row {
            display: flex;
            justify-content: space-between;
            padding: 9px 0;
            color: #4b5563;
        }

        .summary-row strong {
            color: #111827;
        }

        .discount {
            color: #16a34a !important;
        }

        .final-row {
            border-top: 2px solid #d1d5db;
            margin-top: 10px;
            padding-top: 15px;
            font-size: 20px;
            font-weight: bold;
            color: #1d4ed8;
        }

        /* Footer */
        footer {
            text-align: center;
            padding: 25px;
            color: #6b7280;
            font-size: 13px;
        }

        /* Responsive */
        @media (max-width: 800px) {
            .grid {
                grid-template-columns: 1fr;
            }

            .product-grid {
                grid-template-columns: 1fr;
            }

            .item-details {
                grid-template-columns: 1fr;
            }

            .header h1 {
                font-size: 25px;
            }
        }
    </style>
</head>

<body>

    <header class="header">
        <h1>MINI STORE CHECKOUT SYSTEM</h1>
        <p>Simple • Fast • Reliable Checkout</p>
    </header>

    <main class="container">

        <div class="grid">

            <!-- LEFT SIDE -->
            <div>

                <div class="card">

                    <div class="section-title">
                        <div class="section-number">1</div>
                        <h2>Customer Information</h2>
                    </div>

                    <div class="form-group">
                        <label for="customerName">Customer Name</label>
                        <input
                            type="text"
                            id="customerName"
                            placeholder="Enter customer name"
                        >
                    </div>

                    <div class="form-group">
                        <label for="productCount">Number of Products</label>
                        <input
                            type="number"
                            id="productCount"
                            min="1"
                            placeholder="Enter number of products"
                        >
                    </div>

                </div>

                <div class="card" style="margin-top: 25px;">

                    <div class="section-title">
                        <div class="section-number">2</div>
                        <h2>Product Information</h2>
                    </div>

                    <div id="productsContainer">
                        <p style="color:#9ca3af; text-align:center;">
                            Enter the number of products above.
                        </p>
                    </div>

                </div>

                <div class="card" style="margin-top: 25px;">

                    <div class="section-title">
                        <div class="section-number">3</div>
                        <h2>Delivery Information</h2>
                    </div>

                    <div class="form-group">
                        <label for="deliveryOption">Delivery Option</label>

                        <select id="deliveryOption">
                            <option value="1">Store Pickup - ₱0.00</option>
                            <option value="2">Standard Delivery - ₱80.00</option>
                            <option value="3">Express Delivery - ₱150.00</option>
                        </select>
                    </div>

                    <div id="validationMessage"></div>

                    <button id="calculateBtn" type="button">
                        Calculate Order
                    </button>

                </div>

            </div>

            <!-- RIGHT SIDE -->
            <div>

                <div class="card">

                    <div class="section-title">
                        <div class="section-number">4</div>
                        <h2>Order Summary</h2>
                    </div>

                    <div id="orderSummary">

                        <div class="empty-summary">
                            <div class="icon">🛒</div>
                            <p>Your order summary will appear here.</p>
                        </div>

                    </div>

                </div>

            </div>

        </div>

    </main>

    <footer>
        Mini Store Checkout System &copy; 2026
    </footer>

    <script src="script.js"></script>

</body>
</html>