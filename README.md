# Aprende la Tabla Periódica

Web educativa al estilo Duolingo para que el alumnado de 3º ESO aprenda los 31 elementos principales de la tabla periódica, en español y portugués (pt-PT). La especificación completa está en [SPECS.md](SPECS.md).

## Desarrollo

Requiere Node 22.

```bash
npm install
npm run dev      # servidor de desarrollo en http://localhost:5173
npm test         # tests del motor y de los datos
npm run build    # build de producción en dist/
```

## Despliegue en un VPS (Docker + nginx)

```bash
git clone <repo> && cd aprender_tabla_periodica
docker compose up -d --build
# actualizar:
git pull && docker compose up -d --build
```

El contenedor queda escuchando en `127.0.0.1:8080`. El nginx del VPS hace de proxy inverso y termina el HTTPS:

```nginx
# /etc/nginx/sites-available/tabla-periodica
server {
  server_name tabla.ejemplo.com;
  location / {
    proxy_pass http://127.0.0.1:8080;
    proxy_set_header Host $host;
    proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    proxy_set_header X-Forwarded-Proto $scheme;
  }
}
```

```bash
sudo ln -s /etc/nginx/sites-available/tabla-periodica /etc/nginx/sites-enabled/
sudo nginx -t && sudo systemctl reload nginx
sudo certbot --nginx -d tabla.ejemplo.com
```

Si el VPS no tiene nginx propio, cambia el puerto de `docker-compose.yml` a `"80:80"`.
