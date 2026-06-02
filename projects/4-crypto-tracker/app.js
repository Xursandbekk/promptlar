"// Real-Time Crypto Tracker JS logic with SWR caching

// Realistic Mock backup data for offline / fallback SWR cache
const fallbackCryptoData = [
  { market_cap_rank: 1, name: "Bitcoin", symbol: "btc", current_price: 68420.00, price_change_percentage_24h: 2.45, market_cap: 1342000000000, image: "https://assets.coingecko.com/coins/images/1/large/bitcoin.png" },
  { market_cap_rank: 2, name: "Ethereum", symbol: "eth", current_price: 3820.00, price_change_percentage_24h: -1.22, market_cap: 458000000000, image: "https://assets.coingecko.com/coins/images/279/large/ethereum.png" },
  { market_cap_rank: 3, name: "Binance Coin", symbol: "bnb", current_price: 590.00, price_change_percentage_24h: 0.85, market_cap: 88000000000, image: "https://assets.coingecko.com/coins/images/825/large/binance-coin-logo.png" },
  { market_cap_rank: 4, name: "Solana", symbol: "sol", current_price: 168.50, price_change_percentage_24h: 5.12, market_cap: 76000000000, image: "https://assets.coingecko.com/coins/images/4128/large/solana.png" },
  { market_cap_rank: 5, name: "Ripple", symbol: "xrp", current_price: 0.52, price_change_percentage_24h: -0.40, market_cap: 29000000000, image: "https://assets.coingecko.com/coins/images/44/large/xrp-symbol-white-128.png" },
  { market_cap_rank: 6, name: "Cardano", symbol: "ada", current_price: 0.48, price_change_percentage_24h: 1.15, market_cap: 17000000000, image: "https://assets.coingecko.com/coins/images/975/large/cardano.png" },
  { market_cap_rank: 7, name: "Dogecoin", symbol: "doge", current_price: 0.16, price_change_percentage_24h: -3.80, market_cap: 23000000000, image: "https://assets.coingecko.com/coins/images/325/large/dogecoin.png" },
  { market_cap_rank: 8, name: "Shiba Inu", symbol: "shib", current_price: 0.000024, price_change_percentage_24h: 4.50, market_cap: 14000000000, image: "https://assets.coingecko.com/coins/images/11939/large/shiba.png" },
  { market_cap_rank: 9, name: "Avalanche", symbol: "avax", current_price: 36.80,
<truncated 6617 bytes>