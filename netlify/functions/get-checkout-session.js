const Stripe = require("stripe");
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

exports.handler = async (event) => {
    try {
        const sessionId = event.queryStringParameters?.session_id;

        if (!sessionId) {
            return {
                statusCode: 400,
                body: JSON.stringify({ error: "Missing session_id" })
            };
        }

        const session = await stripe.checkout.sessions.retrieve(sessionId, {
            expand: ["line_items"]
        });

        const shippingDetails =
            session.collected_information?.shipping_details ||
            session.shipping_details ||
            null;

        return {
            statusCode: 200,
            body: JSON.stringify({
                id: session.id,
                payment_status: session.payment_status,
                customer_email: session.customer_details?.email || "",
                customer_name: session.customer_details?.name || "",
                customer_phone: session.customer_details?.phone || "",
                amount_subtotal: session.amount_subtotal || 0,
                amount_total: session.amount_total || 0,
                currency: session.currency || "usd",
                shipping_cost: session.shipping_cost?.amount_total || 0,
                shipping_details: shippingDetails,
                line_items: session.line_items?.data || []
            })
        };
    } catch (error) {
        return {
            statusCode: 500,
            body: JSON.stringify({
                error: error.message || "Unable to retrieve session"
            })
        };
    }
};