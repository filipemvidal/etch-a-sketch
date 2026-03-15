# Etch-a-Sketch

## Imagem do projeto

<p align="center">
	<img src="./docs/screenshot.png" alt="Imagem do projeto" width="800">
</p>

## Sobre

Este repositório contém um projeto de Etch-a-Sketch, ou quadro mágico. A proposta é praticar manipulação do DOM, eventos do mouse e criação dinâmica de elementos em JavaScript.

Na prática, a aplicação gera uma grade desenhável na tela. Cada quadrado funciona como um "pixel": ao clicar e arrastar com o mouse, o usuário pinta a grade e pode testar diferentes efeitos visuais.

## Como funciona

O quadro é montado dinamicamente com JavaScript a partir da resolução informada pelo usuário. Quando a resolução muda, a grade é recriada com a quantidade correspondente de linhas e colunas.

A pintura funciona com eventos de `mousedown`, `mouseup` e `mouseover`:

- com o botão esquerdo pressionado, os quadrados são pintados;
- com o botão direito, o quadrado volta ao branco;
- ao arrastar o mouse pela grade, o efeito continua sendo aplicado nos quadrados percorridos.

## Efeitos

### Arco-íris

O modo rainbow faz cada novo quadrado receber uma cor diferente em sequência, usando o valor de matiz (`hue`) no modelo `hsl()`. Isso cria um ciclo contínuo de cores enquanto o usuário desenha.

### Sombreamento progressivo

O modo de sombreamento colore o quadrado aos poucos a cada nova passagem do mouse. Sozinho, ele aumenta gradualmente a opacidade do preto, fazendo o quadrado escurecer em etapas.

Quando combinado com o modo rainbow, cada quadrado recebe uma cor própria e vai escurecendo progressivamente nas passagens seguintes. Isso acontece porque o projeto guarda dados do próprio quadrado, como a cor atribuída e o nível atual de intensidade.

## Recursos do projeto

- grade com resolução configurável;
- pintura por clique e arraste;
- limpeza individual com botão direito do mouse;
- botão para limpar e recriar a tela;
- combinação entre os modos Arco-íris e Sombreamento progressivo.

## Objetivos

Durante o desenvolvimento deste projeto, foram praticadas as seguintes habilidades:

- manipulação de elementos no DOM com JavaScript;
- criação dinâmica de uma grade interativa;
- uso de eventos do mouse para clique, arraste e limpeza dos quadrados;
- controle de estado para ativação e combinação de efeitos visuais;
- uso de `dataset` para armazenar informações de cada quadrado, como opacidade, cor e intensidade;
- lógica de renderização e atualização da interface a partir da resolução escolhida pelo usuário.

## Créditos
Este projeto foi desenvolvido como parte dos exercícios e estudos do [The Odin Project](https://www.theodinproject.com/).