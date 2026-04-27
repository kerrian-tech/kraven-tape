const Stripe = require("stripe");

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

const STORE_STATUS = {
    vacationMode: false
};
/*
Server-side product pricing table
Do not trust frontend prices.
Only trust slugs + allowed option values + measurement ranges.
*/
const PRODUCTS = {
    "phoenix": {
        name: "Phoenix",
        basePrice: 35,
        inStock: true,
        measurement: {
            enabled: true,
            ranges: [
                { max: 1.5, price: 0 },
                { max: 15, price: 0 },
                { max: 20, price: 0 },
                { max: 25, price: 0 }
            ]
        },
        deviceOptions: {
            "silicone-retainer": { label: "Silicone Retainer Only", price: 0 },
            "ss-washers": { label: "SS Washer Stack (air)", price: 10 },
            "delrin-ozone": { label: "Delrin Plastic O-Zone (air + dual)", price: 30 },
            "ss-ozone": { label: "Stainless O-Zone (air + dual)", price: 40 }
        },
        bandColors: {
            "red": { label: "Red", price: 0 },
            "tan": { label: "Tan", price: 0 },
            "black": { label: "Latex Free (Black)", price: 0 }
        },
        weightOptions: {},
        sizeOptions: {},
        colorOptions: {
            "red": { label: "Fiery Red", price: 0 },
            "blue": { label: "Ocean Blue", price: 0 },
            "green": { label: "Camo Green", price: 0 },
            "tie-dye": { label: "Tie Dye", price: 0 }
        }
    },

    "crow": {
        name: "Crow",
        basePrice: 75,
        inStock: true,
        measurement: {
            enabled: true,
            ranges: [
                { max: 1.5, price: 1 },
                { max: 15, price: 3 },
                { max: 20, price: 6 },
                { max: 25, price: 9 }
            ]
        },
        deviceOptions: {
            "delrin": { label: "Delrin Plastic", price: 0 },
            "stainless": { label: "Stainless 304", price: 15 },
            "stainless-25": { label: "Stainless 304 0.25 inch longer", price: 20 }
        },
        bandColors: {},
        weightOptions: {},
        sizeOptions: {},
        colorOptions: {}
    },

    "raven": {
        name: "Raven",
        basePrice: 85,
        inStock: true,
        measurement: {
            enabled: true,
            ranges: [
                { max: 1.5, price: 1 },
                { max: 15, price: 3 },
                { max: 20, price: 6 },
                { max: 25, price: 9 }
            ]
        },
        deviceOptions: {
            "delrin": { label: "Delrin Plastic", price: 0 },
            "stainless": { label: "Stainless 304", price: 15 },
            "stainless-25": { label: "Stainless 304 0.25 inch longer", price: 20 }
        },
        bandColors: {},
        weightOptions: {},
        sizeOptions: {},
        colorOptions: {}
    },

    "push-plate": {
        name: "PT Push Plate",
        basePrice: 30,
        inStock: true,
        measurement: {
            enabled: true,
            ranges: [
                { max: 1.5, price: 1 },
                { max: 15, price: 3 },
                { max: 20, price: 6 },
                { max: 25, price: 9 }
            ]
        },
        deviceOptions: {
            "delrin": { label: "Delrin Plastic", price: 0 },
            "stainless": { label: "Stainless 304", price: 15 }
        },
        bandColors: {},
        weightOptions: {},
        sizeOptions: {},
        colorOptions: {}
    },

    "index-tubes": {
        name: "Index Extension Tubes",
        basePrice: 8,
        inStock: true,
        measurement: {
            enabled: false,
            ranges: []
        },
        deviceOptions: {},
        bandColors: {},
        weightOptions: {},
        sizeOptions: {
            "2.5and3": { label: "2.5 & 3 inch", price: 0 },
            "3.5and4": { label: "3.5 & 4 inch", price: 0 },
            "4.5and5": { label: "4.5 & 5 inch", price: 0 },
            "5.5and6": { label: "5.5 & 6 inch", price: 0 },
            "6.5and7": { label: "6.5 & 7 inch", price: 0 },
            "7.5and8": { label: "7.5 & 8 inch", price: 0 }
        },
        colorOptions: {}
    },

    "talon-mount": {
        name: "Talon-Mount",
        basePrice: 13,
        inStock: true,
        measurement: {
            enabled: false,
            ranges: []
        },
        deviceOptions: {},
        bandColors: {},
        weightOptions: {},
        sizeOptions: {},
        colorOptions: {}
    },

    "o-zone": {
        name: "O-Zone",
        basePrice: 30,
        inStock: true,
        measurement: {
            enabled: false,
            ranges: []
        },
        deviceOptions: {},
        bandColors: {},
        weightOptions: {
            "delrin": { label: "Delrin Plastic", price: 0 },
            "stainless": { label: "Stainless 304", price: 10 }
        },
        sizeOptions: {
            
        },
        colorOptions: {}
    },

    "tension-line": {
        name: "Tension Line",
        basePrice: 12,
        inStock: true,
        measurement: {
            enabled: false,
            ranges: []
        },
        deviceOptions: {},
        bandColors: {},
        weightOptions: {},
        sizeOptions: {},
        colorOptions: {
        "blue": { label: "Blue as in picture", price: 0 },
        "red": { label: "Red", price: 0 },
         "black": { label: "Black", price: 0 },
         "white": { label: "White", price: 0 }
            }
    }
};

