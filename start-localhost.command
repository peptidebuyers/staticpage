#!/bin/bash
cd "$(dirname "$0")"
echo "Starting Peptide Buyers preview at http://localhost:8000"
open "http://localhost:8000" 2>/dev/null || true
python3 -m http.server 8000
