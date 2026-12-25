# Размещение на Рег.ру

Сайт собирается в статические файлы и не требует Node.js на сервере.

```sh
npm ci
SITE_URL=https://zencreate.pro BASE_PATH=/ npm run build
```

Загрузите содержимое `dist/` в корневую папку сайта. Для другого домена измените `SITE_URL`; для размещения в подпапке задайте `BASE_PATH=/имя-папки`.

Проверьте главную страницу, `/privacy/`, `/terms/`, изображения и скачивание резюме. Sitemap и canonical URL формируются автоматически при сборке.

Для GitHub Pages используйте workflow из `.github/workflows/deploy.yml`; инструкции находятся в README.md.
