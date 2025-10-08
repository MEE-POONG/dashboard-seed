#!/usr/bin/env sh
# Initialize husky
npx husky install

# Create hooks
npx husky add .husky/pre-commit "npm run lint && npm run test:unit"
npx husky add .husky/commit-msg "npx commitlint --edit \$1"

echo "🎣 Husky hooks installed successfully!"