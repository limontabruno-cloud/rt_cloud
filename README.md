Server README
=============

1) Generate test self-signed certificates (for development only):
   mkdir certs
   openssl req -x509 -newkey rsa:4096 -nodes -keyout certs/privkey.pem -out certs/fullchain.pem -days 365

2) Install dependencies:
   npm install

3) Start server:
   node server.js

Notes:
- Use valid certificates (Let's Encrypt) in production.
- Open port 443 or 8080 as appropriate and ensure firewall rules allow connections.