@echo off
title WEGHA CCS Local Web Server
cd /d "%~dp0"
echo Starting WEGHA CCS on http://localhost:8080 ...
start "" "http://localhost:8080/wegha_ccs.html"
python -m http.server 8080
