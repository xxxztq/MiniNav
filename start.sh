#!/bin/sh
cd /app/server && node index.js &
nginx -g 'daemon off;'
