# Coinvert

Conversor de moedas moderno desenvolvido com HTML, CSS e JavaScript, projetado para realizar conversões rápidas e flexíveis entre múltiplas moedas, incluindo Bitcoin.

## Visão Geral

O Coinvert é uma aplicação web que permite converter valores entre diferentes moedas de forma dinâmica. O sistema foi desenvolvido com foco em simplicidade, desempenho e organização de código, sendo ideal para portfólio e evolução futura.

## Funcionalidades

* Conversão entre qualquer moeda (de → para)
* Suporte às moedas:

  * Real Brasileiro (BRL)
  * Dólar Americano (USD)
  * Euro (EUR)
  * Libra Esterlina (GBP)
  * Bitcoin (BTC)
* Seleção dinâmica de moeda de origem e destino
* Atualização automática da interface (nome, símbolo e imagem)
* Formatação específica para cada moeda
* Tratamento e limpeza do valor digitado
* Interface simples e responsiva

## Tecnologias Utilizadas

* HTML5
* CSS3
* JavaScript (Vanilla)

## Estrutura do Projeto

```id="estrut1"
coinvert/
├── index.html
├── style.css
├── scripts.js
└── assets/
    ├── br.png
    ├── usa.png
    ├── euro.png
    ├── libra.png
    ├── bitcoin.png
    ├── arrow.png
    └── logo.gif
```

## Como Funciona

A lógica de conversão utiliza o Real (BRL) como base intermediária.

Fluxo:

1. O valor inserido é convertido para Real
2. O valor em Real é convertido para a moeda de destino

Isso permite realizar conversões entre qualquer par de moedas sem necessidade de múltiplas condições.

##  Autor

André Vinícius Branches Cunha