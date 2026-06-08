/// <reference types="node" />
import { PaymentContext } from "./app/PaymentContext";
import { StripeFactory } from "./providers/stripe/StripeFactory";
import { PaypalFactory } from "./providers/paypal/PaypalFactory";
import { AppleFactory } from "./providers/apple/AppleFactory";
import { PaymentProviderFactory } from "./core/PaymentProviderFactory";

function main() {
  const providerName = process.argv[2]?.toLowerCase();
  
  let factory: PaymentProviderFactory;

  switch (providerName) {
    case "stripe":
      factory = new StripeFactory();
      break;
    case "paypal":
      factory = new PaypalFactory();
      break;
    case "apple":
    case "applepay":
      factory = new AppleFactory();
      break;
    default:
      console.log("Please provide a valid payment provider (stripe, paypal, apple)");
      console.log("Example: npx ts-node src/main.ts stripe");
      return;
  }

  const context = new PaymentContext(factory);
  const amount = 100;
  
  const transactionId = Math.random().toString(36).substring(2, 8);

  context.processPayment(amount, transactionId);
  context.refundPayment(transactionId);
}

main();
