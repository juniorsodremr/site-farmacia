FROM nginx:alpine
COPY index.html manifest.json sw.js navegacao.json icon-192.png icon-512.png apple-touch-icon.png /usr/share/nginx/html/
EXPOSE 80



