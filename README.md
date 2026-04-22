# 🎨 Gerador de Imagens com Inteligência Artificial

Um aplicativo de geração de imagens minimalista e elegante construído com **Python, Flask e Vanilla Web Technologies**. Ele usa a poderosa engine gratuita da [Pollinations.AI](https://pollinations.ai/) para transformar instantaneamente qualquer comando de texto em imagens deslumbrantes.

> *Este projeto foi originalmente concebido como um fluxo No-Code (FlutterFlow) e 100% refatorado para uma verdadeira arquitetura Hard-Coded focada em otimização, design premium e extrema leveza.*

## ✨ Funcionalidades
- **Interface Premium**: Design impecável em Dark Mode com efeiçoes de Glassmorphism, bordas suavizadas e micro-animações CSS.
- **Engine Nativa de Imagem**: Substitui rotas proxy e processamento bloqueante carregando as imagens de forma imediata e assíncrona na Tag do navegador.
- **Mecanismos Anti-Bloqueio e Cache**: Usa subversão inteligente de User-Agent/Referrer limitantes (`no-referrer`) e sementes Randômicas invisíveis (`&seed=xyz`) para permitir gerações orgânicas contínuas.
- **UX Tratada**: Lida visualmente com os estados da requisição (Tela Inicial > "Aguardando..." Spinners > Load Final), além de tratar possíveis erros de integração.

## 🛠️ Stack Tecnológica
- **Backend:** Python e Flask (Apenas para servir o escopo local de forma leve).
- **Frontend Core:** HTML5 Semântico.
- **Lógica Front-end (States):** JavaScript (Vanilla).
- **Design:** CSS Puro e Fontes do Google (Inter).

## 🚀 Como Rodar Localmente

1. Clone o repositório em sua máquina local:
   ```bash
   git clone https://github.com/desv-jorge/gerador-imagens-ai.git
   cd gerador-imagens-ai
   ```

2. Certifique-se de possuir o Python instalado e instale o [Flask](https://flask.palletsprojects.com/):
   ```bash
   pip install flask
   ```

3. Suba o servidor de desenvolvimento:
   ```bash
   python app.py
   ```

4. E finalmente abra seu navegador preferido no endereço apontado:
   **[http://127.0.0.1:5000](http://127.0.0.1:5000)**

---

Desenvolvido para estudos em reengenharia de software e designs front-end avançados.
