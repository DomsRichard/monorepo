FROM nginx:1.27-alpine

# Version injectée par le pipeline (SHA du commit)
ARG VERSION=dev

COPY index.html /usr/share/nginx/html/index.html
RUN sed -i "s/__VERSION__/${VERSION}/g" /usr/share/nginx/html/index.html

EXPOSE 80