function parseMeasurementValue(measurement) {
    if (measurement === undefined || measurement === null) return NaN;

    const cleaned = String(measurement).replace(/[^0-9.]/g, "");
    return parseFloat(cleaned);
}

function getMeasurementRangePrice(product, measurementValue) {
    if (
        !product.measurement ||
        !product.measurement.enabled ||
        Number.isNaN(measurementValue)
    ) {
        return 0;
    }

    const ranges = product.measurement.ranges || [];

    for (const range of ranges) {
        if (measurementValue <= range.max) {
            return range.price;
        }
    }

    if (ranges.length) {
        return ranges[ranges.length - 1].price;
    }

    return 0;
}

function getOptionPrice(optionMap, selectedValue, fieldName) {

    if (!optionMap || Object.keys(optionMap).length === 0) {
        return { price: 0, label: "" };
    }

    const value = selectedValue || "";

    if (!(value in optionMap)) {
        throw new Error(`Invalid ${fieldName} option.`);
    }

    const option = optionMap[value];

    if (typeof option === "number") {
        return { price: option, label: value };
    }

    return {
        price: option.price,
        label: option.label
    };
}

function buildDescriptionParts(item, selectedOptions) {
    const descriptionParts = [];

    if (item.measurement) {
        descriptionParts.push(`Measurement: ${item.measurement}`);
    }

    if (selectedOptions.device.label) {
        descriptionParts.push(`Device: ${selectedOptions.device.label}`);
    }

    if (selectedOptions.bandColor.label) {
        descriptionParts.push(`Rubber Band Color: ${selectedOptions.bandColor.label}`);
    }

    if (selectedOptions.weight.label) {
        descriptionParts.push(`Weight: ${selectedOptions.weight.label}`);
    }

    if (selectedOptions.size.label) {
        descriptionParts.push(`Size: ${selectedOptions.size.label}`);
    }

    if (selectedOptions.color.label) {
        descriptionParts.push(`Color: ${selectedOptions.color.label}`);
    }

    return descriptionParts;
}

