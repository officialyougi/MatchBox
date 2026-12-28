![MatchBox](app/brand/share.png)

# Matchbox

A wallet you use once. Strike a match, get a fresh wallet with a little money in it, use it on any crypto site, then burn it. If the site is a scam, it can only reach what's in the match.

**App:** [usematchbox.vercel.app](https://usematchbox.vercel.app), on BNB Smart Chain with real USDT.

## The problem

Connect your main wallet to a site and it can see everything you own and everything you've done. A throwaway wallet doesn't fix that: you have to pay it from your main wallet, and that payment links the two for good.

## How it works

1. **Fill.** USDT goes from your wallet into your private AnomaPay balance.
2. **Strike.** One private payment creates a new wallet holding $5, $20 or $50. Inside the same payment, ten cents is swapped into BNB on PancakeSwap and delivered to that wallet, so it can pay its own network fees. No relayer or paymaster is needed.
3. **Burn.** The match signs what's left back into your private balance, and is never used again.

No crypto wallet is needed. Sign in with email or Google, send a little BNB or USDT from any app, and Matchbox does the swap and the approval. An ordinary wallet works too.

## Why it needs AnomaPay

The link between a main wallet and a throwaway is the payment that funds it. AnomaPay's shielded balance removes it, and its generic calls let one payment deliver both USDT and BNB.

## Safety

- The box opens with a signature from your own wallet, so the same wallet or email finds it again on any device. We run no server.
- Email sign-in uses [Privy](https://privy.io), which looks after that wallet's key. Whoever controls the email controls the box.
- AnomaPay's contract addresses are pinned. If they change, Matchbox stops.
- It asks for the exact amount, never unlimited access, and refuses a fee above $0.30. Taking your money out can cost more on a busy day, up to $2, and it asks you first.
- Your main wallet is only looked up through your wallet's own node, and a match only through a public node.
- Notes on this device are encrypted with a key only your signature can make.
- One HTML file. Its security policy lets only that exact script run.

## Limits

- Privacy comes from the crowd. AnomaPay's crowd is small today, so amounts and timing can give someone away. Leave time between filling and striking.
- AnomaPay's services see the details of a transfer while proving it, and which private transfers are yours when finding your box.
- To use a match on a website today, you add its key to a wallet app.
- AnomaPay blocks some countries.
- A box holds up to $60. There has been no outside audit.

## Run it

    cd app && npm ci && npm test && npm run build

The site is written to `docs/index.html`.
