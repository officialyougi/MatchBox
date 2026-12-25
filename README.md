# Matchbox

A wallet you use once. Strike a match, get a fresh wallet with a little money in it, use it on any crypto site, then burn it.

**This is the practice version.** The money, wallets and sites in it are made up. It does not connect to a wallet, the network or AnomaPay yet.

`docs/test.html` is our own live test. It moves 2 real USDT on BNB Smart Chain through AnomaPay and only runs with the project's test wallet. It has not been audited.

## Run it

    cd app && npm ci && npm run build && npm test

Then open `docs/index.html` through any local web server.

## What a match can't hide

- The site still sees the match's own address and everything it does.
- AnomaPay has few users today. The fewer people using it, the easier it is to guess who paid whom by amount and timing.
- A scam can take whatever is on the match. It can't reach the rest of your money.