function calculateServerPrice(item) {
    if (!item.slug) {
        throw new Error("Missing product slug.");
    }

    const product = PRODUCTS[item.slug];

    if (!product) {
        throw new Error("Invalid product.");
    }

    if (product.inStock === false) {
        throw new Error("Product currently unavailable.");
    }

    let price = product.basePrice;

    if (product.measurement && product.measurement.enabled) {
        const measurementValue = parseMeasurementValue(item.measurement);

        if (Number.isNaN(measurementValue) || measurementValue <= 0) {
            throw new Error("No device measurement.");
        }

        price += getMeasurementRangePrice(product, measurementValue);
    }

    const device = getOptionPrice(product.deviceOptions, item.deviceOption, "device");
    price += device.price;

    const bandColor = getOptionPrice(product.bandColors, item.bandColor, "band color");
    price += bandColor.price;

    const weight = getOptionPrice(product.weightOptions, item.weightOption, "weight");
    price += weight.price;

    const size = getOptionPrice(product.sizeOptions, item.sizeOption, "size");
    price += size.price;

    const color = getOptionPrice(product.colorOptions, item.colorOption, "color");
    price += color.price;

    return {
        product,
        finalPrice: price,
        selectedOptions: {
            device,
            bandColor,
            weight,
            size,
            color
        }
    };
}

exports.handler = async (event) => {

    const origin = event.headers.origin || event.headers.Origin || "";

    const allowedOrigins = [
        "https://kraventape.com",
        "https://kraven-tape.com",
        "https://www.kraventape.com",
        "http://localhost:8888",
        "http://localhost:8000",
        "https://kraventape.netlify.app"

    ];

    if (!allowedOrigins.some(o => origin.startsWith(o))) {
        return {
            statusCode: 403,
            body: JSON.stringify({ error: "Unauthorized request origin." })
        };
    }

    try {
        if (STORE_STATUS.vacationMode) {
            return {
                statusCode: 503,
                body: JSON.stringify({ error: "Store temporarily closed." })
            };
        }

        if (event.httpMethod !== "POST") {
            return {
                statusCode: 405,
                body: JSON.stringify({ error: "Method not allowed" })
            };
        }

        const { cart } = JSON.parse(event.body || "{}");

        if (!Array.isArray(cart) || !cart.length) {
            return {
                statusCode: 400,
                body: JSON.stringify({ error: "Cart is empty or invalid." })
            };
        }

        const line_items = cart.map((item) => {
            const quantity = Number(item.quantity) || 1;

            if (quantity < 1) {
                throw new Error("Invalid quantity.");
            }

            const { product, finalPrice, selectedOptions } = calculateServerPrice(item);
            const unitAmount = Math.round(finalPrice * 100);
            const descriptionParts = buildDescriptionParts(item, selectedOptions);

            return {
                price_data: {
                    currency: "usd",
                    product_data: {
                        name: product.name,
                        description: descriptionParts.join(" | ") || undefined
                    },
                    unit_amount: unitAmount
                },
                quantity
            };
        });

        const origin =
            event.headers.origin ||
            event.headers.Origin ||
            "http://localhost:8888";

        const session = await stripe.checkout.sessions.create({
            mode: "payment",
            line_items,

            shipping_address_collection: {
                allowed_countries: ["US"]
            },

            shipping_options: [
                {
                    shipping_rate_data: {
                        type: "fixed_amount",
                        fixed_amount: {
                            amount: 625,
                            currency: "usd"
                        },
                        display_name: "Standard Shipping",
                        delivery_estimate: {
                            minimum: { unit: "business_day", value: 3 },
                            maximum: { unit: "business_day", value: 7 }
                        }
                    }
                }
            ],

            phone_number_collection: {
                enabled: true
            },

            customer_creation: "always",
            success_url: `${origin}/success.html?session_id={CHECKOUT_SESSION_ID}`,
            cancel_url: `${origin}/cancel.html`
        });

        return {
            statusCode: 200,
            body: JSON.stringify({ url: session.url })
        };
    } catch (error) {
        return {
            statusCode: 500,
            body: JSON.stringify({
                error: error.message || "Server error."
            })
        };
    }
};