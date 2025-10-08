#!/bin/bash

# Supabase development setup script
echo "🚀 Setting up Supabase development environment..."

# Check if Supabase CLI is installed
if ! command -v supabase &> /dev/null; then
    echo "❌ Supabase CLI is not installed. Please install it first:"
    echo "npm install -g supabase"
    exit 1
fi

# Start Supabase local development
echo "📦 Starting Supabase local development..."
supabase start

# Check if seed data should be loaded
read -p "🌱 Do you want to load seed data? (y/n): " -n 1 -r
echo
if [[ $REPLY =~ ^[Yy]$ ]]; then
    echo "🌱 Loading seed data..."
    supabase db reset
    psql "$SUPABASE_DB_URL" -f supabase/seed.sql
    echo "✅ Seed data loaded successfully!"
fi

echo "🎉 Development environment is ready!"
echo "📊 Dashboard: http://localhost:54323"
echo "🔗 API URL: http://localhost:54321"
echo "💾 Database URL: postgresql://postgres:postgres@localhost:54322/postgres"