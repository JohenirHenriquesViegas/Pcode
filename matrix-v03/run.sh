export HF_CHROME=$(find ~/.cache/hyperframes/chrome -type f -name chrome-headless-shell | head -1)
export PUPPETEER_CORE=$(find ~/.npm/_npx -name puppeteer-core -type d | head -1)
node matrix-v03/export.mjs "$@"
