import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { prisma } from "./prisma";
import {
  dodopayments,
  checkout,
  portal,
  webhooks,
  usage,
} from "@dodopayments/better-auth";
import DodoPayments from "dodopayments";

const apiKey = process.env.DODO_PAYMENTS_API_KEY;
const webhookSecret = process.env.DODO_PAYMENTS_WEBHOOK_SECRET;

export const dodoPayments = apiKey
  ? new DodoPayments({
      bearerToken: apiKey,
      environment: (process.env.DODO_PAYMENTS_ENVIRONMENT as "test_mode" | "live_mode") || "test_mode",
    })
  : null;

export const auth = betterAuth({
  plugins: dodoPayments
    ? [
        dodopayments({
          client: dodoPayments,
          createCustomerOnSignUp: true,
          use: [
            checkout({
              products: [
                {
                  productId: "pdt_xxxxxxxxxxxxxxxxxxxxx",
                  slug: "premium-plan",
                },
              ],
              successUrl: "/dashboard/success",
              authenticatedUsersOnly: true,
            }),
            portal(),
            ...(webhookSecret
              ? [
                  webhooks({
                    webhookKey: webhookSecret,
                    onPayload: async (payload) => {
                      console.log("Received webhook:", payload.type);
                    },
                  }),
                ]
              : []),
            usage(),
          ],
        }),
      ]
    : [],
  database: prismaAdapter(prisma, {
    provider: "postgresql",
  }),
  emailAndPassword: {
    enabled: true,
  },
});
