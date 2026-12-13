import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { prisma } from "@/lib/prisma";
import { polar, checkout, portal } from "@polar-sh/better-auth"; 
import { createPolarCore } from "@polar-sh/sdk/2026-10"; 
import polarClient from "./polar";

export const auth = betterAuth({
  // Better Auth Config
  trustedOrigins: ["https://winter-crafty-librarian.ngrok-free.dev"],
  database: prismaAdapter(prisma, {
    provider: "postgresql",
  }),
  emailAndPassword: {
    enabled: true,
    autoSignIn: true,
  },
  
  // Polar config
  plugins: [
        polar({ 
            client: polarClient, 
            createCustomerOnSignUp: true, 
            use: [ 
                checkout({ 
                    products: [ 
                        { 
                            productId: "c7c65236-4022-4235-853c-6d6556e5db9b", // ID of Product from Polar Dashboard
                            slug: "pro" // Custom slug used in the checkout URL, e.g. /checkout/pro
                        } 
                    ], 
                    successUrl: "/", 
                    authenticatedUsersOnly: true
                }), 
                portal(),
            ], 
        }) 
    ]
});
