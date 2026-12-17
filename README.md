# jcorbalan.com

Mi web personal: Platform / DevOps / Kubernetes. Hugo sin tema, HTML + CSS + JS a mano.

## Desarrollo

```sh
nix-shell          # o direnv allow
hugo server
```

Todo el contenido (ES/EN) vive en `data/content/{es,en}.yaml`; las plantillas en `layouts/`.

## Despliegue

- **GitHub Pages**: `.github/workflows/pages.yml` publica en cada push a `main`.
