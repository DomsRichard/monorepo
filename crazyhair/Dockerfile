# Build depuis la racine du dépôt (contexte "."), pour embarquer shared/
FROM nginx:1.27-alpine

# Injectés par le pipeline : SHA du commit et environnement (qa / prd)
ARG VERSION=dev
ARG ENVIRONMENT=local

COPY shared/ /usr/share/nginx/html/shared/
COPY crazyhair/index.html /usr/share/nginx/html/index.html
RUN sed -i "s/__VERSION__/${VERSION}/g; s/__ENV__/${ENVIRONMENT}/g" /usr/share/nginx/html/index.html

EXPOSE 80
