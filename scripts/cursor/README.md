# Cursor de vidro

Gera `public/cursor/` (usado por `src/components/ui/GlassCursor`). Só precisa rodar de novo para mudar a forma ou o vidro.

1. `contorno.py`: forma da seta, com as medidas tiradas do modelo do Tripo (`docs/cursor/mouse.glb`, só local: passa do limite do GitHub).
2. `vidro.html` + `render.mjs`: calcula o vidro raio a raio no Chrome headless.
3. `montar.py`: contorno, sombra e os arquivos finais.

```bash
python contorno.py <pasta temporária>
cp vidro.html <pasta temporária>              # e sirva essa pasta em http://127.0.0.1:5998
node render.mjs http://127.0.0.1:5998/vidro.html <pasta temporária>
python montar.py <pasta temporária> ../../public/cursor
```

Precisa de Python com numpy e Pillow. Mudou `view`, `span`, `tip` ou a grade? Ajuste também as constantes do `GlassCursor`.
