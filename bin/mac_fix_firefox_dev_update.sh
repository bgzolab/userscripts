#!/bin/bash
local firefox_dev_path="/Applications/Firefox Developer Edition.app"
if [[ -d "$firefox_dev_path" ]]; then
  echo "Fixing Firefox Developer Edition update issue on macOS..."
  mkdir -p "$firefox_dev_path/distribution"
  echo "{
    \"policies\": {
      \"DisableAppUpdate\": true
    }
  }" > "$firefox_dev_path/distribution/policies.json"
  echo "Firefox Developer Edition update issue fixed. Type following command to verify:"
  echo 'cat "/Applications/Firefox Developer Edition.app/distribution/policies.json"'
else
  echo "Firefox Developer Edition not found at $firefox_dev_path"
fi
