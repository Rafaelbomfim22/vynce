# 📸 Guia de Imagens - LUMINA

## Estrutura de Imagens

Coloque as seguintes imagens na pasta `images/`:

### 1. **hero-bg.jpg** (1200x800px)
- **Uso**: Background do Hero (seção "ELEGANCE REDEFINED")
- **Estilo**: Retrato em preto e branco de uma mulher elegante
- **Dica**: Use fotos de alta resolução em modo paisagem

### 2. **collection-main.jpg** (500x500px)
- **Uso**: Imagem principal da seção "Featured Collections" (maior)
- **Estilo**: Foto em preto e branco (quadrada)
- **Dica**: Pode ser detalhe de roupa ou editorial fashion

### 3. **collection-side.jpg** (500x500px)
- **Uso**: Imagens secundárias das "Featured Collections" (2 pequenas)
- **Estilo**: Foto em preto e branco (quadrada)
- **Dica**: Use a mesma imagem para ambas, ou 2 imagens diferentes

### 4. **product-default.jpg** (400x400px)
- **Uso**: Imagem padrão para os 6 produtos na seção "The Cult Classics"
- **Estilo**: Foto de roupa ou produto em preto e branco
- **Dica**: Cada produto pode ter uma imagem diferente renomeando para `product-1.jpg`, `product-2.jpg`, etc.

### 5. **lookbook-1.jpg** (600x800px)
- **Uso**: Primeira imagem do Lookbook
- **Estilo**: Retrato em preto e branco (vertical/portrait)
- **Dica**: Editorial fashion com modelo

### 6. **lookbook-2.jpg** (600x800px)
- **Uso**: Segunda imagem do Lookbook
- **Estilo**: Retrato em preto e branco (vertical/portrait)
- **Dica**: Editorial fashion com modelo

## 📋 Checklist

- [ ] Criar pasta `images/` (já criada ✓)
- [ ] Adicionar `hero-bg.jpg`
- [ ] Adicionar `collection-main.jpg`
- [ ] Adicionar `collection-side.jpg`
- [ ] Adicionar `product-default.jpg`
- [ ] Adicionar `lookbook-1.jpg`
- [ ] Adicionar `lookbook-2.jpg`

## 🎨 Dicas de Estilo

✅ **Todas as imagens devem ser em PRETO E BRANCO** (grayscale)
✅ Use imagens com alta qualidade e resolução
✅ Mantenha proporções adequadas (não distorça)
✅ O CSS aplica um filtro grayscale, então envie em cores
✅ Adicione o overlay de sombra para melhor contraste

## 🔄 Customização Avançada

Se quiser imagens diferentes para cada produto, edite o CSS:

```css
.product-item:nth-child(1) .product-image {
    background-image: url('../images/product-1.jpg');
}
.product-item:nth-child(2) .product-image {
    background-image: url('../images/product-2.jpg');
}
```

---

**Status**: ✅ Estrutura pronta | Aguardando imagens
